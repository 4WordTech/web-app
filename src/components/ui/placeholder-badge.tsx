import { cx } from "@/lib/utils";

export function PlaceholderBadge({ className }: { className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border border-accent/25 bg-accent/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-accent",
        className,
      )}
    >
      Placeholder
    </span>
  );
}
