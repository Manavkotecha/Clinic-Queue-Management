"use client";
import { useEffect, useState } from "react";
import {
  getMyAppointment,
  bookAppointment,
  Appointment,
} from "../../lib/api";
import Link from "next/link";

const TIME_SLOTS = [
  "09:00-09:15","09:15-09:30","09:30-09:45","09:45-10:00",
  "10:00-10:15","10:15-10:30","10:30-10:45","10:45-11:00",
  "11:00-11:15","11:15-11:30","11:30-11:45","11:45-12:00",
  "14:00-14:15","14:15-14:30","14:30-14:45","14:45-15:00",
  "15:00-15:15","15:15-15:30","15:30-15:45","15:45-16:00",
];

function todayDate() {
  return new Date().toISOString().split("T")[0];
}

export default function PatientPage() {
  const [appointment, setAppointment] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [date, setDate] = useState(todayDate());
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [booking, setBooking] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [bookSuccess, setBookSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);

  const load = () => {
    setLoading(true);
    getMyAppointment()
      .then(setAppointment)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const BookingHandle = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setBookingError("");
    setBookSuccess("");
    setBooking(true);
    try {
      await bookAppointment(date, slot);
      setBookSuccess("Appointment booked successfully.");
      setShowForm(false);
      load();
    } catch (e) {
      setBookingError("Booking failed.");
    } finally {
      setBooking(false);
    }
  };

  return (
    <div>
      <div
        className="page-header"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}
      >
        <div>
          <h1 className="page-title">My Appointments</h1>
          <p className="page-subtitle">Book and view your clinic appointments</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => { setShowForm(!showForm); setBookingError(""); setBookSuccess(""); }}
        >
          {showForm ? "Cancel" : "+ Book Appointment"}
        </button>
      </div>

      {bookSuccess && <div className="alert alert-success">{bookSuccess}</div>}

      {showForm && (
        <div className="card" style={{ maxWidth: "460px", marginBottom: "1.5rem" }}>
          <h3 style={{ fontWeight: 600, marginBottom: "1rem" }}>Book New Appointment</h3>
          {bookingError && <div className="alert alert-error">{bookingError}</div>}
          <form onSubmit={BookingHandle}>
            <div className="form-group">
              <label className="form-label">Date</label>
              <input
                className="form-input"
                type="date"
                value={date}
                min={todayDate()}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Time Slot</label>
              <select
                className="form-select"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                required
              >
                {TIME_SLOTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <button className="btn btn-primary" type="submit" disabled={booking}>
              {booking ? "Booking…" : "Confirm Booking"}
            </button>
          </form>
        </div>
      )}

      <div className="card">
        {loading && <div className="spinner" />}
        {error && <div className="alert alert-error">{error}</div>}
        {!loading && !error && (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Date</th>
                  <th>Time Slot</th>
                  <th>Status</th>
                  <th>Token</th>
                  <th>Queue Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {appointment.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: "center", color: "#6b7280" }}>
                      No appointment yet book now.
                    </td>
                  </tr>
                ) : (
                  appointment.map((apt) => (
                    <tr key={apt.id}>
                      <td>#{apt.id}</td>
                      <td>{apt.appointmentDate}</td>
                      <td>{apt.timeSlot}</td>
                      <td><span className={`badge badge-${apt.status}`}>{apt.status}</span></td>
                      <td>{apt.queueEntry ? `#${apt.queueEntry.tokenNumber}` : "—"}</td>
                      <td>
                        {apt.queueEntry ? (
                          <span className={`badge badge-${apt.queueEntry.status.replace("_", "-")}`}>
                            {apt.queueEntry.status}
                          </span>
                        ) : "—"}
                      </td>
                      <td>
                        <Link
                          className="btn btn-outline btn-sm"
                          href={`/dashboard/patient/appointments/${apt.id}`}
                        >
                          View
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
