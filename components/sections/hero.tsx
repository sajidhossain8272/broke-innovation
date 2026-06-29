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
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_42%,rgba(249,115,22,.12),transparent_30%),linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px)] bg-[size:auto,48px_48px,48px_48px]" />

      <Container className="relative grid min-h-[calc(100vh-5rem)] items-center gap-14 py-16 md:grid-cols-[1.15fr_.85fr] lg:gap-20">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-3xl"
        >
          <Badge
            variant="outline"
            className="border-primary/25 bg-primary/5 text-primary"
          >
            AI-Powered Website Optimization
          </Badge>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="mt-6 max-w-2xl text-[3.25rem] font-bold leading-[0.9] tracking-[-0.06em] text-white sm:text-[4.5rem] md:text-[5.5rem] lg:text-[6rem]"
          >
            We build
            <br />
            websites that
            <br />
            <span className="brand-gradient-text">
              grow businesses.
            </span>
          </motion.h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground">
            We help startups and growing businesses design, build, and optimize
            high-performing websites that load faster, rank higher on Google,
            and convert more visitors into customers.
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.15 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
          >
            <Button asChild size="lg">
              <Link href="/audit">
                Get Free Website Audit
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button asChild variant="secondary" size="lg">
              <Link href="/work">View Our Work</Link>
            </Button>
          </motion.div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            {trustBadges.map((item) => {
              const Icon = item.icon;

              return (
                <li
                  key={item.label}
                  className="inline-flex items-center gap-2"
                >
                  <Icon className="size-4 text-primary" />
                  <span>{item.label}</span>
                </li>
              );
            })}
          </ul>
        </motion.div>

        {/* Right Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="relative flex justify-center lg:justify-end"
        >
          <HeroIllustration />
        </motion.div>
      </Container>
    </section>
  );
}