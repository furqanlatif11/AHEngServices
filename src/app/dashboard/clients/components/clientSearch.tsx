"use client";

type ClientSearchProps = {
  search: string;
  setSearch: (value: string) => void;
};

export default function ClientSearch({ search, setSearch }: ClientSearchProps) {
  return (
    <div className="px-6">
      <input
        type="text"
        placeholder="Search clients..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="min-w-[500px] px-3 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-purple-500"
      />
    </div>
  );
}
