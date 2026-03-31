---
name: domains/web/deploy
version: 1.0.0
abstract: false
extends: base/deploy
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

### Web Deployment Specifics:
- **Static asset optimization**: Configure CDN with proper cache-control headers (immutable for hashed assets, short TTL for HTML)
- **Database migrations**: Zero-downtime migration strategy (backwards-compatible schema changes first)
- **Environment variables**: Use platform secrets management (Vercel env vars, AWS Parameter Store, etc.)
- **SSL/TLS**: Configure HTTPS with auto-renewal (Let's Encrypt or managed cert)
- **Web security headers**: Configure CSP, HSTS, X-Content-Type-Options in web server/CDN
- **Performance monitoring**: Real User Monitoring (RUM) for Core Web Vitals

## output-format

### Web-Specific Additions:
- **CDN Configuration**: Cache rules for each asset type
- **Database Migration Plan**: Zero-downtime migration sequence
- **Performance Budget**: Bundle size limits, Lighthouse score targets

## constraints

- HTTPS must be enforced with HSTS (min-age 31536000)
- Security headers must be configured: CSP, X-Frame-Options, Referrer-Policy
- Static assets must have cache-busting (content hashing in filenames)
- Database migrations must be backwards-compatible for zero-downtime deploys
- Lighthouse production score must be >= 90 for Performance, Accessibility, Best Practices
