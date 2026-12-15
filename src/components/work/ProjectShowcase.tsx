import type { Repo } from "@/types/content";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { DeviceMonitor } from "./DeviceMonitor";

const primary =
  "inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-transform duration-200 ease-out hover:-translate-y-0.5";
const ghost =
  "inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function ProjectShowcase({ repo }: { repo: Repo }) {
  const id = `project-${slug(repo.name)}`;
  const label = [repo.kind, repo.year].filter(Boolean).join(" · ");

  return (
    <li>
      <Reveal>
        <article
          aria-labelledby={id}
          className="grid items-center gap-10 rounded-[2rem] border border-line bg-surface p-6 shadow-card sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12 lg:p-14"
        >
          <div>
            {label && (
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{label}</p>
            )}
            <h2
              id={id}
              className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl"
            >
              {repo.name}
            </h2>
            {repo.tagline && <p className="mt-3 text-lg font-medium">{repo.tagline}</p>}
            <p className="mt-5 text-muted">{repo.summary}</p>

            {repo.highlights && repo.highlights.length > 0 && (
              <ul className="mt-5 list-disc space-y-1.5 pl-5 text-sm text-muted marker:text-accent">
                {repo.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}

            {repo.stackGroups ? (
              <div className="mt-6 space-y-4">
                {repo.stackGroups.map((g) => (
                  <div key={g.label}>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                      {g.label}
                    </p>
                    <ul aria-label={`${g.label} tech`} className="mt-2 flex flex-wrap gap-2">
                      {g.items.map((item) => (
                        <Chip key={item}>{item}</Chip>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              repo.stack &&
              repo.stack.length > 0 && (
                <ul aria-label="Tech stack" className="mt-6 flex flex-wrap gap-2">
                  {repo.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </ul>
              )
            )}

            {(repo.githubUrl || repo.liveUrl) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {repo.githubUrl && (
                  <a href={repo.githubUrl} target="_blank" rel="noopener noreferrer" className={primary}>
                    GitHub <span aria-hidden="true">↗</span>
                    <span className="sr-only"> repository for {repo.name} (opens in a new tab)</span>
                  </a>
                )}
                {repo.liveUrl && (
                  <a
                    href={repo.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={repo.githubUrl ? ghost : primary}
                  >
                    Live site <span aria-hidden="true">↗</span>
                    <span className="sr-only"> for {repo.name} (opens in a new tab)</span>
                  </a>
                )}
              </div>
            )}

            {repo.caption && <p className="mt-8 text-sm text-muted">{repo.caption}</p>}
          </div>

          <DeviceMonitor name={repo.name} media={repo.media} />
        </article>
      </Reveal>
    </li>
  );
}
