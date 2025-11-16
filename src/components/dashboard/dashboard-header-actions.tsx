"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";
import type { DashboardMetrics, Patient } from "@/types";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

type Props = {
  metrics: DashboardMetrics;
  spotlight?: Patient | null;
};

export function DashboardHeaderActions({ metrics, spotlight }: Props) {
  const router = useRouter();
  const toast = useToast();

  const handleShare = useCallback(async () => {
    const snapshot = [
      `Total patients: ${metrics.totalPatients}`,
      `Sessions today: ${metrics.sessionsToday}`,
      `Collected this month: $${metrics.collectedThisMonth}`,
      `Overdue balance: $${metrics.overdueBalance}`,
    ].join("\n");

    const spotlightText = spotlight
      ? `\nSpotlight: ${spotlight.fullName}${
          spotlight.focusAreas.length > 0 ? ` — focus on ${spotlight.focusAreas.join(", ")}` : ""
        }`
      : "";

    const text = `Essentia studio snapshot\n${snapshot}${spotlightText}`;

    if (navigator.share) {
      try {
        await navigator.share({ title: "Studio snapshot", text });
        toast({
          intent: "success",
          title: "Shared",
          description: "Snapshot sent via the native share sheet.",
        });
        return;
      } catch (error) {
        if ((error as DOMException).name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(text);
      toast({
        intent: "success",
        title: "Snapshot copied",
        description: "Ready to paste in Slack or email.",
      });
    } catch {
      toast({
        intent: "destructive",
        title: "Unable to copy snapshot",
        description: "Clipboard permissions denied.",
      });
    }
  }, [toast]);

  return (
    <>
      <Button variant="ghost" onClick={handleShare}>
        Share snapshot
      </Button>
      <Button onClick={() => router.push("/notes?mode=record")}>
        Record session
      </Button>
    </>
  );
}
