import * as ScrollArea from "@radix-ui/react-scroll-area";
import { addDays, format, isSameDay, startOfWeek } from "date-fns";
import type { Appointment } from "@/types";
import { cn } from "@/lib/utils";

type Props = {
  appointments: Appointment[];
};

export function CalendarGrid({ appointments }: Props) {
  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const days = Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));
  return (
    <ScrollArea.Root className="h-[420px] w-full rounded-3xl border border-border/80 bg-card">
      <ScrollArea.Viewport className="h-full w-full p-4">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
          {days.map((day) => {
            const dayAppointments = appointments.filter((appointment) =>
              isSameDay(new Date(appointment.start), day),
            );
            return (
              <div
                key={day.toISOString()}
                className="rounded-2xl border border-border/40 bg-muted/20 p-4"
              >
                <p className="text-sm font-semibold text-foreground">
                  {format(day, "EEE")}
                </p>
                <p className="text-xs text-muted-foreground">{format(day, "MMM d")}</p>
                <div className="mt-3 space-y-3">
                  {dayAppointments.length === 0 && (
                    <p className="text-xs text-muted-foreground/80">No sessions</p>
                  )}
                  {dayAppointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className={cn(
                        "rounded-2xl border px-3 py-2 text-xs",
                        appointment.mode === "telehealth"
                          ? "border-primary/40 bg-primary/10 text-primary-foreground"
                          : "border-secondary/40 bg-secondary text-secondary-foreground",
                      )}
                    >
                      <p className="font-semibold">{appointment.patientName}</p>
                      <p>{format(new Date(appointment.start), "p")}</p>
                      <p className="text-muted-foreground">{appointment.focus}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="horizontal" className="h-2">
        <ScrollArea.Thumb className="rounded-full bg-border" />
      </ScrollArea.Scrollbar>
      <ScrollArea.Scrollbar orientation="vertical" className="w-2">
        <ScrollArea.Thumb className="rounded-full bg-border" />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}
