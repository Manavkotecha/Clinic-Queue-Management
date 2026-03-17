"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getAppointmentById, AppointmentDetail } from "../../../../lib/api";

export default function AppointmentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [appointment, setAppointment] = useState<AppointmentDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAppointmentById(Number(id))
      .then(setAppointment)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="spinner" />;
  if (error) return <div className="alert alert-error">{error}</div>;
  if (!appointment) return null;

  return (
    <div>
      <div className="page-header" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <button className="btn btn-outline btn-sm" onClick={() => router.back()}>
          ← Back
        </button>
        <div>
          <h1 className="page-title">Appointment{appointment.id}</h1>
          <p className="page-subtitle">{appointment.appointmentDate} · {appointment.timeSlot}</p>
        </div>
      </div>



      <div className="card">
        <h2 style={{ fontWeight: 600, marginBottom: "0.75rem" }}>Details</h2>
        <div className="grid-2">
          <div>
            <p className="form-label">Date</p>
            <p>{appointment.appointmentDate}</p>
          </div>
          <div>
            <p className="form-label">Time Slot</p>
            <p>{appointment.timeSlot}</p>
          </div>
          <div>
            <p className="form-label">Status</p>
            <span className={`badge badge-${appointment.status}`}>{appointment.status}</span>
          </div>
          <div>
            <p className="form-label">Queue Token</p>
            <p>{appointment.queueEntry ? `#${appointment.queueEntry.tokenNumber}` : "—"}</p>
          </div>
          {appointment.queueEntry && (
            <div>
              <p className="form-label">Queue Status</p>
              <span className={`badge badge-${appointment.queueEntry.status.replace("_", "-")}`}>
                {appointment.queueEntry.status}
              </span>
            </div>
          )}
        </div>
      </div>



      <div className="card">
        <h2 style={{ fontWeight: 600, marginBottom: "0.75rem" }}>Prescription</h2>
        {appointment.prescription ? (
          <>
            {appointment.prescription.notes && (
              <p style={{ marginBottom: "0.75rem", color: "#374151" }}>
                <strong>Notes:</strong> {appointment.prescription.notes}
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
                  {appointment.prescription.medicines.map((m, i) => (
                    <tr key={i}>
                      <td>{m.name}</td>
                      <td>{m.dosage}</td>
                      <td>{m.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <p style={{ color: "#6b7280" }}>No prescription added yet.</p>
        )}
      </div>



      <div className="card">
        <h2 style={{ fontWeight: 600, marginBottom: "0.75rem" }}>Report</h2>
        {appointment.report ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <p><strong>Diagnosis:</strong> {appointment.report.diagnosis}</p>
            {appointment.report.testRecommended && (
              <p><strong>Tests Recommended:</strong> {appointment.report.testRecommended}</p>
            )}
            {appointment.report.remarks && (
              <p><strong>Remarks:</strong> {appointment.report.remarks}</p>
            )}
          </div>
        ) : (
          <p style={{ color: "#6b7280" }}>No report added yet.</p>
        )}
      </div>
    </div>
  );
}
