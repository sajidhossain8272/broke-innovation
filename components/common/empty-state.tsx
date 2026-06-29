import { AlertCircle, ArchiveX, Construction, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type EmptyStateProps = {
  title: string;
  description: string;
  icon?: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
};

export function EmptyState({
  title,
  description,
  icon: Icon = ArchiveX,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-card border border-border bg-card p-8 text-center",
        className,
      )}
    >
      <div className="inline-flex size-12 items-center justify-center rounded-button border border-border bg-surface text-primary">
        <Icon aria-hidden className="size-5" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
        {description}
      </p>
      {actionLabel && onAction ? (
        <Button type="button" onClick={onAction} className="mt-6">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}

export function NoResults(props: Partial<EmptyStateProps>) {
  return (
    <EmptyState
      title="No results"
      description="Try adjusting your filters or search terms."
      icon={SearchX}
      {...props}
    />
  );
}

export function NoData(props: Partial<EmptyStateProps>) {
  return (
    <EmptyState
      title="No data yet"
      description="Once data is available, it will appear here."
      icon={ArchiveX}
      {...props}
    />
  );
}

export function ComingSoon(props: Partial<EmptyStateProps>) {
  return (
    <EmptyState
      title="Coming soon"
      description="This experience is planned for a future release."
      icon={Construction}
      {...props}
    />
  );
}

export function ErrorState(props: Partial<EmptyStateProps>) {
  return (
    <EmptyState
      title="Something went wrong"
      description="Please try again or contact support if the issue continues."
      icon={AlertCircle}
      {...props}
    />
  );
}
