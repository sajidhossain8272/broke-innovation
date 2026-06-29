import { CheckCircle2 } from "lucide-react";

const checklistItems = [
  "Executive Summary",
  "Lighthouse Report",
  "SEO Report",
  "Accessibility Report",
  "UX Review",
  "QA Findings",
  "Mobile Review",
  "Security Review",
  "Action Plan",
  "Priority Checklist",
  "PDF Download",
  "Excel Download",
  "Google Sheets Version",
  "Scope of Work",
  "Estimated Cost",
  "Recommended Services",
] as const;

export function Checklist() {
  return (
    <div>
      <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
        What you&apos;ll receive
      </h4>
      <ul className="grid gap-2.5 sm:grid-cols-2" aria-label="Audit deliverables">
        {checklistItems.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2.5 text-sm text-foreground/80"
          >
            <CheckCircle2
              aria-hidden="true"
              className="size-4 shrink-0 text-primary"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
