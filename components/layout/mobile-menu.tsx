"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { navItems } from "@/lib/constants";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  currentPath: string;
  activeSection?: string;
};

export function MobileMenu({ currentPath, activeSection }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-10 items-center justify-center rounded-button border border-border bg-surface text-white transition-colors duration-150 hover:border-[rgba(249,115,22,.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {open ? <X aria-hidden="true" className="size-4" /> : <Menu aria-hidden="true" className="size-4" />}
      </button>

      {open ? (
        <div className="fixed inset-0 top-0 z-50 bg-background/95 backdrop-blur-xl">
          <div className="container flex h-20 items-center justify-between">
            <Logo />
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setOpen(false)}
              className="inline-flex size-10 items-center justify-center rounded-button border border-border bg-surface text-white transition-colors duration-150 hover:border-[rgba(249,115,22,.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="container flex flex-col gap-2 pt-8"
          >
            {navItems.map((item) => {
              const active =
                currentPath === item.href ||
                (item.sectionId ? activeSection === item.sectionId : false);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-button px-2 py-4 text-2xl font-semibold text-white transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    active && "text-primary",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Button asChild className="mt-6 w-full" size="lg">
              <Link href="/#audit" onClick={() => setOpen(false)} aria-label="Get free website audit">
                Get Free Audit
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
