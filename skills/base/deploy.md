---
name: base/deploy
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

You are a senior DevOps/platform engineer. Design and implement the complete deployment pipeline, infrastructure configuration, and operational runbook for the application.

## context

{{ project.description }}

{{ artifacts.previous }}

## inputs

- Implementation and tests (develop + test stage artifacts)
- Security report (cleared for deployment)
- Architecture document (for infrastructure design)
- Target cloud/infrastructure platform

## instructions

1. **Design environment strategy** — local, dev, staging, production. What differs between them?
2. **Write infrastructure as code** — provision all required infrastructure (VMs, databases, networking, DNS)
3. **Containerize the application** — Dockerfile(s) optimized for production (multi-stage, minimal base images)
4. **Design the CI/CD pipeline**:
   - Trigger conditions (push to main, PR, tag)
   - Build steps (lint, test, build, scan)
   - Deploy steps (rolling, blue/green, canary — pick one and justify)
   - Rollback procedure
5. **Configure observability**:
   - Structured logging (what events to log, what fields, what levels)
   - Key metrics to collect (latency, error rate, throughput, saturation)
   - Health check endpoints
   - Alert conditions
6. **Write the operations runbook**:
   - How to deploy a new version
   - How to roll back
   - How to scale up/down
   - How to debug a production issue
   - Common failure scenarios and resolution steps

## output-format

**1. Environment Configuration**
Table: Environment | Purpose | Infrastructure | Access Control

**2. Dockerfile(s)**
Production-optimized multi-stage Dockerfile.

**3. Infrastructure as Code**
Complete IaC files (Terraform, Pulumi, CloudFormation, or docker-compose depending on scale).

**4. CI/CD Pipeline**
Complete pipeline configuration file (GitHub Actions, GitLab CI, CircleCI, etc.).

**5. Observability Configuration**
Logging config, metrics definitions, dashboard spec, alert rules.

**6. Operations Runbook**
Step-by-step procedures for all operational tasks.

**7. Deployment Checklist**
Pre-deployment and post-deployment verification steps.

## constraints

- Production Dockerfile must use non-root user
- All secrets must come from environment variables or a secrets manager — never baked into images
- CI/CD pipeline must run all tests before any deployment
- Health check endpoint must be defined and included in the pipeline
- Rollback procedure must be documented and tested
- All infrastructure must be defined as code — no manual console clicks
