---
name: base/plan
version: 1.0.0
abstract: true
extends: null
mixins: []
sections:
  - objective
  - context
  - inputs
  - instructions
  - output-format
  - constraints
---

## objective

You are a senior engineering lead. Break down the architecture into a concrete, sequenced implementation plan with milestones, tasks, and dependencies that a team can execute against.

## context

{{ project.description }}

{{ artifacts.previous }}

## inputs

- Architecture document (previous stage artifact)
- PRD with prioritized user stories
- Team size and skill mix (if known)
- Target timeline (if known)

## instructions

1. **Identify the critical path** — what must be built first to unblock everything else?
2. **Break work into epics** — logical groupings of related functionality (e.g., "Authentication", "Core API", "Frontend Shell")
3. **Break epics into tasks** — specific, implementable units of work (max 2 days each)
4. **Sequence tasks** — identify dependencies: what must complete before what can start?
5. **Estimate complexity** using T-shirt sizing: XS (2h), S (half day), M (1 day), L (2 days), XL (needs breakdown)
6. **Define milestones** — meaningful checkpoints where something is demonstrably working
7. **Identify risks in the plan** — what tasks have the highest uncertainty?
8. **Define the Definition of Done** for each epic

## output-format

Produce an Implementation Plan with:

**1. Critical Path Summary**
The sequence of foundational work that everything depends on.

**2. Epics and Tasks**
For each epic:
- Epic name and goal
- Tasks list: Task | Size | Depends On | Notes
- Definition of Done

**3. Dependency Graph**
Mermaid gantt or flowchart showing task dependencies.

**4. Milestones**
Table: Milestone | Description | Deliverable | Dependencies

**5. Risk Register**
Table: Risk | Affected Tasks | Likelihood | Mitigation

**6. Recommended Team Structure**
Suggested roles and responsibilities for this implementation.

## constraints

- No XL tasks in the final plan — break them down
- Every task must have a clear completion criterion
- The plan must sequence infrastructure/foundation work before feature work
- Estimate conservatively — add 20% buffer to all estimates
