import type { LogoName } from "./logos";

// The one event this site sells. Edit the details here; pages and the Worker read them.
export const event = {
  title: "Put AI to Work",
  tagline:
    "AI for real life: a hands-on workshop. Bring your laptop, leave with your own AI assistant set up.",
  // The same words as the flyers and the Facebook event.
  promise: "Walk in with a laptop. Leave with your own website.",
  day: "Saturday, January 30",
  date: "Saturday, January 30, 2027",
  time: "10 AM to 1:30 PM",
  doors: "Open at 9:30 AM, with help to set up your laptop.",
  lunch: "Free halal lunch at 1:30 PM, after the workshop.",
  // Not decided yet. When it is, keep only the one that was picked.
  menu: "Inshallah, it will be one of these: chicken or beef shawarma from Abu Omar Halal, or homemade maqluba with yogurt and cucumber salad and tomato and cucumber salad.",
  // The same time for calendars.
  starts: "2027-01-30T10:00:00-05:00",
  ends: "2027-01-30T13:30:00-05:00",
  place: "Bayaan Academy, Temple Terrace",
  address: "10917 N 56th St, Temple Terrace, FL 33617",
  // The school's node on OpenStreetMap.
  location: { lng: -82.3929472, lat: 28.0480326 },
  price: "$15",
  seats: 20,
  aiPlan:
    "A paid AI plan for the month, about $20. You buy it yourself; it isn't part of the ticket.",
  audience: "Brothers and sisters welcome, with separate seating.",
};

// The "I'm going" picture guests post, served by src/pages/im-going-put-ai-to-work.png.ts.
export const storyPicture = "/im-going-put-ai-to-work.png";
// Sends friends to the sign-up page.
export const shortLink = "go.ourjamaah.org/ai";

export const outcomes = [
  {
    kind: "agent",
    rung: 3,
    title: "Your own AI agent, installed",
    body: "T3 Code with ChatGPT, Claude or Google AI.",
  },
  {
    kind: "site",
    rung: 4,
    title: "Your own website, live online",
    body: "Built by your agent, published free.",
  },
  {
    kind: "card",
    rung: 5,
    title: "A plan for your own task",
    body: "One job to finish at home, and one free check-in call within two weeks.",
  },
] as const;

// The morning as a map, in reading order: left, right, left, right. rung gives each branch the colour
// it has in the ladder and the schedule.
export const map = [
  {
    title: "Think",
    rung: 1,
    items: ["Chat, agent or bot?", "What won't change", "Pick one boring job"],
  },
  {
    title: "Your website",
    rung: 4,
    items: ["Plan it by talking", "Build it, change it", "Put it online"],
  },
  {
    title: "Your agent",
    rung: 3,
    items: [
      "Set up on your laptop",
      "Give it your rules",
      "Sort a messy folder",
    ],
  },
  {
    title: "What's next",
    rung: 5,
    items: [
      "Save a job as a skill",
      "Where is AI going?",
      "Take your job home",
    ],
  },
];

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
    tools: ["t3code", "chatgpt", "claude", "gemini"],
  },
  {
    rung: "Put it online yourself",
    body: "Git, GitHub and Cloudflare: your own site at your own address.",
    tools: ["github", "cloudflare"],
  },
  {
    rung: "Let it run without you",
    body: "Videos, posts, group admin, email and reports, on a schedule.",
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
    minutes: 30,
    rungs: [1, 2],
    what: "The difference between a chat, an agent and a bot, and why AI needs a computer to do real work. Then you write down one boring job you want AI to do. The apps will change, so we teach the ideas that last.",
    tools: ["chatgpt", "claude", "gemini"],
  },
  {
    time: "10:30",
    title: "Your agent",
    minutes: 60,
    rungs: [3],
    what: "Open T3 Code, sign in to your AI, and give your agent its first real jobs on your own computer. See what will change and what won't. Keep your work apart with projects and threads, and give the agent your own rules. Then learn how a website works and plan yours.",
    tools: ["t3code", "chatgpt", "claude", "gemini"],
  },
  {
    time: "11:30",
    title: "Build",
    minutes: 70,
    rungs: [4],
    what: "Your agent writes your website and publishes it on Cloudflare at a free address. You learn the right words to say what you like and don't like, so you can improve it.",
    tools: ["cloudflare"],
  },
  {
    time: "12:40",
    title: "Dhuhr",
    minutes: 20,
    rungs: [],
    what: "Prayer and snacks.",
    tools: [],
  },
  {
    time: "1:00",
    title: "What's next",
    minutes: 30,
    rungs: [5],
    what: "Show AI your real life, and save a job as a skill so you can use it again. You go home with one job of your own to do. Then we talk about where AI is going, what should stay with us, how to use it to benefit everyone, and your questions.",
    tools: [],
  },
];

export const faq = [
  {
    q: "What do I need to bring?",
    a: "A Windows or Mac laptop and its charger. Chromebooks and iPads can't run the tools. Bring your phone too.",
  },
  {
    q: "Is there food?",
    a: "Yes. Everyone gets a free halal lunch at 1:30 PM, after the workshop. The menu isn't final yet. Tell us about food allergies in the short questions after you sign up.",
  },
  {
    q: "I've never used AI. Is this for me?",
    a: "Yes. It's for people who only use AI in the browser, or don't use it yet. We start from the basics, and helpers walk the room during the hands-on parts.",
  },
  {
    q: "Do I need to pay for ChatGPT, Claude or Google AI?",
    a: "Yes, for one month, about $20. A free plan is fine for small jobs, but it will likely run out before your website is built, changed and online. Already pay for one? Use it. You can cancel after the workshop.",
  },
  {
    q: "What if I get stuck at home?",
    a: "You get one free check-in call, up to 30 minutes, by February 13. We look at your job together and give you ideas for the next step.",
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
    a: "Only the organizer sees them, to plan the course. We use Google Calendar to send your invitation, and other guests can't see you on it. Names, emails and phone numbers are deleted 60 days after the event.",
  },
];

// Prices read on the vendors' own pages on 2026-12-22; check them again before the event.
export const aiPlans: {
  logo: LogoName;
  name: string;
  price: string;
  body: string;
  href: string;
}[] = [
  {
    logo: "chatgpt",
    name: "ChatGPT Plus",
    price: "$20 a month",
    body: "Runs Codex, OpenAI's agent.",
    href: "https://chatgpt.com/pricing",
  },
  {
    logo: "claude",
    name: "Claude Pro",
    price: "$20 a month",
    body: "Runs Claude Code, Anthropic's agent. You must be 18 or older and have a mobile number.",
    href: "https://claude.com/pricing",
  },
  {
    logo: "gemini",
    name: "Google AI Pro",
    price: "$19.99 a month",
    body: "Runs Antigravity, Google's agent. Pay from the start: the free trial has lower limits.",
    href: "https://one.google.com/about/google-ai-plans/",
  },
];

// Real things made with AI agents. Images are in src/assets/examples/<image>.png.
export const examples: {
  kind: string;
  rung: number;
  body: string;
  items: {
    image: string;
    alt: string;
    title: string;
    body: string;
    href?: string;
  }[];
}[] = [
  {
    kind: "Everyday work",
    rung: 2,
    body: "No code. You can start this the same week.",
    items: [
      {
        image: "lut-video",
        alt: "Video thumbnail: “AI built my LUTs”, beside a camera screen.",
        title: "A video, edited by talking",
        body: "Filmed on a phone. An agent did the editing, captions and graphics.",
        href: "https://youtu.be/Xmz7OWO1lRw",
      },
      {
        image: "group-helper",
        alt: "An illustration of a daily check: two posts, each with buttons to act or keep.",
        title: "A helper for a Facebook group",
        body: "Reads new posts every day and asks before it removes anything.",
      },
      {
        image: "flyers",
        alt: "Two flyers for this workshop, one navy and one teal.",
        title: "Flyers and pamphlets",
        body: "Watch how an agent designed one that's ready to print.",
        href: "https://youtu.be/lGROb3cuoWk",
      },
    ],
  },
  {
    kind: "Websites",
    rung: 4,
    body: "You make a simple one at the workshop.",
    items: [
      {
        image: "this-page",
        alt: "The top of this page, with the date, the place and a button to reserve a seat.",
        title: "The page you're reading",
        body: "The form, the payment, the seat count and the confirmation email.",
      },
      {
        image: "studio",
        alt: "A form for prayer times beside a round green picture that shows them.",
        title: "Masjid Profile Studio",
        body: "Type your prayer times and get a picture for your WhatsApp group.",
        href: "https://studio.ourjamaah.org",
      },
      {
        image: "masjids",
        alt: "A table of masjids with their iqama times.",
        title: "Tampa Bay Masjids",
        body: "Local iqama times in one place. Agents help keep the times up to date.",
        href: "https://masjids.ourjamaah.org",
      },
    ],
  },
  {
    kind: "Software",
    rung: 5,
    body: "Each one started as a problem. These took a lot more learning.",
    items: [
      {
        image: "cleanslate",
        alt: "Three podcast tracks, with the quiet parts of each one turned down.",
        title: "CleanSlate",
        body: "Turns down the other voices in each podcast microphone. Watch the demo.",
        href: "https://youtu.be/OFSipS6v0w4",
      },
      {
        image: "lut-builder",
        alt: "A colour editor beside a photo shown in normal and false colour.",
        title: "LUT Builder",
        body: "Shows video makers which parts of a shot are too bright or too dark.",
        href: "https://today20092.github.io/lut_builder/",
      },
      {
        image: "waft",
        alt: "Three phone screens: choosing files, accepting files and sending them.",
        title: "Waft",
        body: "Sends big files between phones and computers, with no account.",
        href: "https://usewaft.app",
      },
    ],
  },
];
