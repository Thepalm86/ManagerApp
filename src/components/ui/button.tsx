"use client";

import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
} from "react";
import type { ButtonHTMLAttributes, ReactElement, ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-primary text-primary-foreground shadow-soft hover:bg-primary/90 focus-visible:ring-primary/70",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:ring-secondary-foreground/20",
  ghost:
    "bg-transparent text-foreground hover:bg-muted focus-visible:ring-muted-foreground/20",
  outline:
    "border border-input bg-transparent hover:bg-muted focus-visible:ring-muted-foreground/30",
  destructive:
    "bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-destructive/50",
  subtle:
    "bg-muted text-foreground hover:bg-muted/80 focus-visible:ring-muted-foreground/30",
  link: "text-primary underline-offset-4 hover:underline focus-visible:ring-0 focus-visible:underline",
} as const;

const sizes = {
  sm: "h-9 rounded-full px-4 text-sm",
  md: "h-11 rounded-full px-6 text-sm",
  lg: "h-12 rounded-full px-8 text-base",
  icon: "h-10 w-10 rounded-full",
} as const;

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  loading?: boolean;
};

const getSingleChild = (children: ReactNode): ReactElement | null => {
  const childArray = Children.toArray(children).filter((child) => {
    if (child === null || child === undefined || child === false) {
      return false;
    }
    if (typeof child === "string") {
      return child.trim().length > 0;
    }
    return true;
  });

  if (childArray.length === 0) {
    return null;
  }

  if (!isValidElement(childArray[0])) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("Button with `asChild` expects a single React element child.");
    }
    return null;
  }

  if (childArray.length > 1 && process.env.NODE_ENV !== "production") {
    console.warn("Button with `asChild` received multiple children; only the first element will be used.");
  }

  return childArray[0];
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      asChild = false,
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      children,
      type,
      ...props
    },
    ref,
  ) => {
    const asChildContent = asChild ? getSingleChild(children) : null;
    const baseClassName = cn(
      "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
      variants[variant],
      sizes[size],
      className,
    );

    const loadingIndicator = (
      <span
        className="inline-flex h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        aria-hidden="true"
      />
    );

    if (asChild) {
      if (!asChildContent) {
        if (process.env.NODE_ENV !== "production") {
          console.error("Button `asChild` requires a single React element child.");
        }
        return null;
      }
      return cloneElement(asChildContent, {
        ref,
        className: cn(baseClassName, asChildContent.props.className),
        "aria-busy": loading || undefined,
        "aria-disabled": disabled || loading || undefined,
        "data-loading": loading ? "true" : undefined,
        ...props,
      });
    }

    return (
      <button
        ref={ref}
        type={type ?? "button"}
        className={baseClassName}
        aria-busy={loading}
        disabled={disabled || loading}
        {...props}
      >
        {loading && loadingIndicator}
        <span>{children}</span>
      </button>
    );
  },
);

Button.displayName = "Button";
