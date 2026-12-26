"use client";

import { useEffect, useRef } from "react";

const format = new Intl.NumberFormat("en-IN");

/** Counts to a value once, starting when its own entrance starts. The final value is what gets rendered. */
export function CountUp({ to, prefix = "" }: { to: number; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const text = ref.current?.firstChild;
    const part = ref.current?.parentElement;
    if (!text || !part) return;
    const final = text.nodeValue;
    let raf = 0;
    const run = (e: AnimationEvent) => {
      if (e.target !== part) return;
      const start = performance.now();
      const tick = () => {
        const t = Math.min(1, (performance.now() - start) / 1100);
        text.nodeValue = t === 1 ? final : prefix + format.format(Math.round((to * (1 - (1 - t) ** 3)) / 100) * 100);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      tick();
    };
    part.addEventListener("animationstart", run);
    return () => {
      part.removeEventListener("animationstart", run);
      cancelAnimationFrame(raf);
      text.nodeValue = final;
    };
  }, [to, prefix]);
  return <span ref={ref}>{prefix + format.format(to)}</span>;
}
