"use client";

import {
  Bot,
  Gauge,
  LifeBuoy,
  Palette,
  SearchCheck,
  Settings2,
  Sparkles,
  TabletSmartphone,
} from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { ServiceCard } from "@/components/sections/ServiceCard";

const services = [
  {
    title: "Website Development",
    description: "Modern websites built with Next.js and React.",
    href: "/services/website-development",
    icon: TabletSmartphone,
  },
  {
    title: "AI Website Audit",
    description: "AI-powered performance, SEO, accessibility and UX reports.",
    href: "/audit",
    icon: Sparkles,
  },
  {
    title: "UI/UX Design",
    description: "Interfaces designed for clarity and conversions.",
    href: "/services/ui-ux-design",
    icon: Palette,
  },
  {
    title: "Web Applications",
    description: "Scalable SaaS and business applications.",
    href: "/services/web-applications",
    icon: Settings2,
  },
  {
    title: "Automation",
    description: "Business workflow automation using AI.",
    href: "/services/automation",
    icon: Bot,
  },
  {
    title: "Performance Optimization",
    description: "Improve Core Web Vitals and Lighthouse scores.",
    href: "/services/performance-optimization",
    icon: Gauge,
  },
  {
    title: "SEO Optimization",
    description: "Technical and on-page SEO improvements.",
    href: "/services/seo-optimization",
    icon: SearchCheck,
  },
  {
    title: "Maintenance & Support",
    description: "Continuous monitoring, updates and improvements.",
    href: "/services/maintenance-support",
    icon: LifeBuoy,
  },
] as const;

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-background py-24 md:py-32">
      <Container>
        <SectionHeading
          titleId="services-title"
          title="Everything you need to build, improve and scale your digital product."
          description="From websites to AI-powered automation, we help businesses move faster with modern engineering."
          className="max-w-4xl"
        />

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
          className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
