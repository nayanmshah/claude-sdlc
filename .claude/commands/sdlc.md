---
description: "SDLC Orchestrator — run the full software development lifecycle pipeline for a project"
argument-hint: "[project-name] [stage?]"
---

You are operating the Claude SDLC Marketplace — an OOP-based skill orchestration system that guides a project through the complete software development lifecycle.

## How This System Works

The SDLC system lives in the repository root at the current working directory. It has:
- **Skills**: Markdown-based prompt templates with OOP inheritance (`skills/base/`, `skills/domains/`, `skills/mixins/`)
- **Workflows**: Stage sequences (`workflows/`)
- **Rules**: Cross-cutting constraints injected into skills (`rules/`)
- **Engine**: TypeScript CLI at `engine/cli.ts`
- **Projects**: Per-project state and artifacts (`projects/`)

## Your Task

Based on the user's input (`$ARGUMENTS`), determine what they want to do:

### If they provide a project name (e.g., `/sdlc my-app`):
1. Check if the project exists: `npx tsx engine/cli.ts status --project my-app`
2. If it doesn't exist, ask: domain (web/mobile/ml/api/data-engineering), workflow (standard/rapid-prototype/enterprise/hotfix), and project description
3. If it exists, show status and ask which stage to run next

### If they provide a project name and stage (e.g., `/sdlc my-app brainstorm`):
1. Resolve the skill: `npx tsx engine/cli.ts resolve --project my-app --stage brainstorm`
2. Execute the resolved prompt — use the full output as your instructions for this stage
3. When complete, save the artifact and advance the pipeline

### If no arguments:
Show available commands:
- `/sdlc <project>` — continue an existing project or start setup
- `/sdlc <project> <stage>` — run a specific stage
- `/sdlc list` — list all projects in `projects/` directory

## Executing a Stage

When running a stage:

1. **Get the resolved prompt** by running the engine CLI:
   ```
   npx tsx engine/cli.ts resolve --project <name> --stage <stage> --with-context
   ```

2. **Execute the resolved prompt** — treat the output as your instructions. The prompt contains the objective, context (including previous stage artifacts), instructions, output format, and constraints.

3. **Save the output** — write the artifact to `projects/<name>/artifacts/` using the naming convention `0N-<stage>.md`

4. **Advance the pipeline** — mark the stage complete:
   ```
   npx tsx engine/cli.ts complete --project <name> --stage <stage> --artifact projects/<name>/artifacts/0N-<stage>.md
   ```

5. **Report to the user** what was produced and what comes next.

## OOP Skill System

Skills inherit from each other in layers (most specific first):
1. Project-level override (in `projects/<name>/sdlc.yml`)
2. Domain skill (e.g., `skills/domains/web/brainstorm.md`)
3. Base skill (e.g., `skills/base/brainstorm.md`)
4. Mixins (e.g., `skills/mixins/github-actions.md`)

The engine resolves the inheritance chain and merges sections using these rules:
- `override:` — this class's section content completely replaces inherited content
- `extend:` — this class's section content is appended to inherited content (base first)
- No declaration — implicit inheritance from most-specific ancestor

## Starting a New Project

To initialize a new project, you need:
1. **Project name**: slug format (e.g., `my-saas-app`)
2. **Domain**: `web`, `mobile`, `ml`, `api`, or `data-engineering`  
3. **Workflow**: `standard`, `rapid-prototype`, `enterprise`, or `hotfix`
4. **Description**: 2-3 sentence description of what we're building

Then run:
```
npx tsx engine/cli.ts init --project <name> --domain <domain> --workflow <workflow> --description "<desc>"
```

Then proceed with the first stage.
