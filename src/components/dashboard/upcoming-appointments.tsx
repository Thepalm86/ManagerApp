import { format } from "date-fns";
import Link from "next/link";
import type { Appointment } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Props = {
  sessions: Appointment[];
};

export function UpcomingAppointments({ sessions }: Props) {
  const nextSessions = sessions.slice(0, 4);

  return (
    <Card className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Up next</p>
          <p className="text-lg font-semibold">Appointments</p>
        </div>
        <Button asChild variant="ghost" size="sm">
          <Link href="/appointments">Open calendar</Link>
        </Button>
      </div>
      <div className="space-y-4">
        {nextSessions.map((session) => (
          <div
            key={session.id}
            className="flex flex-col gap-2 rounded-2xl border border-border/80 p-4 lg:flex-row lg:items-center lg:justify-between"
          >
            <div>
              <p className="text-sm text-muted-foreground">
                {format(new Date(session.start), "EEE · MMM d")}
              </p>
              <p className="text-base font-medium text-foreground">{session.patientName}</p>
              <p className="text-sm text-muted-foreground">{session.focus}</p>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>{format(new Date(session.start), "p")} · {session.mode}</span>
              <span className="hidden text-xs uppercase tracking-wide text-primary md:inline">
                {session.status}
              </span>
            </div>
          </div>
        ))}
        {nextSessions.length === 0 && (
          <p className="text-sm text-muted-foreground">No upcoming sessions this week.</p>
        )}
      </div>
    </Card>
  );
}
