"use client";

import Link from "next/link";
import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ease } from "@/lib/motion";

const PATH = [
  { step: "01", label: "Brief" },
  { step: "02", label: "Build" },
  { step: "03", label: "Live" },
] as const;

export function CtaBanner({
  title = "Let’s talk about your IT needs.",
  body = "Book a free consultation. Tell us what you need built or supported — we’ll say if we’re a fit.",
}: {
  title?: string;
  body?: string;
}) {
  const reduce = useReducedMotion();
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="relative z-20 overflow-hidden bg-bg text-ink"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 85% 40%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 60%), radial-gradient(ellipse 45% 40% at 10% 90%, color-mix(in srgb, var(--accent) 7%, transparent), transparent 55%)",
        }}
      />
      <motion.p
        aria-hidden
        initial={reduce ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.1, ease }}
        className="pointer-events-none absolute -right-4 bottom-[-8%] select-none font-display text-[clamp(8rem,28vw,22rem)] font-light leading-none tracking-[-0.06em] text-ink/4 md:-right-8"
      >
        4W
      </motion.p>

      <div className="relative mx-auto grid min-h-svh max-w-[1400px] items-center gap-14 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease }}
            className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-accent"
          >
            Ready when you are
          </motion.p>

          <motion.h2
            id={headingId}
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.06, ease }}
            className="max-w-4xl font-display text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[1.02] tracking-[-0.045em]"
          >
            {title}
          </motion.h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.14, ease }}
            className="mt-6 max-w-xl font-sans text-base font-light leading-relaxed tracking-[-0.01em] text-muted md:text-lg md:leading-8"
          >
            {body}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.22, ease }}
            className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-ink px-7 py-3.5 font-sans text-sm font-medium tracking-tight text-white transition-colors hover:bg-ink/85"
            >
              Book a free consultation
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center justify-center rounded-full border border-ink/20 px-7 py-3.5 font-sans text-sm font-medium tracking-tight text-ink transition-colors hover:border-ink/40 hover:bg-surface"
            >
              See example work
            </Link>
          </motion.div>
        </div>

        <motion.aside
          aria-label="How engagements start"
          initial={reduce ? false : { opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, delay: 0.18, ease }}
          className="flex flex-col justify-center border-t border-ink/10 pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14"
        >
          <p className="mb-8 max-w-[14ch] font-sans text-sm font-light leading-relaxed tracking-[-0.01em] text-muted md:text-base">
            One calm path from first call to a product your users can open.
          </p>

          <ol className="flex flex-col">
            {PATH.map((item, i) => (
              <li key={item.label} className="relative">
                {i < PATH.length - 1 ? (
                  <span
                    aria-hidden
                    className="absolute top-[1.15em] bottom-0 left-[0.55rem] w-px bg-ink/15"
                  />
                ) : null}
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{
                    duration: 0.55,
                    delay: reduce ? 0 : 0.28 + i * 0.1,
                    ease,
                  }}
                  className="relative flex items-baseline gap-5 pb-8 last:pb-0"
                >
                  <span className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent bg-bg">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  <div className="min-w-0">
                    <span className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                      {item.step}
                    </span>
                    <p className="mt-1 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-light leading-[0.95] tracking-[-0.045em]">
                      {item.label}
                    </p>
                  </div>
                </motion.div>
              </li>
            ))}
          </ol>
        </motion.aside>
      </div>
    </section>
  );
}
