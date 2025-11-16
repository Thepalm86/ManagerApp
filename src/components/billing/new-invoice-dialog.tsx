"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useState } from "react";
import type { Patient } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

type Props = {
  patients: Patient[];
};

export function NewInvoiceDialog({ patients }: Props) {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ patientId: "", amount: 0, method: "Card" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("Unable to create invoice");
      const patient = patients.find((p) => p.id === form.patientId);
      toast({
        intent: "success",
        title: "Invoice issued",
        description: `Sent to ${patient?.fullName ?? "client"}.`,
      });
      setForm({ patientId: "", amount: 0, method: "Card" });
      setOpen(false);
    } catch (error) {
      toast({
        intent: "destructive",
        title: "Invoice failed",
        description: (error as Error).message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button>New invoice</Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-border bg-card p-6 shadow-soft focus-visible:outline-none">
          <Dialog.Title className="text-lg font-semibold text-foreground">New invoice</Dialog.Title>
          <Dialog.Description className="text-sm text-muted-foreground">
            Issue a manual invoice outside of automated billing.
          </Dialog.Description>
          <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
            <label className="flex flex-col gap-2 text-sm text-muted-foreground">
              Client
              <select
                value={form.patientId}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, patientId: event.target.value }))
                }
                required
                className="h-11 rounded-2xl border border-input bg-transparent px-4 text-foreground"
              >
                <option value="">Select patient</option>
                {patients.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.fullName}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm text-muted-foreground">
              Amount (USD)
              <Input
                type="number"
                min={10}
                value={form.amount}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, amount: Number(event.target.value) }))
                }
                required
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-muted-foreground">
              Method
              <Input
                value={form.method}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, method: event.target.value }))
                }
              />
            </label>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" loading={isSubmitting}>
                Send invoice
              </Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
