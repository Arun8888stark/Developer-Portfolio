import { categories } from "@/content/work";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { WorkCarousel } from "./WorkCarousel";

export function WorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="border-t border-line py-[var(--space-section)]"
    >
      <Container>
        <Reveal>
          <p className="font-mono text-sm text-accent">Selected work</p>
          <h2
            id="work-title"
            className="mt-3 max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl"
          >
            One experiment per skill
          </h2>
        </Reveal>
      </Container>
      <div className="mt-12">
        <WorkCarousel categories={categories} />
      </div>
    </section>
  );
}
