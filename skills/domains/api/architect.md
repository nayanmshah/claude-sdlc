---
name: domains/api/architect
version: 1.0.0
abstract: false
extends: base/architect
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
  - output-format
override:
  - constraints
---

## instructions

### API Architecture Specifics:
- **API style decision**: REST, GraphQL, gRPC, or tRPC — justify based on consumers (web, mobile, third-party, service-to-service)
- **API versioning strategy**: URL versioning (/v1/), header versioning, or none (additive-only)
- **Authentication**: API keys vs OAuth2 client credentials vs mTLS for service-to-service
- **Rate limiting and throttling**: Per-key, per-IP, per-endpoint strategies
- **Pagination**: Cursor-based (recommended for large datasets) vs offset-based
- **Error response format**: Consistent error schema across all endpoints
- **API documentation**: OpenAPI spec first (design before implementation)
- **SDK generation**: Will you generate client SDKs? From OpenAPI spec?
- **Webhook design**: If offering webhooks — delivery guarantees, retry strategy, signature verification

## output-format

### API-Specific Additions:
- **OpenAPI Spec Skeleton**: Key endpoints defined in OpenAPI 3.0 format
- **Error Response Schema**: Standardized error format used across all endpoints
- **Rate Limiting Design**: Limits table by tier/endpoint
- **Versioning Strategy**: How breaking changes will be handled and communicated

## constraints

- OpenAPI spec must be written before implementation (spec-first development)
- All endpoints must return consistent error responses (never HTML errors for API consumers)
- Rate limiting must be implemented on all public endpoints
- API keys and tokens must never appear in response bodies or logs
- Breaking changes require a new API version — never break existing consumers
- All endpoints must be idempotent where semantically appropriate (especially POST/PUT)
