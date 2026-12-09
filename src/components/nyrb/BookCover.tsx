import type { CSSProperties } from "react";
import type { SpineBook } from "@/data/nyrbColor";

export function BookCover({ book }: { book: SpineBook }) {
  return (
    <div role="img" aria-label={`Illustrative cover for ${book.title}`} className="nyrb-cover shrink-0 border border-border/40" style={{ "--spine-color": book.spineColor } as CSSProperties}>
      <div className="bg-background p-2 text-foreground">
        <div className="text-[7px] uppercase leading-tight">NYRB<br />Classics</div>
        <div className="mt-3 text-[10px] leading-tight">{book.title}</div>
        <div className="mt-2 text-[8px] leading-tight text-muted-foreground">{book.author}</div>
      </div>
    </div>
  );
}
