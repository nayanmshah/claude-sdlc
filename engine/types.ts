// ─── Skill System ─────────────────────────────────────────────────────────────

export interface SkillFrontmatter {
  name: string;
  version: string;
  abstract?: boolean;
  extends?: string | null;
  mixins?: string[];
  sections: string[];
  override?: string[];
  extend?: string[];
}

export interface Skill {
  frontmatter: SkillFrontmatter;
  /** Section name → raw markdown content */
  sections: Record<string, string>;
  filePath: string;
}

export interface ResolvedSkill {
  name: string;
  /** Merged sections after full MRO resolution */
  sections: Record<string, string>;
  /** Final concatenated prompt ready to send to Claude */
  prompt: string;
  /** The MRO chain that produced this skill, most-specific first */
  mro: string[];
}

// ─── Rules ────────────────────────────────────────────────────────────────────

export interface Rule {
  name: string;
  content: string;
  appliesTo?: string[]; // stage names; if absent, applies to all
  injectInto: string;   // which section to append into (e.g. "constraints")
}

// ─── Workflow ─────────────────────────────────────────────────────────────────

export type StageGate = 'auto' | 'review' | 'conditional';

export interface PipelineStage {
  name: string;
  skill: string;          // e.g. "base/brainstorm" or just "brainstorm"
  gate: StageGate;
  condition?: string;     // JS expression evaluated against artifact context
  rules?: string[];       // rule names to inject
  optional?: boolean;
}

export interface Workflow {
  name: string;
  description: string;
  stages: PipelineStage[];
}

// ─── Project ──────────────────────────────────────────────────────────────────

export interface SkillOverride {
  extends?: string;
  mixins?: string[];
  override?: string[];
  extend?: string[];
  /** Inline section content that overrides/extends the resolved skill */
  sections?: Record<string, string>;
}

export interface ProjectConfig {
  project: string;
  domain: string;
  workflow: string;
  description?: string;
  'skill-overrides'?: Record<string, SkillOverride>;
}

// ─── Pipeline State ───────────────────────────────────────────────────────────

export type StageStatus = 'pending' | 'in_progress' | 'completed' | 'skipped' | 'failed';

export interface StageState {
  name: string;
  status: StageStatus;
  startedAt?: string;
  completedAt?: string;
  artifactPath?: string;
}

export interface PipelineState {
  project: string;
  workflow: string;
  currentStageIndex: number;
  stages: StageState[];
  createdAt: string;
  updatedAt: string;
}

// ─── Artifact ─────────────────────────────────────────────────────────────────

export interface Artifact {
  stage: string;
  content: string;
  createdAt: string;
  metadata?: Record<string, unknown>;
}
