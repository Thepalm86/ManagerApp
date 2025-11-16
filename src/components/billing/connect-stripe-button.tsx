"use client";

import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export function ConnectStripeButton() {
  const toast = useToast();

  const connect = () => {
    window.open("https://dashboard.stripe.com/oauth/authorize", "_blank", "noopener,noreferrer");
    toast({
      intent: "success",
      title: "Redirecting to Stripe",
      description: "Complete the OAuth flow in the new tab.",
    });
  };

  return (
    <Button variant="ghost" onClick={connect}>
      Connect Stripe
    </Button>
  );
}
