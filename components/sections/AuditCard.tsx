"use client";

import { AuditForm } from "@/components/sections/AuditForm";
import { Checklist } from "@/components/sections/Checklist";
import { TrustBadge } from "@/components/sections/TrustBadge";

export function AuditCard() {
  return (
    <aside
      aria-label="Generate your free website audit"
      className="relative flex flex-col gap-0 overflow-hidden rounded-2xl border border-border bg-card shadow-[0_0_0_1px_rgba(249,115,22,.08),0_24px_80px_rgba(0,0,0,.36)]"
    >
      {/* Subtle inner top highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
      />

      {/* Card header */}
      <div className="px-7 pb-6 pt-8 md:px-8 md:pt-9">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Start your free audit
        </p>
        <h3 className="mt-2 text-2xl font-semibold text-white">
          Generate your report
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Submit your site and we&apos;ll run Lighthouse, accessibility, SEO, UX
          and security analysis — all in one report.
        </p>
      </div>

      {/* Divider */}
      <div className="mx-7 h-px bg-border md:mx-8" />

      {/* Form */}
      <div className="px-7 py-6 md:px-8 md:py-7">
        <AuditForm />
      </div>

      {/* Trust badges */}
      <div className="border-t border-border px-7 pb-6 pt-5 md:px-8">
        <TrustBadge />
      </div>

      {/* What you'll receive checklist */}
      <div className="border-t border-border px-7 pb-8 pt-6 md:px-8">
        <Checklist />
      </div>
    </aside>
  );
}
