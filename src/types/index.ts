export type AppointmentStatus = "confirmed" | "pending" | "completed" | "cancelled";

export type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  focus: string;
  start: string;
  end: string;
  location: string;
  status: AppointmentStatus;
  mode: "in-person" | "telehealth";
};

export type Patient = {
  id: string;
  fullName: string;
  pronouns?: string | null;
  plan: string;
  avatar?: string;
  email?: string | null;
  phone?: string | null;
  city?: string | null;
  timezone?: string | null;
  nextSession?: string | null;
  lastSession?: string | null;
  tags: string[];
  outstandingBalance: number;
  progress: number;
  focusAreas: string[];
};

export type SessionNote = {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  focus: string;
  summary: string;
  interventions?: string | null;
  locked: boolean;
};

export type InvoiceStatus = "paid" | "pending" | "overdue";

export type Invoice = {
  id: string;
  patientName: string;
  issuedOn: string;
  dueOn: string;
  amount: number;
  status: InvoiceStatus;
  method: "Card" | "Wire" | "Cash" | "Insurance";
};

export type Reminder = {
  id: string;
  title: string;
  dueAt: string;
  status: string;
};

export type AutomationWebhook = {
  id: string;
  resource: string;
  path: string;
  description: string;
  samplePayload: Record<string, unknown>;
};

export type BillingSummary = {
  collectedThisMonth: number;
  pending: number;
  overdue: number;
  avgRate: number;
};

export type DashboardMetrics = {
  totalPatients: number;
  sessionsToday: number;
  collectedThisMonth: number;
  overdueBalance: number;
};
