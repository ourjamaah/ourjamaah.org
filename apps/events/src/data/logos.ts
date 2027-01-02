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
  panasonic: "Panasonic Lumix",
  syncthing: "Syncthing",
  cohere: "Cohere Transcribe 2 Nano",
  ffmpeg: "FFmpeg",
  hyperframes: "HyperFrames",
  threejs: "three.js",
  openstreetmap: "OpenStreetMap",
  resolve: "DaVinci Resolve Studio",
  tokyodawn: "TDR Kotelnikov",
  fabfilter: "FabFilter plugins",
  melda: "MWaveShaper",
  youtube: "YouTube",
  facebook: "Facebook",
  waft: "Waft",
} as const;

export type LogoName = keyof typeof logos;
