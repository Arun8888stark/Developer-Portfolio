"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Achievement, AchievementImage } from "@/types/content";
import { Chip } from "@/components/ui/Chip";

type Props = { items: Achievement[] };

function Placeholder({ label }: { label?: string }) {
  return (
    <div className="grid h-full w-full place-items-center bg-surface-2 p-4 text-center">
      <div>
        <span aria-hidden="true" className="text-2xl">
          🏆
        </span>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-muted">
          Photo coming soon
        </p>
        {label && <p className="mt-1 text-xs text-muted">{label}</p>}
      </div>
    </div>
  );
}

function Shot({
  img,
  className,
  sizes,
  priority,
  onOpen,
}: {
  img: AchievementImage;
  className: string;
  sizes: string;
  priority?: boolean;
  onOpen: (img: AchievementImage) => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure
      className={`group relative overflow-hidden rounded-xl border border-line bg-surface-2 shadow-card transition-[transform,border-color] duration-300 motion-safe:hover:-translate-y-1 hover:border-accent ${className}`}
    >
      {failed ? (
        <Placeholder label={img.caption} />
      ) : (
        <button
          type="button"
          onClick={() => onOpen(img)}
          className="absolute inset-0 block cursor-zoom-in"
          aria-label={`Enlarge photo: ${img.alt}`}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes={sizes}
            priority={priority}
            unoptimized
            onError={() => setFailed(true)}
            style={img.position ? { objectPosition: img.position } : undefined}
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        </button>
      )}

      {img.caption && !failed && (
        <figcaption className="pointer-events-none absolute bottom-2 left-2 rounded-full border border-line bg-surface/90 px-3 py-1 font-mono text-[11px] text-fg backdrop-blur">
          {img.caption}
        </figcaption>
      )}
    </figure>
  );
}

function Lightbox({ img, onClose }: { img: AchievementImage; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={img.alt}
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-4 backdrop-blur-sm sm:p-10"
    >
      <button
        type="button"
        onClick={onClose}
        autoFocus
        className="absolute right-4 top-4 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-fg transition-colors hover:border-accent"
      >
        Close <span className="font-mono text-xs text-muted">Esc</span>
      </button>

      <div
        className="relative h-[80svh] w-[92vw] max-w-6xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Image src={img.src} alt={img.alt} fill unoptimized sizes="92vw" className="object-contain" />
      </div>

      {img.caption && (
        <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-line bg-surface px-4 py-1.5 font-mono text-xs text-muted">
          {img.caption}
        </p>
      )}
    </div>
  );
}

function AchievementCard({
  a,
  onOpen,
}: {
  a: Achievement;
  onOpen: (img: AchievementImage) => void;
}) {
  const images = a.images ?? [];
  const [hero, ...rest] = images;
  const hasImages = images.length > 0;
  const restShown = rest.slice(0, 2);
  const singleRest = restShown.length === 1;

  return (
    <li className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
      {/* soft glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent opacity-[0.08] blur-3xl"
      />
      {/* big rank numeral */}
      {a.rank && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 right-4 select-none font-display text-[12rem] font-bold leading-none text-accent opacity-[0.06] sm:text-[16rem]"
        >
          {a.rank}
        </span>
      )}

      <div
        className={`relative grid gap-8 ${hasImages ? "lg:grid-cols-[1.05fr_1fr] lg:gap-10" : ""}`}
      >
        {/* details */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-accent px-4 py-1.5 font-display text-sm font-bold text-accent-ink">
              {a.result}
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              {[a.organiser, a.year].filter(Boolean).join(" · ")}
            </span>
          </div>

          <h3 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
            {a.event}
          </h3>

          {a.note && <p className="mt-4 max-w-xl text-muted">{a.note}</p>}

          {a.facts && a.facts.length > 0 && (
            <dl className="mt-6 grid grid-cols-2 gap-3">
              {a.facts.map((f) => (
                <div key={f.label} className="rounded-lg border border-line bg-surface-2 px-4 py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    {f.label}
                  </dt>
                  <dd className="mt-1 font-display text-base font-bold leading-snug">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {a.highlights && a.highlights.length > 0 && (
            <ul className="mt-6 space-y-2.5">
              {a.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm text-muted">
                  <span
                    aria-hidden="true"
                    className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-accent"
                  />
                  {h}
                </li>
              ))}
            </ul>
          )}

          {a.stack && a.stack.length > 0 && (
            <ul aria-label="Tech used" className="mt-6 flex flex-wrap gap-2">
              {a.stack.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </ul>
          )}

          {(a.projectName || a.link) && (
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              {a.projectName && (
                <span className="font-mono text-xs text-muted">
                  Project: <span className="text-fg">{a.projectName}</span>
                </span>
              )}
              {a.link && (
                <a
                  href={a.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-line px-4 py-2 text-sm font-semibold transition-colors hover:border-accent"
                >
                  {a.link.label} <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* photo collage */}
        {hasImages && (
          <div className="grid content-start gap-3 sm:grid-cols-2">
            <Shot
              img={hero}
              onOpen={onOpen}
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="aspect-[16/9] sm:col-span-2"
            />
            {restShown.map((img) => (
              <Shot
                key={img.src}
                img={img}
                onOpen={onOpen}
                sizes={singleRest ? "(min-width: 1024px) 40vw, 90vw" : "(min-width: 1024px) 20vw, 45vw"}
                className={singleRest ? "aspect-[4/3] sm:col-span-2" : "aspect-[4/3]"}
              />
            ))}
          </div>
        )}
      </div>
    </li>
  );
}

export function Achievements({ items }: Props) {
  const [open, setOpen] = useState<AchievementImage | null>(null);

  return (
    <section aria-labelledby="achievements-title" className="mt-12">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">Achievements</p>
      <h2 id="achievements-title" className="mt-2 font-display text-2xl font-bold sm:text-3xl">
        Results under a deadline
      </h2>

      <ul className="mt-6 space-y-6">
        {items.map((a) => (
          <AchievementCard key={`${a.event}-${a.result}`} a={a} onOpen={setOpen} />
        ))}
      </ul>

      {open && <Lightbox img={open} onClose={() => setOpen(null)} />}
    </section>
  );
}