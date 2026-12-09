import { test } from "node:test";
import { strict as assert } from "node:assert";
import books from "./nyrbBooks.json";
import { fieldRgb, hexToHsv, layoutSpines, spinePosition } from "./nyrbColor";

test("the sample shelf contains 50 unique books with valid colors and NYRB links", () => {
  assert.equal(books.length, 50);
  assert.equal(new Set(books.map((book) => book.id)).size, 50);
  for (const book of books) {
    assert.match(book.spineColor, /^#[0-9A-F]{6}$/);
    assert.equal(new URL(book.url).hostname, "www.nyrb.com");
    assert.equal(typeof book.read, "boolean");
  }
});

test("hue and tone map pale, saturated and dark spine colors programmatically", () => {
  assert.deepEqual(spinePosition("#FFFFFF"), { x: 0, y: 0 });
  assert.deepEqual(spinePosition("#FF0000"), { x: 0, y: 0.5 });
  assert.deepEqual(spinePosition("#000000"), { x: 0, y: 1 });
  assert.ok(Math.abs(spinePosition("#00FF00").x - 1 / 3) < 1e-10);
  assert.ok(spinePosition("#E3C6D1").y < spinePosition("#655179").y);
  assert.throws(() => hexToHsv("not a color"));
  assert.deepEqual(fieldRgb(0, 0), [255, 255, 255]);
  assert.deepEqual(fieldRgb(0, 0.5), [255, 0, 0]);
  assert.deepEqual(fieldRgb(0, 1), [0, 0, 0]);
});

test("overlapping dots separate into non-overlapping hit areas on mobile and desktop", () => {
  for (const width of [390, 1000]) {
    const identical = books.slice(0, 8).map((book) => ({ ...book, spineColor: "#A1483E" }));
    const placed = layoutSpines(identical, width, 450);
    for (let i = 0; i < placed.length; i++) {
      assert.ok(placed[i].x >= 16 && placed[i].x <= width - 16);
      assert.ok(placed[i].y >= 16 && placed[i].y <= 434);
      for (let j = 0; j < i; j++) assert.ok(Math.hypot(placed[i].x - placed[j].x, placed[i].y - placed[j].y) >= 25);
    }
    assert.deepEqual(layoutSpines(identical, width, 450), placed);
  }
});
