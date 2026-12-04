import { ToolsBody } from "@/content/words/ToolsBody";
import { VibesBody } from "@/content/words/VibesBody";
import { SleevesBody } from "@/content/words/SleevesBody";
import { ClaudeBody } from "@/content/words/ClaudeBody";

export interface Article {
  slug: string;
  title: string;
  date: string;
  Body: () => React.ReactElement;
}

/* The Design and AI series, in reading order. */
export const articles: Article[] = [
  { slug: "tools", title: "Pt 1 → Tools", date: "Jan 2026", Body: ToolsBody },
  { slug: "vibes", title: "Pt 2 → Vibes", date: "Jan 2026", Body: VibesBody },
  { slug: "sleeves", title: "Pt 3 → Sleeves", date: "Jan 2026", Body: SleevesBody },
  { slug: "claude", title: "Pt 4 → Claude", date: "Jan 2026", Body: ClaudeBody },
];
