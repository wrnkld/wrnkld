export interface SpineBook {
  id: string;
  title: string;
  author: string;
  originalYear: number;
  spineColor: string;
  read: boolean;
  note?: string;
  url: string;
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

export type ShelfOrder = "year" | "color";

// Year runs oldest to newest; color runs around the hue wheel, lighter first
// within a hue. Titles break ties so the order is stable.
export function orderBooks(books: SpineBook[], order: ShelfOrder) {
  const byTitle = (a: SpineBook, b: SpineBook) => a.title.localeCompare(b.title);
  if (order === "year") return [...books].sort((a, b) => a.originalYear - b.originalYear || byTitle(a, b));
  const hsv = new Map(books.map((book) => [book.id, hexToHsv(book.spineColor)]));
  return [...books].sort((a, b) => hsv.get(a.id)!.h - hsv.get(b.id)!.h || hsv.get(b.id)!.v - hsv.get(a.id)!.v || byTitle(a, b));
}
