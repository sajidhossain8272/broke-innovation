import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";

export function ContactCTA() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-background py-20 md:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:p-10">
          <div>
            <h2 id="contact-title" className="text-heading text-balance text-white">
              Need something custom?
            </h2>
            <p className="mt-4 max-w-2xl text-body text-muted-foreground">
              From simple fixes to enterprise platforms, let&apos;s build something exceptional.
            </p>
            <p className="mt-4 text-sm font-medium text-primary">Response within 24 hours.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button asChild>
              <Link href="/contact" aria-label="Book a consultation">
                Book a Consultation
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <a href="mailto:hello@brokeinnovation.com" aria-label="Email Broke Innovation">
                <Mail aria-hidden="true" />
                Email Us
              </a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
