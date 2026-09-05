"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ease } from "@/lib/motion";
import { site } from "@/lib/content";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative z-10 isolate flex min-h-svh flex-col bg-bg">
      <nav
        className="absolute bottom-24 left-5 z-10 hidden flex-col gap-5 md:bottom-28 md:left-8 md:flex"
        aria-label="Social"
      >
        <SocialLink href={site.socials.linkedin} label="LinkedIn">
          <LinkedInIcon />
        </SocialLink>
        {site.whatsapp ? (
          <SocialLink href={site.whatsapp} label="WhatsApp">
            <WhatsAppIcon />
          </SocialLink>
        ) : null}
      </nav>

      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-5 pt-28 md:px-8">
        <div className="flex flex-1 flex-col justify-center">
          <h1 className="font-display text-[clamp(2.85rem,9.2vw,8rem)] font-light leading-[1.02] tracking-[-0.045em] text-ink">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, delay: 0.12, ease }}
              >
                We provide IT
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, delay: 0.22, ease }}
              >
                services that ship.
              </motion.span>
            </span>
          </h1>
        </div>

        <div className="flex flex-col-reverse gap-8 pb-8 pt-10 md:flex-row md:items-end md:justify-between md:pb-10">
          <motion.a
            href="#statement"
            className="flex items-center gap-2 font-sans text-sm font-light tracking-tight text-ink/70 hover:text-ink"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.6 }}
          >
            scroll
            <DownArrow />
          </motion.a>

          <motion.p
            className="max-w-2xl font-sans text-xl font-light leading-relaxed tracking-[-0.01em] text-muted md:ml-auto md:text-2xl md:leading-9"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.75, ease }}
          >
            From payments dashboards to care-ops platforms and marketplace
            cores — we take each client project from brief to a live product.{" "}
            <Link
              href="/work"
              className="text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-ink"
            >
              See example work
            </Link>
            .
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-10 w-10 items-center justify-center text-ink transition-opacity hover:opacity-60"
    >
      {children}
    </a>
  );
}

function DownArrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden>
      <path
        d="M8 3v10M3.5 8.5 8 13l4.5-4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
