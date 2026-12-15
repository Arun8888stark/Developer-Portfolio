import Link from "next/link";
import type { Category } from "@/types/content";

export function CategoryHeader({ category }: { category: Category }) {
  const count = category.projects.length;
  return (
    <header>
      <Link href="/#work" className="font-mono text-sm text-muted transition-colors hover:text-fg">
        ← All work
      </Link>
      <h1 className="mt-6 font-display text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-tight">
        {category.title}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{category.summary}</p>
      <p className="mt-6 font-mono text-xs uppercase tracking-widest text-muted">
        {count === 0 ? "Projects coming soon" : `${count} ${count === 1 ? "project" : "projects"}`}
      </p>
    </header>
  );
}
