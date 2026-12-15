import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { HireButton } from "@/components/contact/HireButton";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { LocalTime } from "./LocalTime";
import { RoleNotebook } from "./RoleNotebook";
import { Portrait } from "./Portrait";
import { PortraitOrbit } from "./PortraitOrbit";
import { HeroName } from "./HeroName";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden border-b border-line pt-16 md:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 size-[40rem] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--accent), transparent 70%)" }}
      />

      <Container className="pointer-events-none relative z-10">
        <div className="pointer-events-auto md:max-w-[50%]">
          <Reveal className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <AvailabilityBadge />
            <LocalTime />
          </Reveal>

          <h1
            id="hero-title"
            className="mt-8 text-[clamp(2.5rem,6vw,5rem)] leading-[1.04] tracking-tight"
          >
            <HeroName
              greeting="Hi, I’m"
              name={`${site.shortName}.`}
              fullName={site.name.replace(site.shortName, "").trim()}
            />
          </h1>

          <Reveal delay={0.1} className="mt-4">
            <RoleNotebook roles={site.roles} />
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-lg text-muted">{site.intro}</p>
          </Reveal>

          <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-3">
            <HireButton />
            <Button href="/#work" variant="ghost">
              See my work
            </Button>
          </Reveal>
        </div>
      </Container>

      <PortraitOrbit />
      <Portrait />
    </section>
  );
}