"use client";

import { useLayoutEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { whyUs } from "@/lib/content";

const ICONS = [MapIcon, LayoutIcon, CubeIcon, NodesIcon] as const;

export function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const shift = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(
    [scrollYProgress, shift],
    ([progress, amount]) => (1 - Number(progress)) * Number(amount),
  );

  useLayoutEffect(() => {
    if (reduce) {
      shift.set(0);
      return;
    }

    const measure = () => {
      if (!window.matchMedia("(min-width: 1024px)").matches) {
        shift.set(0);
        return;
      }
      const card = cardRef.current;
      if (!card) return;
      shift.set(card.getBoundingClientRect().width / 2);
    };

    measure();
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reduce, shift]);

  return (
    <section
      ref={sectionRef}
      id="why-us"
      aria-labelledby="why-us-heading"
      className="relative z-20 bg-white [--why-gap:1.25rem] [--why-pad:1.25rem] md:[--why-pad:2rem] lg:h-[175vh] motion-reduce:lg:h-auto"
    >
      <div className="flex flex-col bg-white lg:sticky lg:top-0 lg:h-svh lg:overflow-hidden">
        <div className="px-(--why-pad) pt-24 lg:pt-28">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-accent">
            Why 4wordtech
          </p>
          <h2
            id="why-us-heading"
            className="max-w-3xl font-display text-3xl font-light tracking-[-0.04em] sm:text-4xl"
          >
            A startup IT studio — not a bloated agency.
          </h2>
        </div>

        <div
          ref={viewportRef}
          className="relative mt-8 flex-1 overflow-hidden pb-12 lg:mt-10 lg:min-h-0 lg:pb-14"
        >
          <motion.ul
            style={reduce ? undefined : { x }}
            className="relative flex flex-col gap-4 px-(--why-pad) lg:h-full lg:flex-row lg:items-center lg:gap-(--why-gap) lg:will-change-transform"
          >
            {whyUs.map((item, i) => {
              const Icon = ICONS[i];
              return (
                <li
                  key={item.title}
                  ref={i === 0 ? cardRef : undefined}
                  className="lg:aspect-square lg:w-[calc((100vw-var(--why-pad)*2-var(--why-gap)*3)/4)] lg:shrink-0"
                >
                  <article className="flex h-full flex-col border border-ink/30 bg-transparent p-6 md:p-7 lg:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white md:h-14 md:w-14"
                        aria-hidden
                      >
                        <Icon />
                      </span>
                      <span className="font-sans text-sm font-light tabular-nums tracking-wide text-ink/35">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-6 min-h-[2.24em] font-display text-[1.65rem] font-medium leading-[1.12] tracking-[-0.04em] text-ink md:mt-8 md:text-[1.85rem] lg:text-[2rem]">
                      {item.title}
                    </h3>
                    <div className="mx-3 mt-6 border-t border-ink/20 pt-5">
                      <p className="font-sans text-base font-light leading-7 tracking-[-0.01em] text-muted md:text-[1.0625rem] md:leading-8">
                        {item.body}
                      </p>
                    </div>
                  </article>
                </li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

function MapIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
      <path
        d="M3.5 7.2 9 4.8l6 2.4 5.5-2.4v12.6L15 19.8l-6-2.4-5.5 2.4V7.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9 4.8v12.6M15 7.2v12.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LayoutIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
      <rect
        x="3.5"
        y="4.5"
        width="17"
        height="15"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M3.5 9h17M10 9v10.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function CubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
      <path
        d="m12 3.5 8 4.5v8l-8 4.5-8-4.5v-8L12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12 12.5V20.5M12 12.5 4 8M12 12.5l8-4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NodesIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
      <circle cx="7" cy="7" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="7" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="7" cy="17" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="17" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M9.2 7h5.6M7 9.2v5.6M17 9.2v5.6M9.2 17h5.6"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}
