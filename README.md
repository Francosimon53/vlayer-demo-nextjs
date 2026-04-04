# vlayer Demo — Intentionally Vulnerable Healthcare App

A Next.js app with **intentional HIPAA violations** designed to showcase [vlayer](https://github.com/Francosimon53/verification-layer) scanning capabilities.

> **DO NOT deploy this app or use any of this code in production.**

## Quick Start

```bash
# Clone and scan
git clone https://github.com/Francosimon53/vlayer-demo-nextjs.git
cd vlayer-demo-nextjs
npx vlayer scan ./src
```

## What vlayer will find

| Category | Examples | Severity |
|----------|----------|----------|
| **PHI Exposure** | Hardcoded SSN, MRN, DOB, diagnosis codes, PHI in logs/URLs/cookies | Critical |
| **Weak Cryptography** | MD5, SHA1, DES, disabled SSL/TLS | Critical/High |
| **Hardcoded Credentials** | Passwords, API keys, AWS keys, Stripe keys, connection strings | Critical |
| **SQL Injection** | String concatenation in queries, template literal injection | Critical |
| **Access Control** | CORS wildcard, auth bypass, hardcoded admin roles, no session expiry | High |
| **Audit Logging** | Missing logging on PHI create/read/update/delete operations | Medium |
| **Data Retention** | 30-day retention (HIPAA requires 6 years), bulk deletes, disabled backups | High/Critical |
| **Insecure Storage** | PHI in localStorage, sessionStorage, cookies | High |
| **XSS / Injection** | eval(), innerHTML, document.write, Function constructor | Critical/High |

## File Structure

```
src/
├── lib/patients.ts    # Patient service — PHI, crypto, credentials, access control, retention
├── api/webhooks.ts    # Webhook handler — cookies, XSS, backups, key exposure
└── app/page.tsx       # Landing page (clean — no violations)
```

## Learn More

- [vlayer CLI](https://www.npmjs.com/package/verification-layer) — `npm install -g verification-layer`
- [GitHub](https://github.com/Francosimon53/verification-layer)
- [Website](https://vlayer.app)
