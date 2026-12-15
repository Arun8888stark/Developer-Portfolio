"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ease, duration } from "@/lib/motion";

type Props = { current: number; total: number };

const pad = (n: number) => String(n).padStart(2, "0");

export function IndexCounter({ current, total }: Props) {
  const reduce = useReducedMotion();

  return (
    <p
      aria-hidden="true"
      className="flex items-baseline gap-1 font-display text-5xl font-bold leading-none tabular-nums md:text-7xl"
    >
      <span className="relative inline-block h-[1em] w-[2ch] overflow-hidden">
        {reduce ? (
          pad(current)
        ) : (
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={current}
              className="block"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: duration.base, ease }}
            >
              {pad(current)}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
      <span className="text-2xl text-muted md:text-3xl">/{pad(total)}</span>
    </p>
  );
}