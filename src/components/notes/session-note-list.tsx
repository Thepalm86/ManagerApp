import { format } from "date-fns";
import { LockIcon, UnlockIcon } from "lucide-react";
import type { SessionNote } from "@/types";
import { Card } from "@/components/ui/card";

type Props = {
  notes: SessionNote[];
};

export function SessionNoteList({ notes }: Props) {
  return (
    <Card className="space-y-4">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Recent documentation</p>
        <p className="text-lg font-semibold text-foreground">Session notes</p>
      </div>
      <ul className="space-y-3">
        {notes.map((note) => (
          <li
            key={note.id}
            className="flex flex-col gap-2 rounded-2xl border border-border/80 p-4 lg:flex-row lg:items-center lg:justify-between"
          >
            <div>
              <p className="text-sm text-muted-foreground">
                {format(new Date(note.date), "MMM d, yyyy")}
              </p>
              <p className="text-base font-semibold text-foreground">{note.patientName}</p>
              <p className="text-sm text-muted-foreground">{note.focus}</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              {note.locked ? (
                <>
                  <LockIcon className="h-4 w-4" />
                  Locked
                </>
              ) : (
                <>
                  <UnlockIcon className="h-4 w-4" />
                  Draft
                </>
              )}
            </div>
          </li>
        ))}
        {notes.length === 0 && (
          <p className="text-sm text-muted-foreground">No session notes yet.</p>
        )}
      </ul>
    </Card>
  );
}
