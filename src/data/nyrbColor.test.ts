import { test } from "node:test";
import { strict as assert } from "node:assert";
import books from "./nyrbBooks.json";
import { booksByCell, hexToHsv, nearestCell, paletteGrid, standardPalette } from "./nyrbColor";

test("the sample shelf contains 50 unique books with valid colors and NYRB links", () => {
  assert.equal(books.length, 50);
  assert.equal(new Set(books.map((book) => book.id)).size, 50);
  for (const book of books) {
    assert.match(book.spineColor, /^#[0-9A-F]{6}$/);
    assert.equal(new URL(book.url).hostname, "www.nyrb.com");
    assert.equal(typeof book.read, "boolean");
  }
});

test("the picker is the unmodified standard 256-color palette in a 16 × 16 grid", () => {
  const palette = standardPalette();
  assert.equal(palette.length, 256);
  assert.equal(palette[9], "#FF0000");
  assert.equal(palette[16], "#000000");
  assert.equal(palette[67], "#5F87AF");
  assert.equal(palette[231], "#FFFFFF");
  assert.equal(palette[232], "#080808");
  assert.equal(palette[255], "#EEEEEE");
  const grid = paletteGrid();
  assert.equal(grid.length, 256);
  assert.deepEqual(grid.map((cell) => cell.hex).sort(), [...palette].sort());
});

test("columns run grays then hue order, each from light to dark", () => {
  const grid = paletteGrid();
  for (let row = 0; row < 16; row++) for (const column of [0, 1]) assert.equal(hexToHsv(grid[row * 16 + column].hex).s, 0);
  assert.equal(grid[0].hex, "#FFFFFF");
  assert.equal(grid[0].tone, "light");
  assert.equal(grid[15 * 16 + 1].tone, "dark");
  assert.throws(() => hexToHsv("not a color"));
});

test("each spine maps to its perceptually nearest palette cell", () => {
  const grid = paletteGrid();
  for (const hex of ["#FF0000", "#5F87AF", "#080808", "#D7AF87"]) assert.equal(grid[nearestCell(hex, grid)].hex, hex);
  assert.equal(grid[nearestCell("#FE0101", grid)].hex, "#FF0000");
  assert.equal(grid[nearestCell("#5E88AE", grid)].hex, "#5F87AF");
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
