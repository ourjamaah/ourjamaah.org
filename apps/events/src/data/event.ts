// The one event this site sells. Edit the details here; pages and the Worker read them.
export const event = {
  title: "Put AI to Work",
  tagline:
    "AI for real life: a hands-on workshop. Bring your laptop, leave with your own AI assistant set up.",
  // Venue booking is pending: confirm date and place before opening registration.
  date: "Saturday, January 30, 2027",
  time: "10:00 AM to 1:30 PM (doors and setup help from 9:30)",
  place: "Bayaan Academy, Temple Terrace",
  price: "$15",
  seats: 20,
  audience: "Brothers and sisters welcome, with separate seating.",
};

export const outcomes = [
  {
    kind: "agent",
    title: "Your own AI agent, installed",
    body: "T3 Code with Codex (free) or Claude.",
  },
  {
    kind: "site",
    title: "Your own website, live online",
    body: "Built by your agent, published free.",
  },
  {
    kind: "schedule",
    title: "One real task, automated",
    body: "Emails, messages, posts or reports.",
  },
] as const;

export const ladder = [
  {
    rung: "Chat",
    body: "ChatGPT or Claude on the website. Where most people are.",
  },
  {
    rung: "Make things in chat",
    body: "Artifacts and Canvas build a page or tool for you, but it lives in their app.",
  },
  {
    rung: "An agent on your computer",
    body: "It works with your real files and apps, and installs what it needs.",
  },
  {
    rung: "Put it online yourself",
    body: "Git, GitHub and Cloudflare: your own site at your own address.",
  },
  {
    rung: "Let it run without you",
    body: "Browser automation, schedules, email and messages.",
  },
];

// minutes sets each block's width in the timeline.
export const schedule = [
  {
    time: "9:30",
    short: "Setup",
    minutes: 30,
    what: "Setup help: Wi-Fi, logins and installs",
  },
  {
    time: "10:00",
    short: "Foundations",
    minutes: 40,
    what: "Foundations: the tools, good prompts and the words",
  },
  {
    time: "10:40",
    short: "Your agent",
    minutes: 60,
    what: "Your own AI agent: T3 Code with Codex or Claude",
  },
  {
    time: "11:40",
    short: "Build",
    minutes: 55,
    what: "Build: your website, live online, and a schedule",
  },
  { time: "12:35", short: "Dhuhr", minutes: 20, what: "Dhuhr and snacks" },
  {
    time: "12:55",
    short: "What's next",
    minutes: 35,
    what: "Where this is going: live demos, the risks, questions",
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
