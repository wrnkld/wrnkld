import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface DetailLayoutProps {
  title: string;
  /** Optional muted line under the title, e.g. an article date. */
  meta?: string;
  /** Case studies and essays: narrow headings/prose, .full-bleed children keep the expanded width. */
  editorial?: boolean;
  children: ReactNode;
}

export function DetailLayout({ title, meta, editorial, children }: DetailLayoutProps) {
  return (
    <div className="detail-page relative z-10 min-h-screen text-foreground">
      <header className="pt-16 md:pt-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`px-5 md:px-10 ${editorial ? "editorial-head" : ""}`}>
            <Link
              to="/"
              aria-label="Back to home"
              className="link-motion inline-flex items-center gap-1 text-base text-link hover:text-link-hover transition-colors duration-200 mb-4"
            >
              <ArrowLeft className="link-arrow link-arrow-back h-4 w-4" />
              Back
            </Link>
            <h1 className="text-2xl md:text-[1.640625rem] font-medium leading-tight tracking-tight max-w-3xl">
              {title}
            </h1>
            {meta && <p className="mt-2 text-base text-muted-foreground tabular-nums">{meta}</p>}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-3 pb-10 md:pt-4 animate-fade-in">
        <div className={`px-5 md:px-10 space-y-6 md:space-y-8 ${editorial ? "editorial" : "[&>p]:max-w-3xl"}`}>{children}</div>
      </main>
    </div>
  );
}
