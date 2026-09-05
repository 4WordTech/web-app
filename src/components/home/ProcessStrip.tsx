"use client";

import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Arrow, Button } from "@/components/ui";
import { processSteps } from "@/lib/content";
import { ease } from "@/lib/motion";

const ACCENT = "#204c99";
const WHITE = "#ffffff";
const BLACK = "#000000";
const INK = "#0b1220";
const MUTED_ON_LIGHT = "#5b6578";
const MUTED_ON_DARK = "#94a3b8";

const THEME_AT = [0, 0.21, 0.25, 0.71, 0.75, 1];
const THEME_BG = [WHITE, WHITE, BLACK, BLACK, WHITE, WHITE];
const THEME_FG = [INK, INK, WHITE, WHITE, INK, INK];
const THEME_MUTED = [
  MUTED_ON_LIGHT,
  MUTED_ON_LIGHT,
  MUTED_ON_DARK,
  MUTED_ON_DARK,
  MUTED_ON_LIGHT,
  MUTED_ON_LIGHT,
];

/** Catch-up speed for the timeline; fast flicks still play at this pace. */
const MAX_PROGRESS_PER_SEC = 0.36;
const PROGRESS_FOLLOW = 9;

export function ProcessStrip() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const progress = useSmoothedProgress(scrollYProgress, !reduce);

  const backgroundColor = useTransform(progress, THEME_AT, THEME_BG);
  const color = useTransform(progress, THEME_AT, THEME_FG);
  const fill = useTransform(progress, [0.02, 0.96], [0, 1]);
  const glowOpacity = useTransform(fill, [0, 0.08], [0, 1]);

  return (
    <motion.section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      style={reduce ? undefined : { backgroundColor, color }}
      className="relative z-20 overflow-x-hidden bg-white text-ink"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-5 pt-28 md:flex-row md:items-end md:justify-between md:px-8 md:pt-32">
        <div className="max-w-3xl">
          <h2
            id="process-heading"
            className="font-display text-3xl font-light tracking-[-0.04em] sm:text-4xl md:text-5xl"
          >
            How we work
          </h2>
        </div>
        <Button href="/process" variant="secondary" className="self-start md:self-end">
          Full process <Arrow />
        </Button>
      </div>

      <div className="relative mt-6 pb-10 md:pb-14">
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-0 w-[2px] -translate-x-1/2 bg-[#c5cad3]"
        >
          {reduce ? (
            <span className="absolute inset-0 origin-top bg-accent shadow-[0_0_16px_rgba(32,76,153,0.7)]" />
          ) : (
            <>
              <motion.span
                className="absolute inset-x-[-5px] top-0 h-full origin-top rounded-full bg-accent/50 blur-[6px] will-change-transform"
                style={{ scaleY: fill, opacity: glowOpacity }}
              />
              <motion.span
                className="absolute inset-0 origin-top bg-accent will-change-transform"
                style={{ scaleY: fill }}
              />
            </>
          )}
        </div>

        <ol className="pt-[30px]">
          {processSteps.map((step, i) => (
            <ProcessStep
              key={step.key}
              index={i}
              title={step.title}
              body={step.detail}
              mutedProgress={progress}
              reduce={!!reduce}
              isLast={i === processSteps.length - 1}
            />
          ))}
        </ol>
      </div>
    </motion.section>
  );
}

function ProcessStep({
  index,
  title,
  body,
  mutedProgress,
  reduce,
  isLast,
}: {
  index: number;
  title: string;
  body: string;
  mutedProgress: MotionValue<number>;
  reduce: boolean;
  isLast: boolean;
}) {
  const left = index % 2 === 0;
  const mutedColor = useTransform(mutedProgress, THEME_AT, THEME_MUTED);
  const copyRef = useRef<HTMLDivElement>(null);
  const inView = useInView(copyRef, { amount: 0.25 });
  const exitY = useExitY(copyRef, inView);
  const scramble = useScramble(title, inView && !reduce);
  const showBody = reduce || (inView && scramble.done);

  const copy = (
    <motion.div
      ref={copyRef}
      initial={reduce ? false : { opacity: 0, y: 64 }}
      animate={
        reduce ? undefined : { opacity: inView ? 1 : 0, y: inView ? 0 : exitY }
      }
      transition={{ duration: 0.7, ease }}
      className={
        left
          ? "ml-auto w-full max-w-xl pr-5 text-right md:pr-10"
          : "mr-auto w-full max-w-xl pl-5 text-left md:pl-10"
      }
    >
      <p className="text-sm font-medium tracking-[0.18em] text-accent md:text-base">
        {String(index + 1).padStart(2, "0")}
      </p>
      <h3 className="mt-4 font-display text-4xl font-light tracking-[-0.04em] sm:text-5xl md:text-6xl">
        <span className="sr-only">{title}</span>
        <span aria-hidden className="inline-block">
          {reduce ? title : scramble.text}
        </span>
      </h3>
      <motion.p
        initial={false}
        animate={
          reduce ? undefined : { opacity: showBody ? 1 : 0, y: showBody ? 0 : 20 }
        }
        transition={{ duration: 0.55, ease }}
        style={reduce ? undefined : { color: mutedColor }}
        className={`mt-5 font-sans text-base font-light leading-relaxed md:text-xl md:leading-8 ${reduce ? "text-muted" : ""}`}
      >
        {body}
      </motion.p>
    </motion.div>
  );

  return (
    <li
      className={`grid grid-cols-[1fr_auto_1fr] items-start px-5 md:px-8 ${
        reduce
          ? "py-14"
          : isLast
            ? "pb-8"
            : "min-h-svh"
      }`}
    >
      <div>{left ? copy : null}</div>
      <TimelineNode reduce={reduce} />
      <div>{left ? null : copy}</div>
    </li>
  );
}

function TimelineNode({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: 0.6 });

  if (reduce) {
    return (
      <span className="relative z-10 flex w-4 items-center justify-center">
        <span
          className="block h-3.5 w-3.5 rounded-full bg-accent"
          style={{ boxShadow: "0 0 14px rgba(32,76,153,0.8)" }}
        />
      </span>
    );
  }

  return (
    <span className="relative z-10 flex w-4 items-center justify-center">
      <motion.span
        ref={ref}
        initial={{
          backgroundColor: "#ffffff",
          borderColor: "#c5cad3",
          boxShadow: "0 0 0px rgba(32,76,153,0)",
          scale: 0.85,
        }}
        animate={
          inView
            ? {
                backgroundColor: ACCENT,
                borderColor: ACCENT,
                boxShadow: "0 0 18px rgba(32,76,153,0.9)",
                scale: 1,
              }
            : {
                backgroundColor: "#ffffff",
                borderColor: "#c5cad3",
                boxShadow: "0 0 0px rgba(32,76,153,0)",
                scale: 0.85,
              }
        }
        transition={{ duration: 0.5, ease }}
        className="block h-3.5 w-3.5 rounded-full border-2"
      />
    </span>
  );
}

function useSmoothedProgress(source: MotionValue<number>, enabled: boolean) {
  const output = useMotionValue(0);
  const primed = useRef(false);

  useLayoutEffect(() => {
    output.set(source.get());
    primed.current = true;
  }, [output, source]);

  useAnimationFrame((_, delta) => {
    const target = source.get();
    if (!enabled) {
      output.set(target);
      primed.current = true;
      return;
    }
    if (!primed.current) {
      output.set(target);
      primed.current = true;
      return;
    }

    const current = output.get();
    const diff = target - current;
    if (diff === 0) return;

    const dt = Math.min(delta, 48) / 1000;
    const follow = 1 - Math.exp(-PROGRESS_FOLLOW * dt);
    let step = diff * follow;
    const cap = MAX_PROGRESS_PER_SEC * dt;
    if (Math.abs(step) > cap) step = Math.sign(step) * cap;

    const next = current + step;
    output.set(Math.abs(target - next) < 0.0005 ? target : next);
  });

  return output;
}

function useExitY(ref: RefObject<HTMLElement | null>, inView: boolean) {
  const [exitY, setExitY] = useState(64);

  useLayoutEffect(() => {
    if (inView || !ref.current) return;
    const top = ref.current.getBoundingClientRect().top;
    setExitY(top < window.innerHeight / 2 ? -64 : 64);
  }, [inView, ref]);

  return exitY;
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

function useScramble(text: string, play: boolean) {
  const [out, setOut] = useState(text);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!play) {
      setOut(text);
      setDone(false);
      return;
    }

    let iteration = 0;
    setDone(false);
    setOut(
      text
        .split("")
        .map((char) =>
          char === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        )
        .join(""),
    );

    const id = window.setInterval(() => {
      setOut(
        text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < iteration) return char;
            const pool = /[a-z]/.test(char) ? GLYPHS.slice(26) : GLYPHS.slice(0, 26);
            return pool[Math.floor(Math.random() * pool.length)];
          })
          .join(""),
      );
      iteration += 0.35;
      if (iteration >= text.length) {
        setOut(text);
        setDone(true);
        window.clearInterval(id);
      }
    }, 28);

    return () => window.clearInterval(id);
  }, [play, text]);

  return { text: out, done };
}
