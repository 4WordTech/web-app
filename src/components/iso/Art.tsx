import type { ReactNode } from "react";
import type { ArtKey } from "@/lib/content";
import { cx } from "@/lib/utils";
import { accent, Box, Can, Dots, FACE, flat, INK, Left, LINE, Mark, radial, ramp, Right, Top, type Accent } from "./kit";
import { StackArt, stackHeights, type LayerKey } from "./Stack";

/** Bounds as x0, x1, y0, y1 on the ground plus the highest point. */
type Bounds = [number, number, number, number, number];
type Scene = { alt: string; bounds: Bounds; draw: () => ReactNode };

const tint = (a: Accent) => ({ left: accent[a].wash, right: accent[a].wash, line: accent[a].line });
const stub = "#cfcabf";

function Window({ raised }: { raised: boolean }) {
  const tiles: [number, number, number, number][] = [
    [-90, -66, 84, 50],
    [6, -66, 84, 50],
    [-90, -4, 54, 92],
    [-24, -4, 54, 92],
    [42, -4, 48, 92],
  ];
  return (
    <>
      <Box x={-100} y={-100} w={200} d={200} h={10} />
      <Top z={10}>
        <path d="M-100 -78H100" stroke={LINE} strokeWidth={0.8} />
        <path d="M-88 -89h0M-78 -89h0M-68 -89h0" stroke={INK} strokeWidth={4.4} strokeLinecap="round" />
        <path d="M-40 -89H50" stroke={stub} strokeWidth={6} />
        {tiles.map(([x, y, w, d], i) => (
          <rect key={i} x={x} y={y} width={w} height={d} fill={i === 1 ? "#efece5" : "#fff"} stroke={LINE} strokeWidth={0.8} strokeDasharray={i === 1 ? "4 3" : undefined} />
        ))}
        <path d="M-82 -54h40M-82 -44h58M-82 -34h30M-82 10h34M-82 20h38M-82 30h22" stroke={stub} strokeWidth={3} />
        <Dots x={-22} y={-2} w={50} d={88} step={7} color={accent.stone.dot} size={ramp(0.15, 0.7)} />
        <path d="M52 78V44M64 78V28M76 78V12" stroke={accent.sky.dot} strokeWidth={7} />
      </Top>
      {raised ? (
        <>
          <Box x={6} y={-66} z={58} w={84} d={50} h={9} {...tint("sky")} />
          <Top z={67}>
            <Dots x={9} y={-63} w={78} d={44} step={6.6} color={accent.sky.dot} size={radial(0.5, 0.5, 0.75, 0.2)} max={0.9} />
          </Top>
        </>
      ) : null}
    </>
  );
}

const stack = (alt: string, keys: LayerKey[], gap: number): Scene => {
  const base = keys[0] === "cloud" ? 116 : 100;
  return { alt, bounds: [-base, base, -base, base, stackHeights(keys, gap).top - (keys[0] === "cloud" ? 16 : 0)], draw: () => <StackArt keys={keys} gap={gap} /> };
};

const scenes: Record<ArtKey, Scene> = {
  product: {
    alt: "Line drawing of a phone with its interface lifted off in layers",
    bounds: [-62, 62, -112, 112, 96],
    draw: () => (
      <>
        <Box x={-60} y={-110} w={120} d={220} h={10} />
        <Top z={10}>
          <rect x={-53} y={-103} width={106} height={206} rx={8} fill="#fff" stroke={LINE} strokeWidth={0.8} />
          <path d="M-14 -94H14" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <path d="M-42 56H42M-42 68H10" stroke={stub} strokeWidth={4} />
          <Dots x={-46} y={-80} w={92} d={122} step={7.6} color={accent.stone.dot} size={flat(0.3)} />
        </Top>
        <Box x={-46} y={78} z={26} w={92} d={18} h={7} top={INK} left="#2b2722" right="#2b2722" line={INK} />
        <Box x={-46} y={-14} z={48} w={92} d={56} h={6} />
        <Top z={54}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={-40 + (i % 3) * 28} y={-8 + Math.floor(i / 3) * 24} width={23} height={18} fill={i === 4 ? accent.iris.dot : "#fff"} stroke={LINE} strokeWidth={0.8} />
          ))}
        </Top>
        <Box x={-46} y={-84} z={80} w={92} d={56} h={6} {...tint("iris")} />
        <Top z={86}>
          <Dots x={-43} y={-81} w={86} d={50} step={6.2} color={accent.iris.dot} size={radial(0.5, 0.5, 0.75, 0.2)} max={0.9} />
        </Top>
      </>
    ),
  },
  backend: {
    alt: "Line drawing of stacked servers with one unit pulled forward",
    bounds: [-100, 100, -70, 122, 122],
    draw: () => (
      <>
        {[0, 1, 2, 3].map((i) => {
          const y = i === 2 ? -18 : -70;
          const z = i * 30;
          return (
            <g key={i}>
              <Box x={-100} y={y} z={z} w={200} d={140} h={24} {...(i === 2 ? tint("sky") : {})} />
              <Left x={-100} y={y + 140} z={z + 24}>
                <path d={Array.from({ length: 16 }, (_, k) => `M${12 + k * 7} 7v10`).join("")} stroke={i === 2 ? accent.sky.line : LINE} strokeWidth={0.9} />
                <path d="M160 12h0M172 12h0M184 12h0" stroke={i === 2 ? INK : accent.sky.dot} strokeWidth={4.6} strokeLinecap="round" />
              </Left>
              {i === 2 ? (
                <Top z={z + 24}>
                  <Dots x={-96} y={70} w={192} d={48} step={8} color={accent.sky.dot} size={radial(0.5, 0.5, 0.7, 0.25)} />
                </Top>
              ) : null}
            </g>
          );
        })}
        <Top z={114}>
          <Dots x={-96} y={-66} w={192} d={132} step={9.6} color={accent.stone.dot} size={flat(0.32)} />
        </Top>
      </>
    ),
  },
  data: {
    alt: "Line drawing of a bar chart, the last bar filled with dots",
    bounds: [-106, 106, -40, 40, 150],
    draw: () => (
      <>
        <Box x={-106} y={-40} w={212} d={80} h={8} />
        {[34, 58, 48, 86, 136].map((h, i) => {
          const x = -94 + i * 40;
          const last = i === 4;
          return (
            <g key={i}>
              <Box x={x} y={-22} z={8} w={28} d={44} h={h} {...(last ? tint("sage") : {})} />
              <Left x={x} y={22} z={8 + h}>
                <Dots x={2} y={2} w={24} d={h - 4} step={5.6} color={last ? accent.sage.dot : accent.stone.dot} size={(_, v) => (last ? 0.95 - v * 0.6 : 0.42 - v * 0.2)} max={0.9} />
              </Left>
              {last ? (
                <Right x={x + 28} y={22} z={8 + h}>
                  <Dots x={2} y={2} w={40} d={h - 4} step={5.6} color={accent.sage.dot} size={(_, v) => 0.7 - v * 0.5} max={0.9} />
                </Right>
              ) : null}
            </g>
          );
        })}
      </>
    ),
  },
  ai: {
    alt: "Line drawing of a processor on a circuit board",
    bounds: [-100, 100, -100, 100, 34],
    draw: () => {
      const n = [-36, -24, -12, 0, 12, 24, 36];
      const d = n.map((v) => `M-46 ${v}H-62L-78 ${v * 2}H-94M46 ${v}H62L78 ${v * 2}H94M${v} -46V-62L${v * 2} -78V-94M${v} 46V62L${v * 2} 78V94`).join("");
      const ends = n.map((v) => `M-94 ${v * 2}h0M94 ${v * 2}h0M${v * 2} -94h0M${v * 2} 94h0`).join("");
      return (
        <>
          <Box x={-100} y={-100} w={200} d={200} h={8} />
          <Top z={8}>
            <path d={d} fill="none" stroke={accent.iris.line} strokeWidth={1.2} />
            <path d={ends} stroke={accent.iris.dot} strokeWidth={5} strokeLinecap="round" />
          </Top>
          <Box x={-46} y={-46} z={8} w={92} d={92} h={16} {...tint("iris")} />
          <Top z={24}>
            <Dots x={-43} y={-43} w={86} d={86} step={6.6} color={accent.iris.dot} size={(u, v) => (Math.hypot(u - 0.5, v - 0.5) < 0.3 ? 0 : 0.25 + Math.hypot(u - 0.5, v - 0.5) * 0.7)} />
            <Mark x={-17} y={-22} s={0.05} />
          </Top>
        </>
      );
    },
  },
  design: {
    alt: "Line drawing of interface controls: switches, a slider, swatches and a cursor",
    bounds: [-110, 110, -76, 76, 40],
    draw: () => (
      <>
        <Box x={-110} y={-76} w={220} d={152} h={10} />
        <Top z={10}>
          <rect x={-96} y={-62} width={62} height={30} rx={15} fill={accent.iris.wash} stroke={accent.iris.line} />
          <rect x={-96} y={-20} width={62} height={30} rx={15} fill="#fff" stroke={LINE} strokeWidth={0.8} />
          <path d="M-14 -47H94" stroke={stub} strokeWidth={4} />
          <path d="M-14 -47H44" stroke={INK} strokeWidth={4} />
          <Dots x={-14} y={-24} w={110} d={50} step={7} color={accent.iris.dot} size={ramp(0.15, 0.95)} />
          <rect x={-14} y={-24} width={110} height={50} fill="none" stroke={LINE} strokeWidth={0.8} />
        </Top>
        <Can x={-49} y={-47} z={10} r={12} h={9} />
        <Can x={-81} y={-5} z={10} r={12} h={9} />
        <Can x={44} y={-47} z={10} r={9} h={12} top={accent.iris.wash} />
        <Box x={-96} y={34} z={10} w={24} d={24} h={9} {...tint("sage")} top={accent.sage.wash} />
        <Box x={-62} y={34} z={10} w={24} d={24} h={9} {...tint("amber")} top={accent.amber.wash} />
        <Box x={-14} y={38} z={10} w={110} d={22} h={8} top={INK} left="#2b2722" right="#2b2722" line={INK} />
        <Top z={34}>
          <path d="M50 26L50 72L62 61L70 78L78 74L70 58L86 58Z" fill="#fff" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
        </Top>
      </>
    ),
  },
  integrations: {
    alt: "Line drawing of a payment card, a message and a database joined together",
    bounds: [-116, 116, -96, 96, 52],
    draw: () => (
      <>
        <Top z={0}>
          <path d="M-60 -50V0H60V-46M0 0V50" fill="none" stroke={accent.amber.line} strokeWidth={2} />
          <path d="M-60 -50V0H60V-46M0 0V50" fill="none" stroke={INK} strokeWidth={0.7} strokeDasharray="3 5" transform="translate(4 4)" opacity={0.35} />
        </Top>
        <Box x={-112} y={-92} w={92} d={62} h={8} />
        <Top z={8}>
          <path d="M-102 -80h20M-102 -72h20" stroke={LINE} strokeWidth={3} />
          <path d="M-102 -44h12M-84 -44h12M-66 -44h12M-48 -44h12" stroke={INK} strokeWidth={3.4} />
          <Dots x={-70} y={-86} w={46} d={32} step={6} color={accent.amber.dot} size={ramp(0.1, 0.9)} />
        </Top>
        <Can x={66} y={-62} r={32} h={44} bands={2} top={accent.sage.wash} />
        <Box x={-14} y={-14} w={28} d={28} h={14} {...tint("amber")} top={accent.amber.wash} />
        <Box x={-52} y={42} w={104} d={54} h={8} />
        <Top z={8}>
          <path d="M-42 54H18M-42 64H4" stroke={stub} strokeWidth={4} />
          <rect x={-8} y={74} width={50} height={14} fill={accent.amber.wash} stroke={accent.amber.line} />
          <path d="M0 81H32" stroke={INK} strokeWidth={3} />
        </Top>
      </>
    ),
  },
  support: { alt: "Line drawing of a browser window with one panel being fitted into place", bounds: [-100, 100, -100, 100, 20], draw: () => <Window raised /> },
  missing: { alt: "Line drawing of a browser window with one panel missing", bounds: [-100, 100, -100, 100, 10], draw: () => <Window raised={false} /> },
  mark: {
    alt: "The 4wordtech mark drawn on a raised block",
    bounds: [-116, 116, -116, 116, 52],
    draw: () => (
      <>
        <Box x={-116} y={-116} w={232} d={232} h={6} />
        <Box x={-106} y={-106} z={6} w={212} d={212} h={6} />
        <Box x={-96} y={-96} z={12} w={192} d={192} h={40} {...tint("iris")} />
        <Left x={-96} y={96} z={52}>
          <Dots x={3} y={3} w={186} d={34} step={7} color={accent.iris.dot} size={(_, v) => 0.75 - v * 0.6} />
        </Left>
        <Top z={52}>
          <Dots x={-93} y={-93} w={186} d={186} step={8} color={accent.iris.dot} size={(u, v) => Math.max(0, Math.hypot(u - 0.5, v - 0.5) - 0.32) * 1.7} />
          <Mark x={-60} y={-78} s={0.176} />
        </Top>
      </>
    ),
  },
  stage1: stack("Line drawing of a single interface layer", ["interface"], 0),
  stage2: stack("Line drawing of the data, connection and logic layers being assembled", ["data", "connections", "logic"], 40),
  stage3: stack("Line drawing of all five layers closing together", ["cloud", "data", "connections", "logic", "interface"], 24),
  stage4: stack("Line drawing of the finished stack, assembled", ["cloud", "data", "connections", "logic", "interface"], 0),
  tier1: stack("Line drawing of two layers: logic and interface", ["logic", "interface"], 34),
  tier2: stack("Line drawing of four layers, from data to interface", ["data", "connections", "logic", "interface"], 26),
  tier3: stack("Line drawing of the complete five-layer stack", ["cloud", "data", "connections", "logic", "interface"], 20),
};

/** One line drawing. Decorative by default: pass `described` when it carries meaning. */
export function Art({ name, className, described = false }: { name: ArtKey; className?: string; described?: boolean }) {
  const s = scenes[name];
  const [x0, x1, y0, y1, top] = s.bounds;
  const pad = 4;
  const left = (x0 - y1) * 0.866 - pad;
  const up = Math.min((x0 + y0) / 2 - top, -top) - pad;
  const w = (x1 - y0) * 0.866 + pad - left;
  const h = (x1 + y1) / 2 + pad - up;
  return (
    <svg viewBox={[left, up, w, h].map((n) => Math.round(n)).join(" ")} className={cx("art h-full w-full", className)} {...(described ? { role: "img", "aria-label": s.alt } : { "aria-hidden": true })}>
      {s.draw()}
    </svg>
  );
}

export { FACE };
