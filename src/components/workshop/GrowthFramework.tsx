"use client";

import { useMemo, useState } from "react";
import { phases, workshopConfig } from "@/lib/workshop";

const C = 280;
const R1 = 112;
const R2 = 210;
const ACCENT = "#b8955a";
const INACTIVE = ["#24242A", "#2C2C33", "#33333B", "#3B3B44"] as const;

function ang(w: number) {
  return -90 + 30 * w;
}

function xy(r: number, a: number): [number, number] {
  const t = (a * Math.PI) / 180;
  return [C + r * Math.cos(t), C + r * Math.sin(t)];
}

function pct(v: number) {
  return `${((v / 560) * 100).toFixed(2)}%`;
}

function segmentPath(w0: number, w1: number) {
  const a1 = ang(w0) + 1.2;
  const a2 = ang(w1) - 1.2;
  const lg = a2 - a1 > 180 ? 1 : 0;
  const [o1x, o1y] = xy(R2, a1);
  const [o2x, o2y] = xy(R2, a2);
  const [i2x, i2y] = xy(R1, a2);
  const [i1x, i1y] = xy(R1, a1);
  return `M${o1x} ${o1y} A${R2} ${R2} 0 ${lg} 1 ${o2x} ${o2y} L${i2x} ${i2y} A${R1} ${R1} 0 ${lg} 0 ${i1x} ${i1y} Z`;
}

export function GrowthFramework() {
  const [phase, setPhase] = useState(0);
  const current = phases[phase];

  const geometry = useMemo(() => {
    let ticks = "";
    for (let w = 0; w < 12; w += 1) {
      const [ax, ay] = xy(226, ang(w));
      const [bx, by] = xy(246, ang(w));
      ticks += `M${ax} ${ay} L${bx} ${by} `;
    }

    const [s1x, s1y] = xy(236, ang(current.w[0]));
    const [s2x, s2y] = xy(236, ang(current.w[1]));
    const arcLg = ang(current.w[1]) - ang(current.w[0]) > 180 ? 1 : 0;
    const midA = (ang(current.w[0]) + ang(current.w[1])) / 2;
    const [n1x, n1y] = xy(78, midA);
    const [n2x, n2y] = xy(104, midA);

    const weekLabels = Array.from({ length: 12 }, (_, w) => {
      const [mx, my] = xy(262, ang(w) + 15);
      const on = w >= current.w[0] && w < current.w[1];
      return {
        label: `W${w + 1}`,
        on,
        left: pct(mx),
        top: pct(my),
      };
    });

    const segLabels = phases.map((p, i) => {
      const [mx, my] = xy((R1 + R2) / 2, (ang(p.w[0]) + ang(p.w[1])) / 2);
      return {
        n: `0${i + 1}`,
        name: p.name,
        on: i === phase,
        left: pct(mx),
        top: pct(my),
      };
    });

    return {
      ticks,
      arcD: `M${s1x} ${s1y} A236 236 0 ${arcLg} 1 ${s2x} ${s2y}`,
      needleD: `M${n1x} ${n1y} L${n2x} ${n2y}`,
      dotX: n2x,
      dotY: n2y,
      weekLabels,
      segLabels,
      segments: phases.map((p, i) => ({
        d: segmentPath(p.w[0], p.w[1]),
        fill: i === phase ? ACCENT : INACTIVE[i],
      })),
    };
  }, [current.w, phase]);

  return (
    <section
      id="framework"
      className="relative overflow-hidden bg-[#0B0B0C] py-16 text-white sm:py-24"
      style={{
        backgroundImage:
          "linear-gradient(#17171A 1px, transparent 1px), linear-gradient(90deg, #17171A 1px, transparent 1px)",
        backgroundSize: "64px 64px",
      }}
    >
      <div className="ws-shell">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
          <div className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.16em] text-ws-gold">
            <span className="h-2 w-2 rounded-full bg-ws-gold" />
            OUR FRAMEWORK
          </div>
          <h2 className="text-balance text-[clamp(2rem,5.6vw,4.25rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">
            The 90-day <span className="text-ws-gold">growth</span> engine.
          </h2>
          <p className="max-w-xl text-base leading-[1.6] text-white/55 sm:text-[19px]">
            Four phases. Traction in weeks, not quarters. Select a phase to
            explore.
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-10 lg:mt-12 lg:flex-row lg:gap-12">
          {/* Dial */}
          <div className="w-full max-w-[min(100%,540px)] shrink-0 lg:flex-1 lg:basis-[460px]">
            <div className="relative mx-auto aspect-square w-full max-w-[480px] lg:max-w-none">
              <svg
                viewBox="0 0 560 560"
                className="absolute inset-0 h-full w-full"
                aria-hidden
              >
                <circle
                  cx={C}
                  cy={C}
                  r={236}
                  fill="none"
                  stroke="#26262B"
                  strokeWidth={3}
                />
                <path
                  d={geometry.ticks}
                  stroke="#3A3A40"
                  strokeWidth={2}
                  fill="none"
                />
                <path
                  d={geometry.arcD}
                  fill="none"
                  stroke={ACCENT}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
                {geometry.segments.map((seg, i) => (
                  <path
                    key={phases[i].name}
                    d={seg.d}
                    fill={seg.fill}
                    className="cursor-pointer transition-opacity hover:opacity-90"
                    onClick={() => setPhase(i)}
                  />
                ))}
                <circle
                  cx={C}
                  cy={C}
                  r={98}
                  fill="#111113"
                  stroke="#2A2A2E"
                  strokeWidth={1.5}
                />
                <path
                  d={geometry.needleD}
                  stroke={ACCENT}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                />
                <circle
                  cx={geometry.dotX}
                  cy={geometry.dotY}
                  r={7}
                  fill={ACCENT}
                />
              </svg>

              {geometry.weekLabels.map((w) => (
                <div
                  key={w.label}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-[10px] sm:text-[13px]"
                  style={{
                    left: w.left,
                    top: w.top,
                    fontWeight: w.on ? 700 : 500,
                    color: w.on ? "#F4F4F2" : "#6E6E6A",
                  }}
                >
                  {w.label}
                </div>
              ))}

              {geometry.segLabels.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setPhase(i)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 bg-transparent p-1 text-center sm:p-1.5"
                  style={{
                    left: s.left,
                    top: s.top,
                    color: s.on ? "#0B0B0C" : "#C9C9C4",
                  }}
                >
                  <span className="block text-[11px] font-semibold sm:text-[13px]">
                    {s.n}
                  </span>
                  <span className="block text-[clamp(12px,2.8vw,21px)] font-bold leading-tight">
                    {s.name}
                  </span>
                </button>
              ))}

              <div className="pointer-events-none absolute left-1/2 top-1/2 w-[36%] -translate-x-1/2 -translate-y-1/2 text-center sm:w-[32%]">
                <div className="text-[clamp(12px,3.2vw,20px)] font-bold leading-tight">
                  {workshopConfig.name}
                  <span className="text-ws-gold">.</span>
                </div>
                <div className="mt-1 text-[clamp(10px,2.2vw,14px)] text-white/55">
                  90 days, 4 phases
                </div>
              </div>
            </div>
          </div>

          {/* Detail panel */}
          <div className="flex w-full max-w-[520px] flex-col gap-4 rounded-3xl border border-[#2A2A2E] bg-[#141416] p-6 sm:gap-5 sm:p-9 lg:flex-1 lg:basis-[420px]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-white/45 sm:text-base">
                Phase {current.num} of 4
              </p>
              <span className="rounded-full bg-ws-gold px-4 py-1.5 text-sm font-bold text-black sm:text-[15px]">
                {current.when}
              </span>
            </div>

            <h3 className="text-[clamp(1.5rem,3.4vw,2.625rem)] font-extrabold leading-[1.12] tracking-[-0.02em]">
              {current.title}
            </h3>
            <p className="text-base leading-relaxed text-white/55 sm:text-[17px]">
              {current.desc}
            </p>

            <div className="border-t border-[#26262B]">
              {current.items.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3.5 border-b border-[#26262B] py-3.5 text-base sm:text-[17px]"
                >
                  <span className="h-3 w-3 shrink-0 bg-ws-gold" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div>
              <div className="flex gap-1">
                {Array.from({ length: 12 }, (_, w) => {
                  const pi = phases.findIndex(
                    (p) => w >= p.w[0] && w < p.w[1],
                  );
                  const bg =
                    pi === phase
                      ? ACCENT
                      : pi < phase
                        ? "#4A4A52"
                        : "#26262B";
                  return (
                    <div
                      key={w}
                      className="h-3.5 flex-1"
                      style={{ background: bg }}
                    />
                  );
                })}
              </div>
              <div className="mt-2 flex justify-between text-[13px] text-white/40">
                <span>Week 1</span>
                <span>Week 12</span>
              </div>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm text-white/40">You walk away with</p>
                <p className="text-xl font-bold">{current.get}</p>
              </div>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  aria-label="Previous phase"
                  onClick={() => setPhase((p) => (p + 3) % 4)}
                  className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#3A3A40] text-white transition hover:border-ws-gold hover:text-ws-gold"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M19 12H5M11 6l-6 6 6 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Next phase"
                  onClick={() => setPhase((p) => (p + 1) % 4)}
                  className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#3A3A40] text-white transition hover:border-ws-gold hover:text-ws-gold"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
