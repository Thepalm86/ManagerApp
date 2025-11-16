import { PageHeader } from "@/components/ui/page-header";
import { NoteEditor } from "@/components/notes/note-editor";
import { SessionNoteList } from "@/components/notes/session-note-list";
import { NotesHeaderActions } from "@/components/notes/notes-header-actions";
import { getPatients, getRecentSessionNotes } from "@/lib/queries";

export default async function NotesPage() {
  const [patients, notes] = await Promise.all([getPatients(), getRecentSessionNotes(8)]);
  return (
    <div className="space-y-8">
      <PageHeader
        title="Session notes"
        description="Structured documentation with guardrails, exports, and automation-ready payloads."
        actions={<NotesHeaderActions />}
      />
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft" id="editor">
          <NoteEditor patients={patients} />
        </div>
        <SessionNoteList notes={notes} />
      </div>
    </div>
  );
}
