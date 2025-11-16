import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

type PageHeaderProps = HTMLAttributes<HTMLDivElement> & {
  title: string;
  description?: string;
  actions?: ReactNode;
};

export function PageHeader({
  title,
  description,
  actions,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-4 lg:flex-row lg:items-center", className)} {...props}>
      <div className="flex-1 space-y-2">
        <p className="text-sm uppercase tracking-[0.22em] text-muted-foreground">Essentia</p>
        <div>
          <h1 className="text-3xl font-medium tracking-tight text-foreground lg:text-4xl">
            {title}
          </h1>
          {description && <p className="mt-2 text-base text-muted-foreground">{description}</p>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}
