import { cn } from "@/lib/utils";

type SkeletonProps = {
  className?: string;
};

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-pulse rounded-button bg-white/[.08]", className)}
    />
  );
}

export function SkeletonCard({ className }: SkeletonProps) {
  return (
    <div className={cn("rounded-card border border-border bg-card p-6", className)}>
      <Skeleton className="size-10" />
      <Skeleton className="mt-6 h-5 w-2/3" />
      <Skeleton className="mt-4 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-5/6" />
    </div>
  );
}

export function SkeletonButton({ className }: SkeletonProps) {
  return <Skeleton className={cn("h-11 w-36 rounded-button", className)} />;
}

export function SkeletonInput({ className }: SkeletonProps) {
  return <Skeleton className={cn("h-11 w-full rounded-button", className)} />;
}

export function Spinner({ className }: SkeletonProps) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn(
        "inline-block size-5 animate-spin rounded-full border-2 border-white/20 border-t-primary",
        className,
      )}
    />
  );
}

export function ProgressBar({
  value = 0,
  className,
}: SkeletonProps & { value?: number }) {
  const normalizedValue = Math.min(100, Math.max(0, value));

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={normalizedValue}
      className={cn("h-2 overflow-hidden rounded-full bg-white/[.08]", className)}
    >
      <div
        className="h-full rounded-full bg-primary transition-[width] duration-200"
        style={{ width: `${normalizedValue}%` }}
      />
    </div>
  );
}
