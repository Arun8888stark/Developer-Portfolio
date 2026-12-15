import type { SocialLink } from "@/types/content";

export const site = {
  name: "Arun Sandosh Subramaniam S S",
  shortName: "Arun",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com", // set NEXT_PUBLIC_SITE_URL in Vercel
  tagline: "ML Enthusiast & Developer",
  description:
    "III-year B.Tech student building machine learning projects and web apps. Open to internships and freelance work.", // TODO: refine
  email: "arun8888stark@gmail.com",
  timezone: "Asia/Kolkata", // confirm
  location: "India", // TODO: your city, e.g. "Coimbatore, India"
  intro:
    "I build machine learning projects and web apps, and I'm looking for internships and projects where I can ship real work.", // TODO: refine
  photo: {
    src: "/images/arun-cutout.webp",
    alt: "Arun smiling in a blue and white striped shirt, outdoors among palm trees",
  },
  available: true,
    roles: ["Pre Final Year Student", "ML Enthusiast", "Problem Solver", "Aspiring Agentic AI Engineer"], // TODO
  socials: [
    { label: "GitHub", href: "https://github.com/Arun8888stark" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/arun-sandosh-subramaniam-b547b2374",
    },
  ] satisfies SocialLink[],
} as const;

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Story", href: "/#story" },
  { label: "Contact", href: "/#contact" },
] as const;