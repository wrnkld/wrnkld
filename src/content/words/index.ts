import { ToolsBody } from "./ToolsBody";
import { VibesBody } from "./VibesBody";
import { SleevesBody } from "./SleevesBody";
import { ClaudeBody } from "./ClaudeBody";

/* Newest first: the homepage lists these most recent part on top. */
export const WORDS = [
  { slug: "claude", title: "Design and AI Pt 4 → Claude", date: "Jan 2026", Body: ClaudeBody },
  { slug: "sleeves", title: "Design and AI Pt 3 → Sleeves", date: "Jan 2026", Body: SleevesBody },
  { slug: "vibes", title: "Design and AI Pt 2 → Vibes", date: "Jan 2026", Body: VibesBody },
  { slug: "tools", title: "Design and AI Pt 1 → Tools", date: "Jan 2026", Body: ToolsBody },
];

/** Old LinkedIn-era /designai/* slugs mapped to current essay slugs. */
export const OLD_SLUGS: Record<string, string> = {
  tools: "tools", vibes: "vibes", sleeves: "sleeves",
};
