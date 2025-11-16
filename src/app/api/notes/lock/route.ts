import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server-client";

export async function POST() {
  const supabase = createServerSupabaseClient();
  const { data: note, error } = await supabase
    .from("session_notes")
    .select("id")
    .eq("locked", false)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
  if (!note) {
    return NextResponse.json({ message: "No draft notes available" }, { status: 404 });
  }

  const lockedAt = new Date().toISOString();
  const { error: updateError } = await supabase
    .from("session_notes")
    .update({ locked: true, locked_at: lockedAt })
    .eq("id", note.id);

  if (updateError) {
    return NextResponse.json({ message: updateError.message }, { status: 500 });
  }

  return NextResponse.json({
    status: "locked",
    lockedAt,
  });
}
