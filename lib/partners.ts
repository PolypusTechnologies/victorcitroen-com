// "Built with" logo belts — real brand marks where Simple Icons has them,
// deliberate monogram / emoji tiles where it doesn't. Rendered monochrome
// (muted ink) and lit to brand colour on hover, to match the site's aesthetic.
import {
  siClaude, siGooglegemini, siElevenlabs, siHuggingface, siOllama,
  siGooglecloud, siDigitalocean, siVercel, siCloudflare, siSupabase, siBackblaze,
  siLinux, siDocker, siNvidia, siBlender, siFfmpeg, siPalantir, siPostgresql,
  siN8n, siPython, siTypescript, siNextdotjs, siReact, siNodedotjs, siShopify,
} from "simple-icons";

type SI = { path: string; hex: string };
export type Item = { name: string; path?: string; mono?: string; emoji?: string; hex: string };

const ic = (name: string, si: SI): Item => ({ name, path: si.path, hex: `#${si.hex}` });
const mo = (name: string, mono: string, hex: string): Item => ({ name, mono, hex });
const em = (name: string, emoji: string, hex: string): Item => ({ name, emoji, hex });

export type Belt = { label: string; reverse?: boolean; speed: number; items: Item[] };

export const belts: Belt[] = [
  {
    label: "AI · models",
    speed: 24,
    items: [
      ic("Claude", siClaude),
      mo("ChatGPT", "Ch", "#10A37F"),
      ic("Gemini", siGooglegemini),
      mo("Antigravity", "Ag", "#4285F4"),
      mo("Vertex AI", "Vx", "#4285F4"),
      ic("Hugging Face", siHuggingface),
      mo("Higgsfield", "Hf", "#7C3AED"),
      em("nano banana", "🍌", "#EAB308"),
      ic("ElevenLabs", siElevenlabs),
      mo("Whisper", "Wh", "#7C3AED"),
      ic("Ollama", siOllama),
    ],
  },
  {
    label: "Cloud · servers · VPS",
    speed: 30,
    reverse: true,
    items: [
      mo("AWS", "aws", "#FF9900"),
      ic("Google Cloud", siGooglecloud),
      ic("DigitalOcean", siDigitalocean),
      mo("RunPod", "RP", "#673AB7"),
      ic("Vercel", siVercel),
      ic("Cloudflare", siCloudflare),
      ic("Supabase", siSupabase),
      ic("Backblaze", siBackblaze),
      ic("Linux", siLinux),
      ic("Docker", siDocker),
    ],
  },
  {
    label: "3D · rendering · GPU",
    speed: 21,
    items: [
      mo("Higgsfield", "Hf", "#7C3AED"),
      mo("ComfyUI", "Cf", "#1F2937"),
      em("nano banana", "🍌", "#EAB308"),
      mo("RunPod GPU", "RP", "#673AB7"),
      ic("NVIDIA", siNvidia),
      mo("Seedance", "Sd", "#0EA5E9"),
      mo("Kling", "Kl", "#EC4899"),
      ic("Blender", siBlender),
      ic("FFmpeg", siFfmpeg),
    ],
  },
  {
    label: "Data · intelligence · flights",
    speed: 27,
    reverse: true,
    items: [
      ic("Palantir", siPalantir),
      em("Flight data", "✈", "#0EA5E9"),
      ic("PostgreSQL", siPostgresql),
      ic("n8n", siN8n),
      mo("Playwright", "Pw", "#2EAD33"),
      ic("Python", siPython),
      ic("TypeScript", siTypescript),
      ic("Next.js", siNextdotjs),
      ic("React", siReact),
      ic("Node.js", siNodedotjs),
      ic("Shopify", siShopify),
    ],
  },
];
