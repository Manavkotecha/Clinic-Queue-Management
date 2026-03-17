"use client";
import { useEffect, useState } from "react";
import { getQueue, updateStatus, QueueEntry } from "../../lib/api";

const status: Record<string, string[]> = {
  waiting: ["in-progress", "skipped"],
  in_progress: ["done"],
  "in-progress": ["done"],
};

function defaultDate() {
  return new Date().toISOString().split("T")[0];
}

export default function ReceptionistPage() {
  const [date, setDate] = useState(defaultDate());
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [update, setupdate] = useState<number | null>(null);
  const [updateError, setUpdateError] = useState("");

  const load = (d: string) => {
    setLoading(true);
    setError("");
    getQueue(d)
      .then(setQueue)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(date); }, [date]);

  const changeDate = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDate(e.target.value);
    load(e.target.value);
  };

  const updateDate = async (id: number, status: string) => {
    setupdate(id);
    setUpdateError("");
    try {
      await updateStatus(id, status);
      load(date);
    } catch (e) {
      setUpdateError("Update failed");
    } finally {
      setupdate(null);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Daily Queue</h1>
        <p className="page-subtitle">Manage the clinic queue for a given date</p>
      </div>

      <div className="card" style={{ marginBottom: "1.25rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <label className="form-label" style={{ margin: 0, whiteSpace: "nowrap" }}>
            Date:
          </label>
          <input
            className="form-input"
            type="date"
            value={date}
            onChange={changeDate}
            style={{ maxWidth: "200px" }}
          />
          <button className="btn btn-outline" onClick={() => load(date)}>
            Refresh
          </button>
        </div>
      </div>

      {updateError && <div className="alert alert-error">{updateError}</div>}

      <div className="card">
        {loading && <div className="spinner" />}
        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Token #</th>
                  <th>Patient</th>
                  <th>Time Slot</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {queue.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ textAlign: "center", color: "#6b7280" }}>
                      No queue entries for this date.
                    </td>
                  </tr>
                ) : (
                  queue.map((entry) => {
                    const transitions = status[entry.status] || [];
                    const patient = entry.appointment?.patient;
                    return (
                      <tr key={entry.id}>
                        <td>
                          <strong>#{entry.tokenNumber}</strong>
                        </td>
                        <td>
                          {patient ? (
                            <div>
                              <div>{patient.name}</div>
                              <div style={{ fontSize: "0.75rem", color: "#6b7280" }}>{patient.email}</div>
                            </div>
                          ) : `Patient #${entry.appointment?.patientId || "—"}`}
                        </td>
                        <td>{entry.appointment?.timeSlot || "—"}</td>
                        <td>
                          <span className={`badge badge-${entry.status.replace("_", "-")}`}>
                            {entry.status}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                            {transitions.map((s) => (
                              <button
                                key={s}
                                className={`btn btn-sm ${s === "done" ? "btn-success" : s === "skipped" ? "btn-danger" : "btn-warning"}`}
                                disabled={update === entry.id}
                                onClick={() => updateDate(entry.id, s)}
                              >
                                {update === entry.id ? "…" : s}
                              </button>
                            ))}
                            {transitions.length === 0 && (
                              <span style={{ color: "#9ca3af", fontSize: "0.8rem" }}>No actions</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
