import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { PatientProfile } from "@/components/patients/patient-profile";
import { PatientActionButtons } from "@/components/patients/patient-action-buttons";
import { getPatientById, getSessionNotesForPatient } from "@/lib/queries";

type Props = {
  params: { patientId: string };
};

export default async function PatientProfilePage({ params }: Props) {
  const { patientId } = params;
  const patient = await getPatientById(patientId);
  if (!patient) {
    notFound();
  }
  const notes = await getSessionNotesForPatient(patientId);

  return (
    <div className="space-y-8">
      <PageHeader
        title={patient.fullName}
        description="Session context, agreements, and outcomes in one pane."
        actions={<PatientActionButtons patient={patient} />}
      />
      <PatientProfile patient={patient} notes={notes} />
    </div>
  );
}
