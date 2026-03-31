---
name: mixins/docker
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

When this mixin is active, all deployment and infrastructure output must include Docker/container configurations.

### Docker Standards:
- Multi-stage Dockerfiles: separate build and runtime stages
- Use minimal base images: `node:20-alpine`, `python:3.11-slim`, `distroless` where possible
- Run as non-root user: create and use a dedicated app user
- Copy only necessary files: use `.dockerignore` aggressively
- Pin base image versions (include digest for production)
- Layer ordering: dependencies before source code for cache efficiency
- Health check instruction in Dockerfile
- `docker-compose.yml` for local development, separate production compose for reference

## output-format

### Docker Output:
- Production `Dockerfile` (multi-stage)
- `.dockerignore` file
- `docker-compose.yml` for local development
- Docker image build and push commands for CI

## constraints

- Never run container processes as root
- No secrets in Dockerfile (no ENV with passwords, no COPY of .env files)
- Base image must be pinned to a specific version tag (not `latest`)
- Dockerfile must include HEALTHCHECK instruction
- Production image must not include dev dependencies or build tools in final stage
