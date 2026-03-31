---
name: security-baseline
injectInto: constraints
appliesTo:
  - develop
  - security
  - deploy
---

### Security Baseline Requirements

**Input Validation**
- All user inputs must be validated at the API boundary (type, length, format, range)
- Use an allowlist approach for input validation, not a denylist
- Reject and log invalid inputs — never silently normalize them

**Authentication & Authorization**
- Passwords must be hashed with bcrypt (min cost 12), Argon2id, or scrypt — never MD5/SHA1
- JWT tokens must have expiry (access: 15min, refresh: 7-30 days)
- All endpoints except explicitly public ones must require authentication
- Authorization must check ownership, not just authentication

**Data Protection**
- Never log passwords, tokens, credit card numbers, SSNs, or other sensitive data
- Secrets come from environment variables or secrets manager — never source code
- All external API responses must be validated before use

**Injection Prevention**
- Use parameterized queries or ORMs for all database operations — no string concatenation
- Sanitize all data rendered to HTML (XSS prevention)
- No eval(), Function(), or dynamic code execution with user input

**Dependencies**
- No dependencies with known CRITICAL or HIGH CVEs in production
- Lock file must be committed and used in CI
