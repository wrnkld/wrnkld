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

test("offers raspberry, green and light blue in RGB order with raspberry as the default", () => {
  assert.deepEqual(THEMES.map((t) => t.id), ["raspberry", "green", "blue"]);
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

test("falls back to raspberry for a saved purple theme", () => {
  assert.equal(resolveTheme("purple"), "raspberry");
});

test("falls back to raspberry for a saved orange theme", () => {
  assert.equal(resolveTheme("orange"), "raspberry");
});

test("falls back to raspberry for a saved yellow theme", () => {
  assert.equal(resolveTheme("yellow"), "raspberry");
});

test("snaps a pointer position to each of the three dots", () => {
  const width = 69;
  assert.equal(themeIndexAt(0, width, 4), 0);
  assert.equal(themeIndexAt(34.5, width, 4), 1);
  assert.equal(themeIndexAt(55, width, 4), 2);
  assert.equal(themeIndexAt(-40, width, 4), 0);
  assert.equal(themeIndexAt(400, width, 4), 2);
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

test("every theme separates links from body text at least as well as raspberry", () => {
  const benchmark = contrast(base.link, base.foreground);
  for (const { id } of THEMES) {
    const p = palette(id);
    assert.ok(contrast(p.link, p.foreground) >= benchmark, `${id} links blend into body text`);
  }
});

test("recommendations use accent colour at the regular weight", () => {
  const rule = css.match(/\.text-recommended \{([^}]*)\}/)![1];
  assert.ok(rule.includes("color: hsl(var(--link))"));
  assert.ok(!rule.includes("font-weight"));
});
