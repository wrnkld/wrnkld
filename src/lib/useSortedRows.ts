import { useMemo, useState } from "react";
import { compareValues, nextSort, sortRows, type SortDirection, type SortState } from "./sorting";

export type { SortDirection } from "./sorting";

export function useSortedRows<T, Field extends Extract<keyof T, string>>(
  rows: T[],
  initialField: Field | null,
  initialDirection: SortDirection = "asc",
  compare = compareValues,
) {
  const [sort, setSort] = useState<SortState<Field>>({ field: initialField, direction: initialDirection });
  const sortedRows = useMemo(() => sortRows(rows, sort, compare), [rows, sort, compare]);
  const handleSort = (field: Field) => setSort((current) => nextSort(current, field));

  return { sortedRows, handleSort, sortField: sort.field, sortDirection: sort.direction };
}
