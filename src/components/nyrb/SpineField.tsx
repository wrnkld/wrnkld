import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { booksByCell, paletteGrid, type SpineBook } from "@/data/nyrbColor";
import { BookCover } from "./BookCover";

interface ActiveCell { cell: number; books: SpineBook[]; anchor: HTMLButtonElement }

const cellLabel = (books: SpineBook[]) => books.length === 1
  ? `${books[0].title} by ${books[0].author}`
  : `${books.length} books: ${books.map((book) => book.title).join(", ")}`;

export function SpineField({ books }: { books: SpineBook[] }) {
  const popoverRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<ActiveCell | null>(null);
  const [selected, setSelected] = useState<ActiveCell | null>(null);
  const [position, setPosition] = useState({ left: 12, top: 12 });
  const [copied, setCopied] = useState<{ id: string; status: string } | null>(null);
  const active = selected ?? hovered;
  const grid = useMemo(() => paletteGrid(), []);
  const cells = useMemo(() => booksByCell(books, grid), [books, grid]);

  useLayoutEffect(() => {
    if (!active) return;
    const place = () => {
      const anchor = active.anchor.getBoundingClientRect();
      const popup = popoverRef.current?.getBoundingClientRect();
      const width = popup?.width ?? 280;
      const height = popup?.height ?? 140;
      const left = anchor.right + width + 16 <= window.innerWidth ? anchor.right + 12 : anchor.left - width - 12;
      setPosition({
        left: Math.max(12, Math.min(left, window.innerWidth - width - 12)),
        top: Math.max(12, Math.min(anchor.top - 16, window.innerHeight - height - 12)),
      });
    };
    place();
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, [active, selected]);

  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (popoverRef.current?.contains(event.target) || selected?.anchor.contains(event.target)) return;
      setSelected(null);
      setHovered(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      selected?.anchor.focus();
      setSelected(null);
      setHovered(null);
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [selected]);

  return (
    <section aria-label="NYRB spine color collection" className="flex w-full flex-1 flex-col">
      <div className="nyrb-field w-full touch-auto" onPointerLeave={() => setHovered(null)}>
        {grid.map((color, cell) => {
          const style = { "--cell-color": color.color } as CSSProperties;
          const group = cells.get(cell);
          if (!group) return <div key={cell} aria-hidden="true" className="nyrb-cell" style={style} />;
          const isSelected = selected?.cell === cell;
          return (
            <Button
              key={cell}
              aria-label={cellLabel(group)}
              aria-expanded={isSelected}
              aria-controls={isSelected ? "nyrb-book-detail" : undefined}
              data-tone={color.tone}
              className="nyrb-cell nyrb-dot flex min-h-0 min-w-0 items-center justify-center focus-visible:relative focus-visible:z-10"
              style={style}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHovered({ cell, books: group, anchor: event.currentTarget });
              }}
              onPointerLeave={() => setHovered(null)}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) setHovered({ cell, books: group, anchor: event.currentTarget });
              }}
              onBlur={() => setHovered(null)}
              onClick={(event) => {
                setSelected({ cell, books: group, anchor: event.currentTarget });
                setCopied(null);
              }}
            >
              <span className="nyrb-dot-core block h-1.5 w-1.5 rounded-full" />
            </Button>
          );
        })}
      </div>
      {active && createPortal(
        <div ref={popoverRef} id="nyrb-book-detail" role={selected ? "dialog" : "tooltip"} aria-label={active.books.length === 1 ? active.books[0].title : `${active.books.length} books`} className={`fixed z-30 max-h-[calc(100vh-24px)] w-[280px] max-w-[calc(100vw-24px)] divide-y divide-border overflow-y-auto border border-border bg-background px-4 text-body ${selected ? "" : "pointer-events-none"}`} style={position}>
          {active.books.map((book) => (
            <article key={book.id} className="py-4">
              <div className="flex items-start gap-4">
                <BookCover book={book} />
                <div className="min-w-0">
                  <h2 className="text-base leading-snug text-foreground">{book.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{book.author}</p>
                  {selected && <p className="mt-3 text-sm text-muted-foreground">{book.originalYear}<br />{book.read ? "Read" : "Unread"}</p>}
                </div>
              </div>
              {selected && (
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="nyrb-swatch h-3 w-3 border border-border" style={{ "--spine-color": book.spineColor } as CSSProperties} aria-hidden="true" />
                    <span className="text-muted-foreground">Spine</span>
                    <Button className="text-foreground hover:text-muted-foreground transition-colors duration-200" aria-label={`Copy spine color ${book.spineColor}`} onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(book.spineColor);
                        setCopied({ id: book.id, status: "Copied" });
                      } catch { setCopied({ id: book.id, status: "Couldn't copy" }); }
                    }}>{book.spineColor}</Button>
                    <span role="status" className="text-muted-foreground">{copied?.id === book.id ? copied.status : ""}</span>
                  </div>
                  {book.note && <p>{book.note}</p>}
                  <a href={book.url} target="_blank" rel="noopener noreferrer" className="inline-block text-link hover:text-link-hover transition-colors duration-200">View on NYRB</a>
                </div>
              )}
            </article>
          ))}
        </div>, document.body,
      )}
    </section>
  );
}
