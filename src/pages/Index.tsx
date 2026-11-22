import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ArrowRight, Plus, Minus } from "lucide-react";
import { books } from "@/data/books";
import { records } from "@/data/records";
import { experience } from "@/data/experience";
import { ToolsBody } from "@/content/words/ToolsBody";
import { VibesBody } from "@/content/words/VibesBody";
import { SleevesBody } from "@/content/words/SleevesBody";
import { ClaudeBody } from "@/content/words/ClaudeBody";
import { Row } from "@/components/Row";
import monteCarloWritesScreen from "@/assets/montecarlo/mcd-writes.png";
import monteCarloWriteScreen from "@/assets/montecarlo/mcd-write.png";
import monteCarloIntegrationsScreen from "@/assets/montecarlo/mcd-addint.png";
import taniumAssetScreen from "@/assets/tanium/tanium-asset-vendor.png";
import taniumAssuranceScreen from "@/assets/tanium/tanium-assurance-findings.png";
import taniumDiscoverScreen from "@/assets/tanium/tanium-discover-interfaces.png";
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
        <div className="px-5 md:px-10 pt-12 pb-6 md:pb-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <h2 className={`${isIntro ? `text-[1.640625rem] ${headlineSize ?? ""} font-medium leading-snug md:leading-relaxed tracking-tight text-foreground` : "text-2xl font-medium leading-snug tracking-tight text-foreground"} max-w-3xl`}>
            {headline}
          </h2>
          {date && <span className="ml-auto text-right font-body text-base text-muted-foreground tabular-nums">{date}</span>}
        </div>
        {children && <div className="px-5 md:px-10 pb-6 md:pb-8">{children}</div>}
      </div>
    </section>
  );
}

function Callout({
  title,
  blurb,
  media,
  to,
  href,
}: {
  title: string;
  blurb: string;
  media?: string;
  to?: string;
  href?: string;
}) {
  const isExternal = Boolean(href);
  const inner = (
    <div className="group flex flex-col gap-4 h-full">
      {media && (
        <div className="aspect-[4/3] overflow-hidden border border-border/40 bg-muted/30">
          <img src={media} alt="" loading="lazy" className="w-full h-full object-cover object-left-top" />
        </div>
      )}
      <div>
        <h3 className="text-lg font-medium tracking-tight">
          {title}
        </h3>
        <p className="font-body text-base leading-relaxed text-muted-foreground mt-1 max-w-md">{blurb}</p>
        {isExternal ? (
          <p className="mt-4 inline-flex items-center gap-1 text-base text-link group-hover:text-link-hover transition-colors">
            Visit <ArrowUpRight className="link-arrow link-arrow-external h-4 w-4" />
          </p>
        ) : (
          <p className="mt-4 inline-flex items-center gap-1 text-base text-link group-hover:text-link-hover transition-colors">
            Case study <ArrowRight className="link-arrow link-arrow-forward h-4 w-4" />
          </p>
        )}
      </div>
    </div>
  );
  const linkClasses =
    "link-motion block p-5 md:p-10 surface-tint-hover transition-colors duration-200";
  if (to) return (
    <Link to={to} className={linkClasses}>
      {inner}
    </Link>
  );
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClasses}>
      {inner}
    </a>
  );
}

/* Paired, unboxed case-study features reuse the product screens from each study. */
function FeaturedProject({
  title,
  blurb,
  to,
  images,
}: {
  title: string;
  blurb: string;
  to: string;
  images: { src: string; alt: string }[];
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduceMotion = useReducedMotion();
  const paused = hovered || focused;

  useEffect(() => {
    if (paused || reduceMotion || images.length < 2) return;
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % images.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, [images.length, paused, reduceMotion]);

  return (
    <Link
      to={to}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className="link-motion group block min-w-0 p-5 md:p-10 transition-colors duration-200 surface-tint-hover focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring"
    >
      <div className="relative aspect-[8/5] overflow-hidden rounded-none border border-border/40">
        {images.map((image, index) => (
          <motion.img
            key={image.src}
            src={image.src}
            alt={index === activeImage ? image.alt : ""}
            aria-hidden={index !== activeImage}
            loading={index === 0 ? "eager" : "lazy"}
            initial={false}
            animate={{ opacity: index === activeImage ? 1 : 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.8, ease: "easeInOut" }}
            className="absolute inset-0 h-full w-full object-contain"
          />
        ))}
      </div>
      <h3 className="mt-5 text-lg font-medium tracking-tight text-foreground">
        {title}
      </h3>
      <p className="mt-2 font-body text-base leading-relaxed text-muted-foreground">
        {blurb}
      </p>
      <p className="mt-4 inline-flex items-center gap-1 text-base text-link group-hover:text-link-hover transition-colors duration-200">
        View case study <ArrowRight className="link-arrow link-arrow-forward h-4 w-4" />
      </p>
    </Link>
  );
}

/* ---------- data ---------- */

/* The two case studies shown as editorial features on the home page. */
const FEATURED = [
  {
    company: "Monte Carlo AI",
    to: "/work/montecarlo",
    images: [
      {
        src: monteCarloWritesScreen,
        alt: "Monte Carlo write queries dashboard with credit usage and performance trends",
      },
      {
        src: monteCarloWriteScreen,
        alt: "Monte Carlo query detail with an observability agent explaining performance",
      },
      {
        src: monteCarloIntegrationsScreen,
        alt: "Monte Carlo integration catalog with data warehouse and orchestration connections",
      },
    ],
    blurb: "Agent trust platform. Founding designer, now Head of Design.",
  },
  {
    company: "Tanium",
    to: "/work/tanium",
    images: [
      {
        src: taniumAssetScreen,
        alt: "Tanium Asset Adobe software inventory with installation counts and usage charts",
      },
      {
        src: taniumAssuranceScreen,
        alt: "Tanium Assurance findings with MITRE ATT&CK coverage and priority issues",
      },
      {
        src: taniumDiscoverScreen,
        alt: "Tanium Discover interfaces with endpoint investigation results",
      },
    ],
    blurb:
      "Unified endpoint management and cybersecurity platform. Senior IC across five products.",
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
      <div className="pt-16 md:pt-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="px-5 md:px-10 py-4">
            <span className="text-lg font-medium tracking-tight">Matthew Stevens</span>
          </div>
        </div>
      </div>

      <Band
        kicker="01 — Hello"
        headline="Product design leader for complex software. I lead teams, stay hands-on, and work directly with customers to turn difficult problems into simple, elegant products."
      >
        <div className="-mx-5 md:-mx-10 grid grid-cols-1 md:grid-cols-2 gap-0">
          {FEATURED.map((f) => (
            <FeaturedProject key={f.company} title={f.company} blurb={f.blurb} to={f.to} images={f.images} />
          ))}
        </div>

      </Band>

      <Band
        kicker="02 — Independent projects"
        headline="Independent projects"
      >
        <div className="-mx-5 md:-mx-10 grid grid-cols-1 md:grid-cols-2 gap-0">
          <Callout
            title="StudyDrop"
            blurb="UX research without the friction. Surveys, card sorting, tree testing, and first-click testing."
            href="https://studydrop.app"
          />
          <Callout
            title="Sleeves"
            blurb="Track albums, make lists, and follow friends. Built with React, Supabase, and Vercel."
            href="https://sleeves.app"
          />
        </div>
      </Band>

      <Band kicker="03 — Experience" headline="Experience">
        <div className="-mx-5 md:-mx-10 border-t border-border/70">
          {experience.slice(0, 3).map((j) => (
            <Row key={j.company} className="md:px-10 flex flex-col gap-1 md:grid md:grid-cols-3 md:gap-8">
              <span className="font-medium text-foreground">{j.company}</span>
              <span className="text-muted-foreground">{j.role}</span>
              <span className="text-muted-foreground tabular-nums md:text-right">{j.years}</span>
            </Row>
          ))}
        </div>
        <div className="pt-4">
          <Link
            to="/about/experience"
            className="link-motion inline-flex items-center gap-1 text-base text-link hover:text-link-hover transition-colors duration-200"
          >
            Full experience <ArrowRight className="link-arrow link-arrow-forward h-4 w-4" />
          </Link>
        </div>
      </Band>

      <Band kicker="04 — Lists" headline="Lists">
        <div className="space-y-12">
          <ListColumn
            heading="Books"
            to="/about/books"
            linkLabel="All books"
            rows={recentBooks.map((b) => ({ id: b.id, primary: b.author, secondary: b.title, meta: b.year }))}
          />
          <ListColumn
            heading="Records"
            to="/about/records"
            linkLabel="All records"
            rows={recentRecords.map((r) => ({ id: r.id, primary: r.artist, secondary: r.album, meta: r.year }))}
          />
        </div>
      </Band>

      <Band kicker="05 — Words from January 2026" headline="Design and AI" date="January 2026">
        <div className="-mx-5 md:-mx-10 border-t border-border/70">
          {WORDS.map((w) => (
            <WordRow key={w.title} {...w} />
          ))}
        </div>
      </Band>

      <div className="max-w-6xl mx-auto px-6">
        <div className="px-5 md:px-10 pt-12 pb-16 md:pb-24 flex items-baseline justify-between gap-4">
          <a
            href="mailto:hello@wrnkld.tv"
            className="text-lg font-medium tracking-tight text-link hover:text-link-hover transition-colors duration-200"
          >
            hello@wrnkld.tv
          </a>
        </div>
      </div>
    </div>
  );
}

function ListColumn({
  heading,
  to,
  linkLabel,
  rows,
}: {
  heading: string;
  to: string;
  linkLabel: string;
  rows: { id: number; primary: string; secondary: string; meta: number }[];
}) {
  return (
    <div>
      <h3 className="text-lg font-medium text-foreground mb-4">{heading}</h3>
      <div className="-mx-5 md:-mx-10 border-y border-border/70 overflow-hidden table-gutter">
        <Table className="table-fixed">
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.id}
                className="border-b border-border/70 transition-colors surface-tint-hover"
              >
                <TableCell className="text-muted-foreground">{row.primary}</TableCell>
                <TableCell className="text-foreground">{row.secondary}</TableCell>
                <TableCell className="text-muted-foreground tabular-nums text-right hidden md:table-cell">{row.meta}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="pt-4">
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
        className="w-full text-left px-5 md:px-10 py-4 text-base flex items-baseline justify-between gap-4 transition-colors surface-tint-hover"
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
            <div className="px-5 md:px-10 pb-10 pt-2">
              <Body />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
