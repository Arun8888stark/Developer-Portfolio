import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { categories, getCategory, getNextCategory } from "@/content/work";
import { Container } from "@/components/ui/Container";
import { CategoryHeader } from "@/components/work/CategoryHeader";
import { ProjectShowcase } from "@/components/work/ProjectShowcase";
import { Achievements } from "@/components/work/Achievements";
import { NextCategory } from "@/components/work/NextCategory";

type Props = { params: Promise<{ slug: string }> };

// Every slug is prerendered by generateStaticParams, so a blocking route costs nothing in production.
export const instant = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};

  const title = `${category.title} — ${site.shortName}`;
  return {
    title: category.title, // the layout template adds "— Arun"
    description: category.summary,
    alternates: { canonical: `/work/${category.slug}` },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description: category.summary,
      url: `/work/${category.slug}`,
    },
    twitter: { card: "summary_large_image", title, description: category.summary },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const github = site.socials.find((s) => s.label === "GitHub")?.href;
  const achievements = category.achievements ?? [];

  return (
    <article className="py-16 sm:py-24">
      <Container>
        <CategoryHeader category={category} />

        {achievements.length > 0 && <Achievements items={achievements} />}

        {category.projects.length > 0 ? (
          <ul aria-label={`${category.title} projects`} className="mt-12 space-y-8 sm:space-y-10">
            {category.projects.map((repo) => (
              <ProjectShowcase key={repo.name} repo={repo} />
            ))}
          </ul>
        ) : (
          <div className="mt-12 rounded-lg border border-dashed border-line p-10 text-center">
            <p className="font-display text-2xl font-bold">Projects coming soon</p>
            <p className="mx-auto mt-2 max-w-md text-muted">
              I’m still writing up the work for this area. In the meantime, you can browse
              everything on GitHub.
            </p>
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold transition-colors hover:border-accent"
              >
                GitHub profile <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}

        <NextCategory category={getNextCategory(category.slug)} />
      </Container>
    </article>
  );
}