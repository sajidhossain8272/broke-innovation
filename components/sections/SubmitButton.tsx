"use client";

import { Loader2, Zap } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";

type SubmitButtonProps = ButtonProps & {
  loading?: boolean;
};

export function SubmitButton({
  loading = false,
  disabled,
  children,
  ...props
}: SubmitButtonProps) {
  return (
    <Button
      type="submit"
      size="lg"
      disabled={disabled || loading}
      className="relative w-full overflow-hidden transition-all duration-200 hover:scale-[1.02] active:scale-[0.99] disabled:cursor-not-allowed"
      {...props}
    >
      {/* Shimmer effect on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-500 group-hover:translate-x-full"
      />

      {loading ? (
        <>
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          <span>Analyzing Website…</span>
        </>
      ) : (
        <>
          <Zap aria-hidden="true" className="size-4" />
          <span>{children}</span>
        </>
      )}
    </Button>
  );
}
