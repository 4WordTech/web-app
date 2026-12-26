"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Layer, layerOrder, stackHeights, type LayerKey } from "@/components/iso/Stack";
import { Arrow, ButtonLink, Check, delay, Words } from "@/components/ui";
import { layers, type Tone } from "@/lib/content";
import { cx } from "@/lib/utils";

const OPEN = stackHeights(layerOrder, 40);
const SHUT = stackHeights(layerOrder, 1);
const thick: Record<LayerKey, number> = { cloud: 38, data: 6, connections: 6, logic: 8, interface: 10 };
const VIEW = { x: -206, y: -386, w: 412, h: 508 };

/** Bottom to top, the order a product is built in. */
const steps = [...layers].reverse();

const examples: Record<LayerKey, { title: string; tone: Tone; rows: [string, string][] }> = {
  cloud: { title: "Tonight’s release", tone: "sky", rows: [["Backup taken", "Done"], ["New version", "Live"], ["Downtime", "None"]] },
  data: { title: "Monday report", tone: "sage", rows: [["Orders", "Matched"], ["Refunds", "Matched"], ["Stock count", "2 to check"]] },
  connections: { title: "Payment received", tone: "amber", rows: [["Razorpay", "Paid"], ["CRM", "Updated"], ["WhatsApp", "Receipt sent"]] },
  logic: { title: "Refund rule", tone: "sand", rows: [["Under ₹2,000", "Automatic"], ["Over ₹2,000", "Ask a manager"], ["Paid twice", "Blocked"]] },
  interface: { title: "Checkout screen", tone: "iris", rows: [["Phone layout", "Approved"], ["Keyboard use", "Approved"], ["Empty basket", "In review"]] },
};

type View = "intro" | "joined" | LayerKey;
const isLayer = (v: View): v is LayerKey => v !== "intro" && v !== "joined";
/** How long the old copy takes to leave before the new copy arrives. */
const LEAVE = 170;

export function Hero() {
  const [view, setView] = useState<View>("intro");
  const [shown, setShown] = useState<View>("intro");
  const [opened, setOpened] = useState(false);
  const [touched, setTouched] = useState(false);
  const [mark, setMark] = useState<{ y: string; w: number } | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const stageTop = useRef<number | null>(null);
  const drawing = useRef<SVGSVGElement>(null);
  const main = useRef<HTMLButtonElement>(null);
  const names = useRef<Partial<Record<LayerKey, HTMLSpanElement | null>>>({});

  // The stack builds closed, then opens once it is complete.
  useEffect(() => {
    const quick = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // The build runs in CSS from first paint, so subtract whatever has already played.
    const played = Number(drawing.current?.querySelector(".lay")?.getAnimations()[0]?.currentTime ?? 0);
    const t = setTimeout(() => setOpened(true), quick ? 0 : Math.max(0, 1050 - played));
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (view === shown) return;
    const t = setTimeout(() => setShown(view), LEAVE);
    return () => clearTimeout(t);
  }, [view, shown]);

  // Swapping the copy can remove the button that was pressed. Hand focus to its replacement.
  useEffect(() => {
    if (touched && document.activeElement === document.body) main.current?.focus({ preventScroll: true });
  }, [shown, touched]);

  const active = isLayer(view) ? view : null;
  const closed = view === "joined" || !opened;
  const { z } = closed ? SHUT : OPEN;
  const layerY = (key: LayerKey) => `${((-VIEW.y - OPEN.z[key] - thick[key]) / VIEW.h) * 100}%`;

  // On phones the drawing sits under the copy, so a taller panel moves it. Glide there instead of jumping.
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const before = stageTop.current;
    stageTop.current = el.offsetTop;
    const by = before === null ? 0 : before - el.offsetTop;
    if (!by || el.getBoundingClientRect().top < 120 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.animate([{ translate: `0 ${by}px` }, { translate: "0 0" }], { duration: 600, easing: "cubic-bezier(0.65,0,0.15,1)" });
  }, [shown]);

  const show = (next: View) => {
    setTouched(true);
    setOpened(true);
    setView(next);
    if (isLayer(next)) setMark({ y: layerY(next), w: names.current[next]?.offsetWidth ?? 90 });
  };

  const at = steps.findIndex((l) => l.key === shown);
  const layer = steps[at];
  const last = at === steps.length - 1;
  const joined = shown === "joined";
  const leaving = view !== shown;
  const swapsKind = leaving && isLayer(view) !== isLayer(shown);
  const out = "transition-opacity duration-150";
  // On first load the copy waits for nothing; later swaps start as soon as the old copy has gone.
  const part = (ms: number) => delay(0, ms);

  return (
    <section className="pt-(--header)">
      <div className="wrap grid items-center gap-x-8 gap-y-10 pt-8 pb-12 lg:min-h-[calc(100svh-var(--header)-106px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:py-6">
        <div className="grid">
          <div inert={!!layer} className={cx("self-center [grid-area:1/1]", out, layer && "invisible", leaving && "opacity-0")}>
            <div key={layer ? "away" : shown}>
              <h1 className="t-mega max-w-[11ch]">
                <Words>{joined ? "Five layers. One product." : "Software, built layer by layer."}</Words>
              </h1>
              <p className="f t-lead mt-6 max-w-[42ch] text-mute" style={part(380)}>
                {joined
                  ? "That’s the whole stack, made and looked after by one team. Yours can start with a single layer."
                  : "We design, build and run websites, apps, cloud and AI for businesses that need something live."}
              </p>
              <div className="f mt-8 flex flex-wrap gap-2.5" style={part(500)}>
                <ButtonLink href="/contact" arrow>
                  Start a brief
                </ButtonLink>
                <button ref={layer ? undefined : main} type="button" className="btn btn-line" onClick={() => show("cloud")}>
                  {joined ? "Take it apart again" : "Take it apart"}
                </button>
              </div>
            </div>
          </div>

          <div className={cx("self-center [grid-area:1/1]", out, swapsKind && "opacity-0")}>
            <div aria-live="polite">
              {layer ? (
                <div key={layer.key} className={cx(out, leaving && "opacity-0")}>
                  <p className="fade label text-mute">
                    Layer {at + 1} of {steps.length}
                  </p>
                  <h2 className="t-1 mt-3" style={part(40)}>
                    <Words>{layer.name}</Words>
                  </h2>
                  <p className="f t-lead mt-3 max-w-[40ch] text-mute" style={part(120)}>
                    {layer.line}.
                  </p>
                  <div className={cx("f mt-7 max-w-[400px] rounded-xl p-2", `tone-${examples[layer.key].tone}`)} style={part(220)}>
                    <div className="rounded-lg bg-white p-5">
                      <p className="f flex items-baseline justify-between gap-4 font-medium" style={part(340)}>
                        {examples[layer.key].title} <span className="label font-normal text-mute">Example</span>
                      </p>
                      <dl className="mt-3">
                        {examples[layer.key].rows.map(([k, v], i) => (
                          <div key={k} className="f flex items-center justify-between gap-4 border-t py-2.5" style={part(430 + i * 110)}>
                            <dt className="text-mute">{k}</dt>
                            <dd className="fade" style={part(560 + i * 110)}>
                              {v}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
            {layer ? (
              <div className="f mt-6 flex flex-wrap gap-2.5" style={part(420)}>
                <button ref={main} type="button" className="btn btn-primary" onClick={() => show(last ? "joined" : steps[at + 1].key)}>
                  {last ? "Put it together" : `Next: ${steps[at + 1].name}`}
                  {last ? <Check /> : <Arrow />}
                </button>
                <button type="button" className="btn btn-line" onClick={() => show("intro")}>
                  Whole stack
                </button>
              </div>
            ) : null}
          </div>
        </div>

        <div ref={stage} className="lg:pr-[150px] xl:pr-[170px]">
          <div className="relative mx-auto w-full max-w-[420px] sm:max-w-[460px] lg:max-w-[min(560px,calc((100svh-230px)*0.81))]">
            <svg
              ref={drawing}
              viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
              className="block h-auto w-full overflow-visible"
              role="img"
              aria-label="Isometric drawing of a software product in five layers: cloud, data, connections, logic and interface."
            >
              {layerOrder.map((key, i) => (
                <g
                  key={key}
                  onClick={() => show(active === key ? "intro" : key)}
                  className="group/s cursor-pointer transition-[transform,opacity] duration-[800ms,450ms] ease-[cubic-bezier(0.65,0,0.15,1)]"
                  style={{
                    transform: `translateY(${-z[key] - (closed ? 72 : 0)}px)`,
                    opacity: active && active !== key ? 0.12 : 1,
                  }}
                >
                  <g className="lay" style={{ "--i": i, "--e": "120ms" } as CSSProperties}>
                    <g className="transition-transform duration-500 ease-out group-hover/s:-translate-y-[5px]">
                      <Layer name={key} />
                    </g>
                  </g>
                </g>
              ))}
            </svg>

            <div role="group" aria-label="Look at one layer" className="mt-8 flex flex-wrap justify-center gap-1.5 lg:absolute lg:inset-y-0 lg:left-[calc(100%-8px)] lg:mt-0 lg:block">
              <span aria-hidden className={cx("absolute inset-y-0 left-0 border-l border-dashed transition-opacity delay-300 duration-700 max-lg:hidden", !opened && "opacity-0")} />
              {mark ? (
                <span
                  aria-hidden
                  className={cx(
                    "absolute left-5 h-[1.7rem] -translate-y-1/2 bg-iris transition-[top,width,opacity] duration-500 ease-[cubic-bezier(0.65,0,0.15,1)] max-lg:hidden",
                    !active && "opacity-0",
                  )}
                  style={{ top: mark.y, width: mark.w }}
                >
                  <span className="mark-in absolute inset-0 bg-iris" />
                </span>
              ) : null}
              {layers.map((l, i) => {
                const on = active === l.key;
                return (
                  <button
                    key={l.key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => show(on ? "intro" : l.key)}
                    style={{ "--y": layerY(l.key), transitionDelay: touched ? undefined : `${450 + i * 80}ms` } as CSSProperties}
                    className={cx(
                      "group/l flex min-h-11 items-center transition-[opacity,background-color] duration-500 max-lg:rounded-sm max-lg:border max-lg:px-3 max-lg:aria-pressed:bg-iris lg:absolute lg:top-(--y) lg:-left-7 lg:-translate-y-1/2",
                      !opened && "opacity-0",
                    )}
                  >
                    <span aria-hidden className={cx("relative mr-2 h-px w-10 bg-[#d5cfc3] transition-opacity duration-300 max-lg:hidden", closed && "opacity-0")}>
                      <span className={cx("absolute inset-0 origin-left bg-ink transition-transform duration-500 ease-out", on ? "scale-x-100" : "scale-x-0")} />
                    </span>
                    <span
                      ref={(n) => {
                        names.current[l.key] = n;
                      }}
                      className={cx("label px-2 py-1 whitespace-nowrap transition-colors duration-300", on ? "text-ink" : "text-mute group-hover/l:text-ink")}
                    >
                      {l.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <Strip />
    </section>
  );
}

function Strip() {
  const groups = [
    { title: "Built for", items: ["Startups", "Growing businesses", "In-house teams"] },
    { title: "Yours from day one", items: ["The code", "The accounts"] },
  ];
  return (
    <div className="fade border-y" style={delay(700)}>
      <div className="wrap grid sm:grid-cols-[3fr_2fr]">
        {groups.map((g, i) => (
          <div key={g.title} className={cx("py-5", i > 0 && "max-sm:border-t sm:border-l sm:pl-8")}>
            <p className="label text-mute">{g.title}</p>
            <ul style={delay(850 + i * 250)} className="stagger mt-2.5 flex flex-wrap gap-x-10 gap-y-1 font-medium">
              {g.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
