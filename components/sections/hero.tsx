"use client";

import Link from "next/link";
import {
  Accessibility,
  ArrowUpRight,
  BrainCircuit,
  Gauge,
  SearchCheck,
  ScanSearch,
} from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/common/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HeroIllustration } from "@/components/sections/hero-illustration";

const trustBadges = [
  { label: "AI Powered", icon: BrainCircuit },
  { label: "Lighthouse Tested", icon: Gauge },
  { label: "Accessibility Checked", icon: Accessibility },
  { label: "SEO Optimized", icon: SearchCheck },
  { label: "Performance Audited", icon: ScanSearch },
] as const;

export function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_42%,rgba(249,115,22,.12),transparent_30%),linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:auto,48px_48px,48px_48px]" />
      <Container className="relative grid min-h-[calc(100vh-5rem)] items-center gap-12 py-16 md:grid-cols-[1.04fr_.96fr] md:py-20 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <Badge variant="outline" className="border-primary/25 bg-primary/5 text-primary">
            AI-Powered Website Optimization
          </Badge>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.05, ease: "easeOut" }}
            className="mt-7 max-w-4xl text-[2.75rem] font-bold leading-[1.03] text-balance text-white sm:text-[3.5rem] md:text-[4.25rem] lg:text-[5rem]"
          >
            We design, build, and optimize digital experiences that{" "}
            <span className="brand-gradient-text">move businesses forward.</span>
          </motion.h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            Broke Innovation helps startups and businesses build faster, perform
            better, and convert more through modern engineering, AI-powered
            website audits, and exceptional product design.
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, delay: 0.12, ease: "easeOut" }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:gap-6"
          >
            <Button asChild size="lg">
              <Link href="/audit" aria-label="Get free website audit">
                Get Free Website Audit
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/work" aria-label="View our work">
                View Our Work
              </Link>
            </Button>
          </motion.div>

          <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted-foreground">
            {trustBadges.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.label} className="inline-flex items-center gap-2">
                  <Icon aria-hidden="true" className="size-4 text-primary" />
                  <span>{item.label}</span>
                </li>
              );
            })}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.24, delay: 0.08, ease: "easeOut" }}
          className="relative"
        >
          <HeroIllustration />
        </motion.div>
      </Container>
    </section>
  );
}
