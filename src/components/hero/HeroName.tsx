"use client";

import { Bricolage_Grotesque } from "next/font/google";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { NAME_CONTOURS, NAME_VIEWBOX } from "./nameOutline";

const bodyFont = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });

type Props = {
  greeting: string; // "Hi, I’m"
  name: string; // "Arun." (the drawn outlines are fixed to this text)
  fullName: string; // "Sandosh Subramaniam S S"
  delay?: number; // seconds to wait AFTER the intro screen has closed
};

const TRACE_SECONDS = 3.4; // total time the pen spends writing all the letters
const STROKE = 1.5; // pen line width, in viewBox units
const GIVE_UP_MS = 15000; // safety: start anyway if nothing ever reveals the name

// All outlines joined into one shape, so holes (like the inside of the A) stay open.
const FILL_D = NAME_CONTOURS.join("");

export function HeroName({ greeting, name, fullName, delay = 0.3 }: Props) {
  const reduce = !!useReducedMotion();
  const [ready, setReady] = useState(false); // true once the intro screen is gone
  const [done, setDone] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const penRef = useRef<SVGGElement | null>(null);

  /* 1. Wait until nothing (like the intro screen) is covering the name. */
  useEffect(() => {
    if (reduce) {
      setReady(true);
      setDone(true);
      return;
    }

    const isVisible = () => {
      const svg = svgRef.current;
      if (!svg) return false;
      const r = svg.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      // scrolled off-screen: nothing can be covering it
      if (x < 0 || y < 0 || x > window.innerWidth || y > window.innerHeight) return true;
      const el = document.elementFromPoint(x, y);
      return !!el && !!el.closest("#hero-title");
    };

    const startedAt = performance.now();
    const id = window.setInterval(() => {
      if (isVisible() || performance.now() - startedAt > GIVE_UP_MS) {
        window.clearInterval(id);
        setReady(true);
      }
    }, 80);

    return () => window.clearInterval(id);
  }, [reduce]);

  /* 2. Once ready, the pen traces the outlines. */
  useEffect(() => {
    if (!ready || reduce) return;

    const paths = pathRefs.current.filter((p): p is SVGPathElement => !!p);
    const lengths = paths.map((p) => p.getTotalLength());
    const total = lengths.reduce((a, b) => a + b, 0);
    const pen = penRef.current;
    const startAt = performance.now() + (delay + 0.4) * 1000;
    let raf = 0;

    const tick = (now: number) => {
      const t = (now - startAt) / 1000;
      const frac = Math.min(Math.max(t / TRACE_SECONDS, 0), 1);
      let dist = frac * total;
      let penX = 0;
      let penY = 0;
      let penOn = false;

      paths.forEach((p, i) => {
        const len = lengths[i];
        const prog = Math.min(Math.max(dist / len, 0), 1);
        p.setAttribute("stroke-dashoffset", String(1 - prog));
        if (prog > 0 && prog < 1) {
          const pt = p.getPointAtLength(prog * len);
          penX = pt.x;
          penY = pt.y;
          penOn = true;
        }
        dist -= len;
      });

      if (pen) {
        if (penOn && frac < 1) {
          const wobble = Math.sin(t * 14) * 4;
          pen.setAttribute("transform", `translate(${penX} ${penY}) rotate(${wobble})`);
          pen.setAttribute("opacity", "1");
        } else {
          pen.setAttribute("opacity", "0");
        }
      }

      if (frac >= 1) {
        setDone(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready, reduce, delay]);

  const go = ready || reduce;
  const show = done || reduce;
  const fade = reduce ? "none" : "fill-opacity 0.7s ease, stroke-opacity 0.7s ease";

  return (
    <>
      {/* real text for screen readers and search engines */}
      <span className="sr-only">
        {greeting} {name} {fullName}
      </span>

      <span aria-hidden="true" className={`${bodyFont.className} block`}>
        {/* line 1 */}
        <motion.span
          className="block text-[0.5em] font-bold"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={go ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.5, delay: reduce ? 0 : delay, ease: "easeOut" }}
        >
          {greeting}
        </motion.span>

        {/* line 2: the pen traces the letters, then they fill in */}
        <svg
          ref={svgRef}
          viewBox={NAME_VIEWBOX}
          className="mt-[0.05em] block h-auto overflow-visible text-accent"
          style={{ width: "4.1em" }}
        >
          {/* solid fill (one combined shape, so the A keeps its hole) */}
          <path
            d={FILL_D}
            fill="currentColor"
            stroke="none"
            style={{ fillOpacity: show ? 1 : 0, transition: fade }}
          />

          {/* pen outlines, traced one by one */}
          {NAME_CONTOURS.map((d, i) => (
            <path
              key={i}
              ref={(el) => {
                pathRefs.current[i] = el;
              }}
              d={d}
              pathLength={1}
              fill="none"
              stroke="currentColor"
              strokeWidth={STROKE}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1 2"
              strokeDashoffset={reduce ? 0 : 1}
              style={{ strokeOpacity: show ? 0 : 1, transition: fade }}
            />
          ))}

          {/* hand-drawn underline, drawn after the letters fill in */}
          <path
            d="M8 107 C 60 100, 140 100, 206 106"
            pathLength={1}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
            strokeLinecap="round"
            strokeDasharray="1 2"
            strokeDashoffset={show ? 0 : 1}
            style={{
              transition: reduce ? "none" : "stroke-dashoffset 0.7s ease-out 0.5s",
            }}
          />

          {/* the pen nib: its tip rides the outline */}
          {!reduce && (
            <g ref={penRef} opacity={0} className="pointer-events-none text-fg">
              <g transform="scale(0.65) translate(-3 -29)">
                <path d="M3 29 L6 20 L22 4 L28 10 L12 26 Z" fill="currentColor" />
                <path d="M3 29 L6 20 L12 26 Z" fill="var(--accent)" />
              </g>
            </g>
          )}
        </svg>

        {/* line 3 */}
        <motion.span
          className="mt-[0.45em] block text-[0.5em] font-bold text-muted"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.6, delay: reduce ? 0 : 0.7, ease: "easeOut" }}
        >
          {fullName}
        </motion.span>
      </span>
    </>
  );
}