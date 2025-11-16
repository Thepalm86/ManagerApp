import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import type { Patient } from "@/types";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Props = {
  patients: Patient[];
};

export function PatientDirectory({ patients }: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {patients.map((patient) => (
        <Card key={patient.id} className="space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-lg font-semibold text-foreground">{patient.fullName}</p>
              <p className="text-sm text-muted-foreground">
                {patient.city} · {patient.plan}
              </p>
            </div>
            <Link
              href={`/patients/${patient.id}`}
              className="rounded-full border border-border/60 p-2 text-muted-foreground transition hover:text-foreground"
            >
              <ArrowUpRightIcon className="h-4 w-4" />
              <span className="sr-only">Open patient profile</span>
            </Link>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Progress</p>
            <div className="mt-2 h-2 rounded-full bg-muted">
              <div
                className={cn("h-2 rounded-full bg-primary")}
                style={{ width: `${patient.progress}%` }}
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {patient.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="text-sm text-muted-foreground">
            Outstanding balance:{" "}
            <span className={patient.outstandingBalance > 0 ? "text-warning font-semibold" : "text-success font-semibold"}>
              ${patient.outstandingBalance}
            </span>
          </div>
        </Card>
      ))}
    </div>
  );
}
