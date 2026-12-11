import { ToolsBody } from "./ToolsBody";
import { VibesBody } from "./VibesBody";
import { SleevesBody } from "./SleevesBody";
import { ClaudeBody } from "./ClaudeBody";
import { BrightblackBody } from "./BrightblackBody";
import { SlackerBody } from "./SlackerBody";
import { FourShortStoriesBody } from "./FourShortStoriesBody";

/* Newest first: the homepage lists these most recent part on top. */
export const WORDS = [
  { slug: "four-short-stories", title: "Four Short Stories", date: "Dec 2026", Body: FourShortStoriesBody },
  { slug: "brightblack", title: "Brightblack Morning Light", date: "Dec 2026", Body: BrightblackBody },
  { slug: "slacker", title: "Slacker", date: "Oct 2026", Body: SlackerBody },
  { slug: "claude", title: "Design & AI Pt 4 → Claude", date: "Mar 2026", Body: ClaudeBody },
  { slug: "sleeves", title: "Design & AI Pt 3 → Sleeves", date: "Jan 2026", Body: SleevesBody },
  { slug: "vibes", title: "Design & AI Pt 2 → Vibes", date: "Jan 2026", Body: VibesBody },
  { slug: "tools", title: "Design & AI Pt 1 → Tools", date: "Jan 2026", Body: ToolsBody },
];

/** Old LinkedIn-era /designai/* slugs mapped to current essay slugs. */
export const OLD_SLUGS: Record<string, string> = {
  tools: "tools", vibes: "vibes", sleeves: "sleeves",
};
