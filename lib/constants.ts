export const siteConfig = {
  name: "Broke Innovation",
  tagline: "From Idea to Impact.",
  description:
    "Broke Innovation designs, builds, and optimizes modern digital products, websites, SaaS applications, AI tools, automation systems, and software that help businesses grow.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  keywords: [
    "AI website audit",
    "Next.js development",
    "SaaS development",
    "web performance optimization",
    "accessibility audit",
    "SEO optimization",
    "UI UX design",
    "business automation",
  ],
};

export const brandColors = {
  background: "#0C0C0E",
  surface: "#1A1A1E",
  card: "#151518",
  primary: "#F97316",
  secondary: "#F59E0B",
  accent: "#EA580C",
  white: "#FFFFFF",
  muted: "#A1A1AA",
  border: "rgba(255,255,255,.08)",
  hoverBorder: "rgba(249,115,22,.35)",
};

export const navItems = [
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "Audit", href: "/#audit", sectionId: "audit" },
  { label: "Process", href: "/#process", sectionId: "process" },
  { label: "FAQ", href: "/#faq", sectionId: "faq" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
] as const;
