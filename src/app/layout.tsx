import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SupabaseProvider } from "@/components/providers/supabase-provider";
import { ToastProvider } from "@/components/ui/toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Essentia GC · Practice OS for psychologists",
    template: "%s · Essentia GC",
  },
  description:
    "Premium operating system for psychologists to orchestrate appointments, patients, session notes, and billing with automation-ready hooks.",
  metadataBase: new URL("https://psychologists-app.local"),
  openGraph: {
    title: "Essentia GC · Practice OS for psychologists",
    description:
      "Modern multi-page workspace built on Next.js, Tailwind, Radix UI, and Supabase.",
    url: "https://psychologists-app.local",
    siteName: "Essentia GC",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SupabaseProvider>
          <ToastProvider>{children}</ToastProvider>
        </SupabaseProvider>
      </body>
    </html>
  );
}
