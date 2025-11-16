import { addDays, startOfWeek } from "date-fns";
import { PageHeader } from "@/components/ui/page-header";
import { CalendarGrid } from "@/components/appointments/calendar-grid";
import { AppointmentTable } from "@/components/appointments/appointment-table";
import { AppointmentsHeaderActions } from "@/components/appointments/appointments-header-actions";
import { getAppointmentsInRange, getPatients, getUpcomingAppointments } from "@/lib/queries";

export default async function AppointmentsPage() {
  const [patients, tableAppointments] = await Promise.all([
    getPatients(),
    getUpcomingAppointments(20),
  ]);
  const now = new Date();
  const weekStart = startOfWeek(now, { weekStartsOn: 1 });
  const weekEnd = addDays(weekStart, 7);
  const calendarAppointments = await getAppointmentsInRange(weekStart, weekEnd);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Appointments"
        description="Calibrate your hybrid calendar across telehealth and in-studio sessions."
        actions={<AppointmentsHeaderActions patients={patients} />}
      />
      <CalendarGrid appointments={calendarAppointments} />
      <AppointmentTable appointments={tableAppointments} />
    </div>
  );
}
