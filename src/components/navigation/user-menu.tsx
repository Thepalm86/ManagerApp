"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { LogOutIcon, Settings2Icon, SparklesIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function UserMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="flex items-center gap-3 rounded-full border border-border/70 bg-card px-3 py-1.5 text-left text-sm font-medium text-foreground transition hover:border-border focus-visible:outline-none">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
          EA
        </span>
        <span className="hidden flex-col leading-tight text-left md:flex">
          <span>Dr. Elora Ayres</span>
          <span className="text-xs text-muted-foreground">Founder · Essentia GC</span>
        </span>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={12}
          className="min-w-[220px] rounded-3xl border border-border bg-card p-2 text-sm shadow-soft focus-visible:outline-none"
        >
          <DropdownMenu.Label className="px-3 py-2 text-xs uppercase tracking-wide text-muted-foreground">
            Workspace
          </DropdownMenu.Label>
          <DropdownMenu.Item className={itemStyles}>
            <SparklesIcon className="h-4 w-4" />
            Upgrade to Studio
          </DropdownMenu.Item>
          <DropdownMenu.Item className={itemStyles}>
            <Settings2Icon className="h-4 w-4" />
            Settings
          </DropdownMenu.Item>
          <DropdownMenu.Separator className="my-2 h-px bg-border" />
          <DropdownMenu.Item className={cn(itemStyles, "text-destructive")}>
            <LogOutIcon className="h-4 w-4" />
            Sign out
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

const itemStyles =
  "flex cursor-pointer select-none items-center gap-3 rounded-2xl px-3 py-2 text-foreground transition hover:bg-muted focus:bg-muted focus-visible:outline-none";
