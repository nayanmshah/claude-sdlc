---
name: domains/web/architect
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

### Web Architecture Specifics:
- **Frontend architecture**: Component hierarchy, state management (Redux, Zustand, Jotai, React Query), routing
- **API design**: REST vs GraphQL vs tRPC — justify based on client requirements
- **Authentication flow**: Design the complete auth flow (login, session/token management, refresh, logout)
- **CDN and static asset strategy**: What's served from CDN vs origin?
- **Web security headers**: CSP, HSTS, X-Frame-Options, Referrer-Policy
- **Database access patterns**: ORM vs query builder vs raw SQL — pick and justify
- **Background jobs**: Queue-based processing for long-running work (email, file processing)

## output-format

### Web-Specific Additions:
- **Frontend Component Architecture**: Top-level component tree diagram
- **State Management Design**: What lives in global state vs local vs server state
- **Authentication Sequence Diagram**: Mermaid sequence diagram of the auth flow
- **Web Security Headers Configuration**: Exact header values for production

## constraints

- REST APIs must follow RESTful conventions (proper HTTP verbs, status codes, resource naming)
- Authentication must use industry-standard protocols (OAuth2/OIDC, JWT with proper expiry)
- Session tokens must be httpOnly, Secure, SameSite=Strict cookies OR Bearer tokens — never localStorage for sensitive tokens
- Database connections must use connection pooling
- Frontend must implement code splitting for routes
- All forms must implement CSRF protection
