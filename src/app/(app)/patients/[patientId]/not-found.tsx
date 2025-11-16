import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PatientNotFound() {
  return (
    <div className="grid place-items-center py-24">
      <div className="space-y-4 text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">404</p>
        <h1 className="text-3xl font-semibold text-foreground">Patient profile missing</h1>
        <p className="text-muted-foreground">
          The requested record may have been archived. Continue to the directory to choose another patient.
        </p>
        <Button asChild>
          <Link href="/patients">Back to directory</Link>
        </Button>
      </div>
    </div>
  );
}
