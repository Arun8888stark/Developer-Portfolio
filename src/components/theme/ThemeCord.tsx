"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { InkTransition } from "@/lib/ink/inkTransition";
import { THEME_KEY } from "@/lib/theme";

type Theme = "dark" | "light";
type ViewDoc = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
};
const getSnapshot = (): Theme =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";
const getServerSnapshot = (): Theme => "dark";

/**
 * Loads the ink engine on demand (WebGL + html2canvas-pro are ~250 KB), creates its overlay
 * canvas once, and starts taking the two page snapshots in the background.
 */
let inkPromise: Promise<InkTransition | null> | null = null;
function loadInk(): Promise<InkTransition | null> {
  inkPromise ??= import("@/lib/ink/inkTransition")
    .then(({ InkTransition }) => {
      const canvas = document.createElement("canvas");
      canvas.className = "ink-canvas";
      canvas.setAttribute("aria-hidden", "true");
      canvas.setAttribute("data-html2canvas-ignore", "");
      document.body.append(canvas);
      return new InkTransition(canvas);
    })
    .catch(() => null);
  return inkPromise;
}

function Icon({ theme }: { theme: Theme }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  return theme === "dark" ? (
    <svg {...common}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  ) : (
    <svg {...common}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function Spark({ x, y, size, delay }: { x: number; y: number; size: number; delay: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 10 10"
      width={size}
      height={size}
      className="magic-sparkle pointer-events-none absolute"
      style={{ left: x, top: y, animationDelay: `${delay}s`, fill: "#ffe08a" }}
    >
      <path d="M5 0 6.2 3.8 10 5 6.2 6.2 5 10 3.8 6.2 0 5 3.8 3.8Z" />
    </svg>
  );
}

const SPARKS = [
  { x: -14, y: 6, size: 9, delay: 0 },
  { x: 46, y: 0, size: 7, delay: 0.7 },
  { x: 52, y: 28, size: 10, delay: 1.4 },
  { x: -10, y: 32, size: 6, delay: 2.1 },
  { x: 18, y: -14, size: 6, delay: 1.0 },
  { x: 34, y: 50, size: 8, delay: 1.8 },
];

// Gold chain: small round links with a highlight
const chain: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(circle at 38% 34%, #fff3c4 0 0.7px, #e3b94b 1.6px, #8a6516 2.5px, transparent 2.8px)",
  backgroundSize: "6px 6px",
};
const cap: React.CSSProperties = {
  background: "linear-gradient(90deg, #8a6516, #ffe08a 50%, #8a6516)",
};
const pendant: React.CSSProperties = {
  border: "2px solid transparent",
  background:
    "radial-gradient(circle at 50% 38%, #2d2456, #120d26) padding-box, linear-gradient(145deg, #fff1b8, #d9a62e 45%, #7a5712) border-box",
  color: "#f7d774",
  boxShadow: "0 0 14px rgba(255, 200, 80, 0.45), 0 6px 14px -6px rgba(0, 0, 0, 0.6)",
};

export function ThemeCord() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const reduce = useReducedMotion();
  const dragged = useRef(false);
  const knobRef = useRef<HTMLButtonElement>(null);
  const inkRef = useRef<InkTransition | null>(null);
  const next: Theme = theme === "dark" ? "light" : "dark";

  // Pendulum: cursor movement pushes the pendant, an under-damped spring swings it back.
  const push = useMotionValue(0);
  const swing = useSpring(push, { stiffness: 90, damping: 5, mass: 0.9 });
  const idle = useMotionValue(0);
  const rotate = useTransform([swing, idle], ([a, b]) => (a as number) + (b as number));
  const settle = useRef(0);

  useAnimationFrame((t) => {
    if (!reduce) idle.set(Math.sin(t / 1700) * 1.6); // gentle drift, even when untouched
  });

  const nudge = (e: React.PointerEvent) => {
    if (reduce) return;
    const kick = Math.max(-26, Math.min(26, -e.movementX * 1.6));
    if (Math.abs(kick) < 0.5) return;
    push.set(kick);
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => push.set(0), 90);
  };
  useEffect(() => () => window.clearTimeout(settle.current), []);

  // Start loading the ink engine: on first touch of the cord, or a few seconds after load.
  const warm = useCallback(() => {
    if (reduce || inkRef.current) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection?.saveData;
    if (saveData) return;
    void loadInk().then((ink) => {
      inkRef.current = ink;
    });
  }, [reduce]);

  useEffect(() => {
    if (reduce) return;
    let t = 0;
    const kick = () => {
      // Wait for the intro to finish so snapshots never include the loader.
      if (document.documentElement.dataset.intro !== "seen") {
        t = window.setTimeout(kick, 1000);
        return;
      }
      warm();
    };
    t = window.setTimeout(kick, 4000);
    return () => window.clearTimeout(t);
  }, [reduce, warm]);

  const applyPlain = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage blocked: the choice just won't persist */
    }
  };

  /** Fallback: circular reveal from the pendant (used until the ink snapshots are ready). */
  const ripple = (x: number, y: number) => {
    const doc = document as ViewDoc;
    if (reduce || !doc.startViewTransition) {
      applyPlain();
      return;
    }
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    doc
      .startViewTransition(applyPlain)
      .ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
          },
          {
            duration: 650,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {});
  };

  const toggle = () => {
    const r = knobRef.current?.getBoundingClientRect();
    const x = r ? r.left + r.width / 2 : window.innerWidth - 40;
    const y = r ? r.top + r.height / 2 : 120;

    const ink = inkRef.current;
    if (ink && (ink.ready || ink.isAnimating)) {
      // When scrolled, keep the sticky navbar above the ink so it doesn't blink out.
      document.documentElement.dataset.inkScrolled = window.scrollY > 4 ? "1" : "";
      ink.toggle({ x, y });
      return;
    }
    warm(); // not ready yet: load it for next time, and ripple now
    ripple(x, y);
  };

  return (
    <div
      data-ink-live=""
      onPointerEnter={warm}
      onFocus={warm}
      // Clip the chain at the navbar edge, but let the swing extend sideways.
      style={{ clipPath: "inset(0px -90px 0px -90px)" }}
      className="theme-cord pointer-events-none fixed right-4 top-16 z-30 h-[190px] w-14 sm:right-8"
    >
      <motion.div
        style={{ rotate, transformOrigin: "50% 0%" }}
        className="pointer-events-none absolute inset-0"
      >
        <motion.div
          drag="y"
          dragConstraints={{ top: 0, bottom: 70 }}
          dragElastic={0.12}
          dragSnapToOrigin
          onPointerMove={nudge}
          onPointerDown={() => {
            dragged.current = false;
          }}
          onDragStart={() => {
            dragged.current = true;
          }}
          onDragEnd={(_, info) => {
            if (info.offset.y > 40) toggle();
          }}
          className="pointer-events-auto absolute inset-x-0 top-[70px] mx-auto w-10"
        >
          <span
            aria-hidden="true"
            style={chain}
            className="absolute bottom-[calc(100%+12px)] left-[calc(50%-3px)] h-[400px] w-[6px]"
          />
          <span
            aria-hidden="true"
            style={cap}
            className="absolute bottom-full left-[calc(50%-5px)] h-3 w-[10px] rounded-b-md"
          />
          <span
            aria-hidden="true"
            className="magic-aura pointer-events-none absolute -inset-3 rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(255, 214, 110, 0.55), transparent 68%)",
            }}
          />
          <button
            ref={knobRef}
            type="button"
            onClick={() => {
              if (!dragged.current) toggle();
            }}
            aria-label={`Switch to ${next} theme`}
            title={`Pull for ${next} theme`}
            style={pendant}
            className="relative grid size-10 cursor-grab place-items-center rounded-full transition-transform duration-200 hover:scale-105 active:cursor-grabbing"
          >
            <Icon theme={theme} />
          </button>
          {SPARKS.map((s) => (
            <Spark key={`${s.x}-${s.y}`} {...s} />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}