import { test } from "node:test";
import { strict as assert } from "node:assert";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import entries from "./nyrbBooks.json";
import { books as readingList } from "./books";
import { recommendedShelfIds, decadeMarkers, hexToHsv, orderBooks, shelfBooks, shelveBooks, spineInk, spineWidth, type ReadingEntry } from "./nyrbColor";

const books = shelfBooks(entries as ReadingEntry[]);

test("the reading list keeps 62 entries and shelves only verified NYRB Classics", () => {
  assert.equal(entries.length, 62);
  assert.equal(new Set(entries.map((entry) => entry.id)).size, 62);
  assert.equal(books.length, 55);
  for (const book of books) {
    assert.match(book.spineColor, /^#[0-9A-F]{6}$/);
    assert.ok(existsSync(fileURLToPath(new URL(`../assets/nyrb/${book.cover}.jpg`, import.meta.url))), book.title);
  }
});

test("unverified entries are never given a cover or color", () => {
  const held = (entries as ReadingEntry[]).filter((entry) => entry.series !== "NYRB Classics");
  assert.equal(held.length, 7);
  for (const entry of held) {
    assert.equal(entry.cover, null);
    assert.equal(entry.spineColor, null);
  }
  const sample = { ...(entries[0] as ReadingEntry), id: "x" };
  assert.deepEqual(shelfBooks([{ ...sample, series: "New York Review Books" }, { ...sample, cover: null }, { ...sample, spineColor: null }]), []);
});

test("the owner's six verified spine colors are kept as given", () => {
  const color = (title: string) => books.find((book) => book.title === title)?.spineColor;
  assert.equal(color("G."), "#747474");
  assert.equal(color("Godlike"), "#611D49");
  assert.equal(color("Blood Money"), "#B23B25");
  assert.equal(color("I Liked Rex"), "#45247A");
  assert.equal(color("The Universal Baseball Association"), "#C21726");
  assert.equal(color("Light While There Is Light"), "#FFC600");
});

test("year order runs oldest to newest with every book kept", () => {
  const ordered = orderBooks(books, "year");
  assert.equal(new Set(ordered.map((book) => book.id)).size, books.length);
  assert.equal(ordered[0].title, "The Unknown Masterpiece");
  for (let i = 1; i < ordered.length; i++) assert.ok(ordered[i - 1].originalYear <= ordered[i].originalYear);
});

test("color order runs around the hue wheel with every book kept", () => {
  const ordered = orderBooks(books, "color");
  assert.equal(new Set(ordered.map((book) => book.id)).size, books.length);
  for (let i = 1; i < ordered.length; i++) assert.ok(hexToHsv(ordered[i - 1].spineColor).h <= hexToHsv(ordered[i].spineColor).h);
  const sample = (spineColor: string, id: string) => ({ ...books[0], id, spineColor });
  assert.deepEqual(orderBooks([sample("#0000FF", "b"), sample("#00FF00", "g"), sample("#FF0000", "r")], "color").map((book) => book.id), ["r", "g", "b"]);
  assert.throws(() => hexToHsv("not a color"));
});

test("ordering never reorders the source shelf", () => {
  const before = books.map((book) => book.id);
  orderBooks(books, "year");
  orderBooks(books, "color");
  orderBooks(books, "author");
  assert.deepEqual(books.map((book) => book.id), before);
});

test("author order runs A to Z by surname with every book kept", () => {
  const ordered = orderBooks(books, "author");
  assert.equal(new Set(ordered.map((book) => book.id)).size, books.length);
  assert.equal(ordered[0].author, "J. R. Ackerley");
  const sample = (author: string, title: string) => ({ ...books[0], id: author + title, author, title });
  assert.deepEqual(
    orderBooks([sample("John Williams", "Stoner"), sample("J. L. Carr", "A Month in the Country"), sample("John Williams", "Augustus")], "author").map((book) => book.title),
    ["A Month in the Country", "Augustus", "Stoner"],
  );
});

test("year markers name each decade once, at its first book", () => {
  const sample = (originalYear: number) => ({ ...books[0], id: String(originalYear), originalYear });
  assert.deepEqual(decadeMarkers([1903, 1908, 1929, 1930, 1935, 2000].map(sample)), [
    { decade: 1900, index: 0 },
    { decade: 1920, index: 2 },
    { decade: 1930, index: 3 },
    { decade: 2000, index: 5 },
  ]);
});

test("spine lettering contrasts with the cloth", () => {
  assert.equal(spineInk("#FFFFFF"), "dark");
  assert.equal(spineInk("#E5C45E"), "dark");
  assert.equal(spineInk("#000000"), "light");
  assert.equal(spineInk("#B65447"), "light");
});

test("thicker books get wider spines, and unknown page counts a typical one", () => {
  assert.ok(spineWidth(400, 260) > spineWidth(104, 260));
  assert.equal(spineWidth(undefined, 260), spineWidth(220, 260));
  assert.equal(spineWidth(300, 250), 25);
});

test("books stand side by side and wrap onto a new shelf when full", () => {
  assert.deepEqual(shelveBooks([20, 30, 25, 40], 80), [
    { row: 0, x: 0, width: 20 },
    { row: 0, x: 20, width: 30 },
    { row: 0, x: 50, width: 25 },
    { row: 1, x: 0, width: 40 },
  ]);
  assert.deepEqual(shelveBooks([50], 10), [{ row: 0, x: 0, width: 50 }]);
  // The scrolling shelf has no width limit, so every book stays on one row.
  assert.deepEqual(shelveBooks([20, 30, 25], Infinity).map((slot) => [slot.row, slot.x]), [[0, 0], [0, 20], [0, 50]]);
});

test("recommendations come from the Books page data, matched by title and author", () => {
  const key = (text: string) => text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
  for (const book of books) {
    const matches = readingList.filter((entry) => key(entry.title) === key(book.title) && key(entry.author.split(" ").pop()!) === key(book.author.split(" ").pop()!));
    assert.equal(matches.length, 1, book.title);
  }
  const ids = recommendedShelfIds(books, readingList);
  assert.equal(ids.has("the-peregrine"), true);
  assert.equal(ids.has("eves-hollywood"), false);
  assert.equal(ids.size, books.filter((book) => readingList.some((entry) => entry.recommended && key(entry.title) === key(book.title) && key(entry.author.split(" ").pop()!) === key(book.author.split(" ").pop()!))).length);
  const shelf = [{ ...books[0], id: "a", title: "Smoke", author: "Ivan Turgenev" }, { ...books[0], id: "b", title: "Unlisted", author: "No One" }];
  assert.deepEqual([...recommendedShelfIds(shelf, [{ title: "Smoke", author: "John Berger", recommended: true }, { title: "Smoke", author: "Ivan Turgenev", recommended: false }])], []);
  assert.deepEqual([...recommendedShelfIds(shelf, [{ title: "smoke", author: "I. Turgenev", recommended: true }])], ["a"]);
});

test("every entry carries a note field, left empty for the owner to write", () => {
  for (const entry of entries) assert.equal(entry.note, "");
});

for (const title of ["Suspicion", "Jernigan", "Tokyo Express", "Green for Danger"]) {
  test(`${title} does not belong in the NYRB project data`, () => {
    assert.equal(entries.some((entry) => entry.title === title), false);
  });
}

test("unknown publisher page counts remain absent rather than invented", () => {
  assert.deepEqual(books.filter((book) => book.pages === undefined).map((book) => book.title), ["The Universal Baseball Association"]);
  for (const book of books.filter((book) => book.pages !== undefined)) {
    assert.ok(Number.isInteger(book.pages) && Number(book.pages) > 0, book.title);
  }
});
