import { readFileSync, existsSync, writeFileSync } from 'fs';
import { join } from 'path';
import yaml from 'js-yaml';
import type { ProjectConfig, ResolvedSkill, PipelineState, PipelineStage } from './types.js';
import { SkillRegistry } from './skill-registry.js';
import { SkillResolver } from './skill-resolver.js';
import { ArtifactStore } from './artifact-store.js';
import { WorkflowEngine } from './workflow-engine.js';
import { RuleLoader } from './rule-loader.js';

export interface OrchestratorPaths {
  skillsRoot: string;
  workflowsRoot: string;
  rulesRoot: string;
  projectsRoot: string;
}

export class Orchestrator {
  private registry: SkillRegistry;
  private resolver: SkillResolver;
  private workflowEngine: WorkflowEngine;
  private ruleLoader: RuleLoader;
  private paths: OrchestratorPaths;

  constructor(paths: OrchestratorPaths) {
    this.paths = paths;
    this.registry = new SkillRegistry(paths.skillsRoot);
    this.resolver = new SkillResolver(this.registry);
    this.workflowEngine = new WorkflowEngine(paths.workflowsRoot);
    this.ruleLoader = new RuleLoader(paths.rulesRoot);
  }

  /** Initialize a new project pipeline */
  init(config: ProjectConfig): PipelineState {
    const workflow = this.workflowEngine.load(config.workflow);
    const state = this.workflowEngine.initState(config.project, workflow);

    const store = new ArtifactStore(this.paths.projectsRoot, config.project);
    store.saveState(state);

    // Write project config if it doesn't exist
    const configPath = join(this.paths.projectsRoot, config.project, 'sdlc.yml');
    if (!existsSync(configPath)) {
      writeFileSync(configPath, yaml.dump(config), 'utf-8');
    }

    return state;
  }

  /** Load project config */
  loadConfig(projectName: string): ProjectConfig {
    const configPath = join(this.paths.projectsRoot, projectName, 'sdlc.yml');
    if (!existsSync(configPath)) {
      throw new Error(`Project not found: ${projectName}. Run 'sdlc init' first.`);
    }
    return yaml.load(readFileSync(configPath, 'utf-8')) as ProjectConfig;
  }

  /** Resolve the skill for a given stage in a project context */
  resolveStageSkill(projectName: string, stageName: string): ResolvedSkill {
    const config = this.loadConfig(projectName);
    const workflow = this.workflowEngine.load(config.workflow);
    const stage = this.workflowEngine.getStageByName(workflow, stageName);

    if (!stage) throw new Error(`Stage ${stageName} not found in workflow ${config.workflow}`);

    // Determine base skill name: prefer domain-specific, fall back to base
    const domainSkillName = `domains/${config.domain}/${stageName}`;
    const baseSkillName = `base/${stageName}`;
    const skillName = this.registry.has(domainSkillName) ? domainSkillName : baseSkillName;

    // Apply project-level overrides
    const projectOverride = config['skill-overrides']?.[stageName];

    // Resolve the skill
    const resolved = this.resolver.resolve(skillName, projectOverride);

    // Inject rules into constraints section
    const rules = this.ruleLoader.getRulesForStage(stageName, stage.rules);
    if (rules.length > 0) {
      const ruleText = rules.map(r => r.content).join('\n\n');
      resolved.sections['constraints'] = (resolved.sections['constraints'] ?? '') + '\n\n' + ruleText;
      resolved.prompt = this.rebuildPrompt(resolved);
    }

    return resolved;
  }

  /** Build a full prompt for a stage, injecting previous artifacts as context */
  buildStagePrompt(projectName: string, stageName: string): string {
    const resolved = this.resolveStageSkill(projectName, stageName);
    const store = new ArtifactStore(this.paths.projectsRoot, projectName);
    const context = store.getContextMarkdown();

    if (!context) return resolved.prompt;

    return `${resolved.prompt}\n\n---\n\n${context}`;
  }

  /** Get current pipeline state */
  getState(projectName: string): PipelineState {
    const store = new ArtifactStore(this.paths.projectsRoot, projectName);
    const state = store.loadState();
    if (!state) throw new Error(`No pipeline state for project: ${projectName}`);
    return state;
  }

  /** Get the next pending stage */
  getNextStage(projectName: string): PipelineStage | null {
    const config = this.loadConfig(projectName);
    const state = this.getState(projectName);
    const workflow = this.workflowEngine.load(config.workflow);
    return this.workflowEngine.getCurrentStage(state, workflow);
  }

  /** Mark a stage as complete and save its artifact */
  completeStage(projectName: string, stageName: string, artifactContent: string): void {
    const config = this.loadConfig(projectName);
    const state = this.getState(projectName);
    const workflow = this.workflowEngine.load(config.workflow);
    const store = new ArtifactStore(this.paths.projectsRoot, projectName);

    const artifactPath = store.saveArtifact(stageName, artifactContent);
    store.updateStageStatus(stageName, 'completed', artifactPath);

    const currentStage = this.workflowEngine.getCurrentStage(state, workflow);
    if (currentStage?.name === stageName && this.workflowEngine.canAutoAdvance(currentStage)) {
      const updatedState = this.workflowEngine.advance(state, workflow);
      store.saveState(updatedState);
    }
  }

  private rebuildPrompt(resolved: ResolvedSkill): string {
    const order = resolved.mro.length > 0
      ? Object.keys(resolved.sections)
      : Object.keys(resolved.sections);

    const parts: string[] = [];
    for (const sectionName of order) {
      const content = resolved.sections[sectionName];
      if (content?.trim()) {
        const heading = sectionName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        parts.push(`## ${heading}\n\n${content}`);
      }
    }
    return parts.join('\n\n---\n\n');
  }
}
