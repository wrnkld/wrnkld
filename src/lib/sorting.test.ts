/// <reference types="node" />
import { test } from "node:test";
import { strict as assert } from "node:assert";
import { compareCollectionValues, compareValues, nextSort, sortRows } from "./sorting";

const rows = [{ id: 2, title: "zebra" }, { id: 10, title: "Alpha" }, { id: 1, title: "alpha" }];

test("numeric sorting preserves descending IDs without mutating source rows", () => {
  assert.deepEqual(sortRows(rows, { field: "id", direction: "desc" }).map((row) => row.id), [10, 2, 1]);
  assert.deepEqual(rows.map((row) => row.id), [2, 10, 1]);
});

test("an omitted initial field preserves input order and reference", () => {
  assert.equal(sortRows(rows, { field: null, direction: "asc" }), rows);
});

test("collections keep case-insensitive stable text ordering", () => {
  assert.equal(compareCollectionValues("Alpha", "alpha"), 0);
  assert.deepEqual(sortRows(rows, { field: "title", direction: "asc" }, compareCollectionValues).map((row) => row.id), [10, 1, 2]);
  assert.deepEqual(sortRows(rows, { field: "title", direction: "desc" }, compareCollectionValues).map((row) => row.id), [2, 10, 1]);
});

test("case-study comparison keeps locale-sensitive text and numeric ordering", () => {
  assert.equal(compareValues("Alpha", "alpha"), "Alpha".localeCompare("alpha"));
  assert.equal(compareValues(10, 2), 8);
});

test("first click starts ascending, repeats toggle, and another field resets ascending", () => {
  const first = nextSort<"id" | "title">({ field: "id", direction: "desc" }, "title");
  assert.deepEqual(first, { field: "title", direction: "asc" });
  const repeat = nextSort(first, "title");
  assert.deepEqual(repeat, { field: "title", direction: "desc" });
  assert.deepEqual(nextSort(repeat, "title"), first);
  assert.deepEqual(nextSort(repeat, "id"), { field: "id", direction: "asc" });
});