# Claude SDLC Marketplace

An OOP-based skill orchestration system that runs projects through a complete software development lifecycle: **Brainstorm → PRD → Architect → Plan → Develop → Test → Security → Deploy**.

## Quick Start

```bash
npm install

# Initialize a new project
npx tsx engine/cli.ts init --project my-app --domain web --workflow standard

# Check pipeline status
npx tsx engine/cli.ts status --project my-app

# Resolve a stage's prompt (inspect what Claude will receive)
npx tsx engine/cli.ts resolve --project my-app --stage brainstorm

# Run a stage via the Claude Code slash command
/sdlc my-app brainstorm
```

## Project Structure

```
claude-sdlc/
├── .claude/commands/sdlc.md     # Entry point slash command
├── engine/                       # TypeScript orchestration engine
├── skills/
│   ├── base/                     # Abstract base skills (8 SDLC stages)
│   ├── domains/                  # Domain-specific extensions (web, ml, api, mobile)
│   └── mixins/                   # Injectable concerns (AWS, Docker, GitHub Actions, compliance)
├── workflows/                    # Pipeline stage configurations
├── rules/                        # Cross-cutting constraints injected into skills
└── projects/                     # Per-project state and artifacts
```

## OOP Skill Inheritance

Skills are markdown files with YAML frontmatter. Inheritance works at the **section level**:

```yaml
---
name: domains/web/brainstorm
extends: base/brainstorm      # inherit from base
mixins: [mixins/github-actions]
extend:                        # append to parent's sections
  - instructions
  - output-format
override:                      # replace parent's sections entirely
  - constraints
---
```

**Resolution Order (MRO)**: project override → domain → base → mixins  
**Section Rules**: `override` wins entirely · `extend` accumulates base-first · implicit = most specific

## Workflows

| Workflow | Stages | Use For |
|---|---|---|
| `standard` | All 8 stages, review gates | Production projects |
| `rapid-prototype` | Brainstorm → Plan → Develop → Deploy | MVPs and prototypes |
| `enterprise` | All 8 stages + compliance | SOC 2 / regulated environments |
| `hotfix` | Develop → Test → Deploy | Production emergency fixes |

## Adding a New Domain

1. Create `skills/domains/<domain>/` directory
2. Add skill files that `extends: base/<stage>` and override/extend sections as needed
3. Reference the domain in your project's `sdlc.yml`

## Adding a New Mixin

1. Create `skills/mixins/<name>.md`
2. Use sections: `mixin-instructions`, `output-format`, `constraints`
3. Mark sections with `extend:` to accumulate rather than replace
4. Add the mixin name to any skill's `mixins:` array or a project's `skill-overrides`

## CLI Reference

```
sdlc init      --project <n> --domain <d> --workflow <w>   Initialize project
sdlc status    --project <n>                                Show pipeline state  
sdlc resolve   --project <n> --stage <s> [--with-context]  Print resolved prompt
sdlc next      --project <n>                                Run next pending stage
sdlc complete  --project <n> --stage <s> --artifact <f>    Mark stage complete
sdlc list-skills                                            Show all registered skills
```
