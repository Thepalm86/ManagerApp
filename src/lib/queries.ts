import { cache } from "react";
import { createServerSupabaseClient } from "@/lib/supabase/server-client";
import {
  Appointment,
  AutomationWebhook,
  BillingSummary,
  DashboardMetrics,
  Invoice,
  Patient,
  Reminder,
  SessionNote,
} from "@/types";

const mapPatient = (row: any): Patient => ({
  id: row.id,
  fullName: row.full_name ?? "Unknown patient",
  pronouns: row.pronouns,
  plan: row.plan ?? "Private",
  avatar: row.avatar_url ?? undefined,
  email: row.email,
  phone: row.phone,
  city: row.city,
  timezone: row.timezone,
  tags: row.tags ?? [],
  focusAreas: row.focus_areas ?? [],
  outstandingBalance: Number(row.outstanding_balance ?? 0),
  progress: row.progress ?? 0,
  nextSession: row.next_session ?? null,
  lastSession: row.last_session ?? null,
});

const mapAppointment = (row: any): Appointment => ({
  id: row.id,
  patientId: row.patient_id,
  patientName: row.patients?.full_name ?? "Unknown patient",
  focus: row.focus ?? "",
  start: row.start_time,
  end: row.end_time,
  location: row.location ?? "",
  status: (row.status ?? "confirmed") as Appointment["status"],
  mode: (row.mode ?? "telehealth") as Appointment["mode"],
});

const mapInvoice = (row: any): Invoice => ({
  id: row.id,
  patientName: row.patients?.full_name ?? row.patient_name ?? "Unknown client",
  issuedOn: row.issued_on,
  dueOn: row.due_on ?? row.issued_on,
  amount: Number(row.amount ?? 0),
  status: (row.status ?? "pending") as Invoice["status"],
  method: (row.method ?? "Card") as Invoice["method"],
});

const mapReminder = (row: any): Reminder => ({
  id: row.id,
  title: row.title,
  dueAt: row.due_at,
  status: row.status ?? "pending",
});

const mapAutomationHook = (row: any): AutomationWebhook => ({
  id: row.id,
  resource: row.resource,
  path: row.path,
  description: row.description ?? "",
  samplePayload: row.sample_payload ?? {},
});

const mapSessionNote = (row: any): SessionNote => ({
  id: row.id,
  patientId: row.patient_id,
  patientName: row.patients?.full_name ?? "Unknown patient",
  date: row.created_at,
  focus: row.focus,
  summary: row.summary,
  interventions: row.interventions,
  locked: !!row.locked,
});

export const getPatients = cache(async (): Promise<Patient[]> => {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("patients")
    .select("*")
    .order("full_name", { ascending: true });
  if (error) throw error;
  return (data ?? []).map(mapPatient);
});

export const getPatientById = async (patientId: string) => {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase.from("patients").select("*").eq("id", patientId).maybeSingle();
  if (error) throw error;
  if (!data) return null;

  const [nextSession, lastSession] = await Promise.all([
    supabase
      .from("appointments")
      .select("start_time")
      .eq("patient_id", patientId)
      .gte("start_time", new Date().toISOString())
      .order("start_time", { ascending: true })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("appointments")
      .select("start_time")
      .eq("patient_id", patientId)
      .lt("start_time", new Date().toISOString())
      .order("start_time", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  return mapPatient({
    ...data,
    next_session: nextSession.data?.start_time ?? null,
    last_session: lastSession.data?.start_time ?? null,
  });
};

export const getSpotlightPatient = cache(async (): Promise<Patient | null> => {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("appointments")
    .select("start_time, patients(*)")
    .gte("start_time", new Date().toISOString())
    .order("start_time", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  if (!data || !data.patients) return null;
  return mapPatient({ ...data.patients, next_session: data.start_time });
});

export const getUpcomingAppointments = cache(async (limit = 4): Promise<Appointment[]> => {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("appointments")
    .select("id, patient_id, focus, location, mode, status, start_time, end_time, patients(full_name)")
    .gte("start_time", new Date().toISOString())
    .order("start_time", { ascending: true })
    .limit(limit);
  if (error) throw error;
  return (data ?? []).map(mapAppointment);
});

export const getAppointmentsInRange = async (start: Date, end: Date): Promise<Appointment[]> => {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("appointments")
    .select("id, patient_id, focus, location, mode, status, start_time, end_time, patients(full_name)")
    .gte("start_time", start.toISOString())
    .lt("start_time", end.toISOString())
    .order("start_time", { ascending: true });
  if (error) throw error;
  return (data ?? []).map(mapAppointment);
};

export const getRecentSessionNotes = cache(async (limit = 4): Promise<SessionNote[]> => {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("session_notes")
    .select("id, patient_id, focus, summary, interventions, locked, created_at, patients(full_name)")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []).map(mapSessionNote);
});

export const getReminders = cache(async (limit = 5): Promise<Reminder[]> => {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("reminders")
    .select("*")
    .order("due_at", { ascending: true })
    .limit(limit);
  if (error) throw error;
  return (data ?? []).map(mapReminder);
});

export const getAutomationHooks = cache(async (): Promise<AutomationWebhook[]> => {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase.from("automation_hooks").select("*").order("path", { ascending: true });
  if (error) throw error;
  return (data ?? []).map(mapAutomationHook);
});

export const getInvoices = cache(async (): Promise<Invoice[]> => {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("invoices")
    .select("id, amount, method, status, issued_on, due_on, patients(full_name)")
    .order("issued_on", { ascending: false });
  if (error) throw error;
  return (data ?? []).map(mapInvoice);
});

export const getBillingSummary = cache(async (): Promise<BillingSummary> => {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase.from("invoices").select("amount, status, issued_on");
  if (error) throw error;
  const invoices = data ?? [];
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const collected = invoices
    .filter(
      (row) => row.status === "paid" && row.issued_on && new Date(row.issued_on) >= startOfMonth,
    )
    .reduce((sum, row) => sum + Number(row.amount ?? 0), 0);
  const pending = invoices
    .filter((row) => row.status === "pending")
    .reduce((sum, row) => sum + Number(row.amount ?? 0), 0);
  const overdue = invoices
    .filter((row) => row.status === "overdue")
    .reduce((sum, row) => sum + Number(row.amount ?? 0), 0);
  const avgRate =
    invoices.length > 0
      ? Math.round(
          invoices.reduce((sum, row) => sum + Number(row.amount ?? 0), 0) / Math.max(1, invoices.length),
        )
      : 0;
  return {
    collectedThisMonth: collected,
    pending,
    overdue,
    avgRate,
  };
});

export const getSessionNotesForPatient = async (patientId: string, limit = 10): Promise<SessionNote[]> => {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("session_notes")
    .select("id, patient_id, focus, summary, interventions, locked, created_at, patients(full_name)")
    .eq("patient_id", patientId)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []).map(mapSessionNote);
};
});

export const getDashboardMetrics = cache(async (): Promise<DashboardMetrics> => {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase.from("dashboard_metrics").select("*").maybeSingle();
  if (error) throw error;
  if (!data) {
    return { totalPatients: 0, sessionsToday: 0, collectedThisMonth: 0, overdueBalance: 0 };
  }
  return {
    totalPatients: Number(data.total_patients ?? 0),
    sessionsToday: Number(data.sessions_today ?? 0),
    collectedThisMonth: Number(data.collected_this_month ?? 0),
    overdueBalance: Number(data.overdue_balance ?? 0),
  };
});
