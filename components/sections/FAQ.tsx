import { Container } from "@/components/common/container";
import { Accordion, type AccordionItem } from "@/components/sections/Accordion";

const faqItems: AccordionItem[] = [
  {
    question: "How long does the audit take?",
    answer: "Most audits are prepared in a few minutes once the backend pipeline is connected. Complex websites may take longer depending on page count and scan depth.",
  },
  {
    question: "Is the audit really free?",
    answer: "Yes. The free audit is designed to help you understand the highest-impact opportunities before deciding whether you need implementation support.",
  },
  {
    question: "What does the report include?",
    answer: "The report covers performance, SEO, accessibility, UX, security, QA findings, responsive behavior, and prioritized recommendations.",
  },
  {
    question: "Will I receive a PDF?",
    answer: "Yes. The planned report package includes PDF, spreadsheet, and Google Sheets formats so your team can review and prioritize work easily.",
  },
  {
    question: "Do you store my website data?",
    answer: "The frontend is ready for privacy-conscious processing. Backend storage policies will be documented before the audit pipeline goes live.",
  },
  {
    question: "Can you fix the issues found?",
    answer: "Yes. Broke Innovation can turn audit findings into a scoped implementation plan, from quick fixes to full rebuilds.",
  },
  {
    question: "Do you offer ongoing maintenance?",
    answer: "Yes. We support continuous monitoring, updates, optimization, QA, and product improvements for growing businesses.",
  },
  {
    question: "Can you redesign my website?",
    answer: "Yes. We design modern, accessible, conversion-focused interfaces and can rebuild them with scalable frontend architecture.",
  },
  {
    question: "Can you help with SEO?",
    answer: "Yes. We focus on technical SEO, performance, structure, metadata, content foundations, and measurable site health improvements.",
  },
  {
    question: "Can I request custom development?",
    answer: "Yes. We build custom websites, SaaS applications, AI tools, automations, dashboards, and integrations.",
  },
];

export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-background py-24 md:py-32">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="faq-title" className="text-heading text-balance text-white md:text-display-lg">
            Frequently Asked Questions
          </h2>
          <p className="mt-5 text-body text-muted-foreground">
            Everything you need to know before requesting your free AI website audit.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-4xl">
          <Accordion items={faqItems} />
        </div>
      </Container>
    </section>
  );
}
