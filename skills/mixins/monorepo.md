---
name: mixins/monorepo
version: 1.0.0
abstract: false
extends: null
mixins: []
sections:
  - mixin-instructions
  - output-format
  - constraints
extend:
  - instructions
  - output-format
  - constraints
---

## mixin-instructions

When this mixin is active, the project is structured as a monorepo. All architecture, planning, and development output must account for monorepo structure and tooling.

### Monorepo Standards:
- Use Turborepo (Node.js) or Nx (polyglot) for task orchestration and caching
- Shared packages in `packages/` directory, applications in `apps/` directory
- Shared TypeScript config, ESLint config, and Prettier config at root
- Workspace-aware dependency management (pnpm workspaces preferred)
- Each package has its own `package.json` with explicit dependencies
- Remote caching for CI (Turborepo Remote Cache or Nx Cloud)
- Affected-only CI: only build/test packages changed in a PR

## output-format

### Monorepo Output:
- `turbo.json` or `nx.json` configuration
- Root `package.json` with workspace configuration
- Package dependency graph diagram
- CI configuration using affected-only strategy

## constraints

- Packages must declare explicit dependencies — no relying on hoisted node_modules
- Shared types/utilities must live in dedicated packages, not duplicated across apps
- CI must only run tasks for affected packages (not the entire monorepo on every PR)
- Each package must be independently buildable and testable
- Circular dependencies between packages are forbidden
