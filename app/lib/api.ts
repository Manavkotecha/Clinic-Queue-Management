function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

async function request<Data>(
  method: string,
  path: string,
  body?: unknown,
  auth = true
): Promise<Data> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (auth) {
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const BASE_URL = process.env.NEXT_BASE_URL;
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || data.message || `HTTP ${res.status}`);
  }
  return data as Data;
}

export async function login(email: string, password: string) {
  return request<{ token: string; user: User }>("POST", "/auth/login", { email, password }, false);
}

export async function getClinicInfo() {
  return request<ClinicInfo>("GET", "/admin/clinic");
}

export async function listUsers() {
  return request<UserListItem[]>("GET", "/admin/users");
}

export async function createUser(payload: CreateUserPayload) {
  return request<UserListItem>("POST", "/admin/users", payload);
}

export async function bookAppointment(appointmentDate: string, timeSlot: string) {
  return request<Appointment>("POST", "/appointments", { appointmentDate, timeSlot });
}

export async function getMyAppointment() {
  return request<Appointment[]>("GET", "/appointments/my");
}

export async function getAppointmentById(id: number) {
  return request<AppointmentDetail>("GET", `/appointments/${id}`);
}

export async function getQueue(date: string) {
  return request<QueueEntry[]>("GET", `/queue?date=${date}`);
}

export async function updateStatus(id: number, status: string) {
  return request<QueueEntry>("PATCH", `/queue/${id}`, { status });
}

export async function getDoctorQueue() {
  return request<DoctorQueueItem[]>("GET", "/doctor/queue");
}

export async function getMyPrescriptions() {
  return request<Prescription[]>("GET", "/prescriptions/my");
}

export async function addPrescription(appointmentId: number, payload: AddPrescription) {
  return request<Prescription>("POST", `/prescriptions/${appointmentId}`, payload);
}

export async function getMyReport() {
  return request<Report[]>("GET", "/reports/my");
}

export async function addReport(appointmentId: number, payload: AddReport) {
  return request<Report>("POST", `/reports/${appointmentId}`, payload);
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "doctor" | "receptionist" | "patient";
  clinicId: number;
  clinicName: string;
  clinicCode: string;
}

export interface UserListItem {
  id: number;
  name: string;
  email: string;
  role: string;
  phone?: string;
}

export interface ClinicInfo {
  id: number;
  name: string;
  code: string;
  counts?: {
    doctors: number;
    receptionists: number;
    patients: number;
  };
  doctorCount?: number;
  receptionistCount?: number;
  patientCount?: number;
  [key: string]: unknown;
}

export interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
  role: "doctor" | "receptionist" | "patient";
  phone?: string;
}

export interface QueueEntry {
  id: number;
  tokenNumber: number;
  status: string;
  queueDate: string;
  appointmentId: number;
  appointment?: {
    id: number;
    timeSlot: string;
    patientId: number;
    patient?: { name: string; email: string };
  };
}

export interface Appointment {
  id: number;
  appointmentDate: string;
  timeSlot: string;
  status: string;
  patientId: number;
  clinicId: number;
  createdAt: string;
  queueEntry?: QueueEntry;
}

export interface AppointmentDetail extends Appointment {
  prescription?: Prescription;
  report?: Report;
}

export interface DoctorQueueItem {
  id: number;
  tokenNumber: number;
  status: string;
  patientName: string;
  patientId: number;
  appointmentId: number;
}

export interface Medicine {
  name: string;
  dosage: string;
  duration: string;
}

export interface Prescription {
  id: number;
  appointmentId: number;
  medicines: Medicine[];
  notes?: string;
  createdAt?: string;
}

export interface AddPrescription {
  medicines: Medicine[];
  notes?: string;
}

export interface Report {
  id: number;
  appointmentId: number;
  diagnosis: string;
  testRecommended?: string;
  remarks?: string;
  createdAt?: string;
}

export interface AddReport {
  diagnosis: string;
  testRecommended?: string;
  remarks?: string;
}
