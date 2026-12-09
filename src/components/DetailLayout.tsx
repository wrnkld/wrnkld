import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface DetailLayoutProps {
  title: string;
  children: ReactNode;
  /** Case studies widen media beyond the standard container at xl. */
  caseStudy?: boolean;
  /** Optional edge-to-edge content below the introduction; the page becomes a
   *  full-height column so this content can flex to fill the space left over. */
  fullBleed?: ReactNode;
}

export function DetailLayout({ title, children, caseStudy = false, fullBleed }: DetailLayoutProps) {
  return (
    <div className={`detail-page ${caseStudy ? "case-study" : ""} ${fullBleed ? "flex min-h-[100dvh] flex-col" : "min-h-screen"} relative z-10 text-foreground`}>
      <header className="pt-16 md:pt-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="px-5 md:px-10">
            <Link
              to="/"
              aria-label="Back to home"
              className="link-motion inline-flex items-center gap-1 text-base text-link hover:text-link-hover transition-colors duration-200 mb-4"
            >
              <ArrowLeft className="link-arrow link-arrow-back h-4 w-4" />
              Back
            </Link>
            <h1 className="heading-title">
              {title}
            </h1>
          </div>
        </div>
      </header>

      <main className="w-full max-w-6xl mx-auto px-6 pt-3 pb-10 md:pt-4 animate-fade-in">
        <div className={`px-5 md:px-10 space-y-6 md:space-y-8`}>{children}</div>
      </main>
      {fullBleed}
    </div>
  );
}
