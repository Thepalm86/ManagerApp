"use client";

import type { InputHTMLAttributes } from "react";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "flex h-11 w-full rounded-2xl border border-input bg-transparent px-4 text-sm text-foreground transition focus-visible:ring-2 focus-visible:ring-primary/40 placeholder:text-muted-foreground",
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
