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

// The standard 256-color terminal palette, untouched: 16 system colors,
// the 6 × 6 × 6 RGB cube, and the 24-step gray ramp.
export function standardPalette() {
  const system = ["#000000", "#800000", "#008000", "#808000", "#000080", "#800080", "#008080", "#C0C0C0",
    "#808080", "#FF0000", "#00FF00", "#FFFF00", "#0000FF", "#FF00FF", "#00FFFF", "#FFFFFF"];
  const levels = [0, 95, 135, 175, 215, 255];
  const cube = levels.flatMap((r) => levels.flatMap((g) => levels.map((b) => toHex([r, g, b]))));
  const grays = Array.from({ length: 24 }, (_, step) => toHex([8 + step * 10, 8 + step * 10, 8 + step * 10]));
  return [...system, ...cube, ...grays];
}

// 16 × 16 arrangement, row-major: columns run grays first, then around the hue
// wheel; each column runs light to dark, with the more saturated color first on ties.
export function paletteGrid(): PaletteCell[] {
  const colors = standardPalette().map((hex, index) => ({ hex, index, hsv: hexToHsv(hex), lightness: hexToOklab(hex)[0] }));
  const ordered = colors.sort((a, b) =>
    Number(a.hsv.s > 0) - Number(b.hsv.s > 0) || a.hsv.h - b.hsv.h || b.lightness - a.lightness || a.index - b.index);
  const columns = Array.from({ length: 16 }, (_, column) =>
    ordered.slice(column * 16, column * 16 + 16).sort((a, b) => b.lightness - a.lightness || b.hsv.s - a.hsv.s || a.index - b.index));
  return Array.from({ length: 256 }, (_, cell) => {
    const color = columns[cell % 16][Math.floor(cell / 16)];
    return { hex: color.hex, tone: color.lightness > 0.6 ? "light" : "dark" };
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
