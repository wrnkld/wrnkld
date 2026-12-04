import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { books } from "@/data/books";
import { records } from "@/data/records";
import { experience } from "@/data/experience";
import { articles } from "@/data/writing";
import monteCarloScreen from "@/assets/montecarlo/mcd-writes.png";
import taniumScreen from "@/assets/tanium/tanium-asset-vendor.png";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

/* ---------- shared bits ---------- */

const linkClass =
  "link-motion inline-flex items-center gap-1 text-base text-link hover:text-link-hover transition-colors duration-200";
/* Untabular rows: no dividers, a hover tint that bleeds past the text. */
const itemClass = "link-motion group -mx-3 px-3 py-2 transition-colors duration-200 surface-tint-hover";

function Section({ label, aside, children }: { label: string; aside?: string; children: React.ReactNode }) {
  return (
    <section className="pt-12 md:pt-14">
      <div className="pb-3 flex flex-wrap items-baseline gap-x-4">
        <h2 className="text-base font-normal text-muted-foreground">{label}</h2>
        {aside && <span className="ml-auto text-base text-muted-foreground tabular-nums">{aside}</span>}
      </div>
      {children}
    </section>
  );
}

/* ---------- data ---------- */

const roleOf = (company: string) => experience.find((j) => j.company === company)?.role ?? "";

const SELECTED_WORK = [
  { company: "Monte Carlo AI", to: "/work/montecarlo", image: monteCarloScreen },
  { company: "Tanium", to: "/work/tanium", image: taniumScreen },
];

const PROJECTS = [
  {
    title: "StudyDrop",
    blurb: "UX research without the friction. Surveys, card sorting, tree testing, and first-click testing.",
    href: "https://studydrop.app",
  },
  {
    title: "Sleeves",
    blurb: "Track albums, make lists, and follow friends. Built with React, Supabase, and Vercel.",
    href: "https://sleeves.app",
  },
];

/* ---------- page ---------- */

export default function Index() {
  const recentBooks = [...books].sort((a, b) => b.id - a.id).slice(0, 3);
  const recentRecords = [...records].sort((a, b) => b.id - a.id).slice(0, 3);
  const [preview, setPreview] = useState<{ src: string; x: number; y: number } | null>(null);

  return (
    <div className="homepage relative z-10 min-h-screen text-foreground px-6">
      <div className="max-w-[40rem] mx-auto pt-16 md:pt-24 pb-16 md:pb-24">
        <p className="text-lg font-medium tracking-tight">Matthew Stevens</p>
        <p className="mt-4 font-body text-base leading-relaxed text-foreground">
          I'm Head of Design at Monte Carlo, where I joined as the founding designer. I've spent twenty years designing
          complex software, from security and analytics to automation and data, and I still do the work myself: leading
          the team, staying hands-on, and talking to the customers who use what we make.
        </p>

        <Section label="Selected work">
          <div>
            {SELECTED_WORK.map((w) => (
              <Link
                key={w.company}
                to={w.to}
                className={`${itemClass} flex items-baseline justify-between gap-4 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring`}
                onMouseMove={(e) => setPreview({ src: w.image, x: e.clientX, y: e.clientY })}
                onMouseLeave={() => setPreview(null)}
              >
                <span>
                  <span className="text-foreground">{w.company}</span>{" "}
                  <span className="text-muted-foreground">{roleOf(w.company)}</span>
                </span>
                <ArrowRight className="link-arrow link-arrow-forward h-4 w-4 shrink-0 text-link group-hover:text-link-hover transition-colors duration-200" />
              </Link>
            ))}
          </div>
        </Section>

        <Section label="Independent projects">
          <div>
            {PROJECTS.map((p) => (
              <a key={p.title} href={p.href} target="_blank" rel="noopener noreferrer" className={`${itemClass} block`}>
                <span className="inline-flex items-center gap-1 text-link group-hover:text-link-hover transition-colors duration-200">
                  {p.title} <ArrowUpRight className="link-arrow link-arrow-external h-4 w-4" />
                </span>
                <span className="block text-muted-foreground leading-relaxed">{p.blurb}</span>
              </a>
            ))}
          </div>
        </Section>

        <Section label="Experience">
          <div>
            {experience.slice(0, 3).map((j) => (
              <div key={j.company} className="py-2 flex flex-col md:flex-row md:items-baseline md:justify-between md:gap-4">
                <span>
                  <span className="text-foreground">{j.company}</span>{" "}
                  <span className="text-muted-foreground">{j.role}</span>
                </span>
                <span className="text-muted-foreground tabular-nums">{j.years}</span>
              </div>
            ))}
          </div>
          <div className="pt-2">
            <Link to="/about/experience" className={linkClass}>
              Full experience <ArrowRight className="link-arrow link-arrow-forward h-4 w-4" />
            </Link>
          </div>
        </Section>

        <Section label="Design and AI" aside="January 2026">
          <div>
            {articles.map((a) => (
              <Link key={a.slug} to={`/writing/${a.slug}`} className={`${itemClass} flex items-baseline justify-between gap-4`}>
                <span className="text-foreground">{a.title}</span>
                <ArrowRight className="link-arrow link-arrow-forward h-4 w-4 shrink-0 text-link group-hover:text-link-hover transition-colors duration-200" />
              </Link>
            ))}
          </div>
        </Section>

        <Section label="Books">
          <ListTable rows={recentBooks.map((b) => ({ id: b.id, primary: b.author, secondary: b.title, meta: b.year }))} />
          <div className="pt-3">
            <Link to="/about/books" className={linkClass}>
              All books <ArrowRight className="link-arrow link-arrow-forward h-4 w-4" />
            </Link>
          </div>
        </Section>

        <Section label="Records">
          <ListTable rows={recentRecords.map((r) => ({ id: r.id, primary: r.artist, secondary: r.album, meta: r.year }))} />
          <div className="pt-3">
            <Link to="/about/records" className={linkClass}>
              All records <ArrowRight className="link-arrow link-arrow-forward h-4 w-4" />
            </Link>
          </div>
        </Section>

        <div className="pt-12 md:pt-14">
          <a href="mailto:hello@wrnkld.tv" className="text-lg font-medium tracking-tight text-link hover:text-link-hover transition-colors duration-200">
            hello@wrnkld.tv
          </a>
        </div>
      </div>

      {/* Hover-only case-study preview; links work without it and it never shows on touch. */}
      <img
        src={preview?.src ?? monteCarloScreen}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none fixed z-20 hidden md:block w-[22rem] rounded-none border border-border/40 transition-opacity duration-200 ${
          preview ? "opacity-100" : "opacity-0"
        }`}
        style={{ left: (preview?.x ?? 0) + 24, top: (preview?.y ?? 0) + 24 }}
      />
    </div>
  );
}

/* Books and Records are genuinely tabular, so they keep their row dividers. */
function ListTable({ rows }: { rows: { id: number; primary: string; secondary: string; meta: number }[] }) {
  return (
    <div className="-mx-4 border-y border-border/70 overflow-hidden">
      <Table className="table-fixed">
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id} className="border-b border-border/70 transition-colors surface-tint-hover">
              <TableCell className="text-muted-foreground">{row.primary}</TableCell>
              <TableCell className="text-foreground">{row.secondary}</TableCell>
              <TableCell className="w-20 text-muted-foreground tabular-nums text-right hidden md:table-cell">{row.meta}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
