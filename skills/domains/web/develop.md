---
name: domains/web/develop
version: 1.0.0
abstract: false
extends: base/develop
mixins: []
sections:
  - objective
  - context
  - inputs
  - instructions
  - output-format
  - constraints
extend:
  - instructions
  - constraints
---

## instructions

### Web Development Standards:
- **TypeScript first**: Use TypeScript for all new code. No `any` types without comment justification.
- **Component design**: Components must be composable, testable, and single-responsibility
- **API client**: Use typed API clients (generated from OpenAPI spec or tRPC)
- **Error boundaries**: React error boundaries around every major page section
- **Loading states**: Every async operation must have a loading and error state in the UI
- **Form handling**: Use a form library (React Hook Form, Formik) — no raw uncontrolled forms for complex forms
- **Environment config**: Use .env files with validation (zod schema for env vars)

## constraints

### Web-Specific Constraints:
- No `any` type in TypeScript without explicit `// eslint-disable` comment with justification
- All API calls must handle loading, success, and error states in the UI
- Images must have alt attributes
- Interactive elements must be keyboard-navigable
- No inline styles — use CSS modules, Tailwind, or styled-components consistently
