import { Card } from "@/components/ui/card";

type Props = {
  label: string;
  value: string;
  delta: string;
};

export function MetricCard({ label, value, delta }: Props) {
  return (
    <Card className="flex flex-col gap-4 rounded-3xl border-none bg-gradient-to-br from-white to-[#f8f3ff] p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="space-y-1">
        <p className="text-3xl font-semibold tracking-tight">{value}</p>
        <p className="text-sm text-success">{delta}</p>
      </div>
    </Card>
  );
}
