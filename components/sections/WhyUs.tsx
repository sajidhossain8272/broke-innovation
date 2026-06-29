"use client";

import { Accessibility, BrainCircuit, Gauge, Workflow } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/common/container";
import { SVGIllustration } from "@/components/sections/SVGIllustration";
import { FeatureItem } from "@/components/sections/FeatureItem";

const features = [
  {
    title: "Performance First",
    description: "Every project is optimized for speed and Core Web Vitals.",
    icon: Gauge,
  },
  {
    title: "Accessibility by Default",
    description: "Inclusive interfaces that meet modern accessibility standards.",
    icon: Accessibility,
  },
  {
    title: "Modern Engineering",
    description: "Built using scalable technologies and clean architecture.",
    icon: Workflow,
  },
  {
    title: "AI-Powered Workflow",
    description: "We use AI to improve development speed without sacrificing quality.",
    icon: BrainCircuit,
  },
] as const;

export function WhyUs() {
  return (
    <section id="why-us" aria-labelledby="why-us-title" className="bg-surface/40 py-24 md:py-32">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="rounded-2xl border border-border bg-card shadow-soft-glow"
        >
          <SVGIllustration />
        </motion.div>

        <div>
          <motion.h2
            id="why-us-title"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="text-heading text-balance text-white"
          >
            Why businesses choose Broke Innovation
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.05,
                },
              },
            }}
            className="mt-8 grid gap-3"
          >
            {features.map((feature) => (
              <FeatureItem key={feature.title} {...feature} />
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
