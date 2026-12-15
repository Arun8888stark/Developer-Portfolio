import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AvailabilityBadge } from "@/components/hero/AvailabilityBadge";
import { HireButton } from "./HireButton";

export function CtaBlock() {
  return (
    <section
      id="contact"
      aria-labelledby="cta-title"
      className="border-t border-line py-[var(--space-section)]"
    >
      <Container>
        <Reveal className="flex flex-col items-center text-center">
          <AvailabilityBadge />
          <h2
            id="cta-title"
            className="mt-6 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-6xl"
          >
            Have a project or role in mind? Let’s talk.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted">
            I’m open to internships, freelance projects and collaborations. Tell me what you need
            and I’ll get back to you within a day.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <HireButton />
            <Button href={`mailto:${site.email}`} variant="ghost">
              {site.email}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}