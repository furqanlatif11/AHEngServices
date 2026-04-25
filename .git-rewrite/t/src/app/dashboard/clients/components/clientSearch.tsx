"use client";

type ClientSearchProps = {
  search: string;
  setSearch: (value: string) => void;
};

export default function ClientSearch({ search, setSearch }: ClientSearchProps) {
  return (
    <div className="p-6">
      <input
        type="text"
        placeholder="Search clients..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-sm px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}
