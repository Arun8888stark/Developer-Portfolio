import { site } from "@/content/site";

export type ContactPayload = {
  need: string;
  name: string;
  email: string;
  budget: string;
  timeline: string;
  message: string;
};

export function buildLinks(p: ContactPayload) {
  const subject = `Portfolio enquiry: ${p.need}`;

  const lines: string[] = [`Hi ${site.shortName},`, "", `I’d like to talk about: ${p.need}`];
  if (p.budget) lines.push(`Budget: ${p.budget}`);
  if (p.timeline) lines.push(`Timeline: ${p.timeline}`);
  if (p.message.trim()) lines.push("", p.message.trim());
  lines.push("", `— ${p.name}`);
  if (p.email) lines.push(`Reply to: ${p.email}`);

  const body = lines.join("\n");
  const s = encodeURIComponent(subject);
  const b = encodeURIComponent(body);

  return {
    mailto: `mailto:${site.email}?subject=${s}&body=${b}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${s}&body=${b}`,
  };
}