import { cookies } from "next/headers";
import { createServerClient, type CookieOptions } from "@supabase/ssr";

export const createServerSupabaseClient = () => {
  const cookieStore = cookies();

  const safeGet = (name: string) => {
    if (typeof cookieStore.get === "function") {
      return cookieStore.get(name)?.value;
    }
    return undefined;
  };

  const safeSet = (name: string, value: string, options: CookieOptions) => {
    if (typeof cookieStore.set === "function") {
      cookieStore.set({ name, value, ...options });
    }
  };

  const safeRemove = (name: string, options: CookieOptions) => {
    if (typeof cookieStore.delete === "function") {
      cookieStore.delete({ name, ...options });
    }
  };

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || "",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
    {
      cookies: {
        get(name: string) {
          return safeGet(name);
        },
        set(name: string, value: string, options: CookieOptions) {
          safeSet(name, value, options);
        },
        remove(name: string, options: CookieOptions) {
          safeRemove(name, options);
        },
      },
    },
  );
};
