"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  const toast = useToast();

  useEffect(() => {
    toast({
      intent: "destructive",
      title: "Something misfired",
      description: error.message,
    });
  }, [error, toast]);

  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div className="space-y-4 text-center">
        <h1 className="text-3xl font-semibold text-foreground">We hit a snag</h1>
        <p className="text-muted-foreground">
          The last action could not be completed. Retry or head back to the dashboard.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button variant="ghost" onClick={() => window.location.assign("/")}>
            Go home
          </Button>
          <Button onClick={reset}>Try again</Button>
        </div>
      </div>
    </div>
  );
}
