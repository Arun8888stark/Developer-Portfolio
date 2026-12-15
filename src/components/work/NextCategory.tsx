import Link from "next/link";
import type { Category } from "@/types/content";

export function NextCategory({ category }: { category: Category }) {
  return (
    <nav aria-label="Next category" className="mt-24 border-t border-line pt-10">
      <Link href={`/work/${category.slug}`} className="group block">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">Next up</p>
        <p className="mt-3 font-display text-4xl font-bold transition-colors group-hover:text-accent sm:text-5xl">
          {category.title}{" "}
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-200 group-hover:translate-x-2"
          >
            →
          </span>
        </p>
      </Link>
    </nav>
  );
}
