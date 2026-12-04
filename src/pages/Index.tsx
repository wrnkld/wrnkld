import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ArrowRight, Plus, Minus } from "lucide-react";
import { books } from "@/data/books";
import { records } from "@/data/records";
import { experience } from "@/data/experience";
import { ToolsBody } from "@/content/words/ToolsBody";
import { VibesBody } from "@/content/words/VibesBody";
import { SleevesBody } from "@/content/words/SleevesBody";
import { ClaudeBody } from "@/content/words/ClaudeBody";
import { Row } from "@/components/Row";
import { HoverPreview } from "@/components/HoverPreview";
import monteCarloScreen from "@/assets/montecarlo/mcd-writes.png";
import taniumScreen from "@/assets/tanium/tanium-asset-vendor.png";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";


/* ---------- shared bits ---------- */

function Band({
  kicker,
  headline,
  headlineSize,
  date,
  children,
}: {
  kicker: string;
  headline: string;
  headlineSize?: string;
  date?: string;
  children?: React.ReactNode;
}) {
  const isIntro = kicker === "01 — Hello";
  return (
    <section>
      <div className="max-w-6xl mx-auto px-6">
        <div className="px-5 sm:px-10 home-section-gap home-heading-gap flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <h2 className={`${isIntro ? `heading-title heading-intro ${headlineSize ?? ""}` : "heading-section"} max-w-3xl`}>
            {headline}
          </h2>
          {date && <span className="ml-auto text-right font-body text-base text-muted-foreground tabular-nums">{date}</span>}
        </div>
        {children && <div className="px-5 sm:px-10">{children}</div>}
      </div>
    </section>
  );
}

/* One project per row on the Experience column grid; screenshots appear as floating previews. */
function ProjectRow({
  title,
  blurb,
  to,
  href,
  image,
}: {
  title: string;
  blurb: string;
  to?: string;
  href?: string;
  image?: string;
}) {
  const cls =
    "link-motion group block border-b border-border/70 px-5 sm:px-10 py-4 text-base transition-colors duration-200 surface-tint-hover focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring";
  const inner = (
    <div className="home-grid">
      <span className="company-name text-foreground">{title}</span>
      <span className="text-muted-foreground">{blurb}</span>
      <span className="inline-flex items-center gap-1 text-link group-hover:text-link-hover transition-colors duration-200">
        {href ? <>Visit <ArrowUpRight className="link-arrow link-arrow-external h-4 w-4" /></> : <>Case study <ArrowRight className="link-arrow link-arrow-forward h-4 w-4" /></>}
      </span>
    </div>
  );
  return (
    <HoverPreview image={image}>
      {to ? <Link to={to} className={cls}>{inner}</Link> : <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>}
    </HoverPreview>
  );
}

/* ---------- data ---------- */

/* The two case studies shown as editorial features on the home page. */
const FEATURED = [
  {
    company: "Monte Carlo AI",
    to: "/work/montecarlo",
    image: monteCarloScreen,
    imageAlt: "Monte Carlo write queries dashboard with credit usage and performance trends",
    blurb: "Agent trust platform. Founding designer, now Head of Design.",
  },
  {
    company: "Tanium",
    to: "/work/tanium",
    image: taniumScreen,
    imageAlt: "Tanium Asset Adobe software inventory with installation counts and usage charts",
    blurb:
      "Enterprise cybersecurity. Senior IC across five products.",
  },
];

const WORDS = [
  { title: "Pt 1 → Tools", note: "TMI", date: "Jan 2026", Body: ToolsBody },
  { title: "Pt 2 → Vibes", note: "Prompts v boxes", date: "Jan 2026", Body: VibesBody },
  { title: "Pt 3 → Sleeves", note: "I built an app", date: "Jan 2026", Body: SleevesBody },
  { title: "Pt 4 → Claude", note: "Working with agents", date: "Jan 2026", Body: ClaudeBody },
];

/* ---------- page ---------- */

export default function Index() {
  const recentBooks = [...books].sort((a, b) => b.id - a.id).slice(0, 3);
  const recentRecords = [...records].sort((a, b) => b.id - a.id).slice(0, 3);

  return (
    <div className="homepage relative z-10 min-h-screen text-foreground">
      {/* header */}
      <div className="pt-16 sm:pt-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="px-5 sm:px-10 py-4">
            <span className="heading-title">Matthew Stevens</span>
          </div>
        </div>
      </div>

      <Band
        kicker="01 — Hello"
        headline="Product design leader for complex software. I lead teams, stay hands-on, and work directly with customers to turn difficult problems into simple, elegant products."
      />

      <Band kicker="Selected work" headline="Selected work">
        <div className="-mx-5 sm:-mx-10 border-t border-border/70">
          {FEATURED.map((f) => (
            <ProjectRow key={f.company} title={f.company} blurb={f.blurb} to={f.to} image={f.image} />
          ))}
        </div>
      </Band>

      <Band
        kicker="02 — Independent projects"
        headline="Things I've built"
      >
        <div className="-mx-5 sm:-mx-10 border-t border-border/70">
          <ProjectRow
            title="StudyDrop"
            blurb="Surveys, card sorting, and usability testing."
            href="https://studydrop.app"
          />
          <ProjectRow
            title="Sleeves"
            blurb="Track records, make lists, and follow friends."
            href="https://sleeves.app"
          />
        </div>
      </Band>

      <Band kicker="03 — Experience" headline="Experience">
        <div className="-mx-5 sm:-mx-10 border-t border-border/70">
          {experience.slice(0, 3).map((j) => (
            <Row key={j.company} className="sm:px-10 home-grid">
              <span className="company-name text-foreground">{j.company}</span>
              <span className="text-muted-foreground">{j.role}</span>
              <span className="text-muted-foreground tabular-nums">{j.years}</span>
            </Row>
          ))}
        </div>
        <div className="home-link-gap">
          <Link
            to="/about/experience"
            className="link-motion inline-flex items-center gap-1 text-base text-link hover:text-link-hover transition-colors duration-200"
          >
            Full experience <ArrowRight className="link-arrow link-arrow-forward h-4 w-4" />
          </Link>
        </div>
      </Band>

      <Band kicker="04 — Books" headline="Books I've read">
          <ListColumn
            to="/about/books"
            linkLabel="All books"
            rows={recentBooks.map((b) => ({ id: b.id, primary: b.author, secondary: b.title, meta: b.year }))}
          />
      </Band>
      <Band kicker="04 — Records" headline="Records I like">
          <ListColumn
            to="/about/records"
            linkLabel="All records"
            rows={recentRecords.map((r) => ({ id: r.id, primary: r.artist, secondary: r.album, meta: r.year }))}
          />
      </Band>

      <Band kicker="05 — Words from January 2026" headline="Design and AI" date="January 2026">
        <div className="-mx-5 sm:-mx-10 border-t border-border/70">
          {WORDS.map((w) => (
            <WordRow key={w.title} {...w} />
          ))}
        </div>
      </Band>

      <div className="max-w-6xl mx-auto px-6">
        <div className="px-5 sm:px-10 home-section-gap pb-16 sm:pb-24 flex items-baseline justify-between gap-4">
          <a
            href="mailto:hello@wrnkld.tv"
            className="heading-project text-link hover:text-link-hover transition-colors duration-200"
          >
            hello@wrnkld.tv
          </a>
        </div>
      </div>
    </div>
  );
}

function ListColumn({
  to,
  linkLabel,
  rows,
}: {
  to: string;
  linkLabel: string;
  rows: { id: number; primary: string; secondary: string; meta: number }[];
}) {
  return (
    <div>
      <ul className="sm:hidden -mx-5 border-y border-border/70">
        {rows.map((row) => (
          <li key={row.id} className="px-5 py-3 border-b border-border/70 last:border-b-0">
            <div className="text-foreground">{row.secondary}</div>
            <div className="text-muted-foreground">{row.primary}</div>
          </li>
        ))}
      </ul>
      <div className="hidden sm:block -mx-10 border-y border-border/70 overflow-hidden table-gutter">
        <Table className="table-fixed">
          <colgroup>
            <col className="home-list-col-1" />
            <col className="home-list-col-2" />
            <col className="home-list-col-3" />
          </colgroup>
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.id}
                className="border-b border-border/70 transition-colors surface-tint-hover"
              >
                <TableCell className="text-muted-foreground sm:pr-0">{row.primary}</TableCell>
                <TableCell className="text-foreground sm:pl-0 sm:pr-8">{row.secondary}</TableCell>
                <TableCell className="text-muted-foreground tabular-nums text-right hidden sm:table-cell sm:pl-0">{row.meta}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="home-link-gap">
        <Link
          to={to}
          className="link-motion inline-flex items-center gap-1 text-base text-link hover:text-link-hover transition-colors duration-200"
        >
          {linkLabel} <ArrowRight className="link-arrow link-arrow-forward h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

function WordRow({
  title,
  Body,
}: {
  title: string;
  note: string;
  date: string;
  Body: () => React.ReactElement;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border/70">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left px-5 sm:px-10 py-4 text-base flex items-baseline justify-between gap-4 transition-colors surface-tint-hover"
      >
        <span className="text-foreground">{title}</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "minus" : "plus"}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.15 }}
          >
            {open ? <Minus className="h-4 w-4 shrink-0" /> : <Plus className="h-4 w-4 shrink-0" />}
          </motion.span>
        </AnimatePresence>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            style={{ overflow: "hidden" }}
          >
            <div className="px-5 sm:px-10 pb-10 pt-2">
              <Body />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
