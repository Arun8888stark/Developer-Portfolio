"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/content/site";
import { INTRO_KEY } from "@/lib/intro";
import { ease, duration } from "@/lib/motion";

const COUNT_MS = 1300; // how long 0 → 100% takes
const MAX_MS = 3000; // hard cap: the intro never blocks longer than this

// TODO: tweak the terminal copy.
const lines = [
  { at: 0, text: "$ python train.py" },
  { at: 30, text: "loading dataset ... done" },
  { at: 65, text: "training model ... loss 0.021" },
  { at: 100, text: `✓ ${site.shortName.toLowerCase()}_portfolio ready` },
];

export function IntroGate() {
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);
  const skipRef = useRef<HTMLButtonElement>(null);
  const enterRef = useRef<HTMLButtonElement>(null);
  const doneRef = useRef(false);
  const ready = pct === 100;

  const enter = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* storage blocked: the intro simply shows again next time */
    }
    setShow(false);
  }, []);

  useEffect(() => {
    // Returning visitor: CSS already hid the overlay, so run nothing.
    if (document.documentElement.dataset.intro === "seen") return;

    skipRef.current?.focus();

    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / COUNT_MS, 1);
      setPct(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const cap = setTimeout(enter, MAX_MS);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") enter();
    };
    document.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(cap);
      document.removeEventListener("keydown", onKey);
    };
  }, [enter]);

  useEffect(() => {
    if (ready) enterRef.current?.focus();
  }, [ready]);

  const onExitComplete = () => {
    document.documentElement.dataset.intro = "seen"; // unlocks scroll
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <AnimatePresence initial={false} onExitComplete={onExitComplete}>
      {show && (
        <motion.div
          key="intro"
          id="intro"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Introduction"
          className="fixed inset-0 z-[100] flex flex-col bg-bg"
          exit={{ opacity: 0 }}
          transition={{ duration: duration.base, ease }}
        >
          <div className="flex items-center justify-between px-[var(--gutter)] py-4">
            <p className="font-mono text-sm text-muted">run_001 · booting</p>
            <button
              ref={skipRef}
              type="button"
              onClick={enter}
              className="rounded-full border border-line px-4 py-2.5 text-sm text-muted transition-colors hover:border-accent hover:text-fg"
            >
              Skip intro
            </button>
          </div>

          <div className="flex flex-1 items-center justify-center px-[var(--gutter)]">
            <div className="w-full max-w-xl overflow-hidden rounded-lg border border-line bg-surface shadow-card">
              <div className="flex items-center gap-2 border-b border-line px-4 py-3" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-line" />
                <span className="size-2.5 rounded-full bg-line" />
                <span className="size-2.5 rounded-full bg-line" />
                <span className="ml-2 font-mono text-xs text-muted">~/{site.shortName.toLowerCase()}-portfolio</span>
              </div>

              <div className="min-h-[11.5rem] p-5 font-mono text-sm">
                <div aria-hidden="true" className="space-y-1.5">
                  {lines.map((l, i) => (
                    <p
                      key={l.text}
                      className={`transition-opacity duration-300 ${
                        pct >= l.at ? "opacity-100" : "opacity-0"
                      } ${i === lines.length - 1 ? "text-accent" : "text-muted"}`}
                    >
                      {l.text}
                    </p>
                  ))}
                </div>

                {ready && (
                  <motion.button
                    ref={enterRef}
                    type="button"
                    onClick={enter}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: duration.base, ease }}
                    className="mt-5 inline-flex items-center gap-2 rounded-md border border-accent px-4 py-2.5 text-accent transition-colors hover:bg-accent hover:text-accent-ink"
                  >
                    <span aria-hidden="true">→</span>
                    Click to enter
                    <span aria-hidden="true" className="animate-pulse">▍</span>
                  </motion.button>
                )}
              </div>
            </div>
          </div>

          <div
            className="px-[var(--gutter)] pb-6"
            style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" }}
          >
            <p
              aria-hidden="true"
              className="font-display text-[clamp(4.5rem,20vw,12rem)] font-bold leading-none tabular-nums"
            >
              {pct}
              <span className="text-muted">%</span>
            </p>
            <div
              role="progressbar"
              aria-label="Loading portfolio"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
              className="mt-4 h-0.5 w-full bg-line"
            >
              <div
                className="h-full w-full origin-left bg-accent"
                style={{ transform: `scaleX(${pct / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}