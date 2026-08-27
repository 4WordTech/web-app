"use client";

import { motion, useReducedMotion } from "motion/react";
import { Arrow, Button, Magnetic } from "@/components/ui";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-navy-glow relative isolate flex min-h-svh flex-col overflow-hidden">
      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 pb-10 pt-28 md:px-8 md:pt-32">
        <div className="max-w-4xl">
          <div className="overflow-hidden">
            <motion.p
              className="text-xs font-medium uppercase tracking-[0.18em] text-blue-300"
              initial={reduce ? false : { y: "110%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease, delay: 0.1 }}
            >
              Startup IT services studio
            </motion.p>
          </div>

          <h1 className="mt-5 font-display text-[clamp(2.6rem,7vw,5.75rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
            <Line delay={0.18}>We provide IT</Line>
            <Line delay={0.28}>
              services that{" "}
              <span className="text-blue-300">ship.</span>
            </Line>
          </h1>

          <motion.p
            className="mt-8 max-w-xl text-base leading-relaxed text-navy-muted md:text-lg"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
          >
            4wordtech is a startup helping clients with websites, apps, cloud, AI,
            and ongoing support — from first brief to live product.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease }}
          >
            <Magnetic>
              <Button href="/contact">
                Book a free consultation <Arrow />
              </Button>
            </Magnetic>
            <Button href="/work" variant="onDark">
              See example work
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="relative mx-auto w-full max-w-[1400px] px-5 pb-8 md:px-8 md:pb-10"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <div className="flex flex-col gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-navy-muted">
            Taking on new clients
          </p>
          <a
            href="#services"
            className="group inline-flex items-center gap-3 text-sm text-navy-muted hover:text-white"
          >
            <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-white/20">
              <span className="absolute h-3 w-px animate-bounce bg-blue-300" />
            </span>
            Scroll
          </a>
        </div>
      </motion.div>
    </section>
  );
}

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={reduce ? false : { y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.95, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}
