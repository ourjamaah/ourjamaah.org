import { site } from "@ourjamaah/ui/site";

// Every Our Jamaah project. Adding one is one entry; set `href` once it is live.
interface Project {
  name: string;
  summary: string;
  href?: string;
}

export const projects: Project[] = [
  {
    name: "Masjids",
    summary:
      "Confirmed prayer times (iqama and Jumu‘ah) and directions for Tampa Bay masjids.",
    href: site.links.masjids,
  },
  {
    name: "Masjid Profile Studio",
    summary:
      "Make a circle-safe prayer timetable for your masjid's WhatsApp profile photo.",
    href: site.links.studio,
  },
  {
    name: "Dawah tabling",
    summary:
      "We want to run tables where anyone can ask about Islam and meet Muslims.",
  },
  {
    name: "Printables",
    summary:
      "Free flyers to print for your masjid, starting with an invite to the Tampa Bay Facebook group.",
    href: "/printables",
  },
  {
    name: "Resources",
    summary: "We want to gather helpful guides and links in one place.",
  },
];

export const helpHref = (project: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(`I'd like to help with ${project}`)}`;
