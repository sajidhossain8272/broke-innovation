"use client";

import { type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

type FeatureItemProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export function FeatureItem({ title, description, icon: Icon }: FeatureItemProps) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, x: 18 },
        visible: { opacity: 1, x: 0 },
      }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex gap-4 rounded-card border border-transparent p-4 transition-colors duration-200 hover:border-[rgba(249,115,22,.35)] hover:bg-card"
    >
      <div className="mt-1 inline-flex size-10 shrink-0 items-center justify-center rounded-button border border-border bg-surface text-primary">
        <Icon aria-hidden="true" className="size-5" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">{description}</p>
      </div>
    </motion.article>
  );
}
