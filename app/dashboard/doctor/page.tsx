"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getDoctorQueue, DoctorQueueItem } from "../../lib/api";

export default function DoctorPage() {
  const [queue, setQueue] = useState<DoctorQueueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getDoctorQueue()
      .then(setQueue)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="page-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h1 className="page-title">Today&apos;s Queue</h1>
          <p className="page-subtitle">Patients scheduled for today</p>
        </div>
        <button
          className="btn btn-outline"
          onClick={() => {
            setLoading(true);
            getDoctorQueue()
              .then(setQueue)
              .catch((e) => setError(e.message))
              .finally(() => setLoading(false));
          }}
        >
          Refresh
        </button>
      </div>

      <div className="card">
        {loading && <div className="spinner" />}
        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Token #</th>
                  <th>Patient Name</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {queue.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ textAlign: "center", color: "#6b7280" }}>
                      No patients in queue today.
                    </td>
                  </tr>
                ) : (
                  queue.map((item) => (
                    <tr key={item.id}>
                      <td><strong>#{item.tokenNumber}</strong></td>
                      <td>{item.patientName}</td>
                      <td>
                        <span className={`badge badge-${item.status.replace("_", "-")}`}>
                          {item.status}
                        </span>
                      </td>
                      <td>
                        <Link
                          className="btn btn-primary btn-sm"
                          href={`/dashboard/doctor/appointment/${item.appointmentId}`}
                        >
                          Add Prescription / Report
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
