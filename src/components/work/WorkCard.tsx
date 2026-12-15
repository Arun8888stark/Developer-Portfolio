import Link from "next/link";
import type { Category } from "@/types/content";
import { Chip } from "@/components/ui/Chip";

type Props = { category: Category; index?: number };

/* Badge text for categories that have no projects yet.
   Any slug not listed here falls back to "Coming soon". */
const EMPTY_BADGE: Record<string, string> = {
  hackathons: "Actively participating",
};

/* ---------- illustrations (all decorative, 320 x 160 canvas) ---------- */

const NN_LAYERS = [
  { x: 52, ys: [44, 80, 116] },
  { x: 126, ys: [28, 62, 98, 132] },
  { x: 200, ys: [46, 80, 114] },
  { x: 272, ys: [80] },
];

const NN_LINES = (() => {
  const out: { x1: number; y1: number; x2: number; y2: number; hot: boolean }[] = [];
  let n = 0;
  for (let l = 0; l < NN_LAYERS.length - 1; l++) {
    for (const y1 of NN_LAYERS[l].ys) {
      for (const y2 of NN_LAYERS[l + 1].ys) {
        out.push({ x1: NN_LAYERS[l].x, y1, x2: NN_LAYERS[l + 1].x, y2, hot: n % 4 === 0 });
        n++;
      }
    }
  }
  return out;
})();

function MlArt() {
  return (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      {NN_LINES.map((ln, i) => (
        <line
          key={i}
          x1={ln.x1}
          y1={ln.y1}
          x2={ln.x2}
          y2={ln.y2}
          strokeWidth={ln.hot ? 1.3 : 1}
          className={
            ln.hot
              ? "stroke-accent opacity-40 transition-opacity duration-500 group-hover:opacity-100"
              : "stroke-line"
          }
        />
      ))}
      {NN_LAYERS.map((layer, l) =>
        layer.ys.map((y, i) => {
          const hot = (l + i) % 2 === 0;
          return (
            <circle
              key={`${l}-${i}`}
              cx={layer.x}
              cy={y}
              r={7}
              strokeWidth={1.5}
              className={
                hot
                  ? "fill-accent stroke-accent motion-safe:group-hover:animate-pulse"
                  : "fill-surface stroke-line"
              }
            />
          );
        }),
      )}
    </svg>
  );
}

function WebArt() {
  return (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      {/* window */}
      <rect x={36} y={18} width={248} height={130} rx={10} strokeWidth={1.2} className="fill-surface stroke-line" />
      <line x1={36} y1={40} x2={284} y2={40} strokeWidth={1} className="stroke-line" />
      <circle cx={52} cy={29} r={3} className="fill-line" />
      <circle cx={64} cy={29} r={3} className="fill-line" />
      <circle cx={76} cy={29} r={3} className="fill-accent" />
      <rect x={100} y={24} width={120} height={10} rx={5} strokeWidth={1} className="fill-surface-2 stroke-line" />

      {/* hero text + button */}
      <rect x={52} y={54} width={92} height={9} rx={4.5} className="fill-muted opacity-60" />
      <rect x={52} y={69} width={70} height={6} rx={3} className="fill-line" />
      <rect x={52} y={80} width={80} height={6} rx={3} className="fill-line" />
      <rect x={52} y={92} width={52} height={14} rx={7} className="fill-accent" />

      {/* image block */}
      <rect x={170} y={52} width={96} height={54} rx={6} strokeWidth={1} className="fill-accent/15 stroke-accent" />
      <path d="M170 98 L198 76 L218 92 L238 70 L266 94 L266 100 Q266 106 260 106 L176 106 Q170 106 170 100 Z" className="fill-accent/30" />

      {/* cards row */}
      <rect x={52} y={114} width={62} height={24} rx={5} strokeWidth={1} className="fill-surface-2 stroke-line" />
      <rect x={122} y={114} width={62} height={24} rx={5} strokeWidth={1} className="fill-surface-2 stroke-line" />
      <rect x={192} y={114} width={62} height={24} rx={5} strokeWidth={1} className="fill-surface-2 stroke-line" />

      {/* cursor glides to the button on hover */}
      <g transform="translate(240 118)">
        <g className="transition-transform duration-700 ease-out group-hover:-translate-x-[154px] group-hover:-translate-y-[14px]">
          <path
            d="M0 0 L0 14 L4 10.5 L7 17 L10 15.8 L7 9.5 L12.5 9.2 Z"
            strokeWidth={1.2}
            strokeLinejoin="round"
            className="fill-fg stroke-surface"
          />
        </g>
      </g>
    </svg>
  );
}

const BARS = [40, 62, 50, 84, 70, 100];
const TREND = "M62 92 L106 70 L150 80 L194 46 L238 58 L282 30";

function DataArt() {
  return (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      {/* grid */}
      {[38, 68, 98].map((y) => (
        <line key={y} x1={36} y1={y} x2={296} y2={y} strokeWidth={1} strokeDasharray="3 5" className="stroke-line" />
      ))}
      <line x1={36} y1={138} x2={296} y2={138} strokeWidth={1.2} className="stroke-line" />

      {/* bars */}
      {BARS.map((h, i) => (
        <rect
          key={i}
          x={48 + i * 44}
          y={138 - h}
          width={28}
          height={h}
          rx={4}
          className={i === BARS.length - 1 ? "fill-accent" : "fill-line"}
        />
      ))}

      {/* trend line (re-draws on hover) */}
      <path
        d={TREND}
        pathLength={1}
        fill="none"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="1"
        strokeDashoffset={0.4}
        className="stroke-accent transition-[stroke-dashoffset] duration-700 ease-out group-hover:[stroke-dashoffset:0]"
      />
      {[
        [62, 92],
        [106, 70],
        [150, 80],
        [194, 46],
        [238, 58],
        [282, 30],
      ].map(([cx, cy]) => (
        <circle key={`${cx}`} cx={cx} cy={cy} r={3.5} strokeWidth={1.5} className="fill-surface stroke-accent" />
      ))}
    </svg>
  );
}

const SPARKLE = "M12 0 C12.8 7.2 16.8 11.2 24 12 C16.8 12.8 12.8 16.8 12 24 C11.2 16.8 7.2 12.8 0 12 C7.2 11.2 11.2 7.2 12 0 Z";

function HackArt() {
  return (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      <line x1={50} y1={138} x2={270} y2={138} strokeWidth={1.2} className="stroke-line" />

      {/* podium */}
      <rect x={70} y={96} width={56} height={42} rx={4} strokeWidth={1.2} className="fill-surface stroke-line" />
      <rect x={132} y={72} width={56} height={66} rx={4} strokeWidth={1.4} className="fill-accent/20 stroke-accent" />
      <rect x={194} y={108} width={56} height={30} rx={4} strokeWidth={1.2} className="fill-surface stroke-line" />
      <text x={98} y={124} textAnchor="middle" className="fill-muted font-display text-[16px] font-bold">
        2
      </text>
      <text x={160} y={112} textAnchor="middle" className="fill-accent font-display text-[22px] font-bold">
        1
      </text>
      <text x={222} y={129} textAnchor="middle" className="fill-muted font-display text-[14px] font-bold">
        3
      </text>

      {/* sparkle above the winner */}
      <g transform="translate(148 34)">
        <g className="[transform-box:fill-box] origin-center transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-125">
          <path d={SPARKLE} className="fill-accent" />
        </g>
      </g>

      {/* confetti */}
      <circle cx={64} cy={56} r={2.5} className="fill-accent opacity-50 transition-opacity duration-500 group-hover:opacity-100" />
      <circle cx={104} cy={34} r={2} className="fill-muted opacity-60" />
      <circle cx={232} cy={44} r={2.5} className="fill-accent opacity-50 transition-opacity duration-500 group-hover:opacity-100" />
      <circle cx={262} cy={72} r={2} className="fill-muted opacity-60" />
      <path d="M214 30 l6 0 m-3 -3 l0 6" strokeWidth={1.5} strokeLinecap="round" className="stroke-accent opacity-70" />
      <path d="M84 70 l6 0 m-3 -3 l0 6" strokeWidth={1.5} strokeLinecap="round" className="stroke-muted opacity-70" />

      {/* 24h tag (top-left, so the badge on the right never covers it) */}
      <rect x={28} y={14} width={44} height={20} rx={10} strokeWidth={1} className="fill-surface stroke-line" />
      <text x={50} y={28} textAnchor="middle" className="fill-fg font-mono text-[10px]">
        24h
      </text>
    </svg>
  );
}

function CardArt({ slug }: { slug: string }) {
  switch (slug) {
    case "machine-learning":
      return <MlArt />;
    case "web-development":
      return <WebArt />;
    case "data-analytics":
      return <DataArt />;
    case "hackathons":
      return <HackArt />;
    default:
      return <HackArt />;
  }
}

/* ---------- the card ---------- */

export function WorkCard({ category }: Props) {
  const count = category.projects.length;
  const emptyBadge = EMPTY_BADGE[category.slug];
  const isActive = count === 0 && !!emptyBadge;

  const countLabel =
    count > 0
      ? `${count} ${count === 1 ? "project" : "projects"}`
      : (emptyBadge ?? "Coming soon");

  return (
    <li className="w-[78vw] shrink-0 snap-start sm:w-[22rem]">
      <Link
        href={`/work/${category.slug}`}
        className="group flex h-full min-h-[31rem] flex-col rounded-2xl border border-line bg-surface p-4 shadow-card transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-accent"
      >
        {/* illustration */}
        <div className="relative h-44 shrink-0 overflow-hidden rounded-xl border border-line bg-surface-2">
          <div
            aria-hidden="true"
            className="absolute inset-0 text-line"
            style={{
              backgroundImage: "radial-gradient(currentColor 1px, transparent 1.4px)",
              backgroundSize: "16px 16px",
              WebkitMaskImage: "radial-gradient(ellipse at center, #000 35%, transparent 90%)",
              maskImage: "radial-gradient(ellipse at center, #000 35%, transparent 90%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 left-1/2 size-44 -translate-x-1/2 rounded-full bg-accent opacity-[0.12] blur-3xl transition-opacity duration-500 group-hover:opacity-25"
          />
          <div className="relative h-full w-full px-2 py-1">
            <CardArt slug={category.slug} />
          </div>
          <span className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 px-3 py-1 font-mono text-[11px] text-muted backdrop-blur">
            {isActive && (
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
            )}
            {countLabel}
          </span>
        </div>

        {/* text */}
        <div className="flex flex-1 flex-col px-2 pb-1 pt-5">
          <h3 className="font-display text-2xl font-bold leading-tight">{category.title}</h3>
          <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-muted">{category.summary}</p>

          <div className="mt-auto pt-5">
            <ul
              aria-label="Tech"
              className="flex min-h-[4.5rem] flex-wrap content-end gap-2"
            >
              {category.tags.slice(0, 3).map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
              <span className="text-sm font-semibold">View projects</span>
              <span
                aria-hidden="true"
                className="grid size-9 place-items-center rounded-full border border-line transition-[background-color,border-color,color,transform] duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink motion-safe:group-hover:translate-x-0.5"
              >
                →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </li>
  );
}