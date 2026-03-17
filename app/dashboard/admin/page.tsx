"use client";
import { useEffect, useState } from "react";
import { getClinicInfo, ClinicInfo } from "../../lib/api";

export default function AdminDashboard() {
  const [clinic, setClinic] = useState<ClinicInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getClinicInfo()
      .then(setClinic)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner" />;
  if (error) return <div className="alert alert-error">{error}</div>;
  if (!clinic) return null;

  const doctors = clinic.counts?.doctors ?? clinic.doctorCount ?? 0;
  const receptionists = clinic.counts?.receptionists ?? clinic.receptionistCount ?? 0;
  const patients = clinic.counts?.patients ?? clinic.patientCount ?? 0;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">Welcome to {clinic.name}</p>
      </div>

      <div className="card" style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontWeight: 600, marginBottom: "0.75rem" }}>Clinic Information</h2>
        <table style={{ width: "auto" }}>
          <tbody>
            <tr>
              <td style={{ padding: "0.3rem 1rem 0.3rem 0", color: "#6b7280", fontWeight: 500 }}>Name</td>
              <td style={{ padding: "0.3rem 0" }}>{clinic.name}</td>
            </tr>
            <tr>
              <td style={{ padding: "0.3rem 1rem 0.3rem 0", color: "#6b7280", fontWeight: 500 }}>Code</td>
              <td style={{ padding: "0.3rem 0" }}>{clinic.code}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="stats-grid">
        <div className="stat-card" style={{ borderLeftColor: "#8b5cf6" }}>
          <div className="stat-value">{doctors}</div>
          <div className="stat-label">Doctors</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: "#10b981" }}>
          <div className="stat-value">{receptionists}</div>
          <div className="stat-label">Receptionists</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: "#3b82f6" }}>
          <div className="stat-value">{patients}</div>
          <div className="stat-label">Patients</div>
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontWeight: 600, marginBottom: "0.75rem" }}>Quick Actions</h2>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <a className="btn btn-primary" href="/dashboard/admin/users">View All Users</a>
          <a className="btn btn-success" href="/dashboard/admin/users/create">Create New User</a>
        </div>
      </div>
    </div>
  );
}
