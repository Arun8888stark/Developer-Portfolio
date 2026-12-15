"use client";

import { motion, useReducedMotion } from "motion/react";

/* Where the rings are centred inside the decoration box (tweak to align with your torso). */
const CENTER_X = "58%";
const CENTER_Y = "58%";

type Chip = { label: string; angle: number };
type Ring = {
  size: number; // % of box width
  duration: number; // seconds per full turn
  dir: 1 | -1;
  dash: string;
  chips: Chip[];
};

const RINGS: Ring[] = [
  {
    size: 58,
    duration: 70,
    dir: 1,
    dash: "2 9",
    chips: [
      { label: "Python", angle: 20 },
      { label: "PyTorch", angle: 200 },
    ],
  },
  {
    size: 78,
    duration: 100,
    dir: -1,
    dash: "1 7",
    chips: [
      { label: "Playwright", angle: 110 },
      { label: "FastAPI", angle: 290 },
    ],
  },
  {
    size: 98,
    duration: 140,
    dir: 1,
    dash: "3 12",
    chips: [
      { label: "React", angle: 60 },
      { label: "Next.js", angle: 240 },
    ],
  },
];

const SPARKLES = [
  { x: "14%", y: "10%", d: 0 },
  { x: "46%", y: "6%", d: 1.2 },
  { x: "90%", y: "30%", d: 0.6 },
  { x: "30%", y: "88%", d: 1.8 },
  { x: "72%", y: "92%", d: 0.3 },
  { x: "6%", y: "55%", d: 2.1 },
];

function OrbitRing({ ring, still }: { ring: Ring; still: boolean }) {
  const turn = 360 * ring.dir;
  return (
    <div
      className="absolute"
      style={{
        left: CENTER_X,
        top: CENTER_Y,
        width: `${ring.size}%`,
        aspectRatio: "1 / 1",
        transform: "translate(-50%, -50%)",
      }}
    >
      {/* the dashed circle */}
      <motion.svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full text-line"
        animate={still ? undefined : { rotate: -turn }}
        transition={{ duration: ring.duration * 1.6, ease: "linear", repeat: Infinity }}
      >
        <circle
          cx="50"
          cy="50"
          r="49.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.35"
          strokeDasharray={ring.dash}
          strokeLinecap="round"
        />
      </motion.svg>

      {/* chips riding the ring */}
      {ring.chips.map((chip) => (
        <motion.div
          key={chip.label}
          className="absolute inset-0"
          initial={{ rotate: chip.angle }}
          animate={{ rotate: still ? chip.angle : chip.angle + turn }}
          transition={{ duration: ring.duration, ease: "linear", repeat: Infinity }}
        >
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
            {/* counter-rotate so the label stays upright */}
            <motion.div
              initial={{ rotate: -chip.angle }}
              animate={{ rotate: still ? -chip.angle : -chip.angle - turn }}
              transition={{ duration: ring.duration, ease: "linear", repeat: Infinity }}
              className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] tracking-wide text-muted shadow-sm"
            >
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
              {chip.label}
            </motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function PortraitOrbit() {
  const reduce = useReducedMotion();
  const still = !!reduce;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 right-0 top-0 z-0 hidden w-[56%] select-none overflow-hidden md:block"
    >
      {/* dotted grid, fading out from the torso */}
      <div
        className="absolute inset-0 text-line"
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1.4px)",
          backgroundSize: "24px 24px",
          WebkitMaskImage: `radial-gradient(closest-side at ${CENTER_X} ${CENTER_Y}, #000 30%, transparent 100%)`,
          maskImage: `radial-gradient(closest-side at ${CENTER_X} ${CENTER_Y}, #000 30%, transparent 100%)`,
          opacity: 0.9,
        }}
      />

      {/* soft accent halo */}
      <div
        className="absolute rounded-full bg-accent opacity-[0.07] blur-3xl"
        style={{
          left: CENTER_X,
          top: CENTER_Y,
          width: "46%",
          aspectRatio: "1 / 1",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* rings and orbiting chips */}
      {RINGS.map((ring) => (
        <OrbitRing key={ring.size} ring={ring} still={still} />
      ))}

      {/* sparkles */}
      {SPARKLES.map((s, i) => (
        <motion.span
          key={i}
          className="absolute font-mono text-sm leading-none text-accent"
          style={{ left: s.x, top: s.y }}
          animate={still ? { opacity: 0.6 } : { opacity: [0.15, 1, 0.15], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 3.2, repeat: Infinity, delay: s.d, ease: "easeInOut" }}
        >
          +
        </motion.span>
      ))}
    </div>
  );
}