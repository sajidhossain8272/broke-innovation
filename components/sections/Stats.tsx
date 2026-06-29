"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support" },
  { value: "100%", label: "Responsive" },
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
            staggerChildren: 0.04,
          },
        },
      }}
      className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}
    >
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          variants={{
            hidden: { opacity: 0, y: 14, scale: 0.98 },
            visible: { opacity: 1, y: 0, scale: 1 },
          }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="rounded-card border border-border bg-card px-6 py-5 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[rgba(249,115,22,.35)] hover:shadow-lift"
        >
          <p className="text-2xl font-semibold text-white">{stat.value}</p>
          <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
