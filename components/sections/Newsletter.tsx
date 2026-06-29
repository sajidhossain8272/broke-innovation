"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const valid = /\S+@\S+\.\S+/.test(email);

  return (
    <section id="newsletter" aria-labelledby="newsletter-title" className="bg-surface/40 py-20 md:py-24">
      <Container>
        <div className="grid items-center gap-8 rounded-2xl border border-border bg-card p-6 shadow-soft-glow md:grid-cols-[1fr_.8fr] md:p-10">
          <div>
            <h2 id="newsletter-title" className="text-heading text-balance text-white">
              Stay ahead with better websites.
            </h2>
            <p className="mt-4 max-w-2xl text-body text-muted-foreground">
              Receive practical tips about web performance, AI, accessibility,
              UX, SEO, and modern development.
            </p>
          </div>
          <form
            className="grid gap-3 sm:grid-cols-[1fr_auto]"
            onSubmit={(event) => {
              event.preventDefault();
              // TODO: Connect newsletter subscriptions to Resend or the chosen email backend.
            }}
          >
            <Input
              label="Email"
              type="email"
              placeholder="john@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-12"
            />
            <Button type="submit" disabled={!valid} className="self-end">
              Subscribe
              <ArrowRight aria-hidden="true" />
            </Button>
            <p className="text-xs text-muted-foreground sm:col-span-2">
              No spam. One email every two weeks.
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}
