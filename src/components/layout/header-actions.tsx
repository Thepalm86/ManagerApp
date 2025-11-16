"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { NotificationButton } from "@/components/navigation/notification-button";
import { UserMenu } from "@/components/navigation/user-menu";

export function HeaderActions() {
  const router = useRouter();

  return (
    <div className="flex items-center gap-3">
      <Button
        variant="secondary"
        size="sm"
        onClick={() => router.push("/notes#editor")}
      >
        Quick note
      </Button>
      <Button size="sm" onClick={() => router.push("/appointments?schedule=1")}>
        New session
      </Button>
      <NotificationButton />
      <UserMenu />
    </div>
  );
}
