// ============================================================
// vlayer Demo: Webhook Handler
// This file contains INTENTIONAL HIPAA violations for testing.
// DO NOT use this code in production.
// ============================================================

// --- Cookie without httpOnly ---

export function setSessionCookie(res: any, token: string) {
  res.cookie('session', token, {
    secure: false,
    sameSite: 'none',
  });
}

// --- Dangerous React patterns ---

export function renderWidget(htmlContent: string) {
  return `<div dangerouslySetInnerHTML={{ __html: ${htmlContent} }}></div>`;
}

// --- document.write ---

export function injectScript(src: string) {
  document.write(`<script src="${src}"></script>`);
}

// --- Function constructor ---

export function createDynamicHandler(code: string) {
  return new Function('req', 'res', code);
}

// --- Unencrypted backup ---

import fs from 'fs';

export function backupPatientData(patients: any[]) {
  // Writing PHI backup without encryption
  fs.writeFileSync('backup-patients.json', JSON.stringify(patients));

  // Database dump without SSL
  const cmd = `mysqldump --host=db.example.com --password=secret123 healthdb > backup.sql`;
}

// --- PHI in log file ---

export function auditLog(patient: any) {
  fs.writeFileSync('audit.log', `Patient accessed: ${patient.name}, SSN: ${patient.ssn}`);
}

// --- AWS Key exposure ---

const AWS_ACCESS_KEY = "AKIAIOSFODNN7EXAMPLE";

// --- Stripe key exposure ---

const stripeKey = "sk_live_FAKE_STRIPE_KEY_DEMO_0000";

// --- Bearer token in code ---

const headers = {
  Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWV9",
};

// --- Private key ---

const private_key = "-----BEGIN RSA PRIVATE KEY-----\nMIIEpAIBAAKCAQEA...";
