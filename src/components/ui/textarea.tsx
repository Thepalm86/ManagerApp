"use client";

import type { TextareaHTMLAttributes } from "react";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-[140px] w-full rounded-2xl border border-input bg-transparent px-4 py-3 text-sm text-foreground transition focus-visible:ring-2 focus-visible:ring-primary/40 placeholder:text-muted-foreground",
        className,
      )}
      {...props}
    />
  ),
);

Textarea.displayName = "Textarea";
