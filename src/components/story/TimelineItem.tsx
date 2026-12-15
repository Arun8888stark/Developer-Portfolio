import type { Ref } from "react";
import type { TimelineEntry } from "@/types/content";

type Props = {
  entry: TimelineEntry;
  index: number;
  active: boolean;
  itemRef: Ref<HTMLLIElement>;
};

export function TimelineItem({ entry, index, active, itemRef }: Props) {
  return (
    <li ref={itemRef} data-index={index} className="relative pl-10">
      <span
        aria-hidden="true"
        className="absolute left-0 top-1.5 size-[15px] rounded-full border border-line bg-bg"
      />
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1.5 size-[15px] rounded-full bg-accent transition-[opacity,transform] duration-500 ease-out ${
          active ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
      />

      <p className="font-mono text-sm text-accent">{entry.dates}</p>
      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
        {entry.title}
      </h3>
      <p className="mt-1 text-muted">{entry.org}</p>
      <ul className="mt-5 max-w-xl list-disc space-y-2 pl-5 text-muted marker:text-accent">
        {entry.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </li>
  );
}