import { useMemo, useState } from "react";
import { DetailLayout } from "@/components/DetailLayout";
import { CollectionTable, type Column } from "@/components/CollectionTable";
import { CollectionSearch } from "@/components/CollectionSearch";
import { records } from "@/data/records";
import { selectRecords } from "@/data/recordSelection";
import { COLLECTION_RECENCY_SORT } from "@/lib/collectionRecency";

type Record = (typeof records)[number];

const columns: Column<Record>[] = [
  { key: "artist", label: "Artist", tone: "muted" },
  { key: "album", label: "Album", tone: "primary" },
  { key: "year", label: "Year", tone: "muted", hiddenOnMobile: true },
];

export default function Records() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("all");
  const vinylOnly = tab === "vinyl";

  const filtered = useMemo(() => selectRecords(records, query, vinylOnly), [query, vinylOnly]);
  const scopeCount = vinylOnly ? records.filter((record) => record.vinyl).length : records.length;

  return (
    <DetailLayout title="Records">
      <p className="lead">
        A relatively exhaustive list of records I like. Updated often. Vinyl is highlighted.
      </p>

      <CollectionSearch
        value={query}
        onChange={setQuery}
        placeholder={`Search ${scopeCount} ${vinylOnly ? "vinyl " : ""}records`}
        tabs={{
          value: tab,
          onChange: setTab,
          options: [
            { value: "all", label: "All" },
            { value: "vinyl", label: "Vinyl" },
          ],
        }}
      />

      <CollectionTable
        items={filtered}
        columns={columns}
        initialSort={COLLECTION_RECENCY_SORT}
        isHighlighted={(record) => Boolean(record.vinyl)}
      />

      {filtered.length === 0 && (
        <p className="text-muted-foreground mt-8">
          {vinylOnly && scopeCount === 0 ? "No vinyl records marked yet." : "No records match your search."}
        </p>
      )}
    </DetailLayout>
  );
}
