import Link from "next/link";
import type { ReactNode } from "react";
import { MainNav } from "@/components/navigation/main-nav";
import { GlobalSearch } from "@/components/navigation/global-search";
import { HeaderActions } from "@/components/layout/header-actions";

type Props = {
  children: ReactNode;
};

export function AppShell({ children }: Props) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(129,148,255,0.15),_transparent_50%)]">
      <div className="mx-auto flex min-h-screen w-full max-w-[1400px] flex-col px-4 py-6 lg:px-8">
        <header className="rounded-3xl border border-border/60 bg-white/80 px-4 py-4 shadow-soft backdrop-blur-2xl lg:px-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <Link href="/" className="text-lg font-semibold tracking-tight text-foreground">
                Essentia GC
              </Link>
              <HeaderActions />
            </div>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <MainNav />
              <GlobalSearch />
            </div>
          </div>
        </header>
        <main className="flex-1 py-8">{children}</main>
      </div>
    </div>
  );
}
