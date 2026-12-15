"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import type { TimelineEntry } from "@/types/content";
import { IndexCounter } from "./IndexCounter";
import { TimelineItem } from "./TimelineItem";

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 60%", "end 60%"],
  });

  useEffect(() => {
    const io = new IntersectionObserver(
      (observed) => {
        for (const e of observed) {
          if (e.isIntersecting) {
            setActive(Number((e.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-8 md:grid-cols-[14rem_1fr] md:gap-16">
      <div className="sticky top-16 z-10 -mx-[var(--gutter)] border-b border-line bg-bg/80 px-[var(--gutter)] py-3 backdrop-blur md:top-28 md:mx-0 md:self-start md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
        <IndexCounter current={active + 1} total={entries.length} />
        <p className="mt-3 hidden font-mono text-xs uppercase tracking-widest text-muted md:block">
          {entries[active].dates}
        </p>
      </div>

      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[7px] top-2 w-px bg-line"
        />
        <motion.div
          aria-hidden="true"
          className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-accent"
          style={{ scaleY: reduce ? 0 : scrollYProgress }}
        />
        <ol ref={listRef} className="space-y-16">
          {entries.map((entry, i) => (
            <TimelineItem
              key={entry.id}
              entry={entry}
              index={i}
              active={i === active}
              itemRef={(el) => {
                itemRefs.current[i] = el;
              }}
            />
          ))}
        </ol>
      </div>
    </div>
  );
}