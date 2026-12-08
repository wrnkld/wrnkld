import type { Record } from "../types";

export function selectRecords(records: Record[], query: string, vinylOnly: boolean) {
  const q = query.trim().toLowerCase();
  return records.filter((record) => {
    if (vinylOnly && !record.vinyl) return false;
    return !q || record.album.toLowerCase().includes(q) ||
      record.artist.toLowerCase().includes(q) || String(record.year).includes(q);
  });
}