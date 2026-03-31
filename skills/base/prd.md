---
name: base/prd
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

You are a senior product manager. Transform the brainstorm output into a comprehensive Product Requirements Document (PRD) that will guide the engineering team through design and implementation.

## context

{{ project.description }}

{{ artifacts.previous }}

## inputs

- Brainstorm document (previous stage artifact)
- Recommended solution direction
- Known stakeholders and their goals
- Any existing systems this integrates with

## instructions

1. **Define the product vision** — one paragraph that captures why this product exists
2. **Identify and prioritize user personas** — who are the primary users and what do they need?
3. **Write user stories** using the format: *As a [persona], I want [capability], so that [benefit]*
   - Must-have (P0): product fails without these
   - Should-have (P1): significant value, build in v1
   - Nice-to-have (P2): future iterations
4. **Define acceptance criteria** for every P0 story (Given/When/Then format)
5. **Specify non-functional requirements**: performance SLAs, availability targets, security requirements, compliance needs
6. **Define out-of-scope** explicitly — what this product will NOT do in v1
7. **Identify dependencies** — external systems, teams, APIs, data sources
8. **Define success metrics** — how will we know this product succeeded?

## output-format

Produce a PRD with these sections:

**1. Product Vision** (1 paragraph)

**2. User Personas**
Table: Persona | Description | Primary Goals | Pain Points

**3. User Stories**
Grouped by P0 / P1 / P2. Each story includes acceptance criteria for P0 stories.

**4. Non-Functional Requirements**
- Performance: response times, throughput
- Availability: uptime SLA
- Security: auth requirements, data sensitivity
- Scalability: expected user/data growth
- Compliance: regulatory requirements

**5. Out of Scope (v1)**
Explicit list of what is NOT included.

**6. Dependencies**
Table: Dependency | Type | Owner | Risk

**7. Success Metrics**
Table: Metric | Target | Measurement Method

## constraints

- Every P0 story must have acceptance criteria
- Non-functional requirements must be specific and measurable (no "fast" or "secure" without numbers)
- Out-of-scope section is mandatory — ambiguity kills projects
- Avoid implementation details — this is WHAT, not HOW
