---
name: compliance-gdpr
injectInto: constraints
---

### GDPR Compliance Requirements

**Lawful Basis**
- Every data collection point must have a documented lawful basis (consent, contract, legal obligation, legitimate interest)
- Consent must be freely given, specific, informed, and unambiguous — pre-ticked boxes are invalid

**Data Minimization**
- Only collect data that is necessary for the specified purpose
- Define retention periods for all data categories — implement automated deletion

**Data Subject Rights**
- Right to access: API endpoint to export all user data within 30 days
- Right to erasure: capability to delete all user data (with documented exceptions)
- Right to portability: export user data in machine-readable format (JSON/CSV)
- Right to rectification: users can correct their personal data

**Privacy by Design**
- Privacy impact assessment required for new features processing sensitive data
- Pseudonymization or anonymization where possible
- Data Processing Records (Article 30) must be maintained

**Breach Notification**
- Breach detection mechanism must be implemented
- 72-hour notification to supervisory authority for qualifying breaches
- User notification for high-risk breaches without undue delay

**Technical Measures**
- Encryption in transit and at rest for personal data
- Access controls limiting who can access personal data
- Anonymization/pseudonymization of personal data in non-production environments
