"use client";

import {
  Accessibility,
  Gauge,
  Link2,
  MonitorSmartphone,
  ScanSearch,
  SearchCheck,
  ShieldCheck,
  Waypoints,
} from "lucide-react";
import { motion } from "framer-motion";
import { FeatureCard } from "@/components/sections/FeatureCard";

const auditFeatures = [
  {
    title: "Performance Audit",
    description: "Measure Core Web Vitals and Lighthouse performance scores.",
    icon: Gauge,
  },
  {
    title: "Accessibility Review",
    description: "Identify WCAG 2.1 issues and usability problems.",
    icon: Accessibility,
  },
  {
    title: "SEO Analysis",
    description: "Detect technical and on-page SEO improvements.",
    icon: SearchCheck,
  },
  {
    title: "UX Review",
    description: "AI reviews layouts, navigation and conversion flow.",
    icon: Waypoints,
  },
  {
    title: "Security Scan",
    description: "Review HTTPS, headers and common vulnerabilities.",
    icon: ShieldCheck,
  },
  {
    title: "QA Testing",
    description: "Broken links, images, forms and functionality checks.",
    icon: Link2,
  },
  {
    title: "Conversion Review",
    description: "Improve CTAs, copy and the user journey.",
    icon: ScanSearch,
  },
  {
    title: "Responsive Testing",
    description: "Desktop, tablet and mobile compatibility analysis.",
    icon: MonitorSmartphone,
  },
] as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.1,
    },
  },
};

export function FeatureGrid() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={containerVariants}
      className="mt-10 grid gap-3 sm:grid-cols-2"
      role="list"
      aria-label="Audit capabilities"
    >
      {auditFeatures.map((feature) => (
        <FeatureCard key={feature.title} {...feature} />
      ))}
    </motion.div>
  );
}
