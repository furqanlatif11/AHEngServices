"use client";

import { Search } from "lucide-react";

type ClientSearchProps = {
  search: string;
  setSearch: (value: string) => void;
};

export default function ClientSearch({ search, setSearch }: ClientSearchProps) {
  return (
    <label className="relative block w-full sm:w-64">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
      />
      <input
        type="text"
        placeholder="Search clients..."
        aria-label="Search clients"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="h-10 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand/30"
      />
    </label>
  );
}
