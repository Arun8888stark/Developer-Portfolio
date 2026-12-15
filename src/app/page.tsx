import { Hero } from "@/components/hero/Hero";
import { WorkSection } from "@/components/work/WorkSection";
import { StorySection } from "@/components/story/StorySection";
import { PersonJsonLd } from "@/components/seo/PersonJsonLd";

export default function Home() {
  return (
    <>
      <PersonJsonLd />
      <Hero />
      <WorkSection />
      <StorySection />
    </>
  );
}