"use client";

import React from "react";
import { INDUSTRIES, PROJECTS } from "./projects-data";
import { X, Search } from "lucide-react";

interface ProjectListProps {
  selectedIndustries: string[];
  onToggleIndustry: (id: string) => void;
  allTags: string[];
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
}

const ProjectList: React.FC<ProjectListProps> = ({
  selectedIndustries,
  onToggleIndustry,
  allTags,
  selectedTags,
  onToggleTag,
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
}) => {
  // counts per industry
  const counts = React.useMemo(() => {
    const map = new Map<string, number>();
    INDUSTRIES.forEach((i) => map.set(i.id, 0));
    PROJECTS.forEach((p) => map.set(p.industry, (map.get(p.industry) || 0) + 1));
    return map;
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

      {/* ================= TOP HEADING ================= */}
     
      {/* ================= FILTERS ================= */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 md:p-5 flex flex-col gap-4">

        {/* Search + Sort */}
        <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search projects, clients, keywords..."
              className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:ring-1 focus:ring-sky-300 focus:border-sky-300 outline-none transition"
            />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 font-medium hidden md:block">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:ring-1 focus:ring-sky-300 focus:border-sky-300 outline-none"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
        </div>

        {/* Industries */}
        <div className="flex flex-wrap gap-2">
          {INDUSTRIES.map((ind) => {
            const active = selectedIndustries.includes(ind.id);
            const count = counts.get(ind.id) || 0;
            return (
              <button
                key={ind.id}
                onClick={() => onToggleIndustry(ind.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  active
                    ? "bg-sky-600 text-white border border-sky-600 shadow-sm"
                    : "bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200"
                }`}
              >
                <span>{ind.label}</span>
                <span className="bg-white/20 px-1.5 py-0.5 rounded-full text-xs">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {allTags.slice(0, 12).map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                onClick={() => onToggleTag(tag)}
                className={`px-3 py-1.5 text-xs rounded-lg border transition duration-200 ${
                  active
                    ? "bg-sky-100 text-sky-700 border-sky-200"
                    : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Clear Filters */}
        <div className="flex justify-end">
          <button
            onClick={() => {
              onSearchChange("");
              onSortChange("featured");
              selectedIndustries.slice().forEach((id) => onToggleIndustry(id));
              selectedTags.slice().forEach((t) => onToggleTag(t));
            }}
            className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 transition"
          >
            <X size={14} /> Clear
          </button>
        </div>
      </div>

      
    </div>
  );
};

export default ProjectList;
