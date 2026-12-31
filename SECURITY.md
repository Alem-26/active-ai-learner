# Security Policy

## Scope
`Active AI Learner` is a client-side static web application intended for hosting on GitHub Pages without backend services.

## Security Controls
- **No secrets or telemetry:** no API keys, cookies, analytics scripts, or external network requests (`connect-src 'none'`).
- **XSS prevention:** no `innerHTML`; DOM updates use `textContent`, `replaceChildren`, and `document.createElement`.
- **Content Security Policy:** `index.html` enforces a strict `CSP` restricting scripts, styles, framing, and form actions.
- **Storage validation:** `localStorage` reads are wrapped in `try/catch` and sanitized against strict bounds and schemas.
- **Export hygiene:** Markdown exports strip control/markup characters (`<>` and backticks) from user fields.

## Reporting a Vulnerability
Do not open a public issue with exploit details or sensitive data. Report vulnerabilities privately via GitHub Security Advisories for this repository with reproduction steps and affected version (`v0.1.0`).
