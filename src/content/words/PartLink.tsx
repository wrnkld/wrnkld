import { Link } from "react-router-dom";

/** Slugs of the Design & AI series by part number; kept here because the essay index imports the bodies. */
const PART_SLUGS: Record<number, string> = { 1: "tools", 2: "vibes", 3: "sleeves", 4: "claude" };

/** Inline "Pt N" cross-link to another essay in the series. */
export function PartLink({ part }: { part: number }) {
  return (
    <Link to={`/words/${PART_SLUGS[part]}`}>
      Pt {part}
    </Link>
  );
}
