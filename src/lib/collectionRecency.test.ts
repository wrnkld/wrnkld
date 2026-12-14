/// <reference types="node" />
import { test } from "node:test";
import { strict as assert } from "node:assert";
import { COLLECTION_RECENCY_SORT, selectNewest } from "./collectionRecency";

test("homepage previews and collection tables share newest-first ID ordering", () => {
  const rows = [{ id: 2 }, { id: 10 }, { id: 1 }];

  assert.deepEqual(COLLECTION_RECENCY_SORT, { key: "id", direction: "desc" });
  assert.deepEqual(selectNewest(rows, 2).map((row) => row.id), [10, 2]);
  assert.deepEqual(selectNewest(rows, rows.length).map((row) => row.id), [10, 2, 1]);
  assert.deepEqual(rows.map((row) => row.id), [2, 10, 1]);
});
