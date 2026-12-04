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
/* Rows bleed 1rem past the reading column so the hover tint frames the text. */
const rowClass =
  "-mx-4 px-4 py-4 text-base border-b border-border/70 transition-colors duration-200 surface-tint-hover";

function Section({ title, aside, children }: { title: string; aside?: string; children: React.ReactNode }) {
  return (
    <section className="pt-16 md:pt-20">
      <div className="pb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h2 className="text-[1.40625rem] font-medium leading-snug tracking-tight text-foreground">{title}</h2>
        {aside && <span className="ml-auto font-body text-base text-muted-foreground tabular-nums">{aside}</span>}
      </div>
      {children}
    </section>
  );
}

/* ---------- data ---------- */

/* Case studies attach to their experience row; the screen previews on hover. */
const CASE_STUDIES: Record<string, { to: string; image: string }> = {
  "Monte Carlo AI": { to: "/work/montecarlo", image: monteCarloScreen },
  Tanium: { to: "/work/tanium", image: taniumScreen },
};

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
      <div className="reading pt-16 md:pt-24 pb-16 md:pb-24">
        <p className="text-lg font-medium tracking-tight">Matthew Stevens</p>
        <p className="mt-4 font-body text-[1.0546875rem] leading-relaxed text-foreground">
          I'm Head of Design at Monte Carlo, where I joined as the founding designer. I've spent twenty years designing
          complex software, from security and analytics to automation and data, and I still do the work myself: leading
          the team, staying hands-on, and talking to the customers who use what we make.
        </p>

        <Section title="Work">
          <div className="border-t border-border/70">
            {experience.slice(0, 3).map((j) => {
              const cs = CASE_STUDIES[j.company];
              const content = (
                <>
                  <span className="font-medium text-foreground">{j.company}</span>
                  <span className="text-muted-foreground">{j.role}</span>
                  <span className="text-muted-foreground tabular-nums md:text-right">
                    {cs ? (
                      <span className="text-link group-hover:text-link-hover inline-flex items-center gap-1 transition-colors duration-200">
                        Case study <ArrowRight className="link-arrow link-arrow-forward h-4 w-4" />
                      </span>
                    ) : (
                      j.years
                    )}
                  </span>
                </>
              );
              const grid = `${rowClass} flex flex-col gap-1 md:grid md:grid-cols-[1fr_1.4fr_auto] md:gap-6`;
              return cs ? (
                <Link
                  key={j.company}
                  to={cs.to}
                  className={`${grid} link-motion group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring`}
                  onMouseMove={(e) => setPreview({ src: cs.image, x: e.clientX, y: e.clientY })}
                  onMouseLeave={() => setPreview(null)}
                >
                  {content}
                </Link>
              ) : (
                <div key={j.company} className={grid}>{content}</div>
              );
            })}
          </div>
          <div className="pt-4">
            <Link to="/about/experience" className={linkClass}>
              Full experience <ArrowRight className="link-arrow link-arrow-forward h-4 w-4" />
            </Link>
          </div>
        </Section>

        <Section title="Independent projects">
          <div className="border-t border-border/70">
            {PROJECTS.map((p) => (
              <a key={p.title} href={p.href} target="_blank" rel="noopener noreferrer" className={`${rowClass} link-motion group block`}>
                <span className="flex items-baseline justify-between gap-4">
                  <span className="font-medium text-foreground">{p.title}</span>
                  <span className="text-link group-hover:text-link-hover inline-flex items-center gap-1 transition-colors duration-200">
                    Visit <ArrowUpRight className="link-arrow link-arrow-external h-4 w-4" />
                  </span>
                </span>
                <span className="block mt-1 text-muted-foreground leading-relaxed">{p.blurb}</span>
              </a>
            ))}
          </div>
        </Section>

        <Section title="Lists">
          <div className="space-y-10">
            <ListColumn heading="Books" to="/about/books" linkLabel="All books"
              rows={recentBooks.map((b) => ({ id: b.id, primary: b.author, secondary: b.title, meta: b.year }))} />
            <ListColumn heading="Records" to="/about/records" linkLabel="All records"
              rows={recentRecords.map((r) => ({ id: r.id, primary: r.artist, secondary: r.album, meta: r.year }))} />
          </div>
        </Section>

        <Section title="Writing" aside="Design and AI, January 2026">
          <div className="border-t border-border/70">
            {articles.map((a) => (
              <Link key={a.slug} to={`/writing/${a.slug}`} className={`${rowClass} link-motion group flex items-baseline justify-between gap-4`}>
                <span className="text-foreground">{a.title}</span>
                <ArrowRight className="link-arrow link-arrow-forward h-4 w-4 shrink-0 text-link group-hover:text-link-hover transition-colors duration-200" />
              </Link>
            ))}
          </div>
        </Section>

        <div className="pt-16 md:pt-20">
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

function ListColumn({
  heading, to, linkLabel, rows,
}: {
  heading: string;
  to: string;
  linkLabel: string;
  rows: { id: number; primary: string; secondary: string; meta: number }[];
}) {
  return (
    <div>
      <h3 className="text-lg font-medium text-foreground mb-4">{heading}</h3>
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
      <div className="pt-4">
        <Link to={to} className={linkClass}>
          {linkLabel} <ArrowRight className="link-arrow link-arrow-forward h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
