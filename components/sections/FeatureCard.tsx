"use client";

import { type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

type FeatureCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export function FeatureCard({ title, description, icon: Icon }: FeatureCardProps) {
  return (
    <motion.article
      variants={itemVariants}
      transition={{ duration: 0.28, ease: "easeOut" }}
      role="listitem"
      className="group relative overflow-hidden rounded-xl border border-border bg-card/70 p-4 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_8px_32px_rgba(0,0,0,.28)]"
    >
      {/* Subtle orange corner glow on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 size-16 rounded-full bg-primary/10 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="flex items-start gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface transition-colors duration-200 group-hover:border-primary/30 group-hover:bg-primary/10">
          <Icon aria-hidden="true" className="size-4 text-primary" />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white">{title}</h4>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
