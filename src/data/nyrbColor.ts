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

export interface PaletteCell { hex: string; tone: "light" | "dark" }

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

// OKLab: Euclidean distance here tracks perceived color difference.
export function hexToOklab(hex: string) {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

const toHex = (rgb: number[]) => `#${rgb.map((channel) => channel.toString(16).padStart(2, "0")).join("").toUpperCase()}`;

export const GRID_COLUMNS = 18;
export const GRID_ROWS = 12;
const LEVELS = [0, 51, 102, 153, 204, 255];

// The 216 web-safe colors, untouched: every combination of the six channel levels.
export function webSafePalette() {
  return LEVELS.flatMap((r) => LEVELS.flatMap((g) => LEVELS.map((b) => toHex([r, g, b]))));
}

// 18 × 12 arrangement, row-major: six 6 × 6 blocks, three across and two down,
// one per red level from 255 down to 0. Inside a block, green falls from 255 to 0
// down the rows and blue rises from 0 to 255 across the columns.
export function paletteGrid(): PaletteCell[] {
  return Array.from({ length: GRID_COLUMNS * GRID_ROWS }, (_, cell) => {
    const column = cell % GRID_COLUMNS;
    const row = Math.floor(cell / GRID_COLUMNS);
    const block = Math.floor(column / 6) + 3 * Math.floor(row / 6);
    const hex = toHex([LEVELS[5 - block], LEVELS[5 - (row % 6)], LEVELS[column % 6]]);
    return { hex, tone: hexToOklab(hex)[0] > 0.6 ? "light" : "dark" };
  });
}

// Nearest palette cell by perceptual distance; the first cell wins exact ties.
export function nearestCell(hex: string, grid: PaletteCell[]) {
  const target = hexToOklab(hex);
  let best = 0;
  let bestDistance = Infinity;
  grid.forEach((cell, index) => {
    const lab = hexToOklab(cell.hex);
    const distance = Math.hypot(lab[0] - target[0], lab[1] - target[1], lab[2] - target[2]);
    if (distance < bestDistance) { best = index; bestDistance = distance; }
  });
  return best;
}

// Every book lands in exactly one cell; books sharing a cell keep shelf order.
export function booksByCell(books: SpineBook[], grid: PaletteCell[]) {
  const cells = new Map<number, SpineBook[]>();
  for (const book of books) {
    const cell = nearestCell(book.spineColor, grid);
    cells.set(cell, [...(cells.get(cell) ?? []), book]);
  }
  return cells;
}
