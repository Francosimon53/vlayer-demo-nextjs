// INTENTIONALLY INSECURE — For vlayer demo purposes only
"use client";

import { useEffect, useState } from "react";

interface Patient {
  id: string;
  name: string;
  ssn: string;
  dob: string;
  diagnosis: string;
  medications: string[];
}

export default function PatientDashboard() {
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    // VIOLATION: PHI transmitted over HTTP (ENC-002)
    fetch("http://api.healthapp.local/api/patients")
      .then((res) => res.json())
      .then((data) => {
        setPatients(data);
        // VIOLATION: PHI stored in localStorage without encryption
        localStorage.setItem("patientCache", JSON.stringify(data));
        // VIOLATION: PHI in console logs
        console.log("Loaded patients:", JSON.stringify(data));
      })
      .catch((err) => {
        // VIOLATION: PHI in error messages
        console.error(`Failed to load patient ${err.patientName}: ${err.message}`);
      });
  }, []);

  // VIOLATION: No session timeout (ACL-003)
  // VIOLATION: No role-based access control check

  return (
    <div>
      <h1>Patient Records</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>SSN</th>
            <th>Date of Birth</th>
            <th>Diagnosis</th>
            <th>Medications</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id}>
              <td>{patient.name}</td>
              {/* VIOLATION: Full SSN displayed (PHI-004) */}
              <td>{patient.ssn}</td>
              <td>{patient.dob}</td>
              <td>{patient.diagnosis}</td>
              <td>{patient.medications.join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* VIOLATION: Delete without confirmation or audit trail */}
      <button
        onClick={() => {
          patients.forEach((p) => {
            fetch(`/api/patients?id=${p.id}`, { method: "DELETE" });
          });
          setPatients([]);
        }}
      >
        Delete All Records
      </button>
    </div>
  );
}
