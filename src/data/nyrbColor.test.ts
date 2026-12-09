import { test } from "node:test";
import { strict as assert } from "node:assert";
import books from "./nyrbBooks.json";
import { hexToHsv, orderBooks } from "./nyrbColor";

test("the sample shelf contains 50 unique books with valid colors and NYRB links", () => {
  assert.equal(books.length, 50);
  assert.equal(new Set(books.map((book) => book.id)).size, 50);
  for (const book of books) {
    assert.match(book.spineColor, /^#[0-9A-F]{6}$/);
    assert.equal(new URL(book.url).hostname, "www.nyrb.com");
    assert.equal(typeof book.read, "boolean");
  }
});

test("year order runs oldest to newest with every book kept", () => {
  const ordered = orderBooks(books, "year");
  assert.equal(ordered.length, 50);
  assert.equal(new Set(ordered.map((book) => book.id)).size, 50);
  assert.equal(ordered[0].title, "The Land of Little Rain");
  assert.equal(ordered[49].title, "The Great Fire");
  for (let i = 1; i < ordered.length; i++) assert.ok(ordered[i - 1].originalYear <= ordered[i].originalYear);
});

test("color order runs around the hue wheel with every book kept", () => {
  const ordered = orderBooks(books, "color");
  assert.equal(new Set(ordered.map((book) => book.id)).size, 50);
  for (let i = 1; i < ordered.length; i++) assert.ok(hexToHsv(ordered[i - 1].spineColor).h <= hexToHsv(ordered[i].spineColor).h);
  const sample = (spineColor: string, id: string) => ({ ...books[0], id, spineColor });
  assert.deepEqual(orderBooks([sample("#0000FF", "b"), sample("#00FF00", "g"), sample("#FF0000", "r")], "color").map((book) => book.id), ["r", "g", "b"]);
  assert.throws(() => hexToHsv("not a color"));
});

test("ordering never reorders the source shelf", () => {
  const before = books.map((book) => book.id);
  orderBooks(books, "year");
  orderBooks(books, "color");
  assert.deepEqual(books.map((book) => book.id), before);
});
