import { readFileSync, existsSync } from 'fs';
import { join } from 'path';
import yaml from 'js-yaml';
import type { Workflow, PipelineStage, PipelineState, StageState } from './types.js';

export class WorkflowEngine {
  private workflowsRoot: string;
  private cache = new Map<string, Workflow>();

  constructor(workflowsRoot: string) {
    this.workflowsRoot = workflowsRoot;
  }

  load(workflowName: string): Workflow {
    if (this.cache.has(workflowName)) return this.cache.get(workflowName)!;

    const filePath = join(this.workflowsRoot, `${workflowName}.yml`);
    if (!existsSync(filePath)) {
      throw new Error(`Workflow not found: ${workflowName}`);
    }

    const raw = readFileSync(filePath, 'utf-8');
    const workflow = yaml.load(raw) as Workflow;
    this.cache.set(workflowName, workflow);
    return workflow;
  }

  initState(projectName: string, workflow: Workflow): PipelineState {
    return {
      project: projectName,
      workflow: workflow.name,
      currentStageIndex: 0,
      stages: workflow.stages.map(s => ({
        name: s.name,
        status: 'pending' as const,
      })),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  getCurrentStage(state: PipelineState, workflow: Workflow): PipelineStage | null {
    const idx = state.currentStageIndex;
    if (idx >= workflow.stages.length) return null;
    return workflow.stages[idx];
  }

  canAutoAdvance(stage: PipelineStage): boolean {
    return stage.gate === 'auto';
  }

  advance(state: PipelineState, workflow: Workflow): PipelineState {
    const nextIdx = state.currentStageIndex + 1;
    const updated = {
      ...state,
      currentStageIndex: nextIdx,
      updatedAt: new Date().toISOString(),
    };

    // Mark next stage as in_progress if auto
    if (nextIdx < workflow.stages.length) {
      const nextStage = workflow.stages[nextIdx];
      if (nextStage.gate === 'auto') {
        updated.stages[nextIdx] = { ...updated.stages[nextIdx], status: 'in_progress' };
      }
    }

    return updated;
  }

  isComplete(state: PipelineState, workflow: Workflow): boolean {
    return state.currentStageIndex >= workflow.stages.length;
  }

  getStageByName(workflow: Workflow, stageName: string): PipelineStage | undefined {
    return workflow.stages.find(s => s.name === stageName);
  }
}
