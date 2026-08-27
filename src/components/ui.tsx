"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cx } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  body,
  action,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  body?: string;
  action?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-accent">
          {eyebrow}
        </p>
        <h2
          className={cx(
            "font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl",
            light ? "text-white" : "text-ink",
          )}
        >
          {title}
        </h2>
        {body ? (
          <p
            className={cx(
              "mt-4 max-w-xl text-base leading-relaxed md:text-lg",
              light ? "text-navy-muted" : "text-muted",
            )}
          >
            {body}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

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
        "pt-28 md:pt-36",
        dark ? "bg-navy-glow text-white" : "bg-bg",
      )}
    >
      <div className="mx-auto max-w-[1400px] px-5 pb-14 md:px-8 md:pb-20">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <p
              className={cx(
                "text-xs font-medium uppercase tracking-[0.18em]",
                dark ? "text-blue-300" : "text-accent",
              )}
            >
              {eyebrow}
            </p>
            {badge}
          </div>
          <h1
            className={cx(
              "mt-4 max-w-4xl font-display text-4xl font-semibold tracking-tight md:text-6xl",
              dark ? "text-white" : "text-ink",
            )}
          >
            {title}
          </h1>
          {body ? (
            <p
              className={cx(
                "mt-5 max-w-xl text-base leading-relaxed md:text-lg",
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

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "onDark";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  external?: boolean;
  disabled?: boolean;
};

function isExternalHref(href: string) {
  return /^(https?:|mailto:|tel:)/i.test(href);
}

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button",
  onClick,
  external,
  disabled,
}: ButtonProps) {
  const styles = {
    primary:
      "bg-accent text-accent-ink hover:bg-[#003d96] shadow-[0_1px_2px_rgba(11,18,32,0.08)]",
    secondary:
      "border border-ink/12 bg-white text-ink hover:border-ink/25 hover:bg-surface",
    ghost: "bg-transparent text-ink hover:text-accent px-0",
    onDark:
      "border border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/35",
  }[variant];

  const cls = cx(
    "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-tight transition-colors duration-300",
    styles,
    disabled && "pointer-events-none opacity-60",
    className,
  );

  if (href) {
    const asExternal = external || isExternalHref(href);
    if (asExternal) {
      const isWeb = /^https?:/i.test(href);
      return (
        <a
          href={href}
          className={cls}
          target={isWeb ? "_blank" : undefined}
          rel="noopener noreferrer"
          onClick={onClick}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled}>
      {children}
    </button>
  );
}

export function Magnetic({
  children,
  className,
  strength = 12,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const reduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={cx("inline-block will-change-transform", className)}
      animate={reduce ? undefined : pos}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.4 }}
      onMouseMove={(e) => {
        if (reduce || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        setPos({
          x: (x / r.width) * strength,
          y: (y / r.height) * strength,
        });
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
    >
      {children}
    </motion.div>
  );
}

export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const row = [...items, ...items];
  return (
    <div className={cx("overflow-hidden border-y border-line bg-surface", className)}>
      <div className="flex w-max animate-[marquee_32s_linear_infinite] gap-10 py-4 pr-10">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-10 font-display text-sm font-semibold uppercase tracking-[0.16em] text-ink/55"
          >
            {item}
            <span className="text-accent" aria-hidden>
              ◆
            </span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={cx(
        "h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
        className,
      )}
      fill="none"
      aria-hidden
    >
      <path
        d="M3 13L13 3M13 3H5.5M13 3V10.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
