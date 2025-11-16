"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export function ImportPatientsButton() {
  const inputRef = useRef<HTMLInputElement>(null);
  const toast = useToast();

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const text = await file.text();
    const rows = text
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const records = rows
      .map((row) => {
        const [fullName, email, plan = "Private"] = row.split(",");
        if (!fullName || !email) return null;
        return { fullName: fullName.trim(), email: email.trim(), plan: plan.trim() };
      })
      .filter(Boolean);

    toast({
      intent: "success",
      title: "Import complete",
      description: `Parsed ${records.length} patient${records.length === 1 ? "" : "s"}.`,
    });
    event.target.value = "";
  };

  return (
    <>
      <Button variant="ghost" onClick={() => inputRef.current?.click()}>
        Import CSV
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept=".csv,text/csv"
        className="hidden"
        onChange={handleFileChange}
      />
    </>
  );
}
