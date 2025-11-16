import { format } from "date-fns";
import type { Patient, SessionNote } from "@/types";
import { Card } from "@/components/ui/card";

type Props = {
  patient: Patient;
  notes: SessionNote[];
};

export function PatientProfile({ patient, notes }: Props) {

  return (
    <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
      <Card className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{patient.pronouns}</p>
            <p className="text-2xl font-semibold text-foreground">{patient.fullName}</p>
          </div>
        </div>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">Next session</dt>
            <dd className="text-base font-medium text-foreground">
              {format(new Date(patient.nextSession), "MMM d, p")}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">Last session</dt>
            <dd className="text-base font-medium text-foreground">
              {format(new Date(patient.lastSession), "MMM d, p")}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">Plan</dt>
            <dd className="text-base font-medium text-foreground">{patient.plan}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">Contact</dt>
            <dd className="text-base font-medium text-foreground">{patient.email}</dd>
          </div>
        </dl>
        <div>
          <p className="text-sm font-semibold text-foreground">Focus areas</p>
          <p className="text-sm text-muted-foreground">
            {patient.focusAreas.join(" · ")}
          </p>
        </div>
      </Card>
      <Card className="space-y-4">
        <p className="text-lg font-semibold text-foreground">Notes</p>
        <ul className="space-y-3">
          {notes.map((note) => (
            <li key={note.id} className="rounded-2xl border border-border/70 p-3">
              <p className="text-sm font-semibold text-foreground">{note.focus}</p>
              <p className="text-xs text-muted-foreground">
                {format(new Date(note.date), "MMM d, yyyy")}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{note.summary}</p>
            </li>
          ))}
          {notes.length === 0 && (
            <p className="text-sm text-muted-foreground">No documentation yet.</p>
          )}
        </ul>
      </Card>
    </div>
  );
}
