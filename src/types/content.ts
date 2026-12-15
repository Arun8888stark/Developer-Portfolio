export type SocialLink = { label: string; href: string };

/** What the monitor mockup shows: a screenshot or a short screen recording. */
export type Media =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; alt: string; poster?: string };

/** A labelled group of tech, e.g. Frontend / Backend / Hosting. */
export type StackGroup = { label: string; items: string[] };

/** One project on a category page. */
export type Repo = {
  name: string;
  kind?: string; // small label above the title, e.g. "ML project"
  tagline?: string; // one-line subtitle under the title
  summary: string;
  year?: string;
  stack?: string[]; // a flat list of chips...
  stackGroups?: StackGroup[]; // ...or grouped chips (shown instead of `stack`)
  highlights?: string[];
  githubUrl?: string; // leave out for private or client work
  liveUrl?: string;
  media?: Media;
  caption?: string; // small note under the text, e.g. "Screen recording of the build"
};

/** A photo on an achievement card: prize, certificate, team, stage... */
export type AchievementImage = {
  src: string; // e.g. "/images/achievements/wonders-of-ai/team.jpg"
  alt: string;
  caption?: string; // short label shown on the photo
  position?: string; // CSS object-position, e.g. "center 85%" to crop from the top
};

/** A hackathon result, award or certificate shown on a category page. */
export type Achievement = {
  result: string; // badge text, e.g. "12th of 150"
  rank?: string; // big faint numeral behind the card, e.g. "12"
  event: string; // e.g. "Wonders of AI 4.0"
  organiser?: string; // e.g. "KARE"
  year?: string;
  note?: string; // short story of the event
  facts?: { label: string; value: string }[]; // small facts grid (2 columns)
  highlights?: string[]; // bullet points
  stack?: string[]; // tech chips
  projectName?: string; // the related project, e.g. "ReproAI"
  link?: { label: string; href: string }; // certificate, post, etc.
  images?: AchievementImage[]; // first one is shown large
};

/** A work category: one card on the home page, one page of projects. */
export type Category = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  projects: Repo[];
  achievements?: Achievement[];
};

export type TimelineEntry = {
  id: string;
  dates: string;
  title: string;
  org: string;
  bullets: [string, string];
};