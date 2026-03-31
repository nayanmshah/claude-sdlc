---
name: domains/web/brainstorm
version: 1.0.0
abstract: false
extends: base/brainstorm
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

### Web-Specific Considerations:
- Evaluate frontend rendering strategies: CSR (React/Vue/Svelte), SSR (Next.js/Nuxt), SSG, or hybrid
- Consider SEO requirements — does this product need organic discovery?
- Evaluate PWA vs native mobile as a follow-on
- Assess real-time requirements (WebSockets, SSE, polling)
- Consider accessibility (WCAG 2.1 AA minimum)
- Evaluate auth options: sessions, JWT, OAuth2/OIDC, SSO

## output-format

### Web-Specific Additions:
- **Tech Stack Recommendation Table**: Frontend framework | Backend framework | Database | Hosting | CDN
- **Browser Support Matrix**: Which browsers and versions are required
- **SEO Assessment**: Does this product need SEO? If yes, implications for rendering strategy

## constraints

- Solutions must support modern browsers (latest 2 versions of Chrome, Firefox, Safari, Edge)
- Must consider mobile-first responsive design
- HTTPS everywhere — no HTTP endpoints in production
- Consider Core Web Vitals (LCP < 2.5s, FID < 100ms, CLS < 0.1) for user-facing pages
- Frontend bundle size must be justified — no kitchen-sink framework choices
- Accessibility is non-negotiable for public-facing applications (WCAG 2.1 AA)
