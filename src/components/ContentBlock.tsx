export function ContentBlock({
  label,
  body,
  muted = false,
}: {
  label: string;
  body: string;
  /** Softer body text (case studies). */
  muted?: boolean;
}) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
        {label}
      </p>
      <p
        className={
          muted
            ? "mt-4 font-sans text-base font-light leading-relaxed tracking-[-0.01em] text-muted md:leading-8"
            : "mt-4 font-sans text-sm font-light leading-relaxed tracking-[-0.01em] text-ink/85 md:text-base md:leading-7"
        }
      >
        {body}
      </p>
    </div>
  );
}
