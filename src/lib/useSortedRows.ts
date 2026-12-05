import { useMemo, useState } from "react";

export type SortDirection = "asc" | "desc";

export function useSortedRows<T, Field extends Extract<keyof T, string>>(
  rows: T[],
  initialField: Field,
  initialDirection: SortDirection = "asc",
) {
  const [sortField, setSortField] = useState<Field>(initialField);
  const [sortDirection, setSortDirection] = useState<SortDirection>(initialDirection);

  const sortedRows = useMemo(() => {
    return [...rows].sort((a, b) => {
      const av = a[sortField];
      const bv = b[sortField];
      const comparison =
        typeof av === "string" && typeof bv === "string"
          ? av.localeCompare(bv)
          : Number(av) - Number(bv);
      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [rows, sortField, sortDirection]);

  const handleSort = (field: Field) => {
    if (sortField === field) {
      setSortDirection((direction) => (direction === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  return { sortedRows, handleSort };
}
