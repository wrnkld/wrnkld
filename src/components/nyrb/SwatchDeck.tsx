import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { decadeMarkers, orderBooks, spineInk, type ShelfOrder, type SpineBook } from "@/data/nyrbColor";
import { BookCover } from "./BookCover";

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

// A stable, book-specific resting tilt and drop, so a card keeps its
// character when the deck is reordered.
function restPose(id: string) {
  const seed = [...id].reduce((sum, char) => sum * 31 + char.charCodeAt(0), 7);
  const noise = (salt: number) => { const n = Math.sin(seed * salt) * 10000; return n - Math.floor(n); };
  return { rotate: (noise(12.9898) - 0.5) * 11, y: (noise(78.233) - 0.5) * 18 };
}

const SETTLE = { type: "spring", stiffness: 130, damping: 24, mass: 1 } as const;
const REVEAL = { type: "spring", stiffness: 240, damping: 31, mass: 1 } as const;

export function SwatchDeck({ books }: { books: SpineBook[] }) {
  const deckRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [order, setOrder] = useState<ShelfOrder>("year");
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [activeId, setActiveId] = useState<string | null>(null);
  const sorted = useMemo(() => orderBooks(books, order), [books, order]);
  const poses = useMemo(() => new Map(books.map((book) => [book.id, restPose(book.id)])), [books]);

  useLayoutEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    const measure = () => setSize({ width: deck.clientWidth, height: deck.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(deck);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && deckRef.current?.contains(event.target)) return;
      setActiveId(null);
    };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setActiveId(null); };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  const count = sorted.length;
  const cardHeight = clamp(size.height * 0.6, 220, 340);
  const cardWidth = Math.min(cardHeight * 0.62, size.width * 0.42);
  const pad = Math.max(16, size.width * 0.04);
  const step = count > 1 ? (size.width - pad * 2 - cardWidth) / (count - 1) : 0;
  const top = (size.height - cardHeight) / 2;
  const activeIndex = activeId ? sorted.findIndex((book) => book.id === activeId) : -1;
  const spread = cardWidth * 0.72;
  // Slow the falloff when cards are tightly packed so they never cross over.
  const falloff = Math.max(12, spread / Math.max(step * 0.6, 1));
  // The lettering sits in the strip each card leaves exposed at rest.
  const spineWidth = clamp(step, 11, 26);
  const spineType = clamp(spineWidth * 0.6, 7, 12);
  // Decade markers follow the resting slots; labels too close to the last one are skipped.
  const markers = useMemo(() => {
    const shown: { decade: number; x: number }[] = [];
    for (const marker of decadeMarkers(orderBooks(books, "year"))) {
      const x = pad + marker.index * step;
      if (!shown.length || x - shown[shown.length - 1].x >= 44) shown.push({ decade: marker.decade, x });
    }
    return shown;
  }, [books, pad, step]);

  // The pointer picks a card from the resting layout, so spreading the cards
  // never changes which one is under the cursor.
  const pick = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!deckRef.current || step <= 0) return;
    const x = event.clientX - deckRef.current.getBoundingClientRect().left;
    const index = clamp(Math.floor((x - pad) / step), 0, count - 1);
    setActiveId(sorted[index].id);
  };

  return (
    <section aria-label="NYRB Classics shelf" className="flex w-full flex-1 flex-col">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="px-5 md:px-10">
          <Tabs value={order} onValueChange={(value) => { setOrder(value as ShelfOrder); setActiveId(null); }}>
            <TabsList aria-label="Order books by" className="h-12 rounded-lg p-1">
              <TabsTrigger value="year" className="h-full rounded-sm px-3 py-0 text-base">Year</TabsTrigger>
              <TabsTrigger value="author" className="h-full rounded-sm px-3 py-0 text-base">Author</TabsTrigger>
              <TabsTrigger value="color" className="h-full rounded-sm px-3 py-0 text-base">Color</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>
      <div
        ref={deckRef}
        className="nyrb-deck relative w-full overflow-x-clip"
        onPointerMove={pick}
        onPointerDown={pick}
        onPointerLeave={(event) => { if (event.pointerType === "mouse") setActiveId(null); }}
      >
        {size.width > 0 && sorted.map((book, index) => {
          const pose = poses.get(book.id)!;
          const isActive = index === activeIndex;
          const distance = Math.abs(index - activeIndex);
          let x = pad + index * step;
          let y = pose.y;
          if (activeIndex >= 0 && !isActive) {
            x += Math.sign(index - activeIndex) * spread * Math.exp(-(distance - 1) / falloff);
            x = clamp(x, 6 + index * 2, size.width - cardWidth - 6 - (count - 1 - index) * 2);
            y -= 10 * Math.exp(-distance / 2);
          }
          return (
            <motion.div
              key={book.id}
              role="group"
              tabIndex={0}
              aria-label={`${book.title} by ${book.author}, ${book.originalYear}`}
              data-active={isActive}
              initial={false}
              animate={isActive
                ? { x, y: -cardHeight * 0.08, rotate: 0, scale: 1.05 }
                : { x, y, rotate: pose.rotate, scale: 1 }}
              transition={reduceMotion ? { duration: 0 } : activeIndex >= 0 ? REVEAL : SETTLE}
              className="swatch-card absolute left-0 rounded-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              style={{ "--spine-color": book.spineColor, "--spine-ink": spineInk(book.spineColor) === "light" ? "hsl(var(--surface-hover))" : "hsl(var(--foreground))", top, width: cardWidth, height: cardHeight, zIndex: isActive ? count + 1 : index } as CSSProperties}
              onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setActiveId(book.id); }}
              onBlur={() => setActiveId((current) => (current === book.id ? null : current))}
            >
              <div
                className="book-spine absolute inset-y-0 left-0 flex items-center gap-[0.9em] overflow-hidden whitespace-nowrap py-3 leading-none"
                style={{ width: spineWidth, fontSize: spineType }}
              >
                <span className="min-h-0 overflow-hidden text-ellipsis">{book.title}</span>
                <span className="shrink-0 opacity-70">{book.author}</span>
              </div>
              <motion.div
                initial={false}
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={reduceMotion ? { duration: 0 } : REVEAL}
                className="absolute inset-y-0 right-0"
                style={{ left: spineWidth }}
              >
                <BookCover book={book} />
              </motion.div>
              <motion.div
                initial={false}
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={reduceMotion ? { duration: 0 } : REVEAL}
                className="pointer-events-none absolute inset-x-0 bottom-full pb-2 text-xs leading-snug"
              >
                <p className="truncate text-foreground">{book.title}</p>
                <p className="truncate text-muted-foreground">{book.author}, {book.originalYear}</p>
              </motion.div>
            </motion.div>
          );
        })}
        {size.width > 0 && (
          <motion.div
            aria-hidden="true"
            data-testid="year-markers"
            initial={false}
            animate={{ opacity: order === "year" ? 1 : 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.3 }}
            className="pointer-events-none absolute inset-x-0 text-xs tabular-nums text-muted-foreground"
            style={{ top: top + cardHeight + 30 }}
          >
            {markers.map((marker) => (
              <span key={marker.decade} className="absolute top-0 border-l border-border pl-1.5 pt-2 leading-none" style={{ left: marker.x }}>
                {marker.decade}
              </span>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
