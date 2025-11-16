"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { addMinutes, formatISO } from "date-fns";
import type { Patient } from "@/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

type FormState = {
  patientId: string;
  start: string;
  duration: number;
  location: string;
  mode: "telehealth" | "in-person";
};

const createDefaultState = (): FormState => ({
  patientId: "",
  start: formatISO(addMinutes(new Date(), 60)).slice(0, 16),
  duration: 50,
  location: "Telehealth · Secure link",
  mode: "telehealth",
});

type Props = {
  patients: Patient[];
};

export function ScheduleSessionDialog({ patients }: Props) {
  const toast = useToast();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(createDefaultState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const hasPatients = patients.length > 0;

  useEffect(() => {
    if (searchParams?.get("schedule") === "1") {
      setOpen(true);
      router.replace("/appointments");
    }
  }, [router, searchParams]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.patientId) {
      toast({
        intent: "destructive",
        title: "Select a patient",
        description: "Choose who this session is for.",
      });
      return;
    }
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        throw new Error("Failed to schedule");
      }
      toast({
        intent: "success",
        title: "Session scheduled",
        description: "Added to the automation queue.",
      });
      setForm(createDefaultState());
      setOpen(false);
    } catch (error) {
      toast({
        intent: "destructive",
        title: "Unable to schedule",
        description: (error as Error).message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button>Schedule session</Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-border bg-card p-6 shadow-soft focus-visible:outline-none">
          <Dialog.Title className="text-lg font-semibold text-foreground">
            Schedule session
          </Dialog.Title>
          <Dialog.Description className="text-sm text-muted-foreground">
            Send booking details to the client and automation stack.
          </Dialog.Description>
          <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
            <label className="flex flex-col gap-2 text-sm text-muted-foreground">
              Client
              <select
                value={form.patientId}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, patientId: event.target.value }))
                }
                disabled={!hasPatients}
                className={cn(
                  "h-11 rounded-2xl border border-input bg-transparent px-4 text-foreground",
                  !hasPatients && "opacity-60",
                )}
              >
                <option value="">{hasPatients ? "Select patient" : "Add a patient first"}</option>
                {patients.map((patient) => (
                  <option value={patient.id} key={patient.id}>
                    {patient.fullName}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm text-muted-foreground">
              Start
              <Input
                type="datetime-local"
                value={form.start}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, start: event.target.value }))
                }
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm text-muted-foreground">
                Duration (minutes)
                <Input
                  type="number"
                  min={25}
                  max={90}
                  value={form.duration}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      duration: Number(event.target.value),
                    }))
                  }
                />
              </label>
              <label className="flex flex-col gap-2 text-sm text-muted-foreground">
                Mode
                <select
                  value={form.mode}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      mode: event.target.value as "telehealth" | "in-person",
                    }))
                  }
                  className="h-11 rounded-2xl border border-input bg-transparent px-4 text-foreground"
                >
                  <option value="telehealth">Telehealth</option>
                  <option value="in-person">In person</option>
                </select>
              </label>
            </div>
            <label className="flex flex-col gap-2 text-sm text-muted-foreground">
              Location / Link
              <Input
                value={form.location}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, location: event.target.value }))
                }
              />
            </label>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" loading={isSubmitting} disabled={!hasPatients}>
                Add session
              </Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
