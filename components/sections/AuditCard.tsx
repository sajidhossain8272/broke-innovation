"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, ArrowRight, Globe, Check, Mail, Loader2, FileText } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type FunnelStep = "IDLE" | "PROCESSING" | "EMAIL_MODAL" | "SUCCESS";

export function AuditCard() {
  const [step, setStep] = useState<FunnelStep>("IDLE");
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [progress, setProgress] = useState(0);

  const processSteps = [
    { label: "Performance", triggerAt: 15 },
    { label: "SEO", triggerAt: 40 },
    { label: "Accessibility", triggerAt: 70 },
    { label: "Security", triggerAt: 90 },
  ];

  useEffect(() => {
    if (step !== "PROCESSING") return;

    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setStep("EMAIL_MODAL"), 600);
          return 100;
        }
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 200);

    return () => clearInterval(interval);
  }, [step]);

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setStep("PROCESSING");
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStep("SUCCESS");
  };

  const resetFunnel = () => {
    setUrl("");
    setEmail("");
    setProgress(0);
    setStep("IDLE");
  };

  return (
    /* Expanded the width of the card wrapper container to max-w-5xl */
    <div className="w-full max-w-5xl mx-auto relative px-4 py-20 selection:bg-primary/30">
      <AnimatePresence mode="wait">
        {/* LANDING / HERO CARD STATE */}
        {step === "IDLE" && (
          <motion.div
            key="idle-state"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full rounded-3xl border border-white/10 bg-zinc-950/70 backdrop-blur-xl p-8 sm:p-12 shadow-[0_20px_80px_rgba(0,0,0,0.45)] text-center overflow-hidden"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.03] via-transparent to-transparent pointer-events-none" />

            <div className="flex flex-col items-center mb-10">

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl max-w-xl mx-auto leading-[1.15]">
                Get Your Website Score <span className="text-zinc-400 font-medium block text-2xl sm:text-3xl mt-1">in under 60 seconds</span>
              </h1>
              <p className="mt-4 text-base text-zinc-400 max-w-md mx-auto leading-relaxed">
                Analyze your website&apos;s performance, SEO, accessibility, and security instantly.
              </p>
            </div>

            <form onSubmit={handleUrlSubmit} className="space-y-4 max-w-xl mx-auto">
              <div className="relative group">
                <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-primary transition-colors">
                  <Globe className="h-5 w-5" />
                </div>
                <input
                  type="text"
                  required
                  autoComplete="off"
                  placeholder="https://yourwebsite.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full h-[72px] pl-14 pr-6 rounded-3xl border border-white/10 bg-zinc-900/40 text-lg font-medium text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all duration-300"
                />
              </div>

              <button
                type="submit"
                className="w-full h-[72px] flex flex-col items-center justify-center rounded-3xl bg-white text-black hover:bg-zinc-100 active:scale-[0.99] transition-all duration-200 shadow-xl relative group overflow-hidden"
              >
                <div className="flex items-center gap-2 font-bold text-base text-zinc-950">
                  <span>Analyze Website</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
                <span className="text-xs font-semibold text-zinc-500 mt-0.5 tracking-wide">
                  ⚡ Free • 60 sec
                </span>
              </button>
            </form>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-5 text-sm text-zinc-400">
              <span className="flex items-center gap-1.5 font-medium">
                <Check className="h-4 w-4 text-primary stroke-[2.5]" /> 100% Free
              </span>
              <span className="w-1 h-1 rounded-full bg-zinc-800" />
              <span className="flex items-center gap-1.5 font-medium">
                <Check className="h-4 w-4 text-primary stroke-[2.5]" /> No Signup
              </span>
              <span className="w-1 h-1 rounded-full bg-zinc-800" />
              <span className="flex items-center gap-1.5 font-medium">
                <Check className="h-4 w-4 text-primary stroke-[2.5]" /> Instant PDF
              </span>
            </div>
          </motion.div>
        )}

        {/* PROCESSING SCREEN STATE */}
        {step === "PROCESSING" && (
          <motion.div
            key="processing-state"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="relative w-full rounded-3xl border border-white/10 bg-zinc-950/70 backdrop-blur-xl p-8 sm:p-12 shadow-[0_20px_80px_rgba(0,0,0,0.45)] text-center flex flex-col items-center justify-center min-h-[440px]"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.02] via-transparent to-transparent pointer-events-none" />

            <h3 className="text-2xl font-bold tracking-tight text-white mb-2">
              Analyzing your website
            </h3>
            <p className="text-sm text-zinc-400 mb-8 max-w-xs">
              Running live diagnostics. Estimated time: <span className="text-white font-medium">35 seconds</span>
            </p>

            <div className="w-full max-w-md mb-8">
              <div className="flex justify-between items-center text-xs font-mono text-zinc-500 mb-2">
                <span>SYSTEM_PROG</span>
                <span className="text-primary font-bold">{progress}%</span>
              </div>
              <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden p-[2px] border border-white/[0.05]">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-orange-500 rounded-full"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "easeInOut" }}
                />
              </div>
            </div>

            <div className="w-full max-w-xs space-y-3 text-left">
              {processSteps.map((stepItem) => {
                const isComplete = progress > stepItem.triggerAt;
                const isRunning = progress <= stepItem.triggerAt && progress > stepItem.triggerAt - 25;

                return (
                  <div
                    key={stepItem.label}
                    className={`flex items-center gap-3.5 text-sm font-medium transition-all duration-300 ${isComplete ? "text-zinc-300" : isRunning ? "text-primary animate-pulse" : "text-zinc-600"
                      }`}
                  >
                    <div className="flex items-center justify-center w-5 h-5 shrink-0">
                      {isComplete ? (
                        <span className="text-primary text-base font-bold">✓</span>
                      ) : isRunning ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin stroke-[2.5]" />
                      ) : (
                        <span className="text-zinc-800 text-lg">○</span>
                      )}
                    </div>
                    <span className={isComplete ? "line-through decoration-zinc-700 text-zinc-500" : ""}>
                      {stepItem.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* EMAIL MODAL OVERLAY */}
        {step === "EMAIL_MODAL" && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-xl rounded-3xl border border-white/10 bg-zinc-950 p-8 sm:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.8)] text-center"
            >
              <div className="text-3xl mb-4">🎉</div>

              <h3 className="text-2xl font-bold text-white tracking-tight">
                Your report is ready
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Enter your email to instantly receive:
              </p>

              <div className="my-6 space-y-2 text-left inline-block max-w-xs mx-auto text-zinc-300 text-sm font-medium">
                <div className="flex items-center gap-3">
                  <span className="text-primary font-bold text-base">✓</span>
                  <span>Complete PDF Audit Report</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-primary font-bold text-base">✓</span>
                  <span>Actionable Excel SEO Checklist</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-primary font-bold text-base">✓</span>
                  <span>Tailored AI Priority Task Plan</span>
                </div>
              </div>

              <form onSubmit={handleEmailSubmit} className="space-y-4 max-w-md mx-auto">
                <div className="relative text-left group">
                  <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-zinc-600 group-focus-within:text-primary transition-colors">
                    <Mail className="h-5 w-5" />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-[72px] pl-14 pr-6 rounded-3xl border border-white/10 bg-zinc-900/40 text-base font-medium text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all duration-300"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-[72px] flex flex-col items-center justify-center rounded-3xl bg-white text-black hover:bg-zinc-100 active:scale-[0.99] transition-all duration-200 shadow-lg"
                >
                  <div className="flex items-center gap-1.5 font-bold text-base text-zinc-950">
                    <span>Generate My Report</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-semibold text-zinc-500 mt-0.5 tracking-wide">
                    No signup required
                  </span>
                </button>
              </form>

              <p className="mt-5 text-xs text-zinc-600">
                No spam. One report. That&apos;s it.
              </p>
            </motion.div>
          </div>
        )}

        {/* SUCCESS STATE */}
        {step === "SUCCESS" && (
          <motion.div
            key="success-state"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="relative w-full rounded-3xl border border-white/10 bg-zinc-950/70 backdrop-blur-xl p-8 sm:p-12 shadow-[0_20px_80px_rgba(0,0,0,0.45)] text-center flex flex-col items-center justify-center min-h-[440px]"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.02] via-transparent to-transparent pointer-events-none" />

            <div className="w-14 h-14 bg-primary/10 text-primary border border-primary/20 rounded-full flex items-center justify-center mb-6 shadow-[0_4px_20px_rgba(249,115,22,0.15)]">
              <FileText className="h-6 w-6" />
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-white">
              Check your inbox
            </h3>
            <p className="mt-2 text-sm text-zinc-400 max-w-xs mx-auto leading-relaxed">
              We&apos;ve started generating your full interactive audit data and asset stack for:
            </p>

            <div className="mt-3 px-4 py-1.5 rounded-full bg-zinc-900 border border-white/5 text-primary text-sm font-semibold inline-block">
              {email}
            </div>

            <div className="mt-8 text-xs text-zinc-500 space-y-1 max-w-xs border-t border-white/[0.06] pt-6 w-full">
              <p>Estimated delivery: <span className="text-zinc-300 font-medium">2–5 minutes</span></p>
              <p>You can safely close this browser window.</p>
            </div>

            <button
              onClick={resetFunnel}
              className="mt-8 text-xs text-zinc-400 hover:text-white transition underline underline-offset-4 decoration-zinc-700"
            >
              Analyze another website
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}