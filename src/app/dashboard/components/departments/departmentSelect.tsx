// components/DepartmentSelect.tsx
"use client";

import { useState } from "react";
import { Plus, Loader2, Check, Building2 } from "lucide-react";

interface Department {
  id: string;
  name: string;
  _count?: { employees: number };
}

interface Props {
  departments: Department[];
  value: string;
  onChange: (id: string) => void;
  onDepartmentCreated: (dept: Department) => void;
  className?: string;
}

export default function DepartmentSelect({
  departments,
  value,
  onChange,
  onDepartmentCreated,
  className = "",
}: Props) {
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName]       = useState("");
  const [creating, setCreating]     = useState(false);
  const [createError, setCreateError] = useState("");
  const [justCreated, setJustCreated] = useState("");

  const inputCls =
    "w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all";

  async function handleCreate() {
    if (!newName.trim()) return;
    setCreating(true);
    setCreateError("");

    try {
      const res = await fetch("/api/departments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName.trim() }),
      });

      if (res.status === 409) {
        setCreateError("A department with this name already exists.");
        return;
      }
      if (!res.ok) {
        setCreateError("Failed to create department. Try again.");
        return;
      }

      const dept: Department = await res.json();
      onDepartmentCreated(dept);
      onChange(dept.id);
      setJustCreated(dept.name);
      setNewName("");
      setShowCreate(false);

      // Clear the "just created" flash after 3 s
      setTimeout(() => setJustCreated(""), 3000);
    } catch {
      setCreateError("Network error. Please try again.");
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="space-y-2">
      {/* ── Selector ── */}
      <div className="flex gap-2">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputCls} ${className} flex-1`}
        >
          <option value="">— No Department —</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
              {d._count?.employees !== undefined
                ? ` (${d._count.employees})`
                : ""}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => { setShowCreate((s) => !s); setCreateError(""); }}
          title="Create new department"
          className={`shrink-0 w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${
            showCreate
              ? "border-gray-900 bg-gray-900 text-white"
              : "border-gray-200 bg-white text-gray-500 hover:border-gray-400 hover:text-gray-800"
          }`}
        >
          <Plus className={`w-4 h-4 transition-transform ${showCreate ? "rotate-45" : ""}`} />
        </button>
      </div>

      {/* ── Just-created flash ── */}
      {justCreated && (
        <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium px-1">
          <Check className="w-3.5 h-3.5" />
          &quot;{justCreated}&quot; created and selected
        </div>
      )}

      {/* ── Inline create form ── */}
      {showCreate && (
        <div className="border border-gray-200 rounded-xl bg-gray-50 p-3 space-y-2">
          <div className="flex items-center gap-2 mb-1">
            <Building2 className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              New Department
            </span>
          </div>

          <div className="flex gap-2">
            <input
              autoFocus
              value={newName}
              onChange={(e) => { setNewName(e.target.value); setCreateError(""); }}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleCreate(); } }}
              placeholder="e.g. Product Design"
              className="flex-1 bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
            />
            <button
              type="button"
              onClick={handleCreate}
              disabled={creating || !newName.trim()}
              className="px-4 py-2 rounded-lg bg-gray-900 text-white text-xs font-semibold hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
            >
              {creating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Plus className="w-3.5 h-3.5" />
              )}
              {creating ? "Creating…" : "Create"}
            </button>
          </div>

          {createError && (
            <p className="text-xs text-red-500">{createError}</p>
          )}
        </div>
      )}
    </div>
  );
}