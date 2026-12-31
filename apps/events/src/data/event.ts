import type { LogoName } from "./logos";

// The one event this site sells. Edit the details here; pages and the Worker read them.
export const event = {
  title: "Put AI to Work",
  tagline:
    "AI for real life: a hands-on workshop. Bring your laptop, leave with your own AI assistant set up.",
  // Venue booking is pending: confirm date and place before opening registration.
  date: "Saturday, January 30, 2027",
  starts: "2027-01-30T10:00:00-05:00",
  time: "10:00 AM to 1:30 PM (doors and setup help from 9:30)",
  place: "Bayaan Academy, Temple Terrace",
  price: "$15",
  seats: 20,
  audience: "Brothers and sisters welcome, with separate seating.",
};

export const outcomes = [
  {
    kind: "agent",
    rung: 3,
    title: "Your own AI agent, installed",
    body: "T3 Code with Codex (free) or Claude.",
  },
  {
    kind: "site",
    rung: 4,
    title: "Your own website, live online",
    body: "Built by your agent, published free.",
  },
  {
    kind: "schedule",
    rung: 5,
    title: "One real task, automated",
    body: "Emails, messages, posts or reports.",
  },
] as const;

// Each rung has its own colour (--rung-1 to --rung-5 in styles/event.css).
export const ladder: { rung: string; body: string; tools: LogoName[] }[] = [
  {
    rung: "Chat",
    body: "ChatGPT, Claude or Gemini on the website. Where most people are.",
    tools: ["chatgpt", "claude", "gemini"],
  },
  {
    rung: "Make things in chat",
    body: "Artifacts and Canvas build a page or tool for you, but it lives in their app.",
    tools: ["claude", "chatgpt"],
  },
  {
    rung: "An agent on your computer",
    body: "It works with your real files and apps, and installs what it needs.",
    tools: ["t3code", "chatgpt", "claude"],
  },
  {
    rung: "Put it online yourself",
    body: "Git, GitHub and Cloudflare: your own site at your own address.",
    tools: ["github", "cloudflare"],
  },
  {
    rung: "Let it run without you",
    body: "Browser automation, schedules, email and messages.",
    tools: ["gmail", "whatsapp"],
  },
];

// minutes sets each block's width in the timeline; rungs are the ladder rungs it covers.
export const schedule: {
  time: string;
  title: string;
  minutes: number;
  rungs: number[];
  what: string;
  tools: LogoName[];
}[] = [
  {
    time: "9:30",
    title: "Doors open",
    minutes: 30,
    rungs: [],
    what: "Get on the Wi-Fi, sign in to your accounts and finish any installs from the setup page. Helpers come to you.",
    tools: [],
  },
  {
    time: "10:00",
    title: "Foundations",
    minutes: 40,
    rungs: [1, 2],
    what: "Which AI tools exist and what's free, how to ask well, and the words you'll hear all day: agent, terminal, git, hosting. The habit that matters most: ask the AI to explain things and teach you.",
    tools: ["chatgpt", "claude", "gemini"],
  },
  {
    time: "10:40",
    title: "Your agent",
    minutes: 60,
    rungs: [3],
    what: 'Open T3 Code, sign in with Codex or Claude, and give your agent its first real jobs on your own computer, in "teach me" mode and "just do it" mode.',
    tools: ["t3code", "chatgpt", "claude"],
  },
  {
    time: "11:40",
    title: "Build",
    minutes: 55,
    rungs: [4, 5],
    what: "Your agent writes your website, saves it to GitHub and publishes it on Cloudflare at your own address. Then you set up one task that runs on a schedule.",
    tools: ["github", "cloudflare"],
  },
  {
    time: "12:35",
    title: "Dhuhr",
    minutes: 20,
    rungs: [],
    what: "Prayer and snacks.",
    tools: [],
  },
  {
    time: "12:55",
    title: "What's next",
    minutes: 35,
    rungs: [5],
    what: "Live demos of agents drafting emails and WhatsApp messages, working through websites and running whole workflows. Then what we've built this way, the risks and limits, and your questions.",
    tools: ["gmail", "whatsapp"],
  },
];

export const faq = [
  {
    q: "What do I need to bring?",
    a: "A Windows or Mac laptop and its charger. Chromebooks and iPads can't run the tools. Bring your phone too.",
  },
  {
    q: "I've never used AI. Is this for me?",
    a: "Yes. We start from the basics, and helpers walk the room during the hands-on parts.",
  },
  {
    q: "Do I need to pay for ChatGPT or Claude?",
    a: "No. Everything hands-on works with a free ChatGPT account. If you already pay for Claude or ChatGPT, you can use it.",
  },
  {
    q: "Can I get a refund?",
    a: "Tickets are non-refundable but transferable: send your seat to a friend. If we cancel, everyone gets a full refund.",
  },
  {
    q: "I can't afford $15.",
    a: "Email us and we'll send you a free seat, no questions asked.",
  },
  {
    q: "What happens to my answers?",
    a: "Only the organizer sees them, to plan the course. Names, emails and phone numbers are deleted 60 days after the event.",
  },
];
