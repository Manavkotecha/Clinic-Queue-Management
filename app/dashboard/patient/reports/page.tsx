"use client";
import { useEffect, useState } from "react";
import { getMyReport, Report } from "../../../lib/api";

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyReport()
      .then(setReports)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">My Reports</h1>
        <p className="page-subtitle">Medical reports from your appointment</p>
      </div>

      {loading && <div className="spinner" />}
      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && reports.length === 0 && (
        <div className="alert alert-info">No reports yet.</div>
      )}

      {reports.map((rep) => (
        <div className="card" key={rep.id}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem" }}>
            <h3 style={{ fontWeight: 600 }}>Appointment{rep.appointmentId}</h3>
            {rep.createdAt && (
              <span style={{ color: "#6b7280", fontSize: "0.8rem" }}>
                {new Date(rep.createdAt).toLocaleDateString()}
              </span>
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <p><strong>Diagnosis:</strong> {rep.diagnosis}</p>
            {rep.testRecommended && (
              <p><strong>Tests Recommended:</strong> {rep.testRecommended}</p>
            )}
            {rep.remarks && (
              <p><strong>Remarks:</strong> {rep.remarks}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
