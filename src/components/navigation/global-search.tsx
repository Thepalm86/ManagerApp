"use client";

import { CommandIcon, SearchIcon } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";

export function GlobalSearch() {
  const [value, setValue] = useState("");

  return (
    <label className="flex w-full max-w-md items-center gap-3 rounded-full border border-border/70 bg-card px-4 py-2 text-sm text-muted-foreground focus-within:border-primary">
      <SearchIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="sr-only">Search across the workspace</span>
      <Input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search patients, notes, invoices..."
        className="border-none px-0 text-sm focus-visible:ring-0"
      />
      <span className="hidden items-center gap-1 rounded-full bg-muted px-2 py-1 text-[11px] uppercase tracking-wide text-muted-foreground sm:flex">
        <CommandIcon className="h-3 w-3" />
        K
      </span>
    </label>
  );
}
