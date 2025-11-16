"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useRouter, useSearchParams } from "next/navigation";
import { FileTextIcon, LockIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

const templates = [
  {
    id: "somatic",
    label: "Somatic focus",
    focus: "Somatic grounding + vagus nerve reset",
    summary:
      "Reviewed breathwork sequences and completed three grounding cycles. Assigned daily somatic check-in with tactile anchor and journaling prompt around bodily cues.",
    interventions:
      "Box breathing, 5-4-3-2-1 sensory exercise, evening body scan audio, journaling reflection.",
  },
  {
    id: "cognitive",
    label: "Cognitive reframing",
    focus: "CBT reframing for intrusive thoughts",
    summary:
      "Explored recurring intrusive loop after performance reviews. Challenged underlying beliefs around worth and drafted balanced statements. Planned micro-actions before next review.",
    interventions:
      "Thought record worksheet, reframing ladder, accountability text every Thursday.",
  },
];

export function NotesHeaderActions() {
  const toast = useToast();
  const router = useRouter();
  const params = useSearchParams();
  const [locking, setLocking] = useState(false);

  const applyTemplate = (templateId: string) => {
    const template = templates.find((entry) => entry.id === templateId);
    if (!template) return;
    const detail = {
      focus: template.focus,
      summary: template.summary,
      interventions: template.interventions,
    };
    window.dispatchEvent(new CustomEvent("note-template-apply", { detail }));
  };

  const lockLatest = async () => {
    setLocking(true);
    try {
      const response = await fetch("/api/notes/lock", { method: "POST" });
      if (!response.ok) throw new Error("Unable to lock latest note");
      toast({
        intent: "success",
        title: "Note locked",
        description: "Moves the latest draft into immutable storage.",
      });
    } catch (error) {
      toast({
        intent: "destructive",
        title: "Lock failed",
        description: (error as Error).message,
      });
    } finally {
      setLocking(false);
    }
  };

  useEffect(() => {
    if (params.get("mode") === "record") {
      router.replace("/notes");
      toast({
        intent: "success",
        title: "Recording",
        description: "Switched to note capture view.",
      });
    }
  }, [params, router, toast]);

  return (
    <>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <Button variant="ghost">Templates</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            align="end"
            sideOffset={8}
            className="min-w-[220px] rounded-2xl border border-border bg-card p-2 shadow-soft focus-visible:outline-none"
          >
            {templates.map((template) => (
              <DropdownMenu.Item
                key={template.id}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-foreground hover:bg-muted focus:bg-muted focus-visible:outline-none"
                onSelect={() => applyTemplate(template.id)}
              >
                <FileTextIcon className="h-4 w-4" />
                {template.label}
              </DropdownMenu.Item>
            ))}
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
      <Button onClick={lockLatest} disabled={locking}>
        <LockIcon className="mr-2 h-4 w-4" />
        {locking ? "Locking…" : "Lock note"}
      </Button>
    </>
  );
}
