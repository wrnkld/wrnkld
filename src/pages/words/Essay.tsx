import { Navigate, useParams } from "react-router-dom";
import { DetailLayout } from "@/components/DetailLayout";
import { OLD_SLUGS, WORDS } from "@/content/words";
import NotFound from "@/pages/NotFound";

export default function Essay() {
  const { slug } = useParams();
  const essay = WORDS.find((w) => w.slug === slug);
  if (!essay) return <NotFound />;
  const { Body } = essay;
  return (
    <DetailLayout title={essay.title}>
      <p className="text-meta tabular-nums">{essay.date}</p>
      <Body />
    </DetailLayout>
  );
}

export function OldEssayRedirect() {
  const { slug } = useParams();
  const target = slug ? OLD_SLUGS[slug] : undefined;
  return target ? <Navigate to={`/words/${target}`} replace /> : <NotFound />;
}
