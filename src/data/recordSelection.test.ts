/// <reference types="node" />
import { test } from "node:test";
import { strict as assert } from "node:assert";
import { selectRecords } from "./recordSelection";

const records = [
  { id: 1, artist: "Artist A", album: "Album A", year: 2000, vinyl: true },
  { id: 2, artist: "Artist B", album: "Album B", year: 1992, vinyl: false },
  { id: 3, artist: "Artist C", album: "Album C", year: 2000 },
];

test("All includes vinyl, non-vinyl and unmarked records", () => {
  assert.deepEqual(selectRecords(records, "", false).map((record) => record.id), [1, 2, 3]);
});

test("Vinyl includes only records explicitly marked as vinyl", () => {
  assert.deepEqual(selectRecords(records, "", true).map((record) => record.id), [1]);
});

test("search stays within the selected Vinyl scope", () => {
  assert.deepEqual(selectRecords(records, " 2000 ", true).map((record) => record.id), [1]);
  assert.deepEqual(selectRecords(records, "Artist B", true), []);
});