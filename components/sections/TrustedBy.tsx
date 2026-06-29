"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/common/container";
import { Stats } from "@/components/sections/Stats";

const logos = [
  "Northstar",
  "Atlas Labs",
  "Vectorly",
  "Kinetic",
  "Signalhaus",
  "Launchgrid",
] as const;

export function TrustedBy() {
  return (
    <section id="trusted" aria-labelledby="trusted-by-title" className="bg-surface/40 py-20 md:py-24">
      <Container>
        <div className="mx-auto max-w-5xl text-center">
          <motion.h2
            id="trusted-by-title"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="text-subheading text-balance text-white md:text-heading"
          >
            Trusted by startups, founders and growing businesses.
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.035,
                },
              },
            }}
            className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6"
          >
            {logos.map((logo) => (
              <motion.div
                key={logo}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="group flex h-20 items-center justify-center rounded-card border border-border bg-background/55 px-4 text-sm font-semibold text-muted-foreground grayscale transition-all duration-200 hover:-translate-y-0.5 hover:border-white/15 hover:text-white"
              >
                <span className="tracking-normal">{logo}</span>
              </motion.div>
            ))}
          </motion.div>

          <Stats className="mt-10" />
        </div>
      </Container>
    </section>
  );
}
