"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import type { Category } from "@/types/content";
import { WorkCard } from "./WorkCard";

const EDGE = "max(var(--gutter), calc((100vw - 72rem) / 2 + var(--gutter)))";
const DRAG_THRESHOLD = 5;

export function WorkCarousel({ categories }: { categories: Category[] }) {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLUListElement>(null);
  const moved = useRef(0);
  const [dragging, setDragging] = useState(false);

  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;

    const startX = e.clientX;
    const startLeft = el.scrollLeft;
    moved.current = 0;
    setDragging(true);

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      moved.current = Math.max(moved.current, Math.abs(dx));
      el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      setDragging(false);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  return (
    <div>
      <ul
        ref={trackRef}
        aria-label="Work"
        onPointerDown={onPointerDown}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          if (moved.current > DRAG_THRESHOLD) {
            e.preventDefault();
            e.stopPropagation();
            moved.current = 0;
          }
        }}
        className={`no-scrollbar flex gap-5 overflow-x-auto pb-6 pt-2 ${
          dragging ? "cursor-grabbing select-none snap-none" : "cursor-grab snap-x snap-mandatory"
        }`}
        style={{ paddingInline: EDGE, scrollPaddingLeft: EDGE }}
      >
        {categories.map((c, i) => (
          <WorkCard key={c.slug} category={c} index={i} />
        ))}
      </ul>

      <div className="mx-auto mt-4 flex w-full max-w-6xl items-center justify-between px-[var(--gutter)]">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">Drag or swipe →</p>
        <div className="flex gap-2">
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => scrollByPage(dir)}
              aria-label={dir === -1 ? "Scroll work left" : "Scroll work right"}
              className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-accent"
            >
              <span aria-hidden="true">{dir === -1 ? "←" : "→"}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
