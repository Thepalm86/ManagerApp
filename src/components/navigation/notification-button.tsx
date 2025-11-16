"use client";

import { BellIcon } from "lucide-react";
import { useToast } from "@/components/ui/toast";

export function NotificationButton() {
  const toast = useToast();
  return (
    <button
      type="button"
      className="relative flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-card text-muted-foreground transition hover:text-foreground"
      onClick={() =>
        toast({
          intent: "success",
          title: "All caught up",
          description: "No unresolved alerts from labs or billing right now.",
        })
      }
    >
      <BellIcon className="h-4 w-4" />
      <span className="absolute top-2.5 right-2 h-2 w-2 rounded-full bg-success"></span>
      <span className="sr-only">View notifications</span>
    </button>
  );
}
