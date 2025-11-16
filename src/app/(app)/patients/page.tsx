import { PageHeader } from "@/components/ui/page-header";
import { PatientDirectory } from "@/components/patients/patient-directory";
import { ImportPatientsButton } from "@/components/patients/import-patients-button";
import { NewPatientDialog } from "@/components/patients/new-patient-dialog";
import { getPatients } from "@/lib/queries";

export default async function PatientsPage() {
  const patients = await getPatients();
  return (
    <div className="space-y-8">
      <PageHeader
        title="Patients"
        description="A curated directory with progress, balances, and focus areas."
        actions={
          <>
            <ImportPatientsButton />
            <NewPatientDialog />
          </>
        }
      />
      <PatientDirectory patients={patients} />
    </div>
  );
}
