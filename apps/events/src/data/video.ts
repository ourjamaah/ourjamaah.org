import type { LogoName } from "@/data/logos";

// How the promo video for this workshop was made. Times are Eastern, December 23, 2026.
export const videoUrl = "https://youtu.be/8FJGxdPCN00";

export const tools: { logo: LogoName; href: string; body: string }[] = [
  {
    logo: "t3code",
    href: "https://t3.codes",
    body: "The app where I chat with AI agents that work on my computer. It runs on my phone too.",
  },
  {
    logo: "claude",
    href: "https://claude.ai",
    body: "The AI agent that planned, edited, animated and posted.",
  },
  {
    logo: "panasonic",
    href: "https://www.panasonic.com/global/consumer/lumix.html",
    body: "The camera.",
  },
  {
    logo: "syncthing",
    href: "https://syncthing.net",
    body: "Keeps a folder the same on two devices.",
  },
  {
    logo: "cohere",
    href: "https://cohere.com/transcribe",
    body: "Speech-to-text on my own computer, with a time for each word.",
  },
  {
    logo: "ffmpeg",
    href: "https://ffmpeg.org",
    body: "Cuts, joins and shrinks video by command.",
  },
  {
    logo: "hyperframes",
    href: "https://hyperframes.heygen.com",
    body: "Turns web page code into video. It made the captions and cards.",
  },
  {
    logo: "threejs",
    href: "https://threejs.org",
    body: "Draws 3D scenes from code.",
  },
  {
    logo: "openstreetmap",
    href: "https://www.openstreetmap.org/about",
    body: "The free map behind the 3D streets.",
  },
  {
    logo: "resolve",
    href: "https://www.blackmagicdesign.com/products/davinciresolve",
    body: "The editing program for final colour, sound and export.",
  },
  {
    logo: "tokyodawn",
    href: "https://www.tokyodawn.net/tdr-kotelnikov/",
    body: "Evens out loud and quiet speech.",
  },
  {
    logo: "fabfilter",
    href: "https://www.fabfilter.com",
    body: "Pro-Q 4, Pro-DS and Pro-L 2: tone, sharp S sounds and final loudness.",
  },
  {
    logo: "melda",
    href: "https://www.meldaproduction.com/MWaveShaper",
    body: "Adds a little warmth to the voice.",
  },
  {
    logo: "waft",
    href: "https://usewaft.app",
    body: "A free app I made for sending files. It brought the drafts to my phone.",
  },
];

export const steps: {
  picture: "chat" | "camera" | "path" | "cut" | "agents" | "colour" | "endcard";
  title: string;
  body: string;
  logos: LogoName[];
}[] = [
  {
    picture: "chat",
    title: "Talk the idea out",
    body: "I described the video in a chat. The agent asked questions and turned my answers into eight talking points, so I could use my own words.",
    logos: ["t3code", "claude"],
  },
  {
    picture: "camera",
    title: "Film it",
    body: "Just me, one camera and one long clip with retries. I recorded in V-Log, a flat grey picture that keeps more detail for colouring later.",
    logos: ["panasonic"],
  },
  {
    picture: "path",
    title: "Send it home",
    body: "I put the clip in a folder on my phone. Syncthing copies that folder to my computer over the internet, all 1.7 GB. A small program then files the clip by date and starts the transcript.",
    logos: ["syncthing"],
  },
  {
    picture: "cut",
    title: "Cut by the words",
    body: "Speech-to-text gives every spoken word a time. The agent read the transcript, kept the best takes, and removed the repeats, stumbles and long pauses.",
    logos: ["cohere", "ffmpeg"],
  },
  {
    picture: "agents",
    title: "Add captions and 3D",
    body: "The agent wrote the graphics as code. A gold highlight follows my voice, each AI logo became a soft 3D character, and a real street map flies to the venue.",
    logos: ["hyperframes", "threejs", "openstreetmap"],
  },
  {
    picture: "colour",
    title: "Finish colour and sound",
    body: "Everything moved into DaVinci Resolve. The agent used my own saved settings: a Kodak cinema film look, and a voice chain that removes noise and evens out the volume.",
    logos: ["resolve", "tokyodawn", "fabfilter", "melda"],
  },
  {
    picture: "endcard",
    title: "Approve and post",
    body: "I watched each version on my phone. After I said yes, the agent posted to YouTube and a Facebook group, then made a smaller 15 MB copy for a WhatsApp group.",
    logos: ["waft", "youtube", "facebook", "whatsapp"],
  },
];

// The creator's messages, word for word, and what changed.
export const requests = [
  [
    "I want to see less text.",
    "Text boxes became 3D scenes and real pictures.",
  ],
  ["I like captions 2.", "I picked from three styles shown on my own footage."],
  [
    "Turn the icon into a funny, cute, soft character.",
    "The first characters were hard-edged boxes. They were rebuilt.",
  ],
  ["Post both now.", "Nothing went public until I said so."],
];

export const times = [
  ["4:16 PM", "First message about the idea"],
  ["5:23 PM", "Filmed, and on its way to the computer"],
  ["6:16 PM", "Clip arrived and transcribed"],
  ["6:30 PM", "First cut ready to watch"],
  ["8:55 PM", "Captions and 3D characters in place"],
  ["10:29 PM", "Colour finished"],
  ["11:03 PM", "Final version rendered"],
  ["11:39 PM", "Live on YouTube and Facebook"],
  ["11:51 PM", "Sent on WhatsApp"],
];
