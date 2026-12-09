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

export interface PaletteCell { color: string; rgb: number[]; tone: "light" | "dark" }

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
export function rgbToOklab(rgb: number[]) {
  const [r, g, b] = rgb.map((channel) => {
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

// The sRGB a browser paints for hsl(hue, saturation%, lightness%).
export function hslToRgb(hue: number, saturation: number, lightness: number) {
  const s = saturation / 100;
  const l = lightness / 100;
  const amplitude = s * Math.min(l, 1 - l);
  return [0, 8, 4].map((offset) => {
    const k = (offset + hue / 30) % 12;
    return (l - amplitude * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255;
  });
}

// The picker's 256 colors, row-major on a 16 × 16 grid: one hue per column,
// one lightness per row. The formula is the owner's and is used verbatim.
export function paletteGrid(): PaletteCell[] {
  return Array.from({ length: 256 }, (_, i) => {
    const col = i % 16;
    const row = Math.floor(i / 16);
    const hue = col * 22.5;
    const saturation = 100;
    const lightness = 96 - row * 6.1;
    const rgb = hslToRgb(hue, saturation, lightness);
    return { color: `hsl(${hue}, ${saturation}%, ${lightness}%)`, rgb, tone: rgbToOklab(rgb)[0] > 0.6 ? "light" : "dark" };
  });
}

// Nearest palette cell by perceptual distance; the first cell wins exact ties.
export function nearestCell(hex: string, grid: PaletteCell[]) {
  const target = rgbToOklab(hexToRgb(hex));
  let best = 0;
  let bestDistance = Infinity;
  grid.forEach((cell, index) => {
    const lab = rgbToOklab(cell.rgb);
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
