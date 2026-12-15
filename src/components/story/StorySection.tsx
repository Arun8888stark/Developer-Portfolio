import { timeline } from "@/content/timeline";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Timeline } from "./Timeline";

export function StorySection() {
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="border-t border-line py-[var(--space-section)]"
    >
      <Container>
        <Reveal>
          <p className="font-mono text-sm text-accent">My story</p>
          <h2
            id="story-title"
            className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Let’s go back in time.
          </h2>
        </Reveal>
        <div className="mt-12">
          <Timeline entries={timeline} />
        </div>
      </Container>
    </section>
  );
}