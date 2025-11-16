import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { MetricCard } from "@/components/dashboard/metric-card";
import { UpcomingAppointments } from "@/components/dashboard/upcoming-appointments";
import { RemindersPanel } from "@/components/dashboard/reminders";
import { SessionNoteList } from "@/components/notes/session-note-list";
import { AutomationHooksPanel } from "@/components/dashboard/automation-hooks";
import { DashboardHeaderActions } from "@/components/dashboard/dashboard-header-actions";
import {
  getAutomationHooks,
  getDashboardMetrics,
  getReminders,
  getRecentSessionNotes,
  getSpotlightPatient,
  getUpcomingAppointments,
} from "@/lib/queries";

export default async function DashboardPage() {
  const [metrics, upcoming, reminders, notes, hooks, spotlight] = await Promise.all([
    getDashboardMetrics(),
    getUpcomingAppointments(4),
    getReminders(5),
    getRecentSessionNotes(4),
    getAutomationHooks(),
    getSpotlightPatient(),
  ]);

  const metricCards = [
    { label: "Clients", value: metrics.totalPatients.toString(), delta: "active caseload" },
    { label: "Sessions today", value: metrics.sessionsToday.toString(), delta: "scheduled" },
    {
      label: "Collected this month",
      value: `$${metrics.collectedThisMonth.toLocaleString()}`,
      delta: "payments cleared",
    },
    {
      label: "Overdue balance",
      value: `$${metrics.overdueBalance.toLocaleString()}`,
      delta: "needs follow-up",
    },
  ];

  return (
    <div className="space-y-10">
      <PageHeader
        title="Studio overview"
        description="Monitor caseload health, billing, and automation readiness at a glance."
        actions={<DashboardHeaderActions metrics={metrics} spotlight={spotlight ?? undefined} />}
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metricCards.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <UpcomingAppointments sessions={upcoming} />
        <RemindersPanel reminders={reminders} />
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <SessionNoteList notes={notes} />
        <Card className="space-y-4">
          <p className="text-sm font-medium text-muted-foreground">Spotlight</p>
          {spotlight ? (
            <>
              <p className="text-lg font-semibold">{spotlight.fullName}</p>
              {spotlight.focusAreas.length > 0 && (
                <p className="text-sm text-muted-foreground">{spotlight.focusAreas.join(" · ")}</p>
              )}
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Next session</p>
                <p className="text-base font-semibold">
                  {spotlight.nextSession
                    ? new Date(spotlight.nextSession).toLocaleString()
                    : "Not scheduled"}
                </p>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Schedule a session to see the spotlight.</p>
          )}
        </Card>
      </section>

      <AutomationHooksPanel hooks={hooks} />
    </div>
  );
}
