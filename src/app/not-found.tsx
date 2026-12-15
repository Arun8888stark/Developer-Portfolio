import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-24">
      <Container>
        <p className="font-mono text-sm text-accent">error 404 · run_000</p>
        <h1 className="mt-3 font-display text-5xl font-bold tracking-tight sm:text-7xl">
          Model not found.
        </h1>
        <p className="mt-5 max-w-md text-lg text-muted">
          That page doesn’t exist, or it moved. Head back and try again.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/">Back home</Button>
          <Button href="/#work" variant="ghost">
            See my work
          </Button>
        </div>
      </Container>
    </section>
  );
}