# Claude SDLC Marketplace

An OOP-based skill orchestration system for Claude Code that guides any software project through a complete development lifecycle — **Brainstorm → PRD → Architect → Plan → Develop → Test → Security → Deploy**.

Skills inherit from each other like classes. Domain extensions override base behavior. Mixins inject cross-cutting concerns. The engine resolves the inheritance chain and builds the final prompt automatically.

---

## How It Works

```
/sdlc my-app brainstorm
```

The engine resolves an inheritance chain for your project's domain and context:

```
projects/my-app (skill-override)
  → domains/web/brainstorm      ← extends base, overrides constraints, extends instructions
    → base/brainstorm           ← abstract base skill
      + mixins/github-actions   ← injected cross-cutting concern
```

Each layer only redefines what it needs. Everything else flows up the chain.

---

## Quick Start

```bash
npm install

# Initialize a project
npx tsx engine/cli.ts init \
  --project my-app \
  --domain web \
  --workflow standard \
  --description "A task management SaaS for engineering teams"

# Check pipeline status
npx tsx engine/cli.ts status --project my-app

# Run a stage via Claude Code
/sdlc my-app brainstorm
```

---

## SDLC Pipeline

| Stage | Role | Output |
|---|---|---|
| **Brainstorm** | Explore solution space, compare approaches | Brainstorm doc with recommended direction |
| **PRD** | Define requirements, user stories, acceptance criteria | Product Requirements Document |
| **Architect** | Design system topology, tech stack, data model | Architecture document with Mermaid diagrams |
| **Plan** | Break work into sequenced tasks and milestones | Implementation plan with dependency graph |
| **Develop** | Write production-quality implementation | Code + unit tests |
| **Test** | Validate against acceptance criteria | Test suite + coverage report |
| **Security** | OWASP Top 10 review, dependency audit | Security report with remediation code |
| **Deploy** | CI/CD pipeline, IaC, runbook | Deployment artifacts + operations runbook |

---

## Skill Inheritance (OOP Model)

Skills are Markdown files with YAML frontmatter. Inheritance operates at the **section level**.

```yaml
# skills/domains/web/brainstorm.md
---
name: domains/web/brainstorm
extends: base/brainstorm
mixins: [mixins/github-actions]
extend:
  - instructions      # append to parent's instructions
  - output-format     # append to parent's output-format
override:
  - constraints       # completely replace parent's constraints
---

## instructions
### Web-Specific Additions:
- Evaluate SSR vs CSR vs SSG...

## constraints
- Must support modern browsers (last 2 versions)
- HTTPS everywhere...
```

**Section merge rules:**

| Declaration | Behavior |
|---|---|
| `override: [section]` | Most-specific class wins entirely — parent content discarded |
| `extend: [section]` | All classes accumulate — base content first, then extensions |
| *(none)* | Implicit inheritance — most-specific ancestor's content used |

**Resolution Order (MRO):** project override → domain → base → mixins

---

## Project Configuration

Each project has a `projects/<name>/sdlc.yml` that selects a domain, workflow, and optionally overrides any skill:

```yaml
project: my-app
domain: web
workflow: standard

skill-overrides:
  deploy:
    extends: domains/web/deploy
    mixins:
      - mixins/github-actions
      - mixins/docker
      - mixins/aws
    override:
      - constraints
    sections:
      constraints: |
        - Deploy to AWS ECS Fargate
        - Multi-region: us-east-1 + eu-west-1
        - 99.9% availability SLA
```

---

## Workflows

| Workflow | Stages | Use For |
|---|---|---|
| `standard` | All 8 stages, review gates | Production projects |
| `rapid-prototype` | Brainstorm → Plan → Develop → Deploy | MVPs, prototypes |
| `enterprise` | All 8 + SOC 2 compliance rules | Regulated environments |
| `hotfix` | Develop → Test → Deploy | Production emergency fixes |

---

## Directory Structure

```
claude-sdlc/
├── .claude/
│   └── commands/sdlc.md        # Slash command entry point (Claude Code)
│
├── engine/                      # TypeScript orchestration engine
│   ├── types.ts                 # Core interfaces
│   ├── skill-registry.ts        # Scans and indexes all skill files
│   ├── skill-resolver.ts        # MRO inheritance resolution
│   ├── artifact-store.ts        # Stage output persistence
│   ├── workflow-engine.ts       # Pipeline stage management
│   ├── rule-loader.ts           # Cross-cutting rule injection
│   ├── orchestrator.ts          # Ties all subsystems together
│   └── cli.ts                   # Commander CLI
│
├── skills/
│   ├── base/                    # Abstract base skills (8 SDLC stages)
│   ├── domains/                 # Domain extensions
│   │   ├── web/                 # Web app skills
│   │   ├── ml/                  # ML/AI project skills
│   │   ├── api/                 # API product skills
│   │   └── mobile/              # Mobile app skills
│   └── mixins/                  # Injectable cross-cutting concerns
│       ├── github-actions.md
│       ├── docker.md
│       ├── aws.md
│       ├── compliance-soc2.md
│       └── monorepo.md
│
├── workflows/                   # Pipeline stage configurations
│   ├── standard.yml
│   ├── rapid-prototype.yml
│   ├── enterprise.yml
│   └── hotfix.yml
│
├── rules/                       # Constraints injected into skills
│   ├── code-style.md
│   ├── security-baseline.md
│   ├── output-format.md
│   └── compliance/
│       ├── hipaa.md
│       └── gdpr.md
│
└── projects/                    # Per-project state and artifacts
    └── example/
        └── sdlc.yml             # Example project config
```

---

## CLI Reference

```bash
# Initialize a new project
npx tsx engine/cli.ts init --project <name> --domain <domain> --workflow <workflow>

# Show pipeline status
npx tsx engine/cli.ts status --project <name>

# Resolve and print a stage's prompt (for inspection)
npx tsx engine/cli.ts resolve --project <name> --stage <stage>

# Resolve with previous artifact context injected
npx tsx engine/cli.ts resolve --project <name> --stage <stage> --with-context

# Run the next pending stage
npx tsx engine/cli.ts next --project <name>

# Mark a stage complete and save its artifact
npx tsx engine/cli.ts complete --project <name> --stage <stage> --artifact <file>

# List all registered skills
npx tsx engine/cli.ts list-skills
```

---

## Extending the System

**Add a new domain:**
1. Create `skills/domains/<domain>/` directory
2. Add skill files with `extends: base/<stage>`
3. Override or extend sections as needed
4. Reference `domain: <domain>` in your project's `sdlc.yml`

**Add a new mixin:**
1. Create `skills/mixins/<name>.md`
2. Use sections: `mixin-instructions`, `output-format`, `constraints`
3. Mark sections with `extend:` to accumulate rather than replace
4. Add to any skill's `mixins:` array or a project's `skill-overrides`

**Add a new workflow:**
1. Create `workflows/<name>.yml`
2. Define stages with skill references, gate types (`auto`/`review`), and rules
3. Reference in a project's `sdlc.yml` via `workflow: <name>`

---

## Design Principles

- **Claude's native `.claude/` structure is untouched** — we add a single entry point, nothing else
- **Inheritance resolves at prompt-build time** — Claude receives a fully merged prompt, not a chain to reason about
- **Sections are the unit of inheritance** — `override` replaces, `extend` accumulates, implicit inherits
- **Project config is the top of the MRO** — projects always win over domain, domain over base
- **Artifacts flow forward** — each stage's output is injected as context into subsequent stages
