import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { decadeMarkers, orderBooks, shelveBooks, spineInk, spineWidth, type ShelfOrder, type SpineBook } from "@/data/nyrbColor";
import { BookCover } from "./BookCover";

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

const SETTLE = { type: "spring", stiffness: 130, damping: 24, mass: 1 } as const;
// Hover moves ease out over 250ms with no overshoot.
const HOVER = { duration: 0.25, ease: "easeOut" } as const;
const LIFT = 14;
const PEEK_WIDTH = 150;
const DETAIL_WIDTH = 176;
const DETAIL_GAP = 14;
const NO_RECS: ReadonlySet<string> = new Set();
const REVEAL = { type: "spring", stiffness: 240, damping: 31, mass: 1 } as const;
const COVER_RATIO = 0.625;
const ROW_GAP = 52;

export function BookShelf({ books, recommendedIds = NO_RECS }: { books: SpineBook[]; recommendedIds?: ReadonlySet<string> }) {
  const shelfRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [order, setOrder] = useState<ShelfOrder>("color");
  const [scope, setScope] = useState("all");
  const recsOnly = scope === "recommended";
  const [width, setWidth] = useState(0);
  const [hoverId, setHoverId] = useState<string | null>(null);
  // The preview drops below the book when the window has no room above it.
  const [peekBelow, setPeekBelow] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // While a new order settles, books travel on the slower sorting spring.
  const [settling, setSettling] = useState(false);
  const [canHover] = useState(() => typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches);
  useEffect(() => {
    if (!settling) return;
    const timer = window.setTimeout(() => setSettling(false), 900);
    return () => window.clearTimeout(timer);
  }, [settling, order]);
  const sorted = useMemo(() => orderBooks(books, order), [books, order]);

  useLayoutEffect(() => {
    const shelf = shelfRef.current;
    if (!shelf) return;
    const measure = () => setWidth(shelf.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(shelf);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Element && event.target.closest("[data-shelf-keep]")) return;
      setSelectedId(null);
    };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setSelectedId(null); };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  // Paperbacks share one height; thickness follows page count. Books wrap onto
  // as many shelves as the width needs.
  const bookHeight = clamp(width * 0.3, 200, 270);
  const pad = Math.max(16, width * 0.04);
  // Hover devices keep room above the first shelf for the cover preview.
  const topPad = canHover ? 200 : 28;
  const rowStep = bookHeight + ROW_GAP;
  const layout = useMemo(() => {
    const slots = shelveBooks(sorted.map((book) => spineWidth(book.pages, bookHeight)), width - pad * 2);
    // A single shelf sits centred; wrapped shelves start at the left gutter.
    const last = slots[slots.length - 1];
    const offset = last && last.row === 0 ? pad + (width - pad * 2 - (last.x + last.width)) / 2 : pad;
    return new Map(sorted.map((book, index) => [book.id, { ...slots[index], x: slots[index].x + offset }]));
  }, [sorted, bookHeight, width, pad]);
  const rows = width > 0 ? Math.max(...[...layout.values()].map((slot) => slot.row)) + 1 : 0;
  const rowTop = (row: number) => topPad + row * rowStep;

  // Decade markers sit under the first book of each decade; labels too close to
  // the previous one on the same shelf are skipped.
  const markers = useMemo(() => {
    if (order !== "year") return [];
    const shown: { decade: number; row: number; x: number }[] = [];
    for (const marker of decadeMarkers(sorted)) {
      const slot = layout.get(sorted[marker.index].id)!;
      const last = shown[shown.length - 1];
      if (!last || last.row !== slot.row || slot.x - last.x >= 44) shown.push({ decade: marker.decade, row: slot.row, x: slot.x });
    }
    return shown;
  }, [order, sorted, layout]);

  const raise = (id: string, row: number) => {
    const shelfTop = shelfRef.current?.getBoundingClientRect().top ?? 0;
    const above = shelfTop + rowTop(row) - LIFT - 14 - Math.min(PEEK_WIDTH, width - 16) / COVER_RATIO;
    const below = window.innerHeight - (shelfTop + rowTop(row) + bookHeight + 14 + Math.min(PEEK_WIDTH, width - 16) / COVER_RATIO);
    setPeekBelow(above < 0 && below > above);
    setHoverId(id);
  };
  const hovered = hoverId && hoverId !== selectedId ? books.find((book) => book.id === hoverId) : undefined;
  const selected = selectedId ? books.find((book) => book.id === selectedId) : undefined;
  const transition = (spring: typeof SETTLE | typeof REVEAL | typeof HOVER) => (reduceMotion ? { duration: 0 } : spring);

  const peekWidth = Math.min(PEEK_WIDTH, width - 16);
  const peekHeight = peekWidth / COVER_RATIO;
  // The hover details sit beside the preview with no backing, so the books
  // directly behind them on the neighbouring shelf step back while they show.
  const peek = (() => {
    if (!hovered) return undefined;
    const slot = layout.get(hovered.id)!;
    const detailWidth = Math.min(DETAIL_WIDTH, width - 16 - peekWidth - DETAIL_GAP);
    let coverLeft = clamp(slot.x + slot.width / 2 - peekWidth / 2, 8, width - peekWidth - 8);
    let detailLeft = coverLeft + peekWidth + DETAIL_GAP;
    if (detailLeft + detailWidth > width - 8) {
      if (coverLeft - DETAIL_GAP - detailWidth >= 8) detailLeft = coverLeft - DETAIL_GAP - detailWidth;
      else { coverLeft = width - 8 - detailWidth - DETAIL_GAP - peekWidth; detailLeft = coverLeft + peekWidth + DETAIL_GAP; }
    }
    const coverTop = peekBelow ? rowTop(slot.row) + bookHeight + 14 : rowTop(slot.row) - LIFT - peekHeight - 14;
    const behindRow = peekBelow ? slot.row + 1 : slot.row - 1;
    const height = topPad + rows * rowStep;
    const vertical = peekBelow
      ? { top: Math.max(coverTop, rowTop(slot.row + 1) + 8) }
      : { bottom: height - (slot.row === 0 ? coverTop + peekHeight : rowTop(slot.row) - ROW_GAP - 8) };
    const behind = new Set(sorted.filter((book) => {
      const other = layout.get(book.id)!;
      return other.row === behindRow && other.x < detailLeft + detailWidth + 6 && other.x + other.width > detailLeft - 6;
    }).map((book) => book.id));
    return { coverLeft, coverTop, detailLeft, detailWidth, vertical, behind };
  })();

  const coverHeight = Math.min(bookHeight * 1.12, 300);
  const coverWidth = coverHeight * COVER_RATIO;
  const detailWidth = Math.min(208, width - 24 - coverWidth - 48);
  const panelWidth = coverWidth + detailWidth + 48;
  const panelHeight = coverHeight + 32;
  const panelPlace = (slot: { row: number; x: number; width: number }) => {
    const right = slot.x + slot.width + 10;
    const fitsRight = right + panelWidth <= width - 12;
    const left = fitsRight ? right : slot.x - 10 - panelWidth >= 12 ? slot.x - 10 - panelWidth : clamp(slot.x + slot.width / 2 - panelWidth / 2, 12, width - panelWidth - 12);
    return { left, top: rowTop(slot.row) + bookHeight / 2 - panelHeight / 2, origin: fitsRight ? "left center" : "right center" };
  };

  return (
    <section aria-label="NYRB Classics shelf" className="flex w-full flex-1 flex-col">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-wrap items-center gap-3 px-5 md:px-10">
          <Tabs value={order} onValueChange={(value) => { setOrder(value as ShelfOrder); setSettling(true); setSelectedId(null); setHoverId(null); }}>
            <TabsList aria-label="Order books by" className="h-12 rounded-lg p-1">
              <TabsTrigger value="year" className="h-full rounded-sm px-3 py-0 text-base">Year</TabsTrigger>
              <TabsTrigger value="author" className="h-full rounded-sm px-3 py-0 text-base">Author</TabsTrigger>
              <TabsTrigger value="color" className="h-full rounded-sm px-3 py-0 text-base">Color</TabsTrigger>
            </TabsList>
          </Tabs>
          <Tabs value={scope} onValueChange={setScope}>
            <TabsList aria-label="Show" className="h-12 rounded-lg p-1">
              <TabsTrigger value="all" className="h-full rounded-sm px-3 py-0 text-base">All</TabsTrigger>
              <TabsTrigger value="recommended" className="h-full rounded-sm px-3 py-0 text-base">Recs</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>
      <div ref={shelfRef} className="nyrb-shelf relative w-full" style={{ height: width > 0 ? topPad + rows * rowStep : undefined }}>
        {Array.from({ length: rows }, (_, row) => (
          <div key={row} aria-hidden="true" className="shelf-board absolute" style={{ top: rowTop(row) + bookHeight, left: pad - 10, right: pad - 10 }} />
        ))}
        {width > 0 && sorted.map((book) => {
          const slot = layout.get(book.id)!;
          const isSelected = book.id === selectedId;
          const isHovered = book.id === hoverId;
          return (
            <motion.button
              key={book.id}
              type="button"
              data-shelf-keep
              aria-label={`${book.title} by ${book.author}, ${book.originalYear}`}
              aria-expanded={isSelected}
              data-raised={isSelected || isHovered}
              data-recommended={recommendedIds.has(book.id)}
              initial={false}
              animate={{ x: slot.x, y: rowTop(slot.row) + (isSelected || isHovered ? -LIFT : 0), scale: isSelected ? 1.04 : 1, opacity: peek?.behind.has(book.id) ? 0.06 : recsOnly && !recommendedIds.has(book.id) ? 0.2 : 1 }}
              transition={transition(settling ? SETTLE : HOVER)}
              className="shelf-book absolute left-0 top-0 origin-bottom overflow-hidden focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              style={{ "--spine-color": book.spineColor, "--spine-ink": spineInk(book.spineColor) === "light" ? "hsl(var(--surface-hover))" : "hsl(var(--foreground))", width: slot.width, height: bookHeight, zIndex: isSelected ? 3 : isHovered ? 2 : 1 } as CSSProperties}
              onPointerEnter={(event) => { if (event.pointerType === "mouse") raise(book.id, slot.row); }}
              onPointerLeave={() => setHoverId((current) => (current === book.id ? null : current))}
              onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) raise(book.id, slot.row); }}
              onBlur={() => setHoverId((current) => (current === book.id ? null : current))}
              onClick={() => setSelectedId((current) => (current === book.id ? null : book.id))}
            >
              <span className="book-spine flex h-full w-full items-center gap-[0.9em] overflow-hidden whitespace-nowrap py-2.5 leading-none" style={{ fontSize: clamp(slot.width * 0.5, 7, 11) }}>
                <span className="min-h-0 overflow-hidden text-ellipsis">{book.title}</span>
                <span className="shrink-0 opacity-70">{book.author}</span>
              </span>
            </motion.button>
          );
        })}
        {markers.map((marker) => (
          <span
            key={marker.decade}
            aria-hidden="true"
            data-testid="year-marker"
            className="pointer-events-none absolute border-l border-border pl-1.5 pt-2 text-xs leading-none tabular-nums text-muted-foreground"
            style={{ left: marker.x, top: rowTop(marker.row) + bookHeight + 10 }}
          >
            {marker.decade}
          </span>
        ))}
        <AnimatePresence>
          {hovered && peek && (
            <motion.div
              key={hovered.id}
              data-testid="cover-peek"
              initial={{ opacity: 0, y: peekBelow ? -LIFT : LIFT }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6, transition: { duration: reduceMotion ? 0 : 0.12 } }}
              transition={transition(HOVER)}
              className="shelf-peek pointer-events-none absolute z-10"
              style={{ width: peekWidth, height: peekHeight, left: peek.coverLeft, top: peek.coverTop }}
            >
              <BookCover book={hovered} />
            </motion.div>
          )}
          {hovered && peek && (
            <motion.div
              key={`${hovered.id}-details`}
              data-testid="peek-details"
              initial={{ opacity: 0, y: peekBelow ? -LIFT : LIFT }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6, transition: { duration: reduceMotion ? 0 : 0.12 } }}
              transition={transition(HOVER)}
              className={`pointer-events-none absolute z-10 text-sm leading-snug ${recommendedIds.has(hovered.id) ? "text-recommended" : "text-muted-foreground"}`}
              style={{ left: peek.detailLeft, width: peek.detailWidth, ...peek.vertical }}
            >
              <p className={`text-base leading-snug ${recommendedIds.has(hovered.id) ? "" : "text-foreground"}`}>{hovered.title}</p>
              <p className="mt-1">{hovered.author}</p>
              <p className="tabular-nums">{hovered.originalYear}</p>
              {hovered.pages && <p className="tabular-nums">{hovered.pages} pages</p>}
              {hovered.note?.trim() && <p className="mt-3">{hovered.note}</p>}
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {selected && (() => {
            const place = panelPlace(layout.get(selected.id)!);
            return (
              <motion.div
                key={selected.id}
                role="dialog"
                aria-label={selected.title}
                data-shelf-keep
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: reduceMotion ? 0 : 0.12 } }}
                transition={transition(REVEAL)}
                className="absolute z-20 flex gap-4 border border-border/40 bg-background p-4 shadow-hover-preview"
                style={{ left: place.left, top: place.top, width: panelWidth, transformOrigin: place.origin }}
              >
                <div className="shelf-cover shrink-0" style={{ width: coverWidth, height: coverHeight }}>
                  <BookCover book={selected} />
                </div>
                <div className="flex min-w-0 flex-1 flex-col pr-5 text-sm">
                  <p className="text-base leading-snug text-foreground">{selected.title}</p>
                  <p className="mt-1 text-muted-foreground">{selected.author}</p>
                  <p className="text-muted-foreground">{selected.originalYear}</p>
                  {selected.note?.trim() && <p className="mt-3 text-foreground">{selected.note}</p>}
                  {selected.url && (
                    <a href={selected.url} target="_blank" rel="noreferrer" className="link-motion mt-auto inline-flex items-center gap-1 pt-3 text-link focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                      NYRB <ArrowUpRight className="link-arrow link-arrow-external h-4 w-4" />
                    </a>
                  )}
                </div>
                <button type="button" aria-label="Close" onClick={() => setSelectedId(null)} className="absolute right-2 top-2 p-1 text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </div>
    </section>
  );
}
