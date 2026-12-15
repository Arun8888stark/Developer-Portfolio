"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

type Line = { text: string; className?: string };

const introDone = () => document.documentElement.dataset.intro === "seen";

/**
 * Types its lines out one after another, starting when the intro has finished.
 * Screen readers get the full text immediately; the visual typing is aria-hidden.
 * The untyped rest stays in the layout (invisible), so words never re-wrap mid-typing.
 */
export function TypedLines({ lines }: { lines: Line[] }) {
  const reduce = useReducedMotion();
  const full = lines.map((l) => l.text).join("");
  const total = full.length;

  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(0);
  const [caretGone, setCaretGone] = useState(false);

  // Wait for the intro to close, then begin after a short beat.
  useEffect(() => {
    if (reduce) {
      setCount(total);
      return;
    }
    let t = 0;
    const begin = () => {
      t = window.setTimeout(() => setStarted(true), 300);
    };
    if (introDone()) {
      begin();
      return () => window.clearTimeout(t);
    }
    const mo = new MutationObserver(() => {
      if (introDone()) {
        mo.disconnect();
        begin();
      }
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-intro"] });
    return () => {
      mo.disconnect();
      window.clearTimeout(t);
    };
  }, [reduce, total]);

  // Type one character at a time with a natural, slightly uneven rhythm.
  useEffect(() => {
    if (!started || count >= total) return;
    const prev = full[count - 1];
    let delay = 55 + Math.random() * 55;
    if (prev === ",") delay += 140;
    if (count === lines[0].text.length) delay += 320; // pause between the two lines
    const t = window.setTimeout(() => setCount((c) => c + 1), delay);
    return () => window.clearTimeout(t);
  }, [started, count, total, full, lines]);

  // Let the caret blink for a moment after typing, then remove it.
  const done = count >= total && total > 0;
  useEffect(() => {
    if (!done || reduce) return;
    const t = window.setTimeout(() => setCaretGone(true), 3000);
    return () => window.clearTimeout(t);
  }, [done, reduce]);

  const typing = started && !done;
  const showCaret = !reduce && !caretGone;
  const activeLine = (() => {
    let used = 0;
    for (let i = 0; i < lines.length; i++) {
      used += lines[i].text.length;
      if (count < used) return i;
    }
    return lines.length - 1;
  })();

  let offset = 0;
  return (
    <>
      <span className="sr-only">{full.length ? lines.map((l) => l.text).join(" ") : ""}</span>
      {lines.map((line, i) => {
        const start = offset;
        offset += line.text.length;
        const typed = line.text.slice(0, Math.max(0, count - start));
        const rest = line.text.slice(typed.length);
        return (
          <span key={line.text} aria-hidden="true" className={line.className}>
            <span>{typed}</span>
            {showCaret && i === activeLine && (
              <span className="relative inline-block w-0 align-baseline">
                <span
                  className={`absolute bottom-[-0.12em] left-[0.04em] h-[0.88em] w-[0.07em] bg-accent ${
                    typing ? "" : "tw-caret"
                  }`}
                />
              </span>
            )}
            <span className="invisible">{rest}</span>
          </span>
        );
      })}
    </>
  );
}