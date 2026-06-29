import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background">
      <Container className="flex min-h-screen items-center justify-center py-24">
        <section className="max-w-2xl text-center">
          <p className="text-caption uppercase text-primary">404</p>
          <h1 className="mt-4 text-display-lg text-balance text-white">Oops.</h1>
          <p className="mt-4 text-body text-muted-foreground">
            This page doesn&apos;t exist.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild variant="secondary">
              <Link href="/">
                <ArrowLeft aria-hidden="true" />
                Go Home
              </Link>
            </Button>
            <Button asChild>
              <Link href="/#audit">
                Start Free Audit
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
      </Container>
    </main>
  );
}
