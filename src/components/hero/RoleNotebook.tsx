"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";

const FIRST_FLIP_MS = 4400; // lets the name finish typing first
const FLIP_EVERY_MS = 3200;
const FLIP_S = 0.8;
const RINGS = 11;

const introDone = () => document.documentElement.dataset.intro === "seen";
const pad = (n: number) => String(n).padStart(2, "0");
const hidden: React.CSSProperties = {
  backfaceVisibility: "hidden",
  WebkitBackfaceVisibility: "hidden",
};

function Page({ role, index, total }: { role: string; index: number; total: number }) {
  return (
    <div className="absolute inset-0 flex items-center rounded-b-md px-4 sm:px-6">
      <span className="whitespace-nowrap">{role}</span>
      <span className="absolute bottom-1 right-2 font-mono text-[9px] font-normal tracking-widest opacity-60 sm:right-3 sm:text-[10px]">
        {pad(index + 1)} / {pad(total)}
      </span>
    </div>
  );
}

/**
 * A spiral notebook: the top page flips up over the binding to reveal the next role.
 * Only transform and opacity are animated.
 */
export function RoleNotebook({ roles }: { roles: readonly string[] }) {
  const reduce = useReducedMotion();
  const n = roles.length;
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);

  const rot = useMotionValue(0);
  const fade = useMotionValue(1);
  const shade = useTransform(rot, [0, -90], [0.4, 0]); // the page underneath lightens as the top one lifts

  const longest = roles.reduce((a, b) => (b.length > a.length ? b : a), "");
  const next = (index + 1) % n;

  // Start once the intro has closed.
  useEffect(() => {
    if (reduce) return;
    if (introDone()) {
      setStarted(true);
      return;
    }
    const mo = new MutationObserver(() => {
      if (introDone()) {
        mo.disconnect();
        setStarted(true);
      }
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-intro"] });
    return () => mo.disconnect();
  }, [reduce]);

  const flip = useCallback(async () => {
    await Promise.all([
      animate(rot, -180, { duration: FLIP_S, ease: [0.5, 0, 0.2, 1] }),
      animate(fade, [1, 1, 0], { duration: FLIP_S, times: [0, 0.5, 1], ease: "linear" }),
    ]);
    setIndex((i) => (i + 1) % n);
  }, [n, rot, fade]);

  // After the swap, snap the top page back to flat before the browser paints.
  useLayoutEffect(() => {
    rot.set(0);
    fade.set(1);
  }, [index, rot, fade]);

  useEffect(() => {
    if (!started || n < 2) return;
    let t = 0;
    const tick = () => {
      void flip();
      t = window.setTimeout(tick, FLIP_EVERY_MS);
    };
    t = window.setTimeout(tick, FIRST_FLIP_MS);
    return () => window.clearTimeout(t);
  }, [started, n, flip]);

  if (reduce) {
    return <p className="text-xl text-accent sm:text-2xl">{roles.join(" · ")}</p>;
  }

  return (
    <div>
      <span className="sr-only">{roles.join(", ")}</span>
      <div
        aria-hidden="true"
        className="relative isolate mt-3 inline-block max-w-full font-display font-bold leading-none text-[clamp(1rem,4.4vw,1.5rem)] md:text-[clamp(1.1rem,2.3vw,1.75rem)]"
      >
        {/* Sets the notebook's size from the longest role, so nothing shifts when pages change */}
        <span className="invisible block whitespace-nowrap px-4 py-3.5 sm:px-6 sm:pr-14">
          {longest}
        </span>

        {/* Pages left in the pad */}
        <span className="absolute inset-x-1.5 top-full -z-10 -mt-1.5 h-2.5 rounded-b-md bg-fg/70" />
        <span className="absolute inset-x-3 top-full -z-10 h-2 rounded-b-md bg-fg/40" />

        {/* Page underneath: the next role */}
        <div className="absolute inset-0 rounded-b-md bg-fg text-bg">
          <Page role={roles[next]} index={next} total={n} />
          <motion.div
            style={{ opacity: shade }}
            className="pointer-events-none absolute inset-0 rounded-b-md bg-black"
          />
        </div>

        {/* Top page: the current role, flips up over the binding */}
        <motion.div style={{ perspective: 900, opacity: fade }} className="absolute inset-0 z-10">
        <motion.div
          style={{ rotateX: rot, transformOrigin: "50% 0%", transformStyle: "preserve-3d" }}
          className="absolute inset-0"
        >
          <div style={hidden} className="absolute inset-0 rounded-b-md bg-fg text-bg">
            <Page role={roles[index]} index={index} total={n} />
          </div>
          <div
            data-ink-hide=""
            style={{ ...hidden, transform: "rotateX(180deg)" }}
            className="absolute inset-0 rounded-b-md bg-fg"
          >
            <div className="absolute inset-0 rounded-b-md bg-black/10" />
          </div>
        </motion.div>
        </motion.div>

        {/* Spiral binding */}
        <div className="pointer-events-none absolute inset-x-3 -top-2.5 z-20 flex justify-between sm:inset-x-5">
          {Array.from({ length: RINGS }, (_, i) => (
            <span key={i} className="block h-5 w-[7px] rounded-full border-2 border-muted bg-bg/40" />
          ))}
        </div>
      </div>
    </div>
  );
}