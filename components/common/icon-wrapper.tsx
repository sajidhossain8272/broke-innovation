import * as React from "react";
import { cn } from "@/lib/utils";

export function IconWrapper({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-button border border-border bg-surface text-primary",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
