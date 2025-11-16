"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createBrowserSupabaseClient } from "@/lib/supabase/browser-client";

const SupabaseContext = createContext<SupabaseClient | null>(null);

type Props = {
  children: React.ReactNode;
};

export function SupabaseProvider({ children }: Props) {
  const [client] = useState(() => createBrowserSupabaseClient());
  const value = useMemo(() => client, [client]);

  return <SupabaseContext.Provider value={value}>{children}</SupabaseContext.Provider>;
}

export const useSupabase = () => {
  const context = useContext(SupabaseContext);

  if (!context) {
    throw new Error("useSupabase must be used within SupabaseProvider");
  }

  return context;
};
