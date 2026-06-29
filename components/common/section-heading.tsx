import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  titleId?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  titleId,
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-3 text-caption uppercase text-primary">{eyebrow}</p>
      ) : null}
      <h2 id={titleId} className="text-heading text-balance">{title}</h2>
      {description ? (
        <p className="mt-4 text-body text-muted-foreground text-pretty">
          {description}
        </p>
      ) : null}
    </div>
  );
}
