"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { techCategories } from "@/lib/content";
import { ease } from "@/lib/motion";

export function ClientsAndStack() {
  const reduce = useReducedMotion();

  return (
    <section
      id="technologies"
      aria-labelledby="technologies-heading"
      className="flex min-h-svh items-center bg-white text-ink"
    >
      <div className="mx-auto grid w-full max-w-[1400px] gap-14 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-16 lg:items-center">
        <div>
          <motion.h2
            id="technologies-heading"
            initial={reduce ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, ease }}
            className="font-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-light uppercase leading-[0.95] tracking-[-0.045em]"
          >
            Our
            <br />
            technologies
          </motion.h2>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
            className="mt-6 max-w-sm font-sans text-[0.95rem] font-light leading-7 tracking-[-0.01em] text-muted md:text-base md:leading-8"
          >
            A personalized approach to every project — for the best results.
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.22, ease }}
            className="mt-10 flex items-center gap-3"
          >
            <Link
              href="/services"
              className="inline-flex items-center rounded-full border border-ink px-6 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-ink hover:text-white"
            >
              More technologies
            </Link>
            <Link
              href="/services"
              aria-label="More technologies"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
                <path
                  d="M9.5 5.5 16 12l-6.5 6.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </motion.div>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 sm:gap-6 md:gap-8">
          {techCategories.map((col, colIndex) => (
            <div key={col.title}>
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.55,
                  delay: reduce ? 0 : 0.28 + colIndex * 0.06,
                  ease,
                }}
                className="mb-4 flex items-center justify-between gap-3 border-b border-ink/15 pb-2.5"
              >
                <h3 className="font-display text-xs font-medium uppercase tracking-[0.2em]">
                  {col.title}
                </h3>
                <span aria-hidden className="text-ink/45">
                  <CornerArrow />
                </span>
              </motion.div>
              <ul>
                {col.items.map((item, itemIndex) => (
                  <motion.li
                    key={item.name}
                    initial={reduce ? false : { opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: reduce
                        ? 0
                        : 0.35 + itemIndex * 0.08 + colIndex * 0.03,
                      ease,
                    }}
                    className="flex items-center gap-3.5 border-b border-ink/10 py-3 last:border-b-0 md:py-3.5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center text-ink">
                      <TechIcon name={item.icon} />
                    </span>
                    <span className="font-display text-[0.95rem] font-medium tracking-[-0.02em] md:text-[1.05rem]">
                      {item.name}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CornerArrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden>
      <path
        d="M4 12 12 4M6 4h6v6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TechIcon({
  name,
}: {
  name: (typeof techCategories)[number]["items"][number]["icon"];
}) {
  const common = "h-6 w-6";
  switch (name) {
    case "html":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3zm4.2 6.5.4 4.5h9.1l-.3 3.2-4.4 1.3-4.4-1.3-.3-2.9H7.4l.5 5.5L16 22.5l8.1-2.4.9-9.6H9.2zm.5-3.7h12.6l.3 3H9.4l.3-3z"
          />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3zm4.3 6.5h13.1l-.4 4.2H13.2l.3 2.8h7.8l-.6 6.4L16 24.8l-4.7-1.4-.3-3.1h2.8l.1 1.4 2.1.6 2.1-.6.2-2.3H10.6l-.7-7.9z"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M6 4h20v24H6V4zm11.2 14.8c0 2.1-1.2 3.3-3.3 3.3-1.8 0-2.9-.9-3.5-2l1.7-1c.3.6.7 1 1.5 1 .7 0 1.2-.3 1.2-1.5v-5.9h2.4v6.1zm6.1 3.3c-2.1 0-3.5-1-4.1-2.4l1.7-1c.4.8 1 1.3 2.1 1.3.9 0 1.4-.4 1.4-1 0-.7-.5-1-1.5-1.4l-.5-.2c-2-.7-3.3-1.7-3.3-3.7 0-1.9 1.4-3.3 3.6-3.3 1.6 0 2.7.5 3.5 1.9l-1.7 1.1c-.4-.7-.8-1-1.8-1-.8 0-1.3.5-1.3 1 0 .7.5 1 1.6 1.4l.5.2c2.3.8 3.5 1.8 3.5 3.8 0 2.2-1.7 3.4-4 3.4z"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M16 9c-2.7 0-4.4 1.3-5 4 1-1.3 2.1-1.8 3.4-1.5.7.2 1.3.7 1.8 1.4.9 1.2 1.9 2.1 3.8 2.1 2.7 0 4.4-1.3 5-4-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.3-.7-1.8-1.4C18 9.9 17 9 16 9zm-5 7c-2.7 0-4.4 1.3-5 4 1-1.3 2.1-1.8 3.4-1.5.7.2 1.3.7 1.8 1.4.9 1.2 1.9 2.1 3.8 2.1 2.7 0 4.4-1.3 5-4-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.3-.7-1.8-1.4-.9-1.2-1.9-2.1-3.8-2.1z"
          />
        </svg>
      );
    case "wordpress":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M16 3C8.8 3 3 8.8 3 16s5.8 13 13 13 13-5.8 13-13S23.2 3 16 3zm7.9 8.4c.2.6.3 1.3.3 2.1 0 2.1-.8 3.5-1.5 4.6-.8 1.3-1.6 2.4-1.6 3.8 0 1.2.5 2.2 2 2.2h.2c-1.9 1.6-4.4 2.5-7.1 2.5-2.1 0-4-.6-5.6-1.6.3 0 .6.1.9.1 1.5 0 2.9-.5 4-1.4-.7 0-1.4-.5-1.6-1.2-.1-.2-.1-.5-.1-.7 0-.1 0-.2.1-.3l2.4-7.9h2.2L15 19.3l2.2-6.5h2.2l-2.4 7.1c-.1.4-.2.8-.2 1.2 0 .3.1.6.2.8 1.2-.1 2.5-.8 3.5-2.1.9-1.2 1.7-3 1.7-5.2 0-.5-.1-1-.2-1.5 1-.2 1.8-.6 2.4-1.1zM9.2 9.1c1.1 0 2-.4 2.7-1-.6.9-1.2 1.8-1.8 2.8-.1.1-.1.3-.1.4 0 .3.1.5.2.7L12.5 20c-.9-.4-1.6-1.2-1.6-2.3 0-.2 0-.4.1-.6L8.6 9.8c.2-.4.4-.7.6-.7z"
          />
        </svg>
      );
    case "shopify":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M21.6 8.1s-.2 0-.3.1c0 0-2.5.7-2.8.8-.1 0-.2 0-.2-.1-.3-1.1-.7-2.3-1.6-2.3h-.1c-.4-.5-.9-.7-1.3-.8l-.2-.5C14.8 3.9 14 3.6 13.3 3.6c0 0 0 0-.1 0-1.1 0-2.1.7-2.9 2-.6.9-.9 2-.9 2.9L7.2 9.3c-.4.1-.5.1-.6.5L5.4 23.4l10.2 1.9 7.6-1.7c0-4.9.1-9.8.1-14.7-.1-.3-.4-.5-.7-.8zM14.3 5.5c.2 0 .4.1.5.2-.7.2-1.4.7-1.9 1.5-.1.1-.1.3-.2.4l-1.6.4c.2-1.3.9-2.3 1.8-2.5h.1c.5 0 .9.1 1.3 0zm-1.3 1.5.9-.2c.2.8.5 1.6 1 2.3l-2.1.5c.1-.9.2-1.8.2-2.6zm1.9-2.7c.2 0 .4 0 .5.1-.6.6-1 1.5-1.2 2.5l-.9.2C13.6 5.4 14.2 4.5 14.9 4.3zm2.1 4.4-3.9 1 .5-2.1 3.4-.9zm.6 14.5-6.7-1.4 1.2-7.5 2.5-.6.5 1.4.7-.2-.6-1.5 2.9-.7z"
          />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M11.5 3h4.5v8.5h-4.5A4.25 4.25 0 0 1 7.25 7.25 4.25 4.25 0 0 1 11.5 3zm4.5 8.5H20.5A4.25 4.25 0 0 0 24.75 7.25 4.25 4.25 0 0 0 20.5 3H16v8.5zm0 1.5v8.5h4.5a4.25 4.25 0 1 0 0-8.5H16zm-4.5 0A4.25 4.25 0 0 0 7.25 17.5 4.25 4.25 0 0 0 11.5 21.75V13zm0 10.25V28.5A4.25 4.25 0 1 0 15.75 24.25h-4.25z"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M16 3C8.8 3 3 8.8 3 16s5.8 13 13 13c2.4 0 4.6-.6 6.5-1.7L11.2 12.3v8.5h-1.9V9.6h1.7l13.3 18.7A12.9 12.9 0 0 0 29 16c0-7.2-5.8-13-13-13zm6.2 17.8h-1.9V12.3h1.9v8.5z"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M5 5h22v22H5V5zm12.4 10.2v1.7h-3.1v7.6h-2.2v-7.6H9.1v-1.7h8.3zm2.4 9.5c-.5.3-1.2.5-2 .5-1.1 0-1.9-.3-2.5-.8-.5-.5-.8-1.2-.8-2.1h2c0 .4.1.7.4.9.3.2.6.3 1.1.3.4 0 .8-.1 1-.2.3-.2.4-.4.4-.7 0-.3-.1-.5-.4-.7l-1.4-.5c-.8-.3-1.4-.7-1.7-1.1-.4-.5-.5-1-.5-1.7 0-.7.3-1.3.8-1.8.5-.4 1.3-.7 2.2-.7.8 0 1.5.2 2 .5.6.4.9 1 1 1.8h-2c0-.3-.1-.6-.4-.8-.2-.2-.5-.3-.9-.3-.4 0-.6.1-.8.2-.2.2-.3.4-.3.6 0 .3.1.5.4.7l1.5.5c.8.3 1.4.7 1.7 1.2.3.5.5 1 .5 1.7 0 .8-.3 1.5-.9 2z"
          />
        </svg>
      );
    case "laravel":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M16.7 4.2 8.6 8.8v7.5l2.5 1.4V11l5.6-3.2v13.1l-5.6 3.2-5.6-3.2v-6.5L2.9 16v7.5l7.6 4.4 7.6-4.4V8.7l-1.4-.8zm4.5 3.8v7.4l2.5 1.4V11l5.4-3.1v13.1l-5.4 3.1-2.5-1.4v2.9l5.4 3.1 7.6-4.4V8.7l-7.6-4.4-5.4 3.1z"
          />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M5.2 20.8c0 .4-.3.6-.9.6H2.8v1.5h1.5c1.4 0 2.2-.7 2.2-1.9v-4.8H5.2v4.6zm5.3-3.1c-.6-.3-1.1-.5-1.1-.9 0-.4.4-.6.9-.6.7 0 1.4.3 2 .7l.6-1.4c-.8-.5-1.7-.8-2.7-.8-1.6 0-2.7.9-2.7 2.1 0 1 .6 1.6 1.8 2.1.6.3 1.1.5 1.1.9 0 .4-.4.7-1 .7-.8 0-1.7-.4-2.4-.9l-.7 1.4c.9.6 2 1 3.1 1 1.7 0 2.9-.9 2.9-2.2 0-1-.6-1.6-1.8-2.1zm6.8 5.2h1.8l-2.4-6.8h-2l-2.4 6.8h1.7l.4-1.2h2.5l.4 1.2zm-2.3-2.6.9-2.6.9 2.6h-1.8zm8.6-1.6c0-1.9-1.2-3.1-3.1-3.1h-2.8v6.8h1.6v-2.5h.7l1.7 2.5h1.9l-1.9-2.7c1.1-.3 1.9-1.2 1.9-2.4zm-3.1 1h-.8v-2.5h.8c.9 0 1.4.5 1.4 1.3s-.5 1.2-1.4 1.2zM5.6 9.8C4.1 8.2 3.5 6.3 4.1 5.4c.7-1.1 2.7-.9 4.6.4.2-.1.3-.1.5-.2C7.1 3.8 4.8 3.2 3.5 4.1 2 5.2 2.3 7.9 4.4 10.3c1.5 1.7 3.5 2.7 4.7 2.3.1-.9-.8-1.8-3.5-2.8zm16.7 1.5c2.1-2.4 2.4-5.1.9-6.2-1.3-.9-3.6-.3-5.7 1.4.2.1.3.2.5.2 1.9-1.3 3.9-1.5 4.6-.4.6.9 0 2.8-1.5 4.4-2.7 1-3.6 1.9-3.5 2.8 1.2.4 3.2-.6 4.7-2.2z"
          />
        </svg>
      );
    case "postgres":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M16.4 4s-5.2.2-7.7 3.2C6.4 9.8 6.6 13 7 14.8c.2.9.6 1.7.6 1.7s-.9 1.1-1.1 2.5c-.2 1.5.4 2.5.9 2.9.5.3 1.1.1 1.1.1s.1 1 .9 1.8c.8.8 2 .6 2 .6l.1 1.5s.1 1.5 1.5 1.4c1.5-.1 1.7-1.3 1.7-1.8v-3.6h.8v3.6c0 .5.2 1.7 1.7 1.8 1.4.1 1.5-1.4 1.5-1.4l.1-1.5s1.2.2 2-.6c.8-.8.9-1.8.9-1.8s.6.2 1.1-.1c.5-.4 1.1-1.4.9-2.9-.2-1.4-1.1-2.5-1.1-2.5s.4-.8.6-1.7c.4-1.8.6-5-.1-7.6C21.6 4.2 16.4 4 16.4 4zm-.4 2.2c.4 0 .8.1 1 .3.3.3.3.7.1 1.1-.2.4-.6.6-1.1.6s-.9-.2-1.1-.6c-.2-.4-.1-.8.1-1.1.2-.2.6-.3 1-.3zm-3.1 2.8c.7 0 1.3.3 1.7.8.3-.1.7-.2 1.1-.2h.6c.4 0 .8.1 1.1.2.4-.5 1-.8 1.7-.8.4 0 .8.1 1.1.3l-.5 1.2c-.1-.1-.3-.1-.5-.1-.5 0-.8.4-.8.9v.4c1 .7 1.6 1.8 1.6 3.1 0 .3 0 .6-.1.8H14.1c-.1-.2-.1-.5-.1-.8 0-1.3.6-2.4 1.6-3.1v-.4c0-.5-.3-.9-.8-.9-.2 0-.4 0-.5.1l-.5-1.2c.3-.2.7-.3 1.1-.3zm.8 4.1c-.5.4-.8 1-.8 1.7h1.6c0-.4.1-.7.3-1 0-.3-.4-.6-1.1-.7zm4.6 0c-.7.1-1.1.4-1.1.7.2.3.3.6.3 1h1.6c0-.7-.3-1.3-.8-1.7z"
          />
        </svg>
      );
    case "vue":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M16 5.5 9.8 16.2h3.7L16 12.2l2.5 4h3.7L16 5.5zm-9.8 0L2 5.6 16 26.5 30 5.6h-4.2L16 19.8 6.2 5.5z"
          />
        </svg>
      );
    case "php":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M16 8C8.3 8 2 11.1 2 15s6.3 7 14 7 14-3.1 14-7-6.3-7-14-7zm-5.4 4.2h2.6c1.6 0 2.6.8 2.6 2.3 0 1.6-1.1 2.5-2.8 2.5h-1.3l-.5 2.5H9.8l1.8-7.3zm8.1 0h4.3l-.4 1.6h-2.6l-.3 1.3h2.4l-.4 1.5h-2.4l-.5 2.9h-1.7l1.6-7.3zm-6.4 1.5-.6 2.6h.9c.7 0 1.1-.3 1.1-1 0-.5-.3-.9-.9-1.1l-.5-.5zM19.8 14l-.4 1.6h1.5l.3-1.6h-1.4z"
          />
        </svg>
      );
    case "react":
    case "reactnative":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <circle cx="16" cy="16" r="2.4" fill="currentColor" />
          <g fill="none" stroke="currentColor" strokeWidth="1.6">
            <ellipse cx="16" cy="16" rx="11" ry="4.5" />
            <ellipse
              cx="16"
              cy="16"
              rx="11"
              ry="4.5"
              transform="rotate(60 16 16)"
            />
            <ellipse
              cx="16"
              cy="16"
              rx="11"
              ry="4.5"
              transform="rotate(120 16 16)"
            />
          </g>
        </svg>
      );
    case "azure":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="m14.2 5.5-8.7 7.2L3 21.4h6.3l7.1-15.9H14.2zm1.3 5.1-4.6 10.3h5.5l4.4-4.8-5.3-5.5zm1.8 0 6.7 7.1L29 21.4H14.6l2.7-10.8z"
          />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M9.2 16.8c0 .4.1.7.4.9.3.2.8.4 1.6.6l1.1.3c1.8.5 2.7 1.2 2.7 2.4 0 .9-.3 1.6-1 2.1-.7.5-1.6.8-2.8.8-1.2 0-2.2-.3-3-.8l.6-1.5c.7.4 1.5.6 2.4.6.6 0 1.1-.1 1.4-.3.3-.2.5-.5.5-.8 0-.4-.2-.7-.6-.9-.4-.2-.9-.4-1.6-.6l-1-.3c-1.5-.4-2.3-1.2-2.3-2.4 0-.8.3-1.5 1-2 .7-.5 1.6-.7 2.7-.7 1.1 0 2 .2 2.8.6l-.6 1.5c-.7-.3-1.4-.5-2.2-.5-.6 0-1 .1-1.3.3-.3.2-.4.4-.4.8zm7.9 5.9V12.7h4.1c1.2 0 2.1.3 2.8.8.7.5 1 1.3 1 2.3 0 .7-.2 1.3-.5 1.8-.4.5-.9.8-1.5 1l2.3 4.1h-2.1l-2-3.7h-1.9v3.7h-2.2zm2.2-5.5h1.8c.5 0 1-.1 1.3-.4.3-.2.5-.6.5-1.1 0-.5-.2-.8-.5-1.1-.3-.2-.7-.4-1.3-.4h-1.8v3zm6.5 5.5-2.3-7.5h2.3l1.4 5 1.5-5h2.1l-2.5 7.5h-2.5zM8.2 25.2c3.9 2.3 9 3.4 13.6 3.4 3.2 0 6.3-.6 9.1-1.9.4-.2.7.2.4.5-2.4 3.1-7.5 4.9-12.1 4.9-5.9 0-11.2-2.2-14.7-5.7-.3-.3.1-.7.5-.4.1.1.2.1.3.2z"
          />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M15.9 4c-4.1 0-3.8 1.8-3.8 1.8v2.1h3.9v.6H9.1S5 8.2 5 13.9s3.5 5.6 3.5 5.6h2.1v-2.7s-.1-3.2 3.2-3.2h5.5s3.1.1 3.1-3V6.9S23.1 4 15.9 4zm-2.1 1.6c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9zM22.4 12.6v2.6s.2 3.2-3.2 3.2h-5.5s-3.1-.1-3.1 3v4.4S9.9 28 17.1 28c4.1 0 3.8-1.8 3.8-1.8v-2.1h-3.9v-.6h6.9S28 23.8 28 18.1s-3.5-5.5-3.5-5.5h-2.1zm-2.1 11.9c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9z"
          />
        </svg>
      );
    case "angular":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M16 3 3.5 7.4l2 16.3L16 29l10.5-5.3 2-16.3L16 3zm0 3.2 8.4 3 1.4 12.1L16 25.6l-9.8-4.3 1.4-12.1L16 6.2zm0 2.5-5.1 12.1h2.2l1-2.6h3.8l1 2.6h2.2L16 8.7zm0 3.6 1.4 3.6h-2.8L16 12.3z"
          />
        </svg>
      );
    case "node":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M16 3.2 5.5 9.2v13.6L16 28.8l10.5-5.9V9.2L16 3.2zm0 2.3 8.4 4.7v10.6L16 25.5l-8.4-4.7V10.2L16 5.5zm-.9 4.6v8.3h1.8v-3.1c.7 0 1.2-.1 1.7-.3.9-.4 1.4-1.2 1.4-2.4 0-1.1-.4-1.9-1.2-2.3-.5-.3-1.2-.4-2.5-.4H15.1zm1.8 1.4h.4c.8 0 1.2.1 1.5.3.4.3.6.7.6 1.3 0 .6-.2 1-.6 1.3-.3.2-.7.3-1.5.3h-.4v-3.2z"
          />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 32 32" className={common} aria-hidden>
          <path
            fill="currentColor"
            d="M17.8 12.4h2.5v2.4h-2.5v-2.4zm-3.1 0h2.5v2.4h-2.5v-2.4zm-3.1 0h2.5v2.4H11.6v-2.4zm-3.1 0h2.5v2.4H8.5v-2.4zm3.1-3.1h2.5v2.4H11.6V9.3zm3.1 0h2.5v2.4h-2.5V9.3zm3.1 0h2.5v2.4h-2.5V9.3zm-6.2 0h2.5v2.4H8.5V9.3zm3.1-3.1h2.5v2.4H11.6V6.2zm3.1 0h2.5v2.4h-2.5V6.2zM4.2 16.1c.2 2.8 1.8 5.2 4.2 6.5 2.3 1.3 5.1 1.5 7.6.6 2.2-.8 4-2.4 5-4.5.7-.1 2.9-.6 4.1-2.8.1-.2 0-.4-.1-.5-.6.4-1.5.7-2.3.6-.1-1-.7-1.9-1.6-2.4-.2.9-.7 1.7-1.5 2.2h-16c-.3 0-.5.1-.5.3-.2.8-.3 1.6-.3 2.4 0 .2 0 .4.1.6h1.3z"
          />
        </svg>
      );
    default:
      return null;
  }
}
