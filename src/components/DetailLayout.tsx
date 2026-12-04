import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface DetailLayoutProps {
  title: string;
  /** Optional muted line under the title, e.g. an article date. */
  meta?: string;
  children: ReactNode;
}

/* Every inner page: header and prose sit in the reading column; children
   opt into the expanded width with .full-bleed. */
export function DetailLayout({ title, meta, children }: DetailLayoutProps) {
  return (
    <div className="detail-page relative z-10 min-h-screen text-foreground">
      <header className="px-6 pt-16 md:pt-24">
        <div className="reading">
          <Link
            to="/"
            aria-label="Back to home"
            className="link-motion inline-flex items-center gap-1 text-base text-link hover:text-link-hover transition-colors duration-200 mb-4"
          >
            <ArrowLeft className="link-arrow link-arrow-back h-4 w-4" />
            Back
          </Link>
          <h1 className="text-2xl md:text-[1.640625rem] font-medium leading-tight tracking-tight">{title}</h1>
          {meta && <p className="mt-2 text-base text-muted-foreground tabular-nums">{meta}</p>}
        </div>
      </header>

      <main className="px-6 pt-3 pb-16 md:pt-4 md:pb-24 animate-fade-in">
        <div className="reading space-y-6 md:space-y-8">{children}</div>
      </main>
    </div>
  );
}
