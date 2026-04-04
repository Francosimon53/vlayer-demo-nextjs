# vlayer Demo: Next.js Health App with HIPAA Violations

This is a **deliberately insecure** Next.js health app designed to demonstrate [vlayer](https://vlayer.app) HIPAA compliance scanning.

> **DO NOT use this code in production.** It contains intentional security and compliance violations.

## Try it yourself

```bash
git clone https://github.com/Francosimon53/vlayer-demo-nextjs.git
cd vlayer-demo-nextjs
npx vlayer scan ./src
npx vlayer score ./src
```

## What vlayer finds

Running `npx vlayer scan ./src` on this project detects **15+ violations** across all 5 HIPAA categories:

| Category | Findings | Examples |
|----------|----------|----------|
| PHI Exposure | 5 | SSN in logs, DOB in URLs, diagnosis in error messages |
| Encryption | 3 | MD5 hashing, HTTP endpoints, hardcoded keys |
| Audit Logging | 3 | No access logging, mutable logs, missing auth logging |
| Access Control | 2 | No auth on PHI endpoint, no RBAC |
| Data Retention | 2 | No retention policy, unlogged deletes |

## Learn more

- [vlayer Documentation](https://docs.vlayer.app)
- [vlayer Playground](https://play.vlayer.app)
- [GitHub](https://github.com/Francosimon53/verification-layer)

## License

MIT
