import type { ImageMetadata } from "astro";
import colourPdf from "@/assets/printables/facebook-group-flyer-colour.pdf?url";
import colourPreview from "@/assets/printables/facebook-group-flyer-colour.png";
import lowInkPdf from "@/assets/printables/facebook-group-flyer-low-ink.pdf?url";
import lowInkPreview from "@/assets/printables/facebook-group-flyer-low-ink.png";

// Masters and the generator live outside the repo, in the flyer project (DesignCraft files).
// Each print's QR goes to a go.ourjamaah.org short link, so its target can change without a reprint.
interface Print {
  label: string;
  note: string;
  pdf: string;
  /** File name people get when they download. */
  fileName: string;
  sizeMb: number;
  preview: ImageMetadata;
}

interface Printable {
  name: string;
  summary: string;
  prints: Print[];
}

export const printables: Printable[] = [
  {
    name: "Facebook group flyer",
    summary:
      "Invites local Muslims to Muslims Community in Tampa Bay. The QR code opens the group. US Letter.",
    prints: [
      {
        label: "Colour",
        note: "For a print shop or a colour printer.",
        pdf: colourPdf,
        fileName: "our-jamaah-facebook-group-flyer-colour.pdf",
        sizeMb: 1.0,
        preview: colourPreview,
      },
      {
        label: "Low ink",
        note: "For a home or office printer.",
        pdf: lowInkPdf,
        fileName: "our-jamaah-facebook-group-flyer-low-ink.pdf",
        sizeMb: 0.9,
        preview: lowInkPreview,
      },
    ],
  },
];
