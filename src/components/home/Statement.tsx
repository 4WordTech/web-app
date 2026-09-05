"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

const MESSAGE =
  "We don’t sell decks. We ship IT. From websites and apps to cloud, AI, and integrations — we take client briefs to live products, then stay on to keep them fast, reliable, and growing.";

export function Statement() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress: enterProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 25%"],
  });

  const curveY = useTransform(enterProgress, [0, 1], [0, 9]);
  const topRadius = useTransform(curveY, (v) =>
    reduce ? "50% 6vw" : `50% ${v}vw`,
  );
  const curvePad = useTransform(curveY, (v) => (reduce ? "6vw" : `${v}vw`));

  // Progress across the tall scroll track (visual panel stays one screen)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["3vh", "-3vh"]);
  const parallaxScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.015, 1, 0.99]);

  const chars = Array.from(MESSAGE);

  return (
    <section
      ref={sectionRef}
      id="statement"
      className="relative z-10 -mt-1 h-[140vh] bg-bg"
    >
      <motion.div
        style={{
          borderTopLeftRadius: topRadius,
          borderTopRightRadius: topRadius,
        }}
        className="sticky top-0 flex min-h-svh flex-col overflow-hidden bg-black"
      >
        <motion.div style={{ height: curvePad }} aria-hidden className="shrink-0" />
        <div className="mx-auto flex w-full max-w-[1400px] flex-1 items-center px-5 pb-16 pt-20 md:px-8 md:pb-20 md:pt-24">
          <motion.p
            style={reduce ? undefined : { y: parallaxY, scale: parallaxScale }}
            className="origin-center font-display text-[clamp(2rem,7.5vw,5.5rem)] font-light leading-[1.02] tracking-[-0.045em] will-change-transform"
          >
            {chars.map((char, i) => (
              <Char
                key={`${i}-${char}`}
                char={char}
                index={i}
                total={chars.length}
                progress={scrollYProgress}
                reduce={!!reduce}
              />
            ))}
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}

function Char({
  char,
  index,
  total,
  progress,
  reduce,
}: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const start = index / total;
  const end = Math.min(1, (index + 1.4) / total);

  const color = useTransform(
    progress,
    [start, end],
    ["rgb(82, 82, 90)", "rgb(255, 255, 255)"],
  );

  if (reduce) {
    return <span className="text-white/90">{char}</span>;
  }

  return (
    <motion.span style={{ color }} className="will-change-[color]">
      {char}
    </motion.span>
  );
}
