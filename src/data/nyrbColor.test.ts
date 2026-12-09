import { test } from "node:test";
import { strict as assert } from "node:assert";
import books from "./nyrbBooks.json";
import { GRID_COLUMNS, GRID_ROWS, booksByCell, hexToHsv, nearestCell, paletteGrid, webSafePalette } from "./nyrbColor";

test("the sample shelf contains 50 unique books with valid colors and NYRB links", () => {
  assert.equal(books.length, 50);
  assert.equal(new Set(books.map((book) => book.id)).size, 50);
  for (const book of books) {
    assert.match(book.spineColor, /^#[0-9A-F]{6}$/);
    assert.equal(new URL(book.url).hostname, "www.nyrb.com");
    assert.equal(typeof book.read, "boolean");
  }
});

test("the picker is exactly the 216 web-safe colors in an 18 × 12 grid", () => {
  const palette = webSafePalette();
  assert.equal(palette.length, 216);
  assert.equal(new Set(palette).size, 216);
  for (const hex of palette) assert.match(hex, /^#(00|33|66|99|CC|FF){3}$/);
  const grid = paletteGrid();
  assert.equal(GRID_COLUMNS * GRID_ROWS, 216);
  assert.equal(grid.length, 216);
  assert.deepEqual(grid.map((cell) => cell.hex).sort(), [...palette].sort());
});

test("blocks step red down; green falls down rows and blue rises across columns", () => {
  const grid = paletteGrid();
  const at = (row: number, column: number) => grid[row * GRID_COLUMNS + column].hex;
  assert.equal(at(0, 0), "#FFFF00");
  assert.equal(at(0, 5), "#FFFFFF");
  assert.equal(at(5, 0), "#FF0000");
  assert.equal(at(0, 6), "#CCFF00");
  assert.equal(at(0, 12), "#99FF00");
  assert.equal(at(6, 0), "#66FF00");
  assert.equal(at(11, 12), "#000000");
  assert.equal(at(11, 17), "#0000FF");
  assert.equal(grid[5].tone, "light");
  assert.equal(grid[11 * GRID_COLUMNS + 12].tone, "dark");
  assert.throws(() => hexToHsv("not a color"));
});

test("each spine maps to its perceptually nearest palette cell", () => {
  const grid = paletteGrid();
  for (const hex of ["#FF0000", "#336699", "#000000", "#CC9966"]) assert.equal(grid[nearestCell(hex, grid)].hex, hex);
  assert.equal(grid[nearestCell("#FE0101", grid)].hex, "#FF0000");
  assert.equal(grid[nearestCell("#32679A", grid)].hex, "#336699");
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
