// ============================================================
// vlayer Demo: Patient Service
// This file contains INTENTIONAL HIPAA violations for testing.
// DO NOT use this code in production.
// ============================================================

import crypto from 'crypto';

// --- PHI Exposure: Hardcoded SSN, MRN, DOB, diagnosis codes ---

const testPatient = {
  name: 'Jane Doe',
  ssn: '123-45-6789',
  medical_record_number: 'MRN-00482931',
  dateOfBirth: '1985-03-15',
};

const mrn = "MRN12345";
const dob: string = "1990-01-15";
const diagnosis_code = "ICD10:J45.20";

// --- PHI Logging: console.log with patient data ---

export function getPatient(id: string) {
  const patient = { id, name: 'John Smith', ssn: '987-65-4321' };
  console.log('Fetching patient data:', patient.name, patient.ssn);
  console.log(`Patient DOB: ${patient.id}, diagnosis: pneumonia`);
  console.log(JSON.stringify(patient));
  return patient;
}

// --- Insecure Storage: PHI in localStorage, sessionStorage, cookies ---

export function cachePatientData(patient: any) {
  localStorage.setItem('patient-medical-record', JSON.stringify(patient));
  sessionStorage.setItem('patient-diagnosis', patient.diagnosis);
  document.cookie = `patient_ssn=${patient.ssn}; path=/`;
}

// --- PHI in URLs and Headers ---

export async function fetchPatientRecords(patientId: string) {
  // PHI in query parameters
  const url = `http://api.example.com/records?ssn=${patientId}&dob=1990-01-15`;
  const response = await fetch(url, {
    headers: {
      'x-patient-ssn': patientId,
      'x-medical-record': 'MRN-12345',
    },
  });
  return response.json();
}

// --- PHI in Email ---

export function sendPatientNotification(patient: any) {
  const mailer = { send: (opts: any) => {} };
  mailer.send({
    to: patient.email,
    subject: `Patient ${patient.name} - Diagnosis Update`,
    body: `Dear ${patient.name}, your diagnosis code is ${patient.diagnosisCode}.`,
  });
}

// --- Weak Cryptography ---

export function hashPassword(password: string): string {
  return crypto.createHash('md5').update(password).digest('hex');
}

export function hashToken(token: string): string {
  return crypto.createHash('sha1').update(token).digest('hex');
}

export function encryptData(data: string, key: string): string {
  const cipher = crypto.createCipher('des', key);
  return cipher.update(data, 'utf8', 'hex') + cipher.final('hex');
}

// --- Hardcoded Credentials ---

const DB_PASSWORD = "SuperSecret123!@#";
const api_key = "sk_live_FAKE_KEY_FOR_DEMO_00000000";
const secret = "my-super-secret-jwt-signing-key-do-not-share";
const connectionString = "postgres://admin:password123@db.example.com:5432/healthdb";
const mongoUri = "mongodb+srv://root:hunter2@cluster.example.net/patients";
const authToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0";

// --- NEXT_PUBLIC_ Secrets ---

const NEXT_PUBLIC_SECRET_KEY = "should-not-be-public";
const NEXT_PUBLIC_DATABASE_URL = "postgres://user:pass@host/db";
const NEXT_PUBLIC_ADMIN_TOKEN = "admin-secret-token-12345";

// --- SSL / TLS Disabled ---

const dbConfig = {
  host: 'db.example.com',
  ssl: false,
  rejectUnauthorized: false,
};

// --- Unencrypted HTTP ---

const apiEndpoint = 'http://external-api.example.com/patients';

// --- Access Control Issues ---

export function getPatientRecords(userId: string) {
  const role = "admin";
  const isAdmin = true;
  const query = `SELECT * FROM patients WHERE doctor_id = '${userId}'`;
  return query;
}

// CORS wildcard
const corsConfig = {
  allowOrigin: '*',
  credentials: true,
};

// Session with no expiry
const sessionConfig = {
  maxAge: 0,
  secure: false,
};

// Auth bypass
function checkAuth(req: any) {
  if (req.query.bypass_auth === 'true') {
    return true; // skip auth for testing
  }
}

// --- SQL Injection ---

export function searchPatients(name: string) {
  const query = "SELECT * FROM patients WHERE name = '" + name + "'";
  return query;
}

export function deletePatient(id: string) {
  const query = `DELETE FROM patients WHERE id = ${id}`;
  return query;
}

// --- Eval and XSS ---

export function processTemplate(template: string, data: any) {
  return eval(template);
}

export function renderHTML(content: string) {
  document.getElementById('output')!.innerHTML = content;
}

// --- Data Retention Issues ---

const retentionPolicy = {
  deleteAfter: 30, // days — HIPAA requires 6 years minimum
};

export function purgeRecords() {
  // Bulk delete without audit trail
  const sql = "TRUNCATE TABLE patient_records";
  return sql;
}

// Backup disabled
const backupConfig = {
  backup: 'disable',
  schedule: 'never',
};

// PHI cache without controls
const patientCache = new Map();
function cachePatient(id: string, data: any) {
  patientCache.set(`cache-patient-${id}`, data);
}

// --- Unlogged Operations ---

export function updatePatientRecord(id: string, data: any) {
  // No audit logging for PHI modification
  const result = db.patients.update({ id }, data);
  return result;
}

export function deletePatientRecord(id: string) {
  // No audit logging for PHI deletion
  const result = db.patients.delete(id);
  return result;
}

const db: any = { patients: { update: () => {}, delete: () => {} } };
