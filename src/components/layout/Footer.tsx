import Link from "next/link";
import { site, navLinks } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { CopyrightYear } from "@/components/layout/CopyrightYear";

const heading = "font-mono text-xs uppercase tracking-widest text-muted";
const link = "text-muted transition-colors hover:text-fg";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p className="font-display text-xl font-bold">{site.name}</p>
          <p className="mt-3 max-w-xs text-sm text-muted">{site.tagline}</p>
          <a href={`mailto:${site.email}`} className="mt-4 inline-block text-sm text-accent">
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer">
          <h2 className={heading}>Navigate</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/" className={link}>Home</Link></li>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Elsewhere</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                  {s.label} <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={heading}>Status</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`size-2 rounded-full ${site.available ? "bg-accent" : "bg-muted"}`}
              />
              {site.available ? "Available for work" : "Not taking new work"}
            </li>
            <li>Remote-first</li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-6 text-sm text-muted">
          <p>© <CopyrightYear /> {site.name}. Designed and built by {site.shortName}.</p>
          <div className="flex items-center gap-6">
            <Link href="/legal" className="transition-colors hover:text-fg">Privacy &amp; credits</Link>
            <a href="#top" className="transition-colors hover:text-fg">Back to top ↑</a>
          </div>
        </Container>
      </div>
    </footer>
  );
}