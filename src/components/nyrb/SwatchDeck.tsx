import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { orderBooks, type ShelfOrder, type SpineBook } from "@/data/nyrbColor";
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

  // The pointer picks a card from the resting layout, so spreading the cards
  // never changes which one is under the cursor.
  const pick = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!deckRef.current || step <= 0) return;
    const x = event.clientX - deckRef.current.getBoundingClientRect().left;
    const index = clamp(Math.floor((x - pad) / step), 0, count - 1);
    setActiveId(sorted[index].id);
  };

  return (
    <section aria-label="NYRB Classics swatch deck" className="flex w-full flex-1 flex-col">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="px-5 md:px-10">
          <Tabs value={order} onValueChange={(value) => { setOrder(value as ShelfOrder); setActiveId(null); }}>
            <TabsList aria-label="Order cards by" className="h-12 rounded-lg p-1">
              <TabsTrigger value="year" className="h-full rounded-sm px-3 py-0 text-base">Year</TabsTrigger>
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
              className="swatch-card absolute left-0 flex flex-col overflow-hidden rounded-sm bg-surface-hover focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              style={{ "--spine-color": book.spineColor, top, width: cardWidth, height: cardHeight, zIndex: isActive ? count + 1 : index } as CSSProperties}
              onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setActiveId(book.id); }}
              onBlur={() => setActiveId((current) => (current === book.id ? null : current))}
            >
              <div className="swatch-chip flex min-h-0 flex-1 items-center justify-center">
                <motion.div
                  initial={false}
                  animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.94 }}
                  transition={reduceMotion ? { duration: 0 } : REVEAL}
                  className="swatch-cover"
                >
                  <BookCover book={book} />
                </motion.div>
              </div>
              <motion.div
                initial={false}
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={reduceMotion ? { duration: 0 } : REVEAL}
                className="h-[36%] shrink-0 overflow-hidden px-3 py-2.5"
              >
                <p className="line-clamp-2 text-sm leading-snug text-foreground">{book.title}</p>
                <p className="mt-1 truncate text-xs text-muted-foreground">{book.author}</p>
                <p className="text-xs text-muted-foreground">{book.originalYear}</p>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
