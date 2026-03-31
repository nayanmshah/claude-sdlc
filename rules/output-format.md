---
name: output-format
injectInto: constraints
appliesTo:
  - brainstorm
  - prd
  - architect
  - plan
  - test
  - security
  - deploy
---

### Output Format Standards

- Use clean Markdown with proper heading hierarchy (H1 for document title, H2 for sections, H3 for subsections)
- All tables must have header rows and aligned columns
- All code blocks must specify a language identifier (```typescript, ```yaml, ```sql, etc.)
- Mermaid diagrams must use valid syntax that renders correctly in GitHub
- Every artifact must begin with a one-paragraph executive summary
- Every artifact must end with a "Next Steps" section listing the top 3 actions for the next stage
