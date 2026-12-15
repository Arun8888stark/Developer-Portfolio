"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "motion/react";
import "lenis/dist/lenis.css";

const HEADER_OFFSET = -80;

export function SmoothScroll() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;

    const lenis = new Lenis({ autoRaf: true });

    // Capture phase so we run before Next's <Link> handler.
    const onClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const anchor = (e.target as Element).closest("a");
      if (!anchor) return;

      const url = new URL(anchor.href, location.href);
      const samePage = url.origin === location.origin && url.pathname === location.pathname;
      if (!samePage || !url.hash) return;

      const target = document.querySelector<HTMLElement>(url.hash);
      if (!target) return;

      e.preventDefault();
      lenis.scrollTo(target, { offset: HEADER_OFFSET });
      history.pushState(null, "", url.hash);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      lenis.destroy();
    };
  }, [reduce]);

  return null;
}