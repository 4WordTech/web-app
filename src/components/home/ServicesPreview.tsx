"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Arrow, Button, Reveal } from "@/components/ui";
import { services } from "@/lib/content";

export function ServicesPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const featured = services[0];
  const rightColumn = services.slice(1, 3);
  const bottomRow = services.slice(3);

  const [cursorVisible, setCursorVisible] = useState(false);
  const finePointer = useFinePointer();
  const canCustomCursor = !reduce && finePointer;

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, { stiffness: 100, damping: 24, mass: 0.7 });
  const springY = useSpring(cursorY, { stiffness: 100, damping: 24, mass: 0.7 });

  const onGridMove = useCallback(
    (e: React.MouseEvent) => {
      if (!canCustomCursor || !gridRef.current) return;
      const rect = gridRef.current.getBoundingClientRect();
      cursorX.set(e.clientX - rect.left);
      cursorY.set(e.clientY - rect.top);
      setCursorVisible(true);
    },
    [canCustomCursor, cursorX, cursorY],
  );

  const onGridLeave = useCallback(() => {
    setCursorVisible(false);
  }, []);

  // Enter animation only — content height is natural; page scroll, no inner scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 20%"],
  });

  const inset = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [14, 0]);
  const panelY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["40%", "0%"],
  );
  const panelScale = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [1, 1] : [0.92, 1],
  );
  const panelRadius = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, 0]);
  const insetPx = useTransform(inset, (v) => `${v}px`);
  const radiusPx = useTransform(panelRadius, (v) => `${v}px`);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative z-20 bg-black"
    >
      <motion.div
        style={
          reduce
            ? undefined
            : {
                y: panelY,
                scale: panelScale,
                marginTop: insetPx,
                marginRight: insetPx,
                marginBottom: insetPx,
                marginLeft: insetPx,
                borderRadius: radiusPx,
              }
        }
        className="origin-bottom overflow-hidden bg-white will-change-transform"
      >
        <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-24">
          <Reveal>
            <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-center md:justify-between">
              <div className="max-w-3xl">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-accent">
                  What we do
                </p>
                <h2 className="font-display text-4xl font-light tracking-[-0.04em] sm:text-5xl md:text-6xl">
                  Services built to{" "}
                  <span className="text-accent">launch and grow.</span>
                </h2>
              </div>
              <Button href="/services" variant="secondary" className="self-start md:self-center shrink-0">
                View all services <Arrow />
              </Button>
            </div>
          </Reveal>

          <Reveal>
            <div
              ref={gridRef}
              onMouseMove={onGridMove}
              onMouseLeave={onGridLeave}
              className="relative border border-line"
            >
              {canCustomCursor ? (
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute z-20 will-change-transform"
                  style={{ left: springX, top: springY, x: "-50%", y: "-50%" }}
                >
                  <motion.div
                    className="flex h-24 w-24 items-center justify-center rounded-full bg-white text-sm font-medium tracking-wide text-ink"
                    animate={{
                      opacity: cursorVisible ? 1 : 0,
                      scale: cursorVisible ? 1 : 0.65,
                    }}
                    transition={{
                      opacity: { duration: 0.25 },
                      scale: { type: "spring", stiffness: 260, damping: 22 },
                    }}
                  >
                    More
                  </motion.div>
                </motion.div>
              ) : null}

              <div className="grid lg:grid-cols-2">
                <ServiceCell
                  service={featured}
                  tall
                  hideCursor={canCustomCursor}
                  className="border-b border-line lg:border-r lg:border-b-0"
                />

                <div className="flex flex-col">
                  {rightColumn.map((s, i) => (
                    <ServiceCell
                      key={s.slug}
                      service={s}
                      hideCursor={canCustomCursor}
                      className={
                        i < rightColumn.length - 1
                          ? "border-b border-line"
                          : undefined
                      }
                    />
                  ))}
                </div>
              </div>

              <div className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
                {bottomRow.map((s, i) => (
                  <ServiceCell
                    key={s.slug}
                    service={s}
                    hideCursor={canCustomCursor}
                    className={
                      i < bottomRow.length - 1
                        ? "border-b border-line sm:border-b-0 sm:border-r"
                        : undefined
                    }
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}

function useFinePointer() {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setFine(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return fine;
}

function ServiceCell({
  service,
  className,
  tall = false,
  hideCursor = false,
}: {
  service: (typeof services)[number];
  className?: string;
  tall?: boolean;
  hideCursor?: boolean;
}) {
  return (
    <Link
      href={`/services#${service.slug}`}
      className={`group relative flex flex-col justify-between gap-10 overflow-hidden bg-white p-8 transition-colors duration-500 ease-out hover:bg-black md:gap-14 md:p-10 lg:min-h-[220px] lg:p-12 ${hideCursor ? "cursor-none" : ""} ${tall ? "lg:min-h-full" : ""} ${className ?? ""}`}
    >
      <h3 className="font-display text-2xl font-medium tracking-tight text-ink transition-colors duration-500 group-hover:text-white md:text-3xl lg:text-4xl">
        {service.title}
      </h3>

      <ul className="flex flex-wrap gap-3">
        {service.offerings.map((tag, i) => (
          <li
            key={tag}
            style={{ transitionDelay: `${80 + i * 45}ms` }}
            className="translate-y-1 rounded-full border border-line bg-transparent px-5 py-2.5 font-sans text-base font-light tracking-wide text-ink/75 lowercase opacity-90 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:border-white/55 group-hover:text-white group-hover:opacity-100"
          >
            {tag}
          </li>
        ))}
      </ul>
    </Link>
  );
}
