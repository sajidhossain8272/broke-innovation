import { Container } from "@/components/common/container";
import { AuditCard } from "@/components/sections/AuditCard";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

export function AuditSection() {
  return (
    <section
      id="audit"
      aria-labelledby="audit-heading"
      className="relative overflow-hidden bg-background py-24 md:py-32"
    >
      {/* ── Background: grid + orange arcs + glowing nodes ── */}
      <AuditBackground />

      <Container className="relative z-10">
        {/* Section label + headline */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-caption font-semibold uppercase tracking-widest text-primary">
            AI Website Audit
          </p>
          <h2
            id="audit-heading"
            className="mt-4 text-balance text-heading text-white md:text-display-lg"
          >
            Discover what&apos;s holding your website back.
          </h2>
          <p className="mt-5 text-pretty text-body text-muted-foreground">
            Receive a comprehensive AI-powered website audit covering performance,
            SEO, accessibility, UX, security, best practices, and conversion
            optimization in just a few minutes.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_0.88fr] lg:gap-14">
          {/* LEFT: info panel */}
          <div>
            <Badge
              variant="outline"
              className="border-primary/25 bg-primary/5 text-primary"
            >
              <Sparkles aria-hidden="true" className="mr-1.5 size-3.5" />
              AI Powered Analysis
            </Badge>

            <h3 className="mt-6 max-w-xl text-balance text-subheading font-semibold text-white md:text-[1.75rem] md:leading-snug">
              Your QA team, SEO consultant and performance engineer —&nbsp;powered
              by AI.
            </h3>

            <p className="mt-4 max-w-lg text-pretty text-body text-muted-foreground">
              Analyze your website using Lighthouse, accessibility testing, AI UX
              reviews, SEO analysis, QA testing and performance monitoring.
            </p>

            <FeatureGrid />
          </div>

          {/* RIGHT: audit card */}
          <AuditCard />
        </div>
      </Container>
    </section>
  );
}

/* ── Inline background illustration ────────────────────────────────────────── */
function AuditBackground() {
  return (
    <>
      {/* Dot/grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.028) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.028) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Orange radial bloom top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 size-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, rgba(249,115,22,.13) 0%, transparent 65%)",
        }}
      />

      {/* SVG engineering illustration – right side */}
      <svg
        aria-hidden="true"
        viewBox="0 0 480 480"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[380px] opacity-[0.055] lg:w-[480px]"
        fill="none"
      >
        <defs>
          <filter id="bi-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Concentric rings */}
        <circle cx="240" cy="240" r="200" stroke="white" strokeOpacity=".35" />
        <circle cx="240" cy="240" r="148" stroke="white" strokeOpacity=".25" />
        <circle cx="240" cy="240" r="96" stroke="#F97316" strokeOpacity=".6" />

        {/* Orange arcs */}
        <path
          d="M96 280 A152 152 0 0 1 320 128"
          stroke="#F59E0B"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M340 160 A152 152 0 0 1 368 320"
          stroke="#F97316"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M346 354 A152 152 0 0 1 178 376"
          stroke="#EA580C"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Connector lines */}
        <line x1="96" y1="160" x2="384" y2="320" stroke="white" strokeOpacity=".3" />
        <line x1="120" y1="360" x2="400" y2="160" stroke="white" strokeOpacity=".2" />
        <line x1="240" y1="40" x2="240" y2="440" stroke="#F97316" strokeOpacity=".25" />
        <line x1="40" y1="240" x2="440" y2="240" stroke="#F97316" strokeOpacity=".2" />

        {/* Glowing nodes */}
        {(
          [
            [240, 40],
            [240, 440],
            [40, 240],
            [440, 240],
            [96, 160],
            [384, 320],
            [120, 360],
            [400, 160],
          ] as [number, number][]
        ).map(([cx, cy]) => (
          <g key={`${cx}-${cy}`} filter="url(#bi-glow)">
            <circle cx={cx} cy={cy} r="6" fill="#F97316" />
            <circle cx={cx} cy={cy} r="14" stroke="#F97316" strokeOpacity=".35" />
          </g>
        ))}
      </svg>

      {/* Single bright node accent top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-12 top-28 size-2.5 rounded-full bg-primary shadow-[0_0_24px_6px_rgba(249,115,22,.8)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-32 top-48 size-1.5 rounded-full bg-secondary shadow-[0_0_16px_4px_rgba(245,158,11,.7)]"
      />
    </>
  );
}
