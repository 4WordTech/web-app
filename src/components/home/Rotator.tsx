"use client";

import { useEffect, useRef, useState } from "react";
import { delay } from "@/components/ui";

const words = ["shop.", "clinic.", "workshop.", "finance team."];
const fade = [1, 0.45, 0.24, 0.12];

/** The highlight stays put and resizes while the column of words slides up through it. */
export function Rotator() {
  const [n, setN] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  const [widths, setWidths] = useState<number[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const ruler = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const measure = () => setWidths([...(ruler.current?.children ?? [])].map((c) => (c as HTMLElement).offsetWidth));
    measure();
    document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    if (box.current) io.observe(box.current);
    return () => {
      io.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    if (paused || !seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setN((v) => v + 1), 1200);
    return () => clearInterval(t);
  }, [paused, seen]);

  const width = widths[n % words.length];

  return (
    <div ref={box} data-rv="solo">
      <h2 className="t-1" aria-label="Software that fits your shop, clinic, workshop or finance team.">
        <span aria-hidden className="relative block">
          <span className="block">
            {["Software", "that", "fits"].map((w, i) => (
              <span key={w} className="w mr-[0.24em] inline-block" style={{ "--i": i } as React.CSSProperties}>
                {w}
              </span>
            ))}
          </span>
          <span className="flex">
            <span className="w mr-[0.3em]" style={{ "--i": 3 } as React.CSSProperties}>
              your
            </span>
            <span className="relative block h-[4.7em] flex-1">
              <span className="mark-in absolute top-0 -left-[0.12em] h-[1.1em] bg-iris transition-[width] duration-[450ms] ease-[cubic-bezier(0.65,0,0.15,1)]" style={{ width: width ? `calc(${width}px + 0.24em)` : "3em" }} />
              <span className="absolute inset-0 overflow-hidden">
                {Array.from({ length: words.length + 1 }, (_, i) => n - 1 + i).map((k) => {
                  const row = k - n;
                  return (
                    <span
                      key={k}
                      className="absolute top-0 left-0 whitespace-nowrap transition-[transform,opacity] duration-[450ms] ease-[cubic-bezier(0.65,0,0.15,1)]"
                      style={{ transform: `translateY(${row * 1.14}em)`, opacity: row < 0 ? 0 : fade[row] }}
                    >
                      <span className="f block" style={delay(0, 330 + Math.max(0, row) * 110)}>
                        {words[((k % words.length) + words.length) % words.length]}
                      </span>
                    </span>
                  );
                })}
              </span>
            </span>
          </span>
          <span ref={ruler} className="invisible absolute top-0 left-0 whitespace-nowrap">
            {words.map((w) => (
              <span key={w} className="absolute">
                {w}
              </span>
            ))}
          </span>
        </span>
      </h2>
      <button type="button" onClick={() => setPaused((s) => !s)} className="label link mt-6 py-2 text-mute motion-reduce:hidden">
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
