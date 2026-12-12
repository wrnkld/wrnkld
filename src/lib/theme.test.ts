/// <reference types="node" />
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { strict as assert } from "node:assert";
import { DEFAULT_THEME, THEMES, resolveTheme, themeIndexAt } from "./theme";

const css = readFileSync("src/index.css", "utf8");

function tokens(block: string) {
  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+):\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%/g)].map((m) => [
      m[1],
      [Number(m[2]), Number(m[3]), Number(m[4])] as [number, number, number],
    ]),
  );
}

function luminance([h, s, l]: [number, number, number]) {
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
  const channel = (n: number) => {
    const k = (n + h / 30) % 12;
    const v = l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(0) + 0.7152 * channel(8) + 0.0722 * channel(4);
}

function contrast(a: [number, number, number], b: [number, number, number]) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const base = tokens(css.match(/:root \{([\s\S]*?)\n  \}/)![1]);

function palette(id: string) {
  if (id === DEFAULT_THEME) return base;
  const block = css.match(new RegExp(`:root\\[data-theme="${id}"\\] \\{([\\s\\S]*?)\\}`));
  assert.ok(block, `missing theme block for ${id}`);
  return { ...base, ...tokens(block[1]) };
}

test("offers six themes with raspberry first and as the default", () => {
  assert.deepEqual(THEMES.map((t) => t.id), ["raspberry", "blue", "purple", "orange", "yellow", "green"]);
  assert.equal(DEFAULT_THEME, "raspberry");
});

test("keeps the raspberry palette exactly", () => {
  assert.ok(css.includes("--background: 348 26.315789% 92.549020%; /* #F1E7E9 */"));
  assert.ok(css.includes("--foreground: 316.153846 29.545455% 17.254902%; /* #391F32 */"));
  assert.ok(css.includes("--link: 342.253521 73.958333% 37.647059%; /* #A71943 */"));
});

test("falls back to raspberry for an unknown saved value", () => {
  assert.equal(resolveTheme("green"), "green");
  assert.equal(resolveTheme("neon"), "raspberry");
  assert.equal(resolveTheme(undefined), "raspberry");
});

test("snaps a pointer position to the nearest of six dots", () => {
  assert.equal(themeIndexAt(0, 130, 4), 0);
  assert.equal(themeIndexAt(65.5, 130, 4), 3);
  assert.equal(themeIndexAt(129, 130, 4), 5);
  assert.equal(themeIndexAt(-40, 130, 4), 0);
  assert.equal(themeIndexAt(400, 130, 4), 5);
});

for (const { id } of THEMES) {
  test(`${id} text meets AA contrast on its surfaces`, () => {
    const p = palette(id);
    assert.ok(contrast(p["sankey-automatic"], p.background) >= 4.5);
    for (const surface of [p.background, p.muted]) {
      assert.ok(contrast(p.foreground, surface) >= 7);
      assert.ok(contrast(p["muted-foreground"], surface) >= 4.5);
      assert.ok(contrast(p.link, surface) >= 4.5);
      assert.ok(contrast(p["link-hover"], surface) >= 4.5);
    }
  });
}
