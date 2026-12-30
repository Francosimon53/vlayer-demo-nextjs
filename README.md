# Demo: a Next.js health app with HIPAA violations

This is a **deliberately insecure** app, made to try [verification-layer](https://github.com/Francosimon53/verification-layer), the open-source HIPAA scanner that [vlayer](https://vlayer.app) began as. Every patient in it is made up.

> **DO NOT use this code in production.** It contains intentional security and compliance violations.

## Try it yourself

```bash
git clone https://github.com/Francosimon53/vlayer-demo-nextjs.git
cd vlayer-demo-nextjs
npx verification-layer scan ./src
npx verification-layer score ./src
```

## What the scanner finds

Version 0.28.1 finds **15 types of problem** in `./src`, in all five categories:

| Category | Types | Examples |
|----------|----------|----------|
| Patient data exposed | 6 | Names and social security numbers in logs, patient data in localStorage |
| Encryption | 2 | Patient data stored without encryption, an HTTP address |
| Access control | 2 | Patient records read without checking the role, `SELECT *` |
| Audit logging | 2 | Error details sent to the user, no vulnerability scanning |
| Data retention | 3 | A delete that leaves no record, cached patient data, no backups |

## Learn more

- [The scanner](https://vlayer.app/scanner)
- [Try it in your browser](https://play.vlayer.app)
- [Its code](https://github.com/Francosimon53/verification-layer)

## License

MIT
