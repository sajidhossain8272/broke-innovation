import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/constants";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn(
        "group inline-flex items-center gap-3 rounded-sm font-semibold text-white transition-colors duration-200",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="relative size-8 rounded-full border border-primary/25 bg-surface"
      >
        <span className="absolute left-1.5 top-1.5 size-5 rounded-full border-[3px] border-transparent border-r-primary border-t-secondary transition-transform duration-200 group-hover:rotate-12" />
        <span className="absolute right-2 top-2 size-1.5 rounded-full bg-primary shadow-[0_0_16px_rgba(249,115,22,.7)]" />
      </span>
      <span className="text-sm font-bold tracking-normal md:text-base">
        {siteConfig.name}
      </span>
    </Link>
  );
}
