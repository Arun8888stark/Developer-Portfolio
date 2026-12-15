"use client";

import { useSyncExternalStore } from "react";

const FALLBACK_YEAR = 2026;
const subscribe = () => () => {};

export function CopyrightYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(), // in the browser
    () => FALLBACK_YEAR // during server prerender
  );
  return <>{year}</>;
}