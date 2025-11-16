"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

export function NewPatientDialog() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", plan: "Private" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("Unable to create patient");
      toast({
        intent: "success",
        title: "Patient added",
        description: `${form.fullName} queued for onboarding.`,
      });
      setForm({ fullName: "", email: "", plan: "Private" });
      setOpen(false);
    } catch (error) {
      toast({
        intent: "destructive",
        title: "Failed to add patient",
        description: (error as Error).message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button>New patient</Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-border bg-card p-6 shadow-soft focus-visible:outline-none">
          <Dialog.Title className="text-lg font-semibold text-foreground">
            Add patient
          </Dialog.Title>
          <Dialog.Description className="text-sm text-muted-foreground">
            Capture essential onboarding information.
          </Dialog.Description>
          <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
            <label className="flex flex-col gap-2 text-sm text-muted-foreground">
              Full name
              <Input
                value={form.fullName}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, fullName: event.target.value }))
                }
                required
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-muted-foreground">
              Email
              <Input
                type="email"
                value={form.email}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, email: event.target.value }))
                }
                required
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-muted-foreground">
              Plan
              <Input
                value={form.plan}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, plan: event.target.value }))
                }
              />
            </label>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" loading={isSubmitting}>
                Save
              </Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
