import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DetailLayout } from "@/components/DetailLayout";
import { articles } from "@/data/writing";
import NotFound from "@/pages/NotFound";

const linkClass =
  "link-motion inline-flex items-center gap-1 text-base text-link hover:text-link-hover transition-colors duration-200";

/* Essays share the case-study layout: narrow prose; any .full-bleed media inside expands. */
export default function ArticlePage() {
  const { slug } = useParams();
  const index = articles.findIndex((a) => a.slug === slug);
  if (index === -1) return <NotFound />;
  const { title, date, Body } = articles[index];
  const prev = articles[index - 1];
  const next = articles[index + 1];

  return (
    <DetailLayout title={title} meta={`Design and AI · ${date}`} editorial>
      <Body />
      <nav aria-label="More in this series" className="flex justify-between gap-4 pt-6 border-t border-border/70">
        {prev ? (
          <Link to={`/writing/${prev.slug}`} className={linkClass}>
            <ArrowLeft className="link-arrow link-arrow-back h-4 w-4" /> {prev.title}
          </Link>
        ) : <span />}
        {next && (
          <Link to={`/writing/${next.slug}`} className={`${linkClass} text-right`}>
            {next.title} <ArrowRight className="link-arrow link-arrow-forward h-4 w-4" />
          </Link>
        )}
      </nav>
    </DetailLayout>
  );
}
