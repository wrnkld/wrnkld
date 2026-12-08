export type SortDirection = "asc" | "desc";
export type SortState<Field extends string> = {
  field: Field | null;
  direction: SortDirection;
};

export function compareValues(a: unknown, b: unknown) {
  return typeof a === "string" && typeof b === "string"
    ? a.localeCompare(b)
    : Number(a) - Number(b);
}

export function compareCollectionValues(a: unknown, b: unknown) {
  return typeof a === "number" && typeof b === "number"
    ? a - b
    : String(a).localeCompare(String(b), undefined, { sensitivity: "base" });
}

export function nextSort<Field extends string>(sort: SortState<Field>, field: Field): SortState<Field> {
  return {
    field,
    direction: sort.field === field && sort.direction === "asc" ? "desc" : "asc",
  };
}

export function sortRows<T, Field extends Extract<keyof T, string>>(
  rows: T[],
  sort: SortState<Field>,
  compare = compareValues,
) {
  const { field, direction } = sort;
  if (field === null) return rows;
  const factor = direction === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => compare(a[field], b[field]) * factor);
}