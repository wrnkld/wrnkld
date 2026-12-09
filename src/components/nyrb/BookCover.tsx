import type { SpineBook } from "@/data/nyrbColor";

// Publisher covers, resized and stored with the site so they ship on any deployment.
const covers = import.meta.glob<string>("@/assets/nyrb/*.jpg", { eager: true, query: "?url", import: "default" });
const coverUrl = (name: string) => Object.entries(covers).find(([path]) => path.endsWith(`/${name}.jpg`))?.[1];

// Fills the face of its card.
export function BookCover({ book }: { book: SpineBook }) {
  return <img src={coverUrl(book.cover)} alt={`Cover of ${book.title}`} draggable={false} className="h-full w-full object-cover" />;
}
