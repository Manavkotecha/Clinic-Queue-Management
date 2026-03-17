"use client";
import { useEffect, useState } from "react";
import { getMyPrescriptions, Prescription } from "../../../lib/api";

export default function PrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyPrescriptions()
      .then(setPrescriptions)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">My Prescriptions</h1>
        <p className="page-subtitle">All prescriptions from your appointment</p>
      </div>

      {loading && <div className="spinner" />}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && prescriptions.length === 0 && (
        <div className="alert alert-info">No prescriptions yet.</div>
      )}

      {prescriptions.map((pres) => (
        <div className="card" key={pres.id}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem" }}>
            <h3 style={{ fontWeight: 600 }}>Appointment{pres.appointmentId}</h3>
            {pres.createdAt && (
              <span style={{ color: "#6b7280", fontSize: "0.8rem" }}>
                {new Date(pres.createdAt).toLocaleDateString()}
              </span>
            )}
          </div>
          {pres.notes && (
            <p style={{ marginBottom: "0.75rem", color: "#374151" }}>
              <strong>Notes:</strong> {pres.notes}
            </p>
          )}
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Medicine</th>
                  <th>Dosage</th>
                  <th>Duration</th>
                </tr>
              </thead>
              <tbody>
                {pres.medicines.map((m, i) => (
                  <tr key={i}>
                    <td>{m.name}</td>
                    <td>{m.dosage}</td>
                    <td>{m.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
