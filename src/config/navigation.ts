import type { LucideIcon } from "lucide-react";
import {
  CalendarDays,
  LayoutGrid,
  NotebookPen,
  Users2,
  Wallet2,
} from "lucide-react";

export type NavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const navigation: NavigationItem[] = [
  { label: "Home", href: "/", icon: LayoutGrid },
  { label: "Appointments", href: "/appointments", icon: CalendarDays },
  { label: "Patients", href: "/patients", icon: Users2 },
  { label: "Notes", href: "/notes", icon: NotebookPen },
  { label: "Billing", href: "/billing", icon: Wallet2 },
];
