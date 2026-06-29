"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";

import { Container } from "@/components/common/container";
import { Stats } from "@/components/sections/Stats";

const clients = [
  {
    name: "Grafixr",
    url: "https://www.grafixr.com/",
    color: "#F97316",
    glowColor: "rgba(249,115,22,0.15)",
  },
  {
    name: "Quulix",
    url: "https://quulix.vercel.app/",
    color: "#3B82F6",
    glowColor: "rgba(59,130,246,0.15)",
  },
  {
    name: "PlzWork",
    url: "https://www.plzwork.app/",
    color: "#22C55E",
    glowColor: "rgba(34,197,94,0.15)",
  },
  {
    name: "Reopen",
    url: "https://reopen-xyz.vercel.app/",
    color: "#A855F7",
    glowColor: "rgba(168,85,247,0.15)",
  },
  {
    name: "Verusmart",
    url: "https://verusmart.com/",
    color: "#EC4899",
    glowColor: "rgba(236,72,153,0.15)",
  },
] as const;

function CustomClientLogo({ name }: { name: string }) {
  switch (name) {
    case "Grafixr":
      return (
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grafixr-grad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EA580C" />
              <stop offset="60%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#FDBA74" />
            </linearGradient>
          </defs>
          {/* Stylized geometric 'G' structure */}
          <path d="M40 10C23.4315 10 10 23.4315 10 40C10 56.5685 23.4315 70 40 70C53.5 70 65 61 68 48H40V34H70C70 20.7412 56.5685 10 40 10Z" fill="url(#grafixr-grad)" />
          {/* Top accent star */}
          <path d="M64 12L66.5 18L72.5 20.5L66.5 23L64 29L61.5 23L55.5 20.5L61.5 18L64 12Z" fill="#FFEFD5" />
        </svg>
      );
    case "Quulix":
      return (
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="quulix-grad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="50%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#60A5FA" />
            </linearGradient>
          </defs>
          {/* Tech Hexagonal 'Q' */}
          <path d="M40 12L64 26V54L40 68L16 54V26L40 12Z" stroke="url(#quulix-grad)" strokeWidth="8" strokeLinejoin="round" />
          <path d="M34 34H46V46H34V34Z" fill="url(#quulix-grad)" />
          <path d="M52 52L62 62" stroke="url(#quulix-grad)" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );
    case "PlzWork":
      return (
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="plzwork-grad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#4ADE80" />
            </linearGradient>
          </defs>
          {/* Digital Dash Pixel 'P' */}
          <path d="M30 15H62V43H30V55H18V15H30Z" fill="url(#plzwork-grad)" />
          <path d="M30 27H50V31H30V27Z" fill="#111827" />
          {/* Pixel blocks trail */}
          <rect x="6" y="22" width="6" height="6" fill="#16A34A" opacity="0.6" />
          <rect x="10" y="32" width="5" height="5" fill="#4ADE80" opacity="0.8" />
          <rect x="6" y="42" width="6" height="6" fill="#22C55E" />
        </svg>
      );
    case "Reopen":
      return (
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="reopen-grad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#C084FC" />
            </linearGradient>
          </defs>
          {/* Interlocking loop infinity/R shape */}
          <path d="M22 62V18H44C56 18 56 34 44 34H22" stroke="url(#reopen-grad)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M38 34L58 62" stroke="url(#reopen-grad)" strokeWidth="8" strokeLinecap="round" />
        </svg>
      );
    case "Verusmart":
      return (
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="veru-grad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DB2777" />
              <stop offset="100%" stopColor="#F472B6" />
            </linearGradient>
          </defs>
          {/* Sharp Monogram V shape */}
          <path d="M15 18L34 58C36 62 44 62 46 58L65 18" stroke="url(#veru-grad)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="40" cy="32" r="6" fill="#F472B6" />
        </svg>
      );
    default:
      return null;
  }
}

export function TrustedBy() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % clients.length);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + clients.length) % clients.length);
  }, []);

  // Auto-cycle slide index every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(handleNext, 4500);
    return () => clearInterval(timer);
  }, [handleNext]);

  // Dynamically slice exactly 3 cards seamlessly from array loop
  const getVisibleClients = () => {
    const items = [];
    for (let i = 0; i < 3; i++) {
      items.push(clients[(currentIndex + i) % clients.length]);
    }
    return items;
  };

  const remainingClients = clients.filter(
    (c) => !getVisibleClients().map((v) => v.name).includes(c.name)
  );

  // Framer Motion variations handling sliding directional state
  const slideVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? 50 : -50,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? -50 : 50,
    }),
  };

  return (
    <section
      id="trusted"
      aria-labelledby="trusted-title"
      className="bg-[#09090B] py-20 md:py-24 overflow-hidden relative"
    >
      <Container>
        <div className="mx-auto max-w-6xl relative z-10">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <span className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1 text-sm font-medium text-orange-500">
              Trusted By
            </span>

            <h2
              id="trusted-title"
              className="mt-5 text-4xl font-bold text-white md:text-5xl tracking-tight"
            >
              Trusted by startups, founders
              <br />
              and growing businesses.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg text-zinc-400">
              We've partnered with ambitious companies to design, build, and
              launch modern digital products that deliver real business results.
            </p>
          </motion.div>

          {/* Interactive Showcase Display */}
          <div className="relative mt-16 flex items-center justify-between gap-4">

            {/* Left Control Arrow */}
            <button
              onClick={handlePrev}
              className="hidden md:flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:text-white hover:border-zinc-700 transition"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Slide Track view window wrapper */}
            <div className="w-full overflow-hidden">
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                  {getVisibleClients().map((client) => (
                    <motion.div
                      key={client.name}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{
                        x: { type: "spring", stiffness: 260, damping: 28 },
                        opacity: { duration: 0.2 },
                      }}
                      className="w-full"
                    >
                      <Link
                        href={client.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ "--glow-color": client.glowColor } as React.CSSProperties}
                        className="group relative flex flex-col items-center justify-center rounded-2xl border border-zinc-800/80 bg-zinc-900/20 p-10 text-center transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700 hover:bg-zinc-900/40 hover:shadow-[0_24px_50px_var(--glow-color)]"
                      >
                        {/* Upper-right External Link indicator */}
                        <ExternalLink className="absolute top-5 right-5 h-4 w-4 text-zinc-600 transition-colors group-hover:text-zinc-400" />

                        {/* High Fidelity Logo Container */}
                        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-zinc-950/40 border border-zinc-800/50 group-hover:scale-105 transition-transform duration-300">
                          <CustomClientLogo name={client.name} />
                        </div>

                        <h3 className="text-xl font-bold text-white tracking-wide">
                          {client.name}
                        </h3>
                        <p className="mt-1 text-sm text-zinc-500">
                          Trusted Client
                        </p>
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Control Arrow */}
            <button
              onClick={handleNext}
              className="hidden md:flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:text-white hover:border-zinc-700 transition"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Active Navigation Pagination Dots */}
          <div className="mt-8 flex justify-center gap-2">
            {clients.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`h-2.5 rounded-full transition-all duration-300 ${idx === currentIndex ? "w-8 bg-orange-500" : "w-2.5 bg-zinc-700 hover:bg-zinc-500"
                  }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* "Also Trusted By" Sub-row */}
          <div className="mt-14 flex items-center justify-center gap-6 text-sm text-zinc-500">
            <span>Also trusted by</span>
            <div className="flex items-center gap-6">
              {remainingClients.map((client) => (
                <div key={client.name} className="flex items-center gap-2 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition duration-300">
                  <div className="scale-50 w-10 h-10 flex items-center justify-center">
                    <CustomClientLogo name={client.name} />
                  </div>
                  <span className="text-zinc-400 font-medium">{client.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Stats Grid Component */}
          <Stats className="mt-20 border-t border-zinc-900 pt-16" />
        </div>
      </Container>
    </section>
  );
}