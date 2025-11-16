import Link from "next/link";
import type { AutomationWebhook } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Props = {
  hooks: AutomationWebhook[];
};

export function AutomationHooksPanel({ hooks }: Props) {
  return (
    <Card className="space-y-4 border-dashed border-border/70 bg-secondary/20">
      <div className="flex items-center justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Automation ready</p>
          <p className="text-lg font-semibold text-foreground">n8n Webhooks</p>
        </div>
        <Button asChild size="sm" variant="outline">
          <Link href="/api/hooks/appointments">Docs</Link>
        </Button>
      </div>
      <ul className="space-y-4">
        {hooks.map((hook) => (
          <li key={hook.path} className="rounded-2xl border border-border/60 p-4">
            <p className="font-semibold text-foreground">{hook.path}</p>
            <p className="text-sm text-muted-foreground">{hook.description}</p>
            <pre className="mt-3 rounded-2xl bg-black/80 p-3 text-xs text-white">
              {JSON.stringify(hook.samplePayload, null, 2)}
            </pre>
          </li>
        ))}
        {hooks.length === 0 && (
          <p className="text-sm text-muted-foreground">No hooks registered yet.</p>
        )}
      </ul>
    </Card>
  );
}
