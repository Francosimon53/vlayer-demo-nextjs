// INTENTIONALLY INSECURE — For vlayer demo purposes only
import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";

// VIOLATION: Hardcoded credentials (ENC-004)
const SUPABASE_URL = "https://xyzproject.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.fake-key-for-demo";
const ENCRYPTION_KEY = "my-secret-key-12345";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// VIOLATION: No authentication on PHI endpoint (ACL-001)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  // VIOLATION: PHI in URL parameters (PHI-005)
  const ssn = searchParams.get("ssn");
  const patientName = searchParams.get("name");

  const { data: patients } = await supabase
    .from("patients")
    .select("*")
    .eq("ssn", ssn);

  if (!patients || patients.length === 0) {
    // VIOLATION: PHI in error messages (PHI-003)
    return Response.json(
      { error: `Patient not found: ${patientName}, SSN: ${ssn}` },
      { status: 404 }
    );
  }

  const patient = patients[0];

  // VIOLATION: PHI in log statements (PHI-002)
  console.log(`Accessed patient record: ${patient.name}, DOB: ${patient.dob}, SSN: ${patient.ssn}`);
  console.log(`Diagnosis: ${patient.diagnosis}, Medications: ${patient.medications}`);

  // VIOLATION: Weak encryption algorithm (ENC-003)
  const hashedId = crypto.createHash("md5").update(patient.id).digest("hex");

  // VIOLATION: Unmasked PHI in API response (PHI-004)
  return Response.json({
    id: hashedId,
    name: patient.name,
    ssn: patient.ssn,
    dob: patient.dob,
    diagnosis: patient.diagnosis,
    medications: patient.medications,
    insuranceId: patient.insurance_id,
    address: patient.address,
  });
}

// VIOLATION: No authentication, no RBAC (ACL-002)
export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const patientId = searchParams.get("id");

  // VIOLATION: No audit logging for PHI deletion
  const { error } = await supabase
    .from("patients")
    .delete()
    .eq("id", patientId);

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json({ success: true, deleted: patientId });
}
