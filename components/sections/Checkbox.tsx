"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
};

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, ...props }, ref) => {
    const checkboxId = id ?? props.name;

    return (
      <label
        htmlFor={checkboxId}
        className="group flex cursor-pointer select-none items-center gap-3 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
      >
        {/* Custom checkbox visual */}
        <span className="relative inline-flex size-[18px] shrink-0 items-center justify-center rounded-[5px] border border-input bg-surface transition-all duration-200 group-hover:border-primary/50">
          <input
            id={checkboxId}
            ref={ref}
            type="checkbox"
            className={cn(
              "peer absolute inset-0 cursor-pointer opacity-0 focus-visible:outline-none",
              className
            )}
            {...props}
          />
          {/* Fill layer */}
          <span className="absolute inset-0 scale-75 rounded-[4px] bg-primary opacity-0 transition-all duration-150 peer-checked:scale-100 peer-checked:opacity-100" />
          {/* Check icon */}
          <Check
            aria-hidden="true"
            strokeWidth={3}
            className="relative z-10 size-2.5 scale-50 text-white opacity-0 transition-all duration-150 peer-checked:scale-100 peer-checked:opacity-100"
          />
        </span>
        <span>{label}</span>
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";
