"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Checkbox } from "@/components/sections/Checkbox";
import { SubmitButton } from "@/components/sections/SubmitButton";
import { Input } from "@/components/ui/input";
import { ExternalLink, Globe } from "lucide-react";

// Common domains to power the autocomplete engine
const TOP_DOMAINS = [
  "google.com",
  "github.com",
  "youtube.com",
  "twitter.com",
  "linkedin.com",
  "vercel.com",
  "tailwindui.com",
  "shopify.com",
];

// ── Validation schema ────────────────────────────────────────────────────────
const auditFormSchema = z.object({
  websiteUrl: z
    .string()
    .trim()
    .min(1, "Website URL is required.")
    .url("Enter a valid URL (e.g. https://yourwebsite.com).")
    .refine(
      (v) => /^https?:\/\//i.test(v),
      "URL must start with http:// or https://"
    ),
  email: z
    .string()
    .trim()
    .min(1, "Email address is required.")
    .email("Enter a valid email address."),
  emailReport: z.boolean(),
  optimizationTips: z.boolean(),
  newTools: z.boolean(),
  promotionalOffers: z.boolean(),
  terms: z
    .boolean()
    .refine((v) => v, "You must agree to the Privacy Policy and Terms."),
});

type AuditFormValues = z.infer<typeof auditFormSchema>;

export function AuditForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Autocomplete UI State
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<AuditFormValues>({
    resolver: zodResolver(auditFormSchema),
    mode: "onChange",
    defaultValues: {
      websiteUrl: "",
      email: "",
      emailReport: true,
      optimizationTips: true,
      newTools: false,
      promotionalOffers: false,
      terms: false,
    },
  });

  const currentUrl = watch("websiteUrl");

  // Generate real-time search engine suggestions based on current user string input
  useEffect(() => {
    if (!currentUrl || currentUrl.startsWith("http://") || currentUrl.startsWith("https://")) {
      setSuggestions([]);
      return;
    }

    const filtered = TOP_DOMAINS.filter((domain) =>
      domain.toLowerCase().startsWith(currentUrl.toLowerCase())
    ).map((domain) => `https://${domain}`);

    setSuggestions(filtered);
  }, [currentUrl]);

  // Close search suggestions when user clicks outside the form container element
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectSuggestion = (url: string) => {
    setValue("websiteUrl", url, { shouldValidate: true });
    setSuggestions([]);
    setShowDropdown(false);
    setActiveIndex(-1);
  };

  // Keyboard navigation controller mapping
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!suggestions.length || !showDropdown) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : prev));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      handleSelectSuggestion(suggestions[activeIndex]);
    } else if (e.key === "Escape") {
      setShowDropdown(false);
      setActiveIndex(-1);
    }
  };

  function onSubmit(values: AuditFormValues) {
    setSubmitting(true);
    window.setTimeout(() => {
      console.info("Audit request ready for backend integration:", values);
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  }

  if (submitted) {
    return <SuccessState />;
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
      noValidate
      aria-label="Website audit request form"
    >
      {/* ── URL Field with Autocomplete Dropdown Panel ── */}
      <div className="relative" ref={dropdownRef}>
        <Input
          label="Website URL"
          placeholder="https://yourwebsite.com"
          inputMode="url"
          autoComplete="off"
          error={errors.websiteUrl?.message}
          aria-required="true"
          className="h-12 text-base relative z-10"
          {...register("websiteUrl")}
          onFocus={() => setShowDropdown(true)}
          onKeyDown={handleKeyDown}
        />

        {showDropdown && suggestions.length > 0 && (
          <div className="absolute top-[calc(100%-4px)] left-0 w-full rounded-b-xl border border-border bg-zinc-950/95 backdrop-blur-md shadow-2xl z-50 overflow-hidden divide-y divide-zinc-900/50 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="px-3 py-1.5 bg-zinc-900/30 text-[10px] uppercase font-bold tracking-widest text-zinc-500 flex items-center gap-1.5">
              <Globe className="size-3 text-primary" />
              Quick Suggestions
            </div>
            <ul role="listbox" className="max-h-56 overflow-y-auto py-1">
              {suggestions.map((suggestion, index) => (
                <li
                  key={suggestion}
                  role="option"
                  aria-selected={index === activeIndex}
                  onClick={() => handleSelectSuggestion(suggestion)}
                  className={`px-4 py-2.5 text-sm cursor-pointer transition-colors duration-150 flex items-center justify-between ${index === activeIndex
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-zinc-300 hover:bg-zinc-900 hover:text-white"
                    }`}
                >
                  <span className="truncate">{suggestion}</span>
                  <span className="text-[10px] text-zinc-500 font-mono hidden sm:inline">
                    Press Enter
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* ── Email field ── */}
      <Input
        label="Email Address"
        placeholder="john@example.com"
        type="email"
        inputMode="email"
        autoComplete="email"
        error={errors.email?.message}
        aria-required="true"
        className="h-12 text-base"
        {...register("email")}
      />

      {/* ── Notification preferences ── */}
      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-foreground">
          Notification preferences
        </legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <Checkbox label="Email me my report" {...register("emailReport")} />
          <Checkbox
            label="Send me optimization tips"
            {...register("optimizationTips")}
          />
          <Checkbox
            label="Notify me about new tools"
            {...register("newTools")}
          />
          <Checkbox
            label="Send promotional offers"
            {...register("promotionalOffers")}
          />
        </div>
      </fieldset>

      {/* ── Terms ── */}
      <div>
        <Checkbox
          label="I agree to the Privacy Policy and Terms."
          aria-invalid={Boolean(errors.terms)}
          aria-describedby={errors.terms ? "terms-error" : undefined}
          {...register("terms")}
        />
        {errors.terms ? (
          <p id="terms-error" role="alert" className="mt-2 text-sm text-destructive">
            {errors.terms.message}
          </p>
        ) : null}
        <p className="mt-2 text-xs text-muted-foreground">
          By submitting, you agree to our{" "}
          <a
            href="/privacy"
            className="text-primary underline underline-offset-2 hover:text-secondary"
          >
            Privacy Policy
          </a>{" "}
          and{" "}
          <a
            href="/terms"
            className="text-primary underline underline-offset-2 hover:text-secondary"
          >
            Terms of Service
          </a>
          .
        </p>
      </div>

      {/* ── Submit ── */}
      <div className="space-y-2.5">
        <SubmitButton loading={submitting} disabled={!isValid || submitting}>
          Generate Free Audit
        </SubmitButton>
        <p className="text-center text-xs text-muted-foreground">
          No credit card required &nbsp;·&nbsp; Free forever
        </p>
      </div>
    </form>
  );
}

// ── Success state ────────────────────────────────────────────────────────────
function SuccessState() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center gap-4 rounded-xl border border-primary/20 bg-primary/5 px-6 py-10 text-center"
    >
      <span
        aria-hidden="true"
        className="flex size-14 items-center justify-center rounded-full bg-primary/15 text-3xl"
      >
        ✓
      </span>
      <div>
        <p className="text-lg font-semibold text-white">Audit request received!</p>
        <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
          We&apos;ll run your audit and email the report shortly. Check your
          inbox in the next few minutes.
        </p>
      </div>
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-2 hover:underline"
      >
        Back to home <ExternalLink aria-hidden="true" className="size-3.5" />
      </Link>
    </div>
  );
}