// Tool logos in src/assets/logos/<name>.svg, with the name used as alt text.
export const logos = {
  chatgpt: "ChatGPT",
  claude: "Claude",
  gemini: "Gemini",
  t3code: "T3 Code",
  github: "GitHub",
  cloudflare: "Cloudflare",
  windows: "Windows",
  apple: "Mac",
  gmail: "Gmail",
  whatsapp: "WhatsApp",
} as const;

export type LogoName = keyof typeof logos;
