// ============================================================
// vlayer Demo: Main Page
// This file is a simple landing page (no violations here).
// ============================================================

export default function Home() {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '4rem 1rem', fontFamily: 'system-ui' }}>
      <h1>vlayer Demo App</h1>
      <p>
        This is an intentionally vulnerable Next.js healthcare app designed
        to demonstrate <strong>vlayer</strong> HIPAA compliance scanning.
      </p>

      <h2>How to scan</h2>
      <pre style={{ background: '#1e293b', color: '#e2e8f0', padding: '1rem', borderRadius: 8 }}>
        npx vlayer scan ./src
      </pre>

      <h2>What you will find</h2>
      <ul>
        <li>PHI exposure (SSN, MRN, DOB, diagnosis codes)</li>
        <li>Weak cryptography (MD5, SHA1, DES)</li>
        <li>Hardcoded credentials and API keys</li>
        <li>SQL injection vulnerabilities</li>
        <li>Missing audit logging</li>
        <li>Data retention violations</li>
        <li>Insecure storage (localStorage, cookies)</li>
        <li>CORS and session misconfigurations</li>
      </ul>

      <p style={{ marginTop: '2rem', color: '#94a3b8' }}>
        Learn more at{' '}
        <a href="https://github.com/Francosimon53/verification-layer" style={{ color: '#34d399' }}>
          github.com/Francosimon53/verification-layer
        </a>
      </p>
    </main>
  );
}
