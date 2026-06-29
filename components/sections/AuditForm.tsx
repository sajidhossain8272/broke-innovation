"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Checkbox } from "@/components/sections/Checkbox";
import { SubmitButton } from "@/components/sections/SubmitButton";
import { Input } from "@/components/ui/input";
import { ExternalLink } from "lucide-react";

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

// ── Component ────────────────────────────────────────────────────────────────
export function AuditForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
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

  function onSubmit(values: AuditFormValues) {
    setSubmitting(true);

    // ── TODO: Backend Integration ──────────────────────────────────────────
    // When ready, replace this simulation with the real audit pipeline:
    //
    // 1. POST /api/audit  → BullMQ job queue (Redis)
    // 2. Lighthouse CI    → collect performance metrics
    // 3. Playwright       → screenshot + a11y + broken link scan
    // 4. OpenAI           → AI UX review + SEO analysis
    // 5. Prisma           → persist AuditJob to database
    // 6. Resend           → email PDF + Excel reports via email (values.email)
    // 7. Google Sheets    → append row to audit tracking sheet
    // 8. Stripe           → if paid tier, handle billing before job dispatch
    //
    // Example:
    //   await fetch('/api/audit', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(values),
    //   });
    // ──────────────────────────────────────────────────────────────────────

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
      {/* ── URL field ── */}
      <Input
        label="Website URL"
        placeholder="https://yourwebsite.com"
        inputMode="url"
        autoComplete="url"
        error={errors.websiteUrl?.message}
        aria-required="true"
        className="h-12 text-base"
        {...register("websiteUrl")}
      />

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
