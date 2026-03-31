---
name: code-style
injectInto: constraints
appliesTo:
  - develop
---

### Code Style Standards

- **TypeScript**: Strict mode enabled. No `any` without `// eslint-disable` justification comment.
- **Naming**: camelCase for variables/functions, PascalCase for types/classes, SCREAMING_SNAKE_CASE for constants
- **Functions**: Maximum 50 lines. Single responsibility. Descriptive verb-noun names (`getUserById`, `validateEmail`).
- **Error handling**: All async functions must handle errors. No `.catch(console.log)` in production code.
- **Comments**: Only comment WHY, not WHAT. Code should be self-documenting.
- **Imports**: Group imports: stdlib → third-party → internal. No circular imports.
- **File organization**: One primary export per file. File name matches the primary export.
- **No magic numbers**: Named constants for all non-obvious numeric/string values.
