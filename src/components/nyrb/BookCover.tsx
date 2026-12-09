import type { SpineBook } from "@/data/nyrbColor";

// Publisher covers, resized and stored with the site so they ship on any deployment.
const covers = import.meta.glob<string>("@/assets/nyrb/*.jpg", { eager: true, query: "?url", import: "default" });
const coverUrls = new Map(Object.entries(covers).map(([path, url]) => [path.split("/").pop()?.replace(/\.jpg$/, ""), url]));

// Fills the cover preview without changing the publisher artwork.
export function BookCover({ book }: { book: SpineBook }) {
  return <img src={coverUrls.get(book.cover)} alt={`Cover of ${book.title}`} draggable={false} className="h-full w-full object-cover" />;
}
