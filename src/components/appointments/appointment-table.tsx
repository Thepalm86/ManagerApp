import Link from "next/link";
import { format } from "date-fns";
import type { Appointment } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

type Props = {
  appointments: Appointment[];
};

export function AppointmentTable({ appointments }: Props) {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="border-b border-border/80">
            <TableHead>Client</TableHead>
            <TableHead>Focus</TableHead>
            <TableHead>Start</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {appointments.map((appointment) => (
            <TableRow key={appointment.id} className="border-border/50">
              <TableCell>
                <div className="font-semibold">{appointment.patientName}</div>
                <p className="text-xs text-muted-foreground">{appointment.mode}</p>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">{appointment.focus}</TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {format(new Date(appointment.start), "MMM d, p")}
              </TableCell>
              <TableCell>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-secondary-foreground">
                  {appointment.status}
                </span>
              </TableCell>
              <TableCell className="text-right">
                <Button asChild variant="ghost" size="sm">
                  <Link href={`/patients/${appointment.patientId}`}>Open</Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {appointments.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="py-8 text-center text-sm text-muted-foreground">
                No appointments scheduled.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
