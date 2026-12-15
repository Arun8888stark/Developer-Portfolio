"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/* Golden (logarithmic) spiral: the radius grows by φ every quarter turn. */
const PHI = (1 + Math.sqrt(5)) / 2;
const A = 2.6;
const radius = (theta: number) => A * Math.pow(PHI, (2 * theta) / Math.PI);

const START = Math.PI;
const END = 5.5 * Math.PI;

function spiralPath(start: number, end: number, step = 0.06) {
  let d = "";
  for (let t = start; t <= end + 1e-6; t += step) {
    const r = radius(t);
    d += `${d ? "L" : "M"}${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`;
  }
  return d;
}

const SPIRAL = spiralPath(START, END);

/* a dot at every quarter turn (the corners of the golden rectangles) */
const DOTS = Array.from({ length: 9 }, (_, i) => {
  const t = ((i + 3) * Math.PI) / 2;
  const r = radius(t);
  return { x: +(r * Math.cos(t)).toFixed(1), y: +(r * Math.sin(t)).toFixed(1) };
});

/* faint rings at golden-ratio steps */
const RINGS = [34, 55, 89, 144, 233, 377];

const FADE = "linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%)";

export function StoryBackdrop({ children }: { children: ReactNode }) {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 540]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1.12]);

  return (
    <div ref={ref} className="relative isolate">
      {/* background layer: it fills the whole section, and its sticky child stays in view */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 select-none overflow-clip"
        style={{ WebkitMaskImage: FADE, maskImage: FADE }}
      >
        <div className="sticky top-0 h-svh w-full">
          {/* soft gold glow */}
          <div
            className="absolute left-[64%] top-1/2 size-[55svh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d9a441] opacity-[0.07] blur-3xl [[data-theme=light]_&]:bg-[#c9922a] [[data-theme=light]_&]:opacity-[0.1]"
          />

          {/* spiral, centred at 64% from the left */}
          <div className="absolute left-[64%] top-1/2 size-[130svh] -translate-x-1/2 -translate-y-1/2">
            <motion.div className="size-full" style={reduce ? undefined : { rotate, scale }}>
              <motion.div
                className="size-full"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 120, ease: "linear", repeat: Infinity }}
              >
                <svg
                  viewBox="-400 -400 800 800"
                  className="h-full w-full overflow-visible text-[#d9a441] opacity-70 [[data-theme=light]_&]:text-[#a9740b] [[data-theme=light]_&]:opacity-60"
                >
                  <defs>
                    <linearGradient
                      id="story-gold"
                      gradientUnits="userSpaceOnUse"
                      x1="-400"
                      y1="-400"
                      x2="400"
                      y2="400"
                    >
                      <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
                      <stop offset="100%" stopColor="currentColor" stopOpacity="0.25" />
                    </linearGradient>
                  </defs>

                  {/* dashed golden-ratio rings */}
                  {RINGS.map((r) => (
                    <circle
                      key={r}
                      r={r}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={0.8}
                      strokeDasharray="2 7"
                      opacity={0.35}
                    />
                  ))}

                  {/* the second arm, fainter, winding the other way round */}
                  <g transform="rotate(180)" opacity={0.4}>
                    <path
                      d={SPIRAL}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>

                  {/* the main spiral */}
                  <path
                    d={SPIRAL}
                    fill="none"
                    stroke="url(#story-gold)"
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* quarter-turn dots */}
                  {DOTS.map((p, i) => (
                    <circle key={i} cx={p.x} cy={p.y} r={4} fill="currentColor" opacity={0.9} />
                  ))}
                </svg>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {children}
    </div>
  );
}