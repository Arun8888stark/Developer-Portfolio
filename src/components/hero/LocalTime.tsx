"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: site.timezone,
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
};

export function LocalTime() {
  const time = useSyncExternalStore(
    subscribe,
    () => formatter.format(new Date()), // browser
    () => "--:--" // server prerender
  );

  return (
    <p className="font-mono text-sm text-muted">
      Local time{" "}
      <time className="inline-block min-w-[5.5ch] tabular-nums text-fg">{time}</time>
      <span aria-hidden="true"> · </span>
      {site.location}
    </p>
  );
}