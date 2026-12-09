// A book on the shelf: verified as NYRB Classics, with its real cover and a
// spine color taken from that cover's title box.
export interface SpineBook {
  id: string;
  title: string;
  author: string;
  originalYear: number;
  spineColor: string;
  read: boolean;
  cover: string;
  url?: string | null;
  pages?: number;
  note?: string;
}

// A reading-list entry; cover and spine color stay empty until verified.
export type ReadingEntry = Omit<SpineBook, "spineColor" | "cover"> & {
  spineColor: string | null;
  cover: string | null;
  series: string;
  colorSource?: string;
};

// Only verified NYRB Classics with a real cover and spine color are shelved;
// nothing is filled in for the rest.
export function shelfBooks(entries: ReadingEntry[]): SpineBook[] {
  return entries.filter((entry): entry is ReadingEntry & SpineBook =>
    entry.series === "NYRB Classics" && Boolean(entry.cover) && Boolean(entry.spineColor));
}

export function hexToRgb(hex: string) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`Invalid spine color: ${hex}`);
  return [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
}

export function hexToHsv(hex: string) {
  const rgb = hexToRgb(hex).map((channel) => channel / 255);
  const [r, g, b] = rgb;
  const max = Math.max(...rgb);
  const min = Math.min(...rgb);
  const delta = max - min;
  let hue = 0;
  if (delta > 0) {
    if (max === r) hue = ((g - b) / delta) % 6;
    else if (max === g) hue = (b - r) / delta + 2;
    else hue = (r - g) / delta + 4;
  }
  return { h: ((hue / 6) + 1) % 1, s: max === 0 ? 0 : delta / max, v: max };
}

export type ShelfOrder = "year" | "author" | "color";

const surname = (author: string) => author.trim().split(/\s+/).pop()!;

// Year runs oldest to newest; author runs A to Z by surname; color runs around
// the hue wheel, lighter first within a hue. Titles break ties so the order is stable.
export function orderBooks(books: SpineBook[], order: ShelfOrder) {
  const byTitle = (a: SpineBook, b: SpineBook) => a.title.localeCompare(b.title);
  if (order === "year") return [...books].sort((a, b) => a.originalYear - b.originalYear || byTitle(a, b));
  if (order === "author") return [...books].sort((a, b) => surname(a.author).localeCompare(surname(b.author)) || a.author.localeCompare(b.author) || byTitle(a, b));
  const hsv = new Map(books.map((book) => [book.id, hexToHsv(book.spineColor)]));
  return [...books].sort((a, b) => hsv.get(a.id)!.h - hsv.get(b.id)!.h || hsv.get(b.id)!.v - hsv.get(a.id)!.v || byTitle(a, b));
}

// One marker per decade that has a book, at the position of its first book in
// a year-ordered shelf.
export function decadeMarkers(yearOrdered: SpineBook[]) {
  const markers: { decade: number; index: number }[] = [];
  yearOrdered.forEach((book, index) => {
    const decade = Math.floor(book.originalYear / 10) * 10;
    if (markers[markers.length - 1]?.decade !== decade) markers.push({ decade, index });
  });
  return markers;
}

// Spine lettering is light on dark cloth and dark on pale cloth.
export function spineInk(hex: string): "light" | "dark" {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.4 ? "dark" : "light";
}

// Spine thickness as a share of the book's height, from its page count; a book
// with no known page count gets a typical paperback thickness.
export function spineWidth(pages: number | undefined, bookHeight: number) {
  return Math.round((0.05 + (pages ?? 220) * 0.00016) * bookHeight);
}

// Stands books side by side, left to right, starting a new shelf when the next
// one would not fit.
export function shelveBooks(widths: number[], shelfWidth: number) {
  let row = 0;
  let x = 0;
  return widths.map((width) => {
    if (x > 0 && x + width > shelfWidth) { row += 1; x = 0; }
    const slot = { row, x, width };
    x += width;
    return slot;
  });
}

const matchKey = (text: string) => text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

// Recommendations live only in the Books page data: a shelved book is
// recommended when the same title by the same author (by surname) is marked
// there. A book with no match is never treated as recommended.
export function recommendedShelfIds(shelf: SpineBook[], reading: { title: string; author: string; recommended?: boolean }[]) {
  const key = (book: { title: string; author: string }) => `${matchKey(book.title)}|${matchKey(surname(book.author))}`;
  const recommended = new Set(reading.filter((book) => book.recommended).map(key));
  return new Set(shelf.filter((book) => recommended.has(key(book))).map((book) => book.id));
}
