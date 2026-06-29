"use client";

import { motion } from "framer-motion";

export function HeroIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[34rem] overflow-hidden rounded-2xl border border-border bg-card"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(249,115,22,.18),transparent_34%),radial-gradient(circle_at_50%_50%,rgba(245,158,11,.08),transparent_46%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="absolute inset-8 rounded-full border border-white/[.06]" />
      <div className="absolute inset-16 rounded-full border border-white/[.07]" />
      <div className="absolute inset-24 rounded-full border border-primary/10" />

      <motion.div
        className="absolute left-1/2 top-1/2 size-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[18px] border-transparent border-r-primary border-t-secondary opacity-95 shadow-[0_0_80px_rgba(249,115,22,.22)]"
        animate={{ rotate: [0, 3, -2, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute left-[22%] top-[28%] h-px w-[56%] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="absolute left-[27%] top-[62%] h-px w-[48%] bg-gradient-to-r from-transparent via-primary/35 to-transparent" />
      <div className="absolute left-[34%] top-[20%] h-[60%] w-px bg-gradient-to-b from-transparent via-white/14 to-transparent" />
      <div className="absolute left-[68%] top-[18%] h-[64%] w-px bg-gradient-to-b from-transparent via-primary/18 to-transparent" />

      <motion.div
        className="absolute left-[68%] top-[25%] size-3 rounded-full bg-primary shadow-[0_0_28px_rgba(249,115,22,.9)]"
        animate={{ x: [0, 10, -4, 0], y: [0, -8, 6, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[25%] left-[27%] size-2 rounded-full bg-secondary shadow-[0_0_22px_rgba(245,158,11,.75)]"
        animate={{ x: [0, -6, 8, 0], y: [0, 6, -4, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute left-[18%] top-[20%] size-1 rounded-full bg-white/35" />
      <div className="absolute left-[78%] top-[45%] size-1 rounded-full bg-white/30" />
      <div className="absolute bottom-[18%] left-[60%] size-1 rounded-full bg-primary/70" />
      <div className="absolute bottom-[34%] right-[18%] size-1.5 rounded-full bg-white/20" />

      <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-button border border-white/[.07] bg-background/55 px-4 py-3 backdrop-blur">
        <span className="text-xs font-medium text-muted-foreground">Audit engine</span>
        <span className="text-xs font-semibold text-primary">98.7 score</span>
      </div>
    </div>
  );
}
