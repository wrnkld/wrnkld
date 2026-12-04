import { ToolsBody } from "./ToolsBody";
import { VibesBody } from "./VibesBody";
import { SleevesBody } from "./SleevesBody";
import { ClaudeBody } from "./ClaudeBody";

export const WORDS = [
  { slug: "tools", title: "Design and AI Pt 1 → Tools", date: "Jan 2026", Body: ToolsBody },
  { slug: "vibes", title: "Design and AI Pt 2 → Vibes", date: "Jan 2026", Body: VibesBody },
  { slug: "sleeves", title: "Design and AI Pt 3 → Sleeves", date: "Jan 2026", Body: SleevesBody },
  { slug: "claude", title: "Design and AI Pt 4 → Claude", date: "Jan 2026", Body: ClaudeBody },
];

/** Old LinkedIn-era /designai/* slugs mapped to current essay slugs. */
export const OLD_SLUGS: Record<string, string> = {
  tools: "tools", tmi: "tools", vibes: "vibes", sleeves: "sleeves", realreal: "sleeves", claude: "claude",
};
