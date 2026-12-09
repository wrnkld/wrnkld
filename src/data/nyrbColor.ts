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

export function hexToHsv(hex: string) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`Invalid spine color: ${hex}`);
  const rgb = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);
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

// Fold HSV into two dimensions: pale/muted colors above, dark colors below.
// Colors retain their exact hex in the dot; the field is a continuous tone guide.
export function spinePosition(hex: string) {
  const { h, s, v } = hexToHsv(hex);
  return { x: h, y: (s + (1 - v) * (2 - s)) / 2 };
}

export function fieldRgb(x: number, y: number) {
  const s = Math.min(1, y * 2);
  const v = Math.min(1, (1 - y) * 2);
  const sector = ((x % 1) + 1) % 1 * 6;
  const c = v * s;
  const intermediate = c * (1 - Math.abs(sector % 2 - 1));
  const channels = sector < 1 ? [c, intermediate, 0] : sector < 2 ? [intermediate, c, 0]
    : sector < 3 ? [0, c, intermediate] : sector < 4 ? [0, intermediate, c]
      : sector < 5 ? [intermediate, 0, c] : [c, 0, intermediate];
  return channels.map((channel) => Math.round((channel + v - c) * 255));
}

// Deterministic, small offsets separate hit areas without changing the source colors.
export function layoutSpines(books: SpineBook[], width: number, height: number) {
  const placed: { book: SpineBook; x: number; y: number }[] = [];
  const inset = 16;
  for (const book of books) {
    const point = spinePosition(book.spineColor);
    const base = { x: inset + point.x * (width - inset * 2), y: inset + point.y * (height - inset * 2) };
    let candidate = base;
    for (let step = 0; step < 1200; step++) {
      const radius = step === 0 ? 0 : Math.sqrt(step) * 4;
      const angle = step * 2.399963;
      candidate = {
        x: Math.max(inset, Math.min(width - inset, base.x + Math.cos(angle) * radius)),
        y: Math.max(inset, Math.min(height - inset, base.y + Math.sin(angle) * radius)),
      };
      if (placed.every((other) => Math.hypot(other.x - candidate.x, other.y - candidate.y) >= 25)) break;
    }
    placed.push({ book, ...candidate });
  }
  return placed;
}
