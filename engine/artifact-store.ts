import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'fs';
import { join } from 'path';
import type { Artifact, PipelineState, StageStatus } from './types.js';

export class ArtifactStore {
  private projectDir: string;
  private artifactsDir: string;
  private stateFile: string;

  constructor(projectsRoot: string, projectName: string) {
    this.projectDir = join(projectsRoot, projectName);
    this.artifactsDir = join(this.projectDir, 'artifacts');
    this.stateFile = join(this.projectDir, 'state.json');
    mkdirSync(this.artifactsDir, { recursive: true });
  }

  saveArtifact(stage: string, content: string, metadata?: Record<string, unknown>): string {
    const stageIndex = this.getStageIndex(stage);
    const filename = `${String(stageIndex).padStart(2, '0')}-${stage}.md`;
    const filePath = join(this.artifactsDir, filename);

    const artifact: Artifact = {
      stage,
      content,
      createdAt: new Date().toISOString(),
      metadata,
    };

    const fullContent = `---\nstage: ${artifact.stage}\ncreatedAt: ${artifact.createdAt}\n---\n\n${content}`;
    writeFileSync(filePath, fullContent, 'utf-8');
    return filePath;
  }

  loadArtifact(stage: string): Artifact | null {
    const stageIndex = this.getStageIndex(stage);
    const filename = `${String(stageIndex).padStart(2, '0')}-${stage}.md`;
    const filePath = join(this.artifactsDir, filename);

    if (!existsSync(filePath)) return null;

    const raw = readFileSync(filePath, 'utf-8');
    // Strip frontmatter
    const withoutFm = raw.replace(/^---[\s\S]*?---\n\n/, '');
    return { stage, content: withoutFm, createdAt: new Date().toISOString() };
  }

  loadAllArtifacts(): Record<string, string> {
    if (!existsSync(this.artifactsDir)) return {};
    const result: Record<string, string> = {};
    for (const file of readdirSync(this.artifactsDir)) {
      if (!file.endsWith('.md')) continue;
      const stageName = file.replace(/^\d+-/, '').replace(/\.md$/, '');
      const artifact = this.loadArtifact(stageName);
      if (artifact) result[stageName] = artifact.content;
    }
    return result;
  }

  saveState(state: PipelineState): void {
    writeFileSync(this.stateFile, JSON.stringify(state, null, 2), 'utf-8');
  }

  loadState(): PipelineState | null {
    if (!existsSync(this.stateFile)) return null;
    return JSON.parse(readFileSync(this.stateFile, 'utf-8'));
  }

  updateStageStatus(stageName: string, status: StageStatus, artifactPath?: string): void {
    const state = this.loadState();
    if (!state) throw new Error('Pipeline state not initialized');

    const stage = state.stages.find(s => s.name === stageName);
    if (!stage) throw new Error(`Stage ${stageName} not found in state`);

    stage.status = status;
    if (status === 'in_progress') stage.startedAt = new Date().toISOString();
    if (status === 'completed' || status === 'failed') stage.completedAt = new Date().toISOString();
    if (artifactPath) stage.artifactPath = artifactPath;

    state.updatedAt = new Date().toISOString();
    this.saveState(state);
  }

  getContextMarkdown(): string {
    const artifacts = this.loadAllArtifacts();
    if (Object.keys(artifacts).length === 0) return '';

    const parts = ['# Previous Stage Artifacts\n'];
    for (const [stage, content] of Object.entries(artifacts)) {
      parts.push(`## ${stage}\n\n${content}`);
    }
    return parts.join('\n\n---\n\n');
  }

  private getStageIndex(stage: string): number {
    const stageOrder = ['brainstorm', 'prd', 'architect', 'plan', 'develop', 'test', 'security', 'deploy'];
    const idx = stageOrder.indexOf(stage);
    return idx >= 0 ? idx + 1 : 99;
  }
}
