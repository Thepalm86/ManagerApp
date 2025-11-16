"use client";

import { useState } from "react";
import type { Patient } from "@/types";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { ScheduleSessionDialog } from "@/components/appointments/schedule-session-dialog";

type Props = {
  patients: Patient[];
};

export function AppointmentsHeaderActions({ patients }: Props) {
  const toast = useToast();
  const [syncing, setSyncing] = useState(false);

  const syncCalendly = async () => {
    setSyncing(true);
    try {
      const response = await fetch("/api/integrations/calendly/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ includePast: true }),
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.message ?? "Sync failed");
      }
      toast({
        intent: "success",
        title: "Calendly sync complete",
        description: `Fetched ${payload.synced} upcoming sessions.`,
      });
    } catch (error) {
      toast({
        intent: "destructive",
        title: "Calendly sync failed",
        description: (error as Error).message,
      });
    } finally {
      setSyncing(false);
    }
  };

  return (
    <>
      <Button variant="ghost" onClick={syncCalendly} disabled={syncing}>
        {syncing ? "Syncing…" : "Sync Calendly"}
      </Button>
      <ScheduleSessionDialog patients={patients} />
    </>
  );
}
