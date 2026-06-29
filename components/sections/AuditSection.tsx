"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/common/container";
import { AuditCard } from "@/components/sections/AuditCard";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { Sparkles, Clock } from "lucide-react";

export function AuditSection() {
  const [timeLeft, setTimeLeft] = useState("24:00:00");

  // 24-Hour countdown engine synced with localStorage
  useEffect(() => {
    const STORAGE_KEY = "audit_countdown_target";
    let targetTime = localStorage.getItem(STORAGE_KEY);

    if (!targetTime) {
      const twentyFourHoursFromNow = Date.now() + 24 * 60 * 60 * 1000;
      localStorage.setItem(STORAGE_KEY, twentyFourHoursFromNow.toString());
      targetTime = twentyFourHoursFromNow.toString();
    }

    const interval = setInterval(() => {
      const now = Date.now();
      let diff = parseInt(targetTime!, 10) - now;

      // Reset loop for free forever logic
      if (diff <= 0) {
        const newTarget = Date.now() + 24 * 60 * 60 * 1000;
        localStorage.setItem(STORAGE_KEY, newTarget.toString());
        diff = newTarget - now;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60)).toString().padStart(2, "0");
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, "0");
      const seconds = Math.floor((diff % (1000 * 60)) / 1000).toString().padStart(2, "0");

      setTimeLeft(`${hours}:${minutes}:${seconds}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="audit"
      aria-labelledby="audit-heading"
      className="relative overflow-hidden bg-background py-24 md:py-32"
    >
      <AuditBackground />

      <Container className="relative z-10 max-w-4xl">
        {/* Simplified Header & Anchor Pricing Metrics */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/25 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="size-3.5" />
            Limited Offer Workspace
          </div>

          <h2 id="audit-heading" className="text-balance text-heading font-extrabold text-white md:text-display-lg">
            Generate Your Comprehensive Audit
          </h2>

          <div className="pt-2 flex flex-col items-center justify-center gap-3">
            <p className="text-sm text-muted-foreground max-w-lg">
              Value equivalent: <span className="line-through text-zinc-600 font-semibold">$35,000+</span> (Average QA Engineers &amp; SEO teams 6-month base salary)
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 bg-card/60 backdrop-blur px-5 py-3 rounded-xl border border-border">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">Price Today:</span>
                <span className="text-2xl font-black text-emerald-400">$0</span>
                <span className="text-xs text-emerald-500 font-bold uppercase bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">100% Free</span>
              </div>

              <div className="hidden sm:block h-4 w-px bg-border" />

              <div className="flex items-center gap-2 text-primary">
                <Clock className="size-4 animate-pulse" />
                <span className="text-xs font-mono font-bold tracking-widest bg-zinc-950 px-2.5 py-1 rounded border border-border text-primary">
                  {timeLeft}
                </span>
                <span className="text-[11px] uppercase font-bold text-muted-foreground tracking-tight">Before Reset</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Workspace Input Area */}
        <div className="w-full relative z-20">
          <div className="relative group w-full">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary via-orange-500/20 to-amber-500 opacity-20 blur-xl group-hover:opacity-25 transition duration-500 pointer-events-none" />
            <AuditCard />
          </div>
        </div>

        {/* Streamlined Feature Breakdown Block */}
        <div className="mt-24 pt-12 border-t border-border">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">
              Deep Engine Metrics
            </p>
            <h3 className="text-subheading font-bold text-white md:text-[1.75rem]">
              What you will receive in your automated document
            </h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-xl">
              Every system diagnostic tests multi-layered protocols on your infrastructure to extract actionable code fixes instantly.
            </p>
          </div>

          <div className="text-left">
            <FeatureGrid />
          </div>
        </div>
      </Container>
    </section>
  );
}

function AuditBackground() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.01) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.01) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 size-[600px] rounded-full z-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at center, rgba(249,115,22,0.04) 0%, transparent 70%)",
        }}
      />
    </>
  );
}