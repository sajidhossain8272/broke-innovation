"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";
import { Logo } from "@/components/layout/logo";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { navItems } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navItems
      .map((item) => item.sectionId)
      .filter(Boolean) as string[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sectionIds.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-border bg-background/80 transition-all duration-200",
        scrolled ? "backdrop-blur-xl" : "backdrop-blur-sm",
      )}
    >
      <Container
        className={cn(
          "relative flex h-20 items-center justify-between transition-[height] duration-200",
          scrolled && "h-[4.5rem]",
        )}
      >
        <Logo />
        <nav
          aria-label="Main navigation"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 md:flex"
        >
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.sectionId ? activeSection === item.sectionId : false);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative py-2 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-white focus-visible:rounded-sm",
                  active && "text-primary",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-primary transition-transform duration-150 group-hover:scale-x-100",
                    active && "scale-x-100",
                  )}
                />
              </Link>
            );
          })}
        </nav>
        <div className="hidden md:block">
          <Button asChild size="sm">
            <Link href="/#audit" aria-label="Get free website audit">
              Get Free Audit
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <MobileMenu currentPath={pathname} activeSection={activeSection} />
      </Container>
    </header>
  );
}
