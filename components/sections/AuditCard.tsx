"use client";

import React, { useState, useEffect, useRef } from "react";
import { Shield, Sparkles, ArrowRight, Search, Globe, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

// Sample dataset for autocomplete suggestions
const POPULAR_DOMAINS = [
  "google.com",
  "github.com",
  "youtube.com",
  "amazon.com",
  "netflix.com",
  "twitter.com",
  "linkedin.com",
  "producthunt.com",
  "vercel.app",
  "shopify.com",
];

export function AuditCard() {
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  // Suggestion State Engine
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Compute suggestions based on input value
  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUrl(value);
    setActiveIndex(-1);

    if (!value.trim()) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    // Clean up input prefix for fuzzy lookup match
    const cleanValue = value.replace(/^(https?:\/\/)?(www\.)?/, "").toLowerCase();

    if (cleanValue.length > 0) {
      const filtered = POPULAR_DOMAINS.filter((domain) =>
        domain.startsWith(cleanValue)
      ).map((domain) => {
        // Preserve protocol if user already typed it
        const hasProtocol = value.match(/^(https?:\/\/)/);
        const hasWww = value.includes("www.");
        return `${hasProtocol ? hasProtocol[0] : "https://"}${hasWww ? "www." : ""}${domain}`;
      });

      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  // Keyboard navigation control (Up, Down, Enter, Escape)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      setUrl(suggestions[activeIndex]);
      setShowSuggestions(false);
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  const selectSuggestion = (selectedUrl: string) => {
    setUrl(selectedUrl);
    setShowSuggestions(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url || !email) return;
    setLoading(true);
    setTimeout(() => setLoading(false), 3000);
  };

  return (
    <aside
      aria-label="Generate your free website audit"
      className="relative w-full overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#0E0E11] p-6 sm:p-10 shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />

      {/* Header */}
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-primary block mb-2">
          Start your free audit
        </span>
        <h3 className="text-2xl font-bold text-white tracking-tight sm:text-3xl">
          Generate your comprehensive report
        </h3>
        <p className="mt-2 text-sm text-zinc-400 max-w-xl">
          Submit your site link below. We will run active remote headless chrome clusters to inspect Lighthouse values, Accessibility rulesets, UX flows, and Security vulnerabilities.
        </p>
      </div>

      <hr className="border-zinc-900 mb-8" />

      {/* Stacked Full-Width Input Layout */}
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Full-Width URL Input Container with Autocomplete Suggestions */}
        <div className="space-y-2 relative" ref={containerRef}>
          <label htmlFor="audit-url" className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
            Website URL
          </label>
          <div className="relative">
            {/* Search Icon left ornament */}
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-500">
              <Search className="h-5 w-5" />
            </div>

            <input
              id="audit-url"
              type="text"
              required
              autoComplete="off"
              placeholder="Type your website address (e.g., google.com)..."
              value={url}
              onChange={handleUrlChange}
              onKeyDown={handleKeyDown}
              onFocus={() => url && suggestions.length > 0 && setShowSuggestions(true)}
              className={`w-full h-13 pl-12 pr-4 rounded-xl border border-zinc-800 bg-zinc-950/80 text-base text-white placeholder-zinc-600 focus:outline-none focus:border-primary/80 focus:ring-1 focus:ring-primary/40 transition-all duration-200 ${showSuggestions ? "rounded-b-none border-b-transparent ring-1 ring-primary/40 border-primary/80" : ""
                }`}
            />

            {/* Smart Autocomplete Dynamic Menu Window */}
            <AnimatePresence>
              {showSuggestions && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="absolute z-50 left-0 right-0 top-full bg-zinc-950 border border-t-0 border-primary/80 rounded-b-xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.7)] divide-y divide-zinc-900"
                >
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => selectSuggestion(suggestion)}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={`w-full h-11 px-4 flex items-center justify-between text-left text-sm transition-colors ${index === activeIndex ? "bg-zinc-900 text-white" : "text-zinc-400"
                        }`}
                    >
                      <div className="flex items-center gap-3 truncate">
                        <Globe className={`h-4 w-4 shrink-0 ${index === activeIndex ? "text-primary" : "text-zinc-600"}`} />
                        <span className="truncate">{suggestion}</span>
                      </div>
                      {index === activeIndex && (
                        <span className="text-[11px] font-medium text-zinc-500 flex items-center gap-1">
                          Select <ChevronRight className="h-3 w-3" />
                        </span>
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Full-Width Email Input Container */}
        <div className="space-y-2">
          <label htmlFor="audit-email" className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
            Email Address
          </label>
          <input
            id="audit-email"
            type="email"
            required
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-13 px-4 rounded-xl border border-zinc-800 bg-zinc-950/80 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-primary/80 focus:ring-1 focus:ring-primary/40 transition-all duration-200"
          />
        </div>

        {/* Notification Preferences Grid */}
        <div className="space-y-3 pt-2">
          <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider block">
            Notification preferences
          </span>
          <div className="grid gap-3 sm:grid-cols-2 text-sm">
            <label className="flex items-center gap-3 text-zinc-400 cursor-pointer select-none hover:text-white transition">
              <input type="checkbox" defaultChecked className="accent-primary h-4 w-4 rounded border-zinc-800 bg-zinc-950" />
              <span>Email me my diagnostic report</span>
            </label>
            <label className="flex items-center gap-3 text-zinc-400 cursor-pointer select-none hover:text-white transition">
              <input type="checkbox" defaultChecked className="accent-primary h-4 w-4 rounded border-zinc-800 bg-zinc-950" />
              <span>Send me optimization tips</span>
            </label>
            <label className="flex items-center gap-3 text-zinc-400 cursor-pointer select-none hover:text-white transition">
              <input type="checkbox" className="accent-primary h-4 w-4 rounded border-zinc-800 bg-zinc-950" />
              <span>Notify me about new analytical tools</span>
            </label>
            <label className="flex items-center gap-3 text-zinc-400 cursor-pointer select-none hover:text-white transition">
              <input type="checkbox" className="accent-primary h-4 w-4 rounded border-zinc-800 bg-zinc-950" />
              <span>Send promotional updates</span>
            </label>
          </div>
        </div>

        {/* Call-To-Action Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full h-14 mt-4 relative overflow-hidden flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-orange-600 font-bold text-white hover:brightness-110 active:scale-[0.99] transition disabled:opacity-50 shadow-[0_4px_24px_rgba(249,115,22,0.25)]"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Analyzing Remote Target...
            </span>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              <span>Run Free System Diagnostics</span>
              <ArrowRight className="h-5 w-5" />
            </>
          )}
        </button>
      </form>

      {/* Card Footer Status Badges */}
      <div className="mt-6 flex items-center justify-center gap-4 text-xs text-zinc-500">
        <span className="flex items-center gap-1.5">
          <Shield className="h-3.5 w-3.5 text-emerald-500" /> No Credit Card Required
        </span>
        <span className="h-1 w-1 rounded-full bg-zinc-800" />
        <span>Takes ~90 Seconds</span>
      </div>
    </aside>
  );
}