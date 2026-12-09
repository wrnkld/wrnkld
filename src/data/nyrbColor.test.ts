import { test } from "node:test";
import { strict as assert } from "node:assert";
import books from "./nyrbBooks.json";
import { booksByCell, hexToHsv, hslToRgb, nearestCell, paletteGrid } from "./nyrbColor";

test("the sample shelf contains 50 unique books with valid colors and NYRB links", () => {
  assert.equal(books.length, 50);
  assert.equal(new Set(books.map((book) => book.id)).size, 50);
  for (const book of books) {
    assert.match(book.spineColor, /^#[0-9A-F]{6}$/);
    assert.equal(new URL(book.url).hostname, "www.nyrb.com");
    assert.equal(typeof book.read, "boolean");
  }
});

test("the picker is the owner's 256 hsl colors in row-major 16 × 16 order", () => {
  const expected = Array.from({ length: 256 }, (_, i) => {
    const col = i % 16;
    const row = Math.floor(i / 16);
    const hue = col * 22.5;
    const saturation = 100;
    const lightness = 96 - row * 6.1;

    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  });
  const grid = paletteGrid();
  assert.deepEqual(grid.map((cell) => cell.color), expected);
  assert.equal(grid[0].color, "hsl(0, 100%, 96%)");
  assert.equal(grid[16 + 3].color, "hsl(67.5, 100%, 89.9%)");
  assert.equal(grid[0].tone, "light");
  assert.equal(grid[255].tone, "dark");
});

test("hsl converts to the rgb a browser paints", () => {
  const round = (rgb: number[]) => rgb.map(Math.round);
  assert.deepEqual(round(hslToRgb(0, 100, 50)), [255, 0, 0]);
  assert.deepEqual(round(hslToRgb(120, 100, 50)), [0, 255, 0]);
  assert.deepEqual(round(hslToRgb(240, 100, 25)), [0, 0, 128]);
  assert.deepEqual(round(hslToRgb(45, 100, 100)), [255, 255, 255]);
  assert.throws(() => hexToHsv("not a color"));
});

test("each spine maps to its perceptually nearest palette cell", () => {
  const grid = paletteGrid();
  const cellOf = (hex: string) => { const cell = nearestCell(hex, grid); return { column: cell % 16, row: Math.floor(cell / 16) }; };
  assert.equal(cellOf("#FF0000").column, 0);
  assert.equal(cellOf("#00FFFF").column, 8);
  assert.equal(cellOf("#0000FF").column, 11);
  assert.ok(cellOf("#FFD0D0").row < cellOf("#FF0000").row);
  assert.ok(cellOf("#FF0000").row < cellOf("#400000").row);
});

test("all 50 books are represented, with shared cells keeping every book", () => {
  const grid = paletteGrid();
  const cells = booksByCell(books, grid);
  const placed = [...cells.values()].flat();
  assert.equal(placed.length, 50);
  assert.equal(new Set(placed.map((book) => book.id)).size, 50);
  for (const [cell, group] of cells) for (const book of group) assert.equal(nearestCell(book.spineColor, grid), cell);
  const twins = booksByCell(books.slice(0, 3).map((book) => ({ ...book, spineColor: "#A1483E" })), grid);
  assert.equal(twins.size, 1);
  assert.equal([...twins.values()][0].length, 3);
});
