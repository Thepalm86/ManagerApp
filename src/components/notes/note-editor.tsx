"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useSearchParams } from "next/navigation";
import type { Patient } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";

const schema = z.object({
  patientId: z.string().min(1, "Select a patient"),
  focus: z.string().min(4, "Describe the session focus"),
  summary: z.string().min(20, "Add a summary with at least 20 characters"),
  interventions: z.string().optional(),
});

type FormShape = z.infer<typeof schema>;

type Props = {
  patients: Patient[];
};

export function NoteEditor({ patients }: Props) {
  const toast = useToast();
  const searchParams = useSearchParams();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormShape>({
    resolver: zodResolver(schema),
    defaultValues: {
      patientId: "",
      focus: "",
      summary: "",
      interventions: "",
    },
  });

  useEffect(() => {
    const patientId = searchParams?.get("patientId");
    if (patientId) {
      reset((prev) => ({ ...prev, patientId }));
    }

    const handler = (event: Event) => {
      const detail = (event as CustomEvent<Partial<FormShape>>).detail;
      if (!detail) return;
      reset((prev) => ({
        ...prev,
        ...detail,
      }));
      toast({
        intent: "success",
        title: "Template applied",
        description: "Feel free to customise before saving.",
      });
    };
    window.addEventListener("note-template-apply", handler as EventListener);
    return () => {
      window.removeEventListener("note-template-apply", handler as EventListener);
    };
  }, [reset, toast, searchParams]);

  const onSubmit = (data: FormShape) => {
    const patient = patients.find((p) => p.id === data.patientId);
    toast({
      intent: "success",
      title: "Draft saved",
      description: `Session note queued for ${patient?.fullName ?? "client"}.`,
    });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-muted-foreground">
          Client
          <select
            {...register("patientId")}
            disabled={patients.length === 0}
            className="h-11 w-full rounded-2xl border border-input bg-transparent px-4 text-sm text-foreground focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <option value="">{patients.length === 0 ? "Add a patient first" : "Select patient"}</option>
            {patients.map((patient) => (
              <option value={patient.id} key={patient.id}>
                {patient.fullName}
              </option>
            ))}
          </select>
          {errors.patientId && (
            <p className="text-xs text-destructive">{errors.patientId.message}</p>
          )}
        </label>
        <label className="space-y-2 text-sm text-muted-foreground">
          Session focus
          <Input placeholder="Breath work + schema repair" {...register("focus")} />
          {errors.focus && <p className="text-xs text-destructive">{errors.focus.message}</p>}
        </label>
      </div>
      <label className="space-y-2 text-sm text-muted-foreground">
        Summary
        <Textarea placeholder="Document presenting patterns, homework, and follow-up actions..." {...register("summary")} />
        {errors.summary && <p className="text-xs text-destructive">{errors.summary.message}</p>}
      </label>
      <label className="space-y-2 text-sm text-muted-foreground">
        Interventions + trackers
        <Textarea
          placeholder="Grounding, CBT thought record, biofeedback tracking, medication check-in..."
          {...register("interventions")}
          className="min-h-[110px]"
        />
      </label>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" loading={isSubmitting}>
          Save draft
        </Button>
        <Button type="button" variant="ghost" onClick={() => reset()}>
          Reset
        </Button>
      </div>
    </form>
  );
}
