import { compareCollectionValues, sortRows } from "./sorting";

export const COLLECTION_RECENCY_SORT = { key: "id", direction: "desc" } as const;

export function selectNewest<T extends { id: number }>(rows: T[], count: number) {
  const { direction } = COLLECTION_RECENCY_SORT;
  const field = COLLECTION_RECENCY_SORT.key as Extract<keyof T, string>;
  return sortRows(rows, { field, direction }, compareCollectionValues).slice(0, count);
}
