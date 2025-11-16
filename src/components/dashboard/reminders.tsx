import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import type { Reminder } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Props = {
  reminders: Reminder[];
};

export function RemindersPanel({ reminders }: Props) {
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Studio pulse</p>
          <p className="text-lg font-semibold text-foreground">Reminders</p>
        </div>
        <Button asChild variant="ghost" size="sm">
          <Link href="/notes">View queue</Link>
        </Button>
      </div>
      <ul className="space-y-3">
        {reminders.map((reminder) => (
          <li
            key={reminder.id}
            className="flex items-start justify-between rounded-2xl border border-border/70 p-4"
          >
            <div>
              <p className="text-sm font-semibold text-foreground">{reminder.title}</p>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                {formatDistanceToNow(new Date(reminder.due), { addSuffix: true })}
              </p>
            </div>
            <span className="text-xs font-semibold uppercase tracking-wide text-warning">{reminder.status}</span>
          </li>
        ))}
        {reminders.length === 0 && (
          <p className="text-sm text-muted-foreground">No reminders scheduled.</p>
        )}
      </ul>
    </Card>
  );
}
