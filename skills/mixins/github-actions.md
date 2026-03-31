---
name: mixins/github-actions
version: 1.0.0
abstract: false
extends: null
mixins: []
sections:
  - mixin-instructions
  - output-format
  - constraints
extend:
  - output-format
  - constraints
---

## mixin-instructions

When this mixin is active, all CI/CD pipeline output must use GitHub Actions format.

### GitHub Actions Standards:
- Use `.github/workflows/` directory structure
- Separate workflows for: CI (test on PR), CD (deploy on merge to main), and release (on tag)
- Use `actions/checkout@v4`, `actions/setup-node@v4` (or language-appropriate), `actions/cache@v4`
- Pin all third-party actions to a commit SHA (not just a tag) for security
- Use GitHub Environments for staging and production with required reviewers
- Use `GITHUB_TOKEN` for repository operations — never store PATs as secrets when not needed
- Use matrix builds for testing across multiple versions/platforms

## output-format

### GitHub Actions Output:
All CI/CD pipeline code must be in GitHub Actions YAML format with:
- Separate workflow files for CI, CD, and release
- Example `.github/workflows/ci.yml`, `.github/workflows/cd.yml`

## constraints

- Third-party actions must be pinned to a commit SHA (e.g. `uses: actions/checkout@abc1234`)
- Secrets must be stored in GitHub Secrets, not hardcoded
- Workflows must not have `continue-on-error: true` on security or test steps
- Use `permissions:` block to grant minimum required permissions to GITHUB_TOKEN
