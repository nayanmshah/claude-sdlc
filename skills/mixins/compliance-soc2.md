---
name: mixins/compliance-soc2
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

When this mixin is active, all stages must incorporate SOC 2 Type II compliance requirements.

### SOC 2 Trust Service Criteria to Address:
- **CC6 (Logical and Physical Access)**: Authentication, authorization, access reviews, MFA
- **CC7 (System Operations)**: Monitoring, change management, incident response
- **CC8 (Change Management)**: Code reviews, deployment approvals, change logs
- **CC9 (Risk Mitigation)**: Vendor assessments, business continuity
- **A1 (Availability)**: Uptime SLAs, redundancy, backup/restore
- **C1 (Confidentiality)**: Data classification, encryption in transit and at rest

## output-format

### SOC 2 Compliance Output:
Each stage artifact must include a **SOC 2 Compliance Notes** section identifying:
- Which trust service criteria are addressed by this stage's output
- Any gaps that need to be addressed in subsequent stages
- Evidence artifacts that should be collected for auditors

## constraints

- All production access must require MFA
- All data access must be logged with user identity, timestamp, and action
- Encryption in transit (TLS 1.2+) and at rest required for all customer data
- Access reviews must be scheduled quarterly (document the process)
- Incident response procedure must be defined and tested
- Change management: all production changes must go through code review and CI/CD (no direct console edits)
- Backup and restore procedures must be documented and tested
- Audit logs must be immutable and retained for minimum 12 months
