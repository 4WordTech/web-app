"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Arrow } from "@/components/ui";
import { footerNav, site } from "@/lib/content";

const socialLinks = [
  { href: site.socials.linkedin, label: "Linkedin" },
  { href: site.socials.twitter, label: "X" },
];

function HoverLine() {
  return (
    <span
      aria-hidden
      className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100"
    />
  );
}

/** Full-viewport fixed footer — sits behind page content and reveals as it scrolls up. */
export function SiteFooter() {
  const year = new Date().getFullYear();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const update = () => {
      const nearBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 48;
      setRevealed(nearBottom);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <footer
      inert={!revealed ? true : undefined}
      className="fixed inset-0 z-0 flex h-svh w-svw flex-col bg-black text-white"
    >
      <div className="mx-auto flex h-full w-full max-w-[1400px] flex-col px-5 py-6 md:px-8 md:py-8 lg:py-10">
        <div className="grid flex-1 grid-cols-1 content-center gap-12 py-8 md:grid-cols-2 md:items-end md:gap-16 lg:py-12">
          <div className="min-w-0">
            <p className="text-base font-medium tracking-tight text-white/90 md:text-lg">
              Let&apos;s talk!
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 block max-w-full truncate font-display text-[clamp(1.75rem,5.5vw,3.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-white underline decoration-white decoration-1 underline-offset-[0.18em] transition-opacity hover:opacity-70"
            >
              {site.email}
            </a>

            <div className="mt-10 flex flex-col gap-3 text-sm text-white/55 sm:mt-14 sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-2 md:mt-16">
              <p>{site.location}</p>
              {site.phone ? (
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="text-white/55 no-underline transition-colors hover:text-white"
                >
                  {site.phone}
                </a>
              ) : null}
            </div>
          </div>

          <div className="flex w-full flex-col items-end gap-8 md:gap-10">
            <ul className="flex w-full flex-col items-end gap-2 md:gap-3">
              {socialLinks.map((item) => (
                <li key={item.href} className="w-full text-right">
                  <a
                    href={item.href}
                    className="group relative inline-block pb-1 font-display text-[clamp(1.5rem,3.5vw,2.5rem)] font-light leading-[1.15] tracking-[-0.03em] text-white no-underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.label}
                    <HoverLine />
                  </a>
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              className="group inline-flex items-center justify-end gap-4 font-display text-[clamp(1.5rem,3.5vw,2.5rem)] font-light leading-none tracking-[-0.03em] text-white no-underline"
            >
              <span className="relative inline-block pb-1">
                Get in Touch
                <HoverLine />
              </span>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white transition-colors group-hover:bg-white group-hover:text-black md:h-14 md:w-14">
                <Arrow className="h-4 w-4 md:h-5 md:w-5" />
              </span>
            </Link>
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="mb-6 flex flex-wrap gap-x-12 gap-y-6 border-t border-white/10 pt-6 text-sm text-white/55"
        >
          <div>
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">
              Explore
            </p>
            <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-2">
              {footerNav.explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group relative pb-0.5 text-white/55 no-underline transition-colors hover:text-white"
                  >
                    {item.label}
                    <HoverLine />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/35">
              Company
            </p>
            <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-2">
              {footerNav.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group relative pb-0.5 text-white/55 no-underline transition-colors hover:text-white"
                  >
                    {item.label}
                    <HoverLine />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-sm text-white/55 md:text-base">
          <p className="whitespace-nowrap">
            © {year} {site.name}
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-1 whitespace-nowrap">
            {footerNav.legal.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group relative pb-0.5 text-white/55 no-underline transition-colors hover:text-white"
              >
                {l.label}
                <HoverLine />
              </Link>
            ))}
            <span>All rights reserved</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
