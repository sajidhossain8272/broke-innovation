import { FileSpreadsheet, FileText, Gift, Sparkles } from "lucide-react";

const trustItems = [
  {
    label: "100% Free",
    sublabel: "No payment required",
    icon: Gift,
  },
  {
    label: "PDF Report",
    sublabel: "Included with every audit",
    icon: FileText,
  },
  {
    label: "Excel Report",
    sublabel: "Download & share data",
    icon: FileSpreadsheet,
  },
  {
    label: "AI Powered",
    sublabel: "OpenAI + Lighthouse",
    icon: Sparkles,
  },
] as const;

export function TrustBadge() {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        What&apos;s included
      </p>
      <div className="grid grid-cols-2 gap-2.5">
        {trustItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-start gap-3 rounded-xl border border-border bg-surface/60 px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-surface"
            >
              <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Icon aria-hidden="true" className="size-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-white">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.sublabel}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
