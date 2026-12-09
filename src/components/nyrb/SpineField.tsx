import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { fieldRgb, layoutSpines, type SpineBook } from "@/data/nyrbColor";
import { BookCover } from "./BookCover";

interface ActiveBook { book: SpineBook; anchor: HTMLButtonElement }

export function SpineField({ books }: { books: SpineBook[] }) {
  const fieldRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 450 });
  const [hovered, setHovered] = useState<ActiveBook | null>(null);
  const [selected, setSelected] = useState<ActiveBook | null>(null);
  const [position, setPosition] = useState({ left: 16, top: 16 });
  const [copyStatus, setCopyStatus] = useState("");
  const active = selected ?? hovered;

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(field);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || size.width === 0) return;
    // A dense bitmap stays continuous at every browser width, without CSS gradient bands.
    canvas.width = Math.ceil(size.width);
    canvas.height = size.height;
    const context = canvas.getContext("2d");
    if (!context) return;
    const pixels = context.createImageData(canvas.width, canvas.height);
    for (let y = 0; y < canvas.height; y++) {
      for (let x = 0; x < canvas.width; x++) {
        const rgb = fieldRgb(x / canvas.width, y / (canvas.height - 1));
        const offset = (y * canvas.width + x) * 4;
        pixels.data[offset] = rgb[0];
        pixels.data[offset + 1] = rgb[1];
        pixels.data[offset + 2] = rgb[2];
        pixels.data[offset + 3] = 255;
      }
    }
    context.putImageData(pixels, 0, 0);
  }, [size]);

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
  }, [active, selected, size]);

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

  const dots = size.width ? layoutSpines(books, size.width, size.height) : [];

  return (
    <section aria-label="NYRB spine color collection" className="w-full">
      <div ref={fieldRef} className="nyrb-field relative w-full touch-auto" onPointerLeave={() => setHovered(null)}>
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
        {dots.map(({ book, x, y }) => (
          <Button
            key={book.id}
            aria-label={`${book.title} by ${book.author}`}
            aria-expanded={selected?.book.id === book.id}
            aria-controls={selected?.book.id === book.id ? "nyrb-book-detail" : undefined}
            className="nyrb-dot absolute z-10 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
            style={{ left: x, top: y, "--spine-color": book.spineColor } as CSSProperties}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setHovered({ book, anchor: event.currentTarget });
            }}
            onPointerLeave={() => setHovered(null)}
            onFocus={(event) => {
              if (event.currentTarget.matches(":focus-visible")) setHovered({ book, anchor: event.currentTarget });
            }}
            onBlur={() => setHovered(null)}
            onClick={(event) => {
              setSelected({ book, anchor: event.currentTarget });
              setCopyStatus("");
            }}
          >
            <span className="nyrb-dot-core block h-1.5 w-1.5 rounded-full" />
          </Button>
        ))}
      </div>
      {active && createPortal(
        <div ref={popoverRef} id="nyrb-book-detail" role={selected ? "dialog" : "tooltip"} aria-label={active.book.title} className={`fixed z-30 w-[280px] max-w-[calc(100vw-24px)] border border-border bg-background p-4 text-body ${selected ? "" : "pointer-events-none"}`} style={position}>
          <div className="flex items-start gap-4">
            <BookCover book={active.book} />
            <div className="min-w-0">
              <h2 className="text-base leading-snug text-foreground">{active.book.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{active.book.author}</p>
              {selected && <p className="mt-3 text-sm text-muted-foreground">{active.book.originalYear}<br />{active.book.read ? "Read" : "Unread"}</p>}
            </div>
          </div>
          {selected && (
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="nyrb-swatch h-3 w-3 border border-border" style={{ "--spine-color": active.book.spineColor } as CSSProperties} aria-hidden="true" />
                <span className="text-muted-foreground">Spine</span>
                <Button className="text-foreground hover:text-muted-foreground transition-colors duration-200" aria-label={`Copy spine color ${active.book.spineColor}`} onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(active.book.spineColor);
                    setCopyStatus("Copied");
                  } catch { setCopyStatus("Couldn't copy"); }
                }}>{active.book.spineColor}</Button>
                <span role="status" className="text-muted-foreground">{copyStatus}</span>
              </div>
              {active.book.note && <p>{active.book.note}</p>}
              <a href={active.book.url} target="_blank" rel="noopener noreferrer" className="inline-block text-link hover:text-link-hover transition-colors duration-200">View on NYRB</a>
            </div>
          )}
        </div>, document.body,
      )}
    </section>
  );
}
