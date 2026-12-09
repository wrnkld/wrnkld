import { DetailLayout } from "@/components/DetailLayout";
import { SpineField } from "@/components/nyrb/SpineField";
import books from "@/data/nyrbBooks.json";

export default function Nyrb() {
  return (
    <DetailLayout title="NYRB Classics" fullBleed={<SpineField books={books} />}>
      <p className="lead">A shelf of NYRB Classics, seen spine-first.</p>
      <p className="text-sm text-muted-foreground">50 sample books. Illustrative covers, spine colors, and reading notes.</p>
    </DetailLayout>
  );
}
