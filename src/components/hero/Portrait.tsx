"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { site } from "@/content/site";

const SIZES = "(min-width: 768px) 45vw, 80vw";

export function Portrait() {
  const reduce = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const colorRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const raf = useRef(0);
  const [active, setActive] = useState(false);

  // Glide the spotlight toward the cursor instead of snapping to it.
  const paint = () => {
    const el = colorRef.current;
    if (!el) return;
    const c = current.current;
    const t = target.current;
    const k = reduce ? 1 : 0.2;
    c.x += (t.x - c.x) * k;
    c.y += (t.y - c.y) * k;
    el.style.setProperty("--mx", `${c.x}px`);
    el.style.setProperty("--my", `${c.y}px`);
    if (Math.abs(t.x - c.x) > 0.5 || Math.abs(t.y - c.y) > 0.5) {
      raf.current = requestAnimationFrame(paint);
    }
  };

  const move = (e: React.PointerEvent, snap = false) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    target.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    if (snap) current.current = { ...target.current };
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(paint);
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return (
    <div
      ref={boxRef}
      onPointerEnter={(e) => {
        move(e, true);
        setActive(true);
      }}
      onPointerMove={(e) => move(e)}
      onPointerLeave={() => setActive(false)}
      className="portrait-pos relative z-0 mx-auto mt-12 w-[min(80vw,22rem)] touch-pan-y md:absolute md:bottom-0 md:right-0 md:mx-0 md:mt-0 md:h-[clamp(26rem,80svh,48rem)] md:w-auto"
    >
      {/* Base layer: black and white (data-ink-gray: baked to grayscale in theme-switch snapshots) */}
      <Image
        data-ink-gray=""
        src={site.photo.src}
        alt={site.photo.alt}
        width={769}
        height={1299}
        priority
        draggable={false}
        sizes={SIZES}
        className="h-auto w-full select-none grayscale contrast-110 md:h-full md:w-auto"
      />

      {/* Colour layer: revealed only inside the cursor spotlight (data-ink-hide: never in snapshots) */}
      <div
        ref={colorRef}
        aria-hidden="true"
        data-ink-hide=""
        data-active={active}
        className="reveal-mask pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out data-[active=true]:opacity-100"
      >
        <Image
          src={site.photo.src}
          alt=""
          width={769}
          height={1299}
          draggable={false}
          sizes={SIZES}
          className="h-full w-full select-none object-contain"
        />
      </div>
    </div>
  );
}