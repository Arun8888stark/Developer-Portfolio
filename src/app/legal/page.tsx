import type { Metadata } from "next";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy & credits",
  alternates: { canonical: "/legal" },
};

const credits = [
  { name: "Space Grotesk, Inter, JetBrains Mono", note: "Fonts, SIL Open Font License, served via Google Fonts and self-hosted by next/font" },
  { name: "Next.js", note: "Framework, MIT License" },
  { name: "Tailwind CSS", note: "Styling, MIT License" },
  { name: "Motion", note: "Animation, MIT License" },
  { name: "Lenis", note: "Smooth scrolling, MIT License" },
  { name: "Ink-bleed theme switch", note: "Codemure, MIT License (github.com/codemure-official/ink-bleed-theme-changer)" },
  { name: "GSAP", note: "Animation timing, GSAP Standard License" },
  { name: "html2canvas-pro", note: "Page snapshots, MIT License" }
];

const h2 = "mt-12 font-display text-2xl font-bold";

export default function LegalPage() {
  return (
    <article className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Privacy &amp; credits
        </h1>
        <p className="mt-4 font-mono text-sm text-muted">Last updated: November 2026</p>

        <h2 className={h2}>Privacy</h2>
        <div className="mt-4 space-y-4 text-muted">
          <p>
            This site doesn’t use cookies, analytics or advertising trackers, and it doesn’t
            collect personal data itself.
          </p>
          <p>
            Your browser stores one small flag, <code className="font-mono text-fg">intro-seen</code>,
            in session storage so the intro animation plays once per visit. It stays on your device
            and is cleared when you close the tab.
          </p>
          <p>
            The contact form doesn’t send anything to a server. When you finish it, your email app
            opens with a message prefilled from your answers. Nothing is sent until you press send,
            and then it travels through your own email provider to {site.email}. I only use what you
            write to reply to you.
          </p>
          <p>
            The site is hosted on Vercel, which may keep standard server logs (such as IP address
            and request time) for security and operations. Fonts are downloaded at build time and
            served from this site, so your browser doesn’t contact Google when you visit.
          </p>
          <p>
            To ask about or delete anything you’ve sent me, write to{" "}
            <a href={`mailto:${site.email}`} className="text-accent underline underline-offset-4">
              {site.email}
            </a>
            .
          </p>
        </div>

        <h2 className={h2}>Credits</h2>
        <p className="mt-4 text-muted">Designed and built by {site.name}. Made with:</p>
        <ul className="mt-4 space-y-3">
          {credits.map((c) => (
            <li key={c.name} className="border-b border-line pb-3">
              <span className="font-medium">{c.name}</span>
              <span className="block text-sm text-muted">{c.note}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-muted">
          Project screenshots and images belong to their respective authors.{" "}
          {/* TODO: add credits for any photos, icons or illustrations you add */}
        </p>
      </Container>
    </article>
  );
}