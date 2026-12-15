import { site } from "@/content/site";

export function AvailabilityBadge() {
  const on = site.available;
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-muted">
      <span aria-hidden="true" className="relative flex size-2">
        <span
          className={`absolute inset-0 rounded-full ${on ? "animate-pulse bg-accent" : "bg-muted"}`}
        />
      </span>
      {on ? "Available for work" : "Not taking new work"}
    </p>
  );
}