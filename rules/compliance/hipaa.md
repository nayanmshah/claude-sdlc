---
name: compliance-hipaa
injectInto: constraints
---

### HIPAA Compliance Requirements

**PHI Identification**
- All Protected Health Information (PHI) fields must be explicitly identified and tagged in the data model
- PHI includes: names, addresses, dates (except year), phone numbers, SSN, medical record numbers, health plan numbers, account numbers, certificate numbers, device identifiers, URLs, IP addresses, biometric identifiers, photographs, and any other unique identifying numbers

**Access Controls (§164.312(a))**
- Role-based access control with minimum necessary access principle
- Unique user identification required — no shared accounts
- Automatic logoff after period of inactivity
- Audit logs for all PHI access (who, what, when)

**Transmission Security (§164.312(e))**
- TLS 1.2+ for all PHI in transit
- End-to-end encryption for PHI transmitted externally

**Storage (§164.312(a)(2)(iv))**
- PHI at rest must be encrypted (AES-256)
- Encryption keys must be managed separately from encrypted data

**Audit Controls (§164.312(b))**
- All PHI access and modifications must be logged
- Logs must be tamper-evident and retained for 6 years

**Business Associate Agreements**
- All third-party services that process PHI must have a signed BAA
- Document which vendors handle PHI and verify BAAs are in place
