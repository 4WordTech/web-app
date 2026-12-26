/**
 * A small isometric drawing kit. Everything is plain SVG on the server, no runtime cost.
 * World axes: x runs down-right, y runs down-left, z runs up. Units match SVG units.
 */
import type { ReactNode } from "react";

const C = 0.866;
const r1 = (n: number) => Math.round(n * 10) / 10;

export const project = (x: number, y: number, z = 0): [number, number] => [r1((x - y) * C), r1((x + y) / 2 - z)];

export type Accent = "iris" | "sky" | "sage" | "amber" | "stone";
export const accent: Record<Accent, { dot: string; wash: string; line: string }> = {
  iris: { dot: "#7f90e6", wash: "#e6eafd", line: "#8f9de6" },
  sky: { dot: "#6fb3c0", wash: "#e0f0f3", line: "#7fb4be" },
  sage: { dot: "#7fb07f", wash: "#e2f0e0", line: "#8bb38a" },
  amber: { dot: "#dba94a", wash: "#fbf0d6", line: "#d3ab5e" },
  stone: { dot: "#a39d92", wash: "#efede7", line: "#a39d92" },
};
export const LINE = "#8d877c";
export const INK = "#16130f";
export const FACE = "#fdfcfa";

const path = (pts: [number, number][]) => `M${pts.map((p) => p.join(" ")).join("L")}z`;

/** Draw flat content on a horizontal plane at height z, in plain x/y coordinates. */
export function Top({ z, children }: { z: number; children: ReactNode }) {
  return <g transform={`matrix(${C} .5 -${C} .5 0 ${r1(-z)})`}>{children}</g>;
}
/** Vertical plane facing left (y constant). u runs along x, v runs down from z. */
export function Left({ x, y, z, children }: { x: number; y: number; z: number; children: ReactNode }) {
  const [a, b] = project(x, y, z);
  return <g transform={`matrix(${C} .5 0 1 ${a} ${b})`}>{children}</g>;
}
/** Vertical plane facing right (x constant). u runs from the front corner to the back. */
export function Right({ x, y, z, children }: { x: number; y: number; z: number; children: ReactNode }) {
  const [a, b] = project(x, y, z);
  return <g transform={`matrix(${C} -.5 0 1 ${a} ${b})`}>{children}</g>;
}

export function Box({
  x,
  y,
  z = 0,
  w,
  d,
  h,
  top = FACE,
  left = "#f3f1ec",
  right = "#f8f6f2",
  line = LINE,
  sw = 0.8,
}: {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  top?: string;
  left?: string;
  right?: string;
  line?: string;
  sw?: number;
}) {
  const p = project;
  const X = x + w;
  const Y = y + d;
  const Z = z + h;
  return (
    <g stroke={line} strokeWidth={sw} strokeLinejoin="round">
      <path d={path([p(x, Y, Z), p(X, Y, Z), p(X, Y, z), p(x, Y, z)])} fill={left} />
      <path d={path([p(X, Y, Z), p(X, y, Z), p(X, y, z), p(X, Y, z)])} fill={right} />
      <path d={path([p(x, y, Z), p(X, y, Z), p(X, Y, Z), p(x, Y, Z)])} fill={top} />
    </g>
  );
}

/** Upright cylinder with optional bands. */
export function Can({ x, y, z = 0, r, h, bands = 0, top = FACE, side = "#f5f3ee", line = LINE }: { x: number; y: number; z?: number; r: number; h: number; bands?: number; top?: string; side?: string; line?: string }) {
  const [cx, cy] = project(x, y, z);
  const a = r1(r * 1.2247);
  const b = r1(r * 0.7071);
  const arc = (dy: number) => `M${r1(cx - a)} ${r1(cy - dy)}a${a} ${b} 0 0 0 ${r1(a * 2)} 0`;
  return (
    <g stroke={line} strokeWidth={0.8}>
      <path d={`${arc(0)}V${r1(cy - h)}H${r1(cx - a)}z`} fill={side} stroke="none" />
      <path d={`${arc(0)}V${r1(cy - h)}M${r1(cx - a)} ${cy}V${r1(cy - h)}`} fill="none" />
      {Array.from({ length: bands }, (_, i) => (
        <path key={i} d={arc((h * (i + 1)) / (bands + 1))} fill="none" />
      ))}
      <ellipse cx={cx} cy={r1(cy - h)} rx={a} ry={b} fill={top} />
    </g>
  );
}

/** Halftone field in plane coordinates. `size` returns 0..1 for a point given as 0..1 fractions. */
export function Dots({ x, y, w, d, step = 9, color, size, max = 0.78 }: { x: number; y: number; w: number; d: number; step?: number; color: string; size: (u: number, v: number) => number; max?: number }) {
  let out = "";
  const nx = Math.floor(w / step);
  const ny = Math.floor(d / step);
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < ny; j++) {
      const s = r1(size((i + 0.5) / nx, (j + 0.5) / ny) * step * max);
      if (s < 0.6) continue;
      const cx = r1(x + ((i + 0.5) * w) / nx - s / 2);
      const cy = r1(y + ((j + 0.5) * d) / ny - s / 2);
      out += `M${cx} ${cy}h${s}v${s}h-${s}z`;
    }
  return <path d={out} fill={color} />;
}

export const radial = (cx = 0.5, cy = 0.5, spread = 0.75, floor = 0.24) => (u: number, v: number) =>
  Math.max(floor, 1 - Math.hypot(u - cx, v - cy) / spread);
export const ramp = (from = 0.2, to = 0.9) => (u: number) => from + (to - from) * u;
export const flat = (v = 0.4) => () => v;

export const MARK =
  "M216.93 551.64C223.61 554 238.15 552.54 245.73 552.55L330.83 552.48C334.55 552.55 338.1 552.04 340.68 555.21C343.93 559.2 342.4 566.76 342.46 571.58L342.59 642.88C342.56 646.85 343.39 652.16 340.78 655.51C337.53 659.72 330.93 658.18 326.23 658.18L70.15 658.38C65.58 658.37 56.39 659.93 55.11 653.61L54.95 518.67C54.96 514.37 54.03 508.65 55.69 504.61C57.27 500.75 61.62 497.85 64.51 495L513.31 49.06C516.85 46.05 520.77 41.85 525.91 44.89C528.37 46.35 528.24 50.1 528.25 52.52L528.35 214.29C528.32 219.49 529.33 233.17 527.65 237.37C525.72 242.2 512.96 252.57 508.71 256.85L221.4 542.26C218.24 545.17 215.11 546.89 216.93 551.64ZM520.35 374.28C524.49 372.67 527.86 374.96 528.4 379.13L528.2 496.44C528.15 499.19 527.36 502.69 528.71 505.19C531.18 509.77 543.23 508.01 547.81 507.97L605.31 507.84C611.49 507.94 626.53 505.35 627.77 513.35L627.89 583.08C627.86 589.65 629.53 605.77 626.77 611.11C624.44 615.61 614.34 622.99 610.3 626.79L417.61 815.9C411.51 822.16 403.81 834.29 393.79 831.76C390.35 830.9 389 826.96 388.92 823.82L389.13 520.97C389.16 515.75 388 508.16 390.22 503.34C391.72 500.09 395.43 497.39 397.93 494.89L503.57 389.71C507.43 385.94 515.71 376.09 520.35 374.28Z";
/** Brand mark laid into the current plane. */
export function Mark({ x, y, s, fill = INK }: { x: number; y: number; s: number; fill?: string }) {
  return <path d={MARK} fill={fill} transform={`translate(${x} ${y}) scale(${s})`} />;
}
