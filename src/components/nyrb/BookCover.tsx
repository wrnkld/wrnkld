import type { SpineBook } from "@/data/nyrbColor";

// Fills the face of its card; colors come from the card's spine variables.
export function BookCover({ book }: { book: SpineBook }) {
  return (
    <div role="img" aria-label={`Illustrative cover for ${book.title}`} className="nyrb-cover flex h-full w-full flex-col justify-between p-[9%]">
      <div className="text-[8px] uppercase leading-tight tracking-wide opacity-80">NYRB<br />Classics</div>
      <div className="bg-background p-2.5 text-foreground">
        <p className="line-clamp-3 text-sm leading-snug">{book.title}</p>
        <p className="mt-1.5 truncate text-xs text-muted-foreground">{book.author}</p>
        <p className="text-xs text-muted-foreground">{book.originalYear}</p>
      </div>
    </div>
  );
}
