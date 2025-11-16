"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import type { Patient } from "@/types";

type Props = {
  patient: Patient;
};

export function PatientActionButtons({ patient }: Props) {
  const router = useRouter();
  const toast = useToast();

  const exportProfile = () => {
    const blob = new Blob([JSON.stringify(patient, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${patient.fullName.replace(/\s+/g, "_")}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast({
      intent: "success",
      title: "Export queued",
      description: "JSON summary downloaded to your device.",
    });
  };

  const startSession = () => {
    router.push(`/notes?patientId=${patient.id}`);
  };

  const shareSummary = async () => {
    const focus = patient.focusAreas.length > 0 ? patient.focusAreas.join(", ") : "General care";
    const nextSessionText = patient.nextSession
      ? `Next session ${new Date(patient.nextSession).toLocaleString()}.`
      : "Next session not scheduled.";
    const text = `${patient.fullName} — focus areas: ${focus}. ${nextSessionText}`;
    try {
      await navigator.clipboard.writeText(text);
      toast({
        intent: "success",
        title: "Summary copied",
        description: "Paste into email or Slack.",
      });
    } catch {
      toast({
        intent: "destructive",
        title: "Unable to copy",
        description: "Clipboard permissions denied.",
      });
    }
  };

  return (
    <>
      <Button variant="ghost" onClick={exportProfile}>
        Export JSON
      </Button>
      <Button onClick={startSession}>Start session</Button>
      <Button variant="outline" onClick={shareSummary}>
        Share summary
      </Button>
    </>
  );
}
