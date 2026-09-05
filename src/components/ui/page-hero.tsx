import type { ReactNode } from "react";
import { HeroGlow } from "@/components/HeroGlow";
import { Reveal } from "@/components/ui/reveal";
import { cx } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  body,
  badge,
  dark = false,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  body?: string;
  badge?: ReactNode;
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <section
      className={cx(
        "relative overflow-hidden pt-28 md:pt-36",
        dark ? "bg-navy-glow text-white" : "bg-bg",
      )}
    >
      {!dark ? <HeroGlow /> : null}
      <div className="relative mx-auto max-w-[1400px] px-5 pb-14 md:px-8 md:pb-20">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <p
              className={cx(
                "text-xs font-medium uppercase tracking-[0.18em]",
                dark ? "text-accent-soft" : "text-accent",
              )}
            >
              {eyebrow}
            </p>
            {badge}
          </div>
          <h1
            className={cx(
              "mt-5 max-w-4xl font-display text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[1.02] tracking-[-0.045em]",
              dark ? "text-white" : "text-ink",
            )}
          >
            {title}
          </h1>
          {body ? (
            <p
              className={cx(
                "mt-6 max-w-xl font-sans text-base font-light leading-relaxed tracking-[-0.01em] md:text-lg md:leading-8",
                dark ? "text-navy-muted" : "text-muted",
              )}
            >
              {body}
            </p>
          ) : null}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
