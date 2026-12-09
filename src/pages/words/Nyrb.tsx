import { DetailLayout } from "@/components/DetailLayout";
import { BookShelf } from "@/components/nyrb/BookShelf";
import entries from "@/data/nyrbBooks.json";
import { books as readingList } from "@/data/books";
import { recommendedShelfIds, shelfBooks, type ReadingEntry } from "@/data/nyrbColor";

const books = shelfBooks(entries as ReadingEntry[]);
const recommended = recommendedShelfIds(books, readingList);

export default function Nyrb() {
  return (
    <DetailLayout title="NYRB Classics" fullBleed={<BookShelf books={books} recommendedIds={recommended} />}>
      <p className="lead">A shelf of NYRB Classics, seen spine-first.</p>
      <p className="text-sm text-muted-foreground">{books.length} books I've read. Covers from the publisher; spine colors taken from each cover's title box.</p>
    </DetailLayout>
  );
}
