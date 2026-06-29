"use client";

import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

export function ServiceCard({
  title,
  description,
  href,
  icon: Icon,
}: ServiceCardProps) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 16, scale: 0.98 },
        visible: { opacity: 1, y: 0, scale: 1 },
      }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group flex min-h-64 flex-col rounded-card border border-border bg-card p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[rgba(249,115,22,.35)] hover:shadow-lift"
    >
      <div className="inline-flex size-11 items-center justify-center rounded-button border border-border bg-surface text-primary transition-colors duration-200 group-hover:border-primary/35">
        <Icon aria-hidden="true" className="size-5" />
      </div>
      <h3 className="mt-7 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
        {description}
      </p>
      <Link
        href={href}
        aria-label={`Learn more about ${title}`}
        className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors duration-150 hover:text-secondary focus-visible:rounded-sm"
      >
        Learn More
        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-150 group-hover:translate-x-1" />
      </Link>
    </motion.article>
  );
}
