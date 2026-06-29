"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CheckCircle2, Heart, Headphones, ShieldCheck, TrendingUp, Code2 } from "lucide-react";

const stats = [
  {
    value: "100%",
    label: "Client Satisfaction",
    icon: Heart,
    color: "#F97316"
  },
  {
    value: "98%",
    label: "Success Rate",
    icon: ShieldCheck,
    color: "#3B82F6"
  },
  {
    value: "24/7",
    label: "Support",
    icon: Headphones,
    color: "#22C55E"
  },
  {
    value: "100%",
    label: "On-Time Delivery",
    icon: CheckCircle2,
    color: "#A855F7"
  },
  {
    value: "4.8x",
    label: "Average ROI",
    icon: TrendingUp,
    color: "#EAB308"
  },
  {
    value: "100%",
    label: "Clean Code Guarantee",
    icon: Code2,
    color: "#06B6D4"
  },
] as const;

type StatsProps = {
  className?: string;
};

export function Stats({ className }: StatsProps) {
  return (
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
      className={cn("grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3", className)}
    >
      {stats.map((stat) => {
        const IconComponent = stat.icon;
        return (
          <motion.div
            key={stat.label}
            variants={{
              hidden: { opacity: 0, y: 16, scale: 0.96 },
              visible: { opacity: 1, y: 0, scale: 1 },
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="group flex items-center gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-900/10 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700 hover:bg-zinc-900/30 hover:shadow-[0_12px_30px_rgba(0,0,0,0.4)]"
          >
            {/* Left Circular Border Icon Container mimicking 1a02430d-3ea9-4fdc-80f9-25865ce89668.png */}
            <div
              style={{ "--icon-color": stat.color } as React.CSSProperties}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950/50 text-zinc-400 transition-colors duration-300 group-hover:border-[var(--icon-color)] group-hover:text-[var(--icon-color)]"
            >
              <IconComponent className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
            </div>

            {/* Metric Details Container */}
            <div>
              <p className="text-2xl font-bold tracking-tight text-white">
                {stat.value}
              </p>
              <p className="mt-0.5 text-sm font-medium text-zinc-500 transition-colors group-hover:text-zinc-400">
                {stat.label}
              </p>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}