import type { CSSProperties } from "react";
import { accent, Box, Can, Dots, FACE, flat, INK, Left, LINE, Mark, project, radial, ramp, Right, Top, type Accent } from "./kit";

export const layerOrder = ["cloud", "data", "connections", "logic", "interface"] as const;
export type LayerKey = (typeof layerOrder)[number];
export const layerAccent: Record<LayerKey, Accent> = { interface: "iris", logic: "stone", connections: "amber", data: "sage", cloud: "sky" };

const S = 100; // half of the footprint
const sq = { x: -S, y: -S, w: 2 * S, d: 2 * S };

function Cloud() {
  const a = accent.sky;
  const vents = (n: number, w: number) => Array.from({ length: n }, (_, i) => `M${12 + i * 7} 7v14`).join("") + `M${w} 14h0`;
  return (
    <>
      <Box x={-S - 16} y={-S - 16} w={2 * S + 32} d={2 * S + 32} h={5} />
      <Box x={-S - 8} y={-S - 8} z={5} w={2 * S + 16} d={2 * S + 16} h={5} />
      <Box {...sq} z={10} h={28} />
      <Left x={-S} y={S} z={38}>
        <path d={vents(17, 0)} stroke={LINE} strokeWidth={0.8} />
        <path d="M150 14h0M162 14h0M174 14h0" stroke={a.dot} strokeWidth={5} strokeLinecap="round" />
      </Left>
      <Right x={S} y={S} z={38}>
        <path d={vents(25, 0)} stroke={LINE} strokeWidth={0.8} />
      </Right>
      <Top z={38}>
        <Dots x={-S + 4} y={-S + 4} w={192} d={192} step={9.6} color={a.dot} size={radial(0.5, 0.5, 1.1, 0.34)} />
      </Top>
    </>
  );
}

function Data() {
  const a = accent.sage;
  const at = [-62, 0, 62];
  return (
    <>
      <Box {...sq} h={6} />
      <Top z={6}>
        <Dots x={-S + 4} y={-S + 4} w={192} d={192} step={9.6} color={a.dot} size={flat(0.36)} />
      </Top>
      {at.flatMap((x) => at.map((y) => ({ x, y })))
        .sort((p, q) => p.x + p.y - q.x - q.y)
        .map(({ x, y }) => (
          <Can key={`${x}${y}`} x={x} y={y} z={6} r={20} h={34} bands={2} top={x === y ? a.wash : FACE} />
        ))}
    </>
  );
}

function Connections() {
  const a = accent.amber;
  const lanes = [-48, -32, -16, 0, 16, 32, 48];
  const d = lanes.map((v) => `M-32 ${v * 0.6}H-56L-70 ${v}V${v}H-92M32 ${v * 0.6}H56L70 ${v}H92M${v * 0.6} -32V-56L${v} -70V-92M${v * 0.6} 32V56L${v} 70V92`).join("");
  const pads: [number, number][] = [[-80, -80], [80, -80], [-80, 80], [80, 80]];
  return (
    <>
      <Box {...sq} h={6} />
      <Top z={6}>
        <Dots x={-S + 4} y={-S + 4} w={192} d={192} step={9.6} color={a.dot} size={(u, v) => (Math.max(Math.abs(u - 0.5), Math.abs(v - 0.5)) > 0.44 ? 0.4 : 0)} />
        <path d={d} fill="none" stroke={a.line} strokeWidth={1.3} />
      </Top>
      {pads.slice(0, 1).map(([x, y]) => <Box key={x} x={x - 11} y={y - 11} z={6} w={22} d={22} h={9} />)}
      <Box x={-32} y={-32} z={6} w={64} d={64} h={12} top={a.wash} />
      <Top z={18}>
        <rect x={-22} y={-22} width={44} height={44} fill="none" stroke={a.line} />
        <Dots x={-20} y={-20} w={40} d={40} step={6} color={a.dot} size={radial(0.5, 0.5, 0.8, 0.2)} />
      </Top>
      {pads.slice(1).map(([x, y]) => <Box key={`${x}${y}`} x={x - 11} y={y - 11} z={6} w={22} d={22} h={9} />)}
    </>
  );
}

const code: [number, number, 0 | 1 | 2][][] = [
  [[0, 26, 1], [32, 44, 0]],
  [[12, 38, 0], [56, 20, 2], [82, 30, 0]],
  [[12, 22, 1], [40, 60, 0]],
  [[24, 50, 0], [80, 34, 2]],
  [[24, 30, 2], [60, 24, 0], [90, 40, 0]],
  [[24, 66, 0]],
  [[12, 18, 1], [36, 40, 0]],
  [[12, 54, 0], [72, 26, 2]],
  [[0, 16, 1]],
  [],
  [[0, 30, 1], [36, 52, 0]],
  [[12, 44, 0]],
];
function Logic() {
  return (
    <>
      <Box {...sq} h={8} />
      <Top z={8}>
        <rect x={-88} y={-88} width={176} height={176} fill="none" stroke={LINE} strokeWidth={0.7} />
        {code.map((row, i) => (
          <g key={i}>
            <path d={`M-80 ${-74 + i * 13.4}h7`} stroke="#cfcabf" strokeWidth={2} />
            {row.map(([x, w, c]) => (
              <rect key={x} x={-62 + x} y={-77 + i * 13.4} width={w} height={6} fill={["#c9c4b9", INK, accent.iris.dot][c]} />
            ))}
          </g>
        ))}
      </Top>
    </>
  );
}

function Interface() {
  const a = accent.iris;
  return (
    <>
      <Box {...sq} h={10} line={a.line} left={a.wash} right="#f1f3fe" />
      <Top z={10}>
        <path d="M-100 -78H100M-52 -78V100" stroke={a.line} strokeWidth={0.8} />
        <path d="M-89 -89h0M-79 -89h0M-69 -89h0" stroke={INK} strokeWidth={4.4} strokeLinecap="round" />
        <Mark x={-90} y={-66} s={0.034} />
        <path d="M-88 -22h24M-88 -10h18M-88 2h26M-88 14h16" stroke="#b9b4a8" strokeWidth={3} />
        <Dots x={-48} y={-74} w={144} d={170} step={8} color={a.dot} size={radial(0.52, 0.5, 0.62, 0.2)} max={0.9} />
      </Top>
    </>
  );
}

const drawings: Record<LayerKey, () => React.ReactNode> = { cloud: Cloud, data: Data, connections: Connections, logic: Logic, interface: Interface };
const height: Record<LayerKey, number> = { cloud: 38, data: 42, connections: 20, logic: 10, interface: 10 };

/** Resting height of each layer, for a given gap between them. */
export function stackHeights(keys: readonly LayerKey[], gap: number) {
  const z: Partial<Record<LayerKey, number>> = {};
  let at = 0;
  for (const k of keys) {
    z[k] = at;
    at += height[k] + gap;
  }
  return { z: z as Record<LayerKey, number>, top: at - gap };
}

export function Layer({ name }: { name: LayerKey }) {
  const Drawing = drawings[name];
  return <Drawing />;
}

/** Static stack, used for process stages and pricing tiers. */
export function StackArt({ keys, gap }: { keys: readonly LayerKey[]; gap: number }) {
  const { z } = stackHeights(keys, gap);
  return keys.map((k, i) => (
    <g key={k} transform={`translate(0 ${-z[k]})`}>
      <g className="lay" style={{ "--i": i } as CSSProperties}>
        <Layer name={k} />
      </g>
    </g>
  ));
}

export const stackCorner = project(S, -S);
export { ramp };
