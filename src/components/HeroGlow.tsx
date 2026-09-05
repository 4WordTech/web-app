/** Shared subtle radial wash behind light heroes. */
export function HeroGlow({
  className = "pointer-events-none absolute inset-0",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={className}
      style={{
        background:
          "radial-gradient(ellipse 65% 50% at 90% 10%, color-mix(in srgb, var(--accent) 10%, transparent), transparent 55%), radial-gradient(ellipse 40% 35% at 5% 80%, color-mix(in srgb, var(--accent) 6%, transparent), transparent 50%)",
      }}
    />
  );
}
