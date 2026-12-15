import type { Category } from "@/types/content";

// TODO: replace each githubUrl below with the project's own repository link.
const GITHUB = "https://github.com/Arun8888stark";

export const categories: Category[] = [
  {
    slug: "machine-learning",
    title: "Machine Learning",
    summary: "AI projects built end to end, from the problem to a working demo.", // TODO
    tags: ["Playwright", "Groq", "FastAPI"], // TODO
    projects: [
      {
        name: "ReproAI",
        kind: "Hackathon project",
        tagline: "Bug report in, reproducible test out",
        summary:
          "ReproAI turns a plain-English bug report into a runnable Playwright test, then runs it in a real browser and proves the bug with step-by-step screenshots. Built for the Wonders of AI 4.0 hackathon (problem WO-099), because developers lose hours reproducing vaguely described bugs and many get closed as “cannot reproduce”.",
        year: "2026",
        stack: ["React", "Vite", "Node.js", "Express", "Playwright", "SQLite", "Groq", "Gemini (fallback)"],
        highlights: [
          "Placed 12th among 150 teams at Wonders of AI 4.0 (KARE), built in 24 hours.",
          "Self-healing pipeline: fixes its own broken scripts, retries up to 3 times, and never weakens the final check.",
          "Demo EdTech app with 7 planted bugs and 2 control cases for automated evaluation.",
          "Dashboard with history, analytics, script download, and one-click GitHub-issue export.",
        ],
        githubUrl: "https://github.com/Arun8888stark/ReproAI",
        media: { type: "video", src: "/media/reproai.mp4", alt: "Screen recording of ReproAI turning a bug report into a test" },
        caption: "Screen recording of the build",
      },
      {
        name: "Lease Review Desk",
        kind: "Legal Operations",
        tagline: "Lease agreement review assistant",
        summary:
          "A web app that reviews lease agreements against standard legal positions. Built solo for the NexusTiq24 hackathon (track PS05, Legal Operations) and also my individual mini project.",
        year: "2026", // TODO: confirm
        stack: ["Python 3.11", "FastAPI", "Uvicorn", "Jinja2", "HTML/CSS", "JSON"],
        highlights: [
          "Checks leases against standard positions kept in JSON files.",
          "Designed a colorful, polished frontend so it feels like a deployed product.",
          "Backed by a 10-slide review deck grounded in an IEEE Xplore research paper.",
        ],
        githubUrl: "https://github.com/Arun8888stark/NexusTiq_ps05-lease-review",
        media: { type: "video", src: "/media/lease-review-desk.mp4", alt: "Screen recording of Lease Review Desk" },
        caption: "Screen recording of the build",
      },
    ],
  },
  {
    slug: "web-development",
    title: "Web Development",
    summary: "Responsive sites and apps built with modern tooling.", // TODO
    tags: ["React", "TanStack Start", "Tailwind CSS"], // TODO
    projects: [
      {
        name: "DivineDew",
        kind: "Client project",
        tagline: "Online store for Multani Mitti face packs",
        summary:
          "An online store for my client Aswak Hussain Abuthahir’s Multani Mitti (Fuller’s Earth) face pack powders. I built it to give the brand a focused storefront with one simple message: “one ingredient, done properly”.",
        // year: "2026", // TODO: add the year
        stackGroups: [
          {
            label: "Frontend",
            items: [
              "React 19", "TanStack Start", "TanStack Router", "TanStack Query", "Vite",
              "Tailwind CSS", "shadcn/ui", "Radix UI", "lucide-react", "Playfair Display",
              "Poppins", "JavaScript (JSX)", "SSR", "Responsive",
            ],
          },
          {
            label: "Backend",
            items: [
              "TanStack Start server functions", "Cloudflare Workers", "Base44 platform",
              "Base44 entities", "Row-level security", "Base44 auth", "Admin roles", "Secrets",
              "Zod", "Shopify Storefront API", "Shopify Admin API", "GraphQL", "REST",
              "localStorage cart",
            ],
          },
          { label: "Hosting", items: ["Base44", "divine-dew.base44.app", "CDN", "HTTPS"] },
        ],
        highlights: [
          "Customers can buy the pure clay or blends with sandal, orange or papaya, and shop by skin type or ingredient.",
          "Packs from ₹50, with free shipping above ₹499.",
          "Shopify Storefront and Admin API integration, with row-level security and admin roles on Base44.",
        ],
        liveUrl: "https://divine-dew.base44.app",
        media: { type: "video", src: "/media/divinedew.mp4", alt: "Screen recording of the DivineDew store" },
        caption: "Screen recording of the site",
      },
    ],
  },
  {
    slug: "data-analytics",
    title: "Data & Analytics",
    summary: "Turning raw datasets into clear, useful insight.", // TODO
    tags: ["Python", "Pandas", "SQL"], // TODO
    projects: [], // TODO
  },
  {
    slug: "hackathons",
    title: "Hackathons & Research",
    summary: "Fast prototypes and experiments built under a deadline.", // TODO
    tags: ["Python", "React", "APIs"], // TODO
    projects: [], // TODO
    achievements: [
      {
        result: "12th of 150",
        rank: "12",
        event: "Wonders of AI 4.0",
        organiser: "KARE · Euphoria 2026",
        year: "2026",
        note: "A 24-hour hackathon organised by the School of Computing at Kalasalingam Academy of Research and Education. I represented VSB College of Engineering and built ReproAI for problem WO-099: it turns a plain-English bug report into a runnable test and proves the bug with screenshots.",
        facts: [
          { label: "Rank", value: "12th of 150 teams" },
          { label: "Duration", value: "24 hours" },
          { label: "Dates", value: "25–26 Sep 2026" },
          { label: "Problem", value: "WO-099" },
          { label: "Built", value: "ReproAI" },
          { label: "Representing", value: "VSB College of Engineering" },
        ],
        highlights: [
          "Self-healing pipeline that retries up to 3 times and never weakens the final check.",
          "Demo EdTech app with 7 planted bugs and 2 control cases for evaluation.",
          "Dashboard with history, analytics, script download and one-click GitHub-issue export.",
        ],
        stack: ["React", "Node.js", "Playwright", "Groq", "Gemini", "SQLite"],
        projectName: "ReproAI",
        link: { label: "View on GitHub", href: "https://github.com/Arun8888stark/ReproAI" },
        images: [
          {
            src: "/images/achievements/wonders-of-ai/team.jpg",
            alt: "Group photo on stage at Euphoria 2026, Kalasalingam Academy of Research and Education",
            caption: "On stage at Euphoria 2026",
            position: "center 85%",
          },
          {
            src: "/images/achievements/wonders-of-ai/certificate.jpg",
            alt: "Certificate of Achievement for placing 12th at Wonders of AI 4.0, 24 Hrs Hackathon",
            caption: "Certificate of Achievement",
          },
        ],
      },
      {
        result: "Recognised",
        event: "IEEE IGNITE Project Showcase",
        organiser: "KARE IEEE Student Branch · Euphoria 2026",
        year: "2026",
        note: "Recognised for innovation, technical skill and problem-solving on stage at the IEEE IGNITE Project Showcase, part of Euphoria 2026. The KARE IEEE Student Branch and the IEEE Robotics and Automation Society, with KEP Labs, awarded a complimentary KLS Studio license.",
        facts: [
          { label: "Event", value: "IEEE IGNITE Showcase" },
          { label: "Part of", value: "Euphoria 2026" },
          { label: "Awarded by", value: "KARE IEEE Student Branch" },
          { label: "Reward", value: "KLS Studio license" },
        ],
        highlights: [
          "KLS Studio is a browser-based virtual lab for designing, simulating and debugging robotics, embedded and IoT projects without physical hardware.",
        ],
        // TODO: add projectName (which project did you present?) and a cropped photo of the letter
        // (QR code removed), then add an `images` entry for it.
      },
      // TODO: fill in your real NexusTiq24 result, then remove the comment markers.
      // {
      //   result: "Finalist", // or "Participant", "Winner", etc.
      //   event: "NexusTiq24",
      //   organiser: "NexusTiq",
      //   year: "2026", // confirm
      //   note: "Built solo for track PS05 (Legal Operations).",
      //   projectName: "Lease Review Desk",
      //   link: { label: "View on GitHub", href: "https://github.com/Arun8888stark/NexusTiq_ps05-lease-review" },
      // },
    ],
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export const getNextCategory = (slug: string) => {
  const i = categories.findIndex((c) => c.slug === slug);
  return categories[(i + 1) % categories.length];
};