import { DetailLayout } from "@/components/DetailLayout";
import { SwatchDeck } from "@/components/nyrb/SwatchDeck";
import books from "@/data/nyrbBooks.json";

export default function Nyrb() {
  return (
    <DetailLayout title="NYRB Classics" fullBleed={<SwatchDeck books={books} />}>
      <p className="lead">A shelf of NYRB Classics, seen spine-first.</p>
      <p className="text-sm text-muted-foreground">50 sample books. Illustrative covers, spine colors, and reading notes.</p>
    </DetailLayout>
  );
}
