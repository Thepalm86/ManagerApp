import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingAppointments() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-14 w-1/2" />
      <Skeleton className="h-[420px] w-full" />
      <Skeleton className="h-[360px] w-full" />
    </div>
  );
}
