import { currencyFormatter } from "@/lib/utils";
import type { BillingSummary as BillingSummaryType } from "@/types";
import { Card } from "@/components/ui/card";

type Props = {
  summary: BillingSummaryType;
};

export function BillingSummary({ summary }: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <SummaryTile label="Collected this month" value={currencyFormatter.format(summary.collectedThisMonth)} />
      <SummaryTile label="Pending" value={currencyFormatter.format(summary.pending)} accent="warning" />
      <SummaryTile label="Overdue" value={currencyFormatter.format(summary.overdue)} accent="destructive" />
      <SummaryTile label="Average rate" value={`$${summary.avgRate}/session`} />
    </div>
  );
}

type TileProps = {
  label: string;
  value: string;
  accent?: "warning" | "destructive";
};

const SummaryTile = ({ label, value, accent }: TileProps) => (
  <Card className="rounded-3xl border-none bg-gradient-to-br from-white to-[#eaf5ff] p-5">
    <p className="text-sm text-muted-foreground">{label}</p>
    <p
      className={
        accent === "warning"
          ? "text-2xl font-semibold text-warning"
          : accent === "destructive"
            ? "text-2xl font-semibold text-destructive"
            : "text-2xl font-semibold text-foreground"
      }
    >
      {value}
    </p>
  </Card>
);
