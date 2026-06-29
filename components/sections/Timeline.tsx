"use client";

import { Code2, Compass, Figma, Rocket, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type TimelineStep = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const steps: TimelineStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understand goals and challenges.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Design",
    description: "Prototype and validate.",
    icon: Figma,
  },
  {
    number: "03",
    title: "Develop",
    description: "Build with modern technologies.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch & Optimize",
    description: "Deploy, monitor and continuously improve.",
    icon: Rocket,
  },
];

export function Timeline() {
  return (
    <motion.ol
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
      className="relative mt-12 grid gap-5 md:grid-cols-4"
    >
      <div
        aria-hidden="true"
        className="absolute left-6 top-0 h-full w-px bg-primary/25 md:left-0 md:top-12 md:h-px md:w-full"
      />
      {steps.map((step, index) => {
        const Icon = step.icon;

        return (
          <motion.li
            key={step.title}
            variants={{
              hidden: { opacity: 0, y: 16, scale: 0.98 },
              visible: { opacity: 1, y: 0, scale: 1 },
            }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={cn(
              "group relative rounded-card border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[rgba(249,115,22,.35)] hover:shadow-lift",
              index === 0 && "md:ml-0",
            )}
          >
            <div className="relative z-10 inline-flex size-12 items-center justify-center rounded-button border border-primary/25 bg-background text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
              <Icon aria-hidden="true" className="size-5" />
            </div>
            <p className="mt-7 text-4xl font-bold text-white/12 transition-colors duration-200 group-hover:text-primary/30">
              {step.number}
            </p>
            <h3 className="mt-3 text-xl font-semibold text-white">{step.title}</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              {step.description}
            </p>
          </motion.li>
        );
      })}
    </motion.ol>
  );
}
