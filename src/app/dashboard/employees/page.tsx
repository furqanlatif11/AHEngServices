"use client";

import { useEffect, useState, useCallback } from "react";
import { Employee } from "@/types/employee";
import EmployeeModal from "./components/employeeModal";
import PayrollModal from "./components/payrollModal";
import AttendanceManager from "./components/attendanecManager";
import Link from "next/link";
import { Trash2, AlertTriangle, Loader2 } from "lucide-react";
import {
  DashboardPage,
  DashboardPageHeader,
  DashboardPanel,
} from "../components/common/DashboardPrimitives";

// ── Types ──────────────────────────────────────────────────────────────────
type StatusFilter = "all" | "active" | "inactive" | "on-leave" | "terminated";

// Use EmployeeWithPayroll everywhere so we never need to double-cast from Employee[].
interface EmployeeWithPayroll extends Employee {
  payrolls?: Array<{ status: string }>;
}

// ── Config ─────────────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<string, { label: string; bg: string; color: string; dot: string }> = {
  active:     { label: "Active",     bg: "bg-emerald-50", color: "text-emerald-700", dot: "bg-emerald-500" },
  inactive:   { label: "Inactive",   bg: "bg-gray-100",   color: "text-gray-500",    dot: "bg-gray-400"    },
  "on-leave": { label: "On Leave",   bg: "bg-amber-50",   color: "text-amber-700",   dot: "bg-amber-500"   },
  terminated: { label: "Terminated", bg: "bg-red-50",     color: "text-red-700",     dot: "bg-red-500"     },
};

const STATUS_FILTERS: StatusFilter[] = ["all", "active", "inactive", "on-leave", "terminated"];

// ── Delete confirmation modal ──────────────────────────────────────────────
// error prop added so failures show inside the modal — not in a floating toast
// that disappears when deleteTarget is cleared.
function DeleteConfirmModal({
  employee,
  onConfirm,
  onCancel,
  deleting,
  error,
}: {
  employee: EmployeeWithPayroll;
  onConfirm: () => void;
  onCancel: () => void;
  deleting: boolean;
  error: string;
}) {
  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={(e) => { if (e.target === e.currentTarget && !deleting) onCancel(); }}
    >
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="bg-red-50 border-b border-red-100 px-6 py-5 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-900">Delete Employee</h3>
            <p className="text-sm text-gray-500 mt-0.5">This action cannot be undone.</p>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          <p className="text-sm text-gray-700">
            You are about to permanently delete{" "}
            <span className="font-semibold text-gray-900">
              {employee.firstName} {employee.lastName}
            </span>{" "}
            <span className="text-gray-400 font-mono text-xs">({employee.employeeId})</span>.
          </p>

          <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 space-y-1.5">
            <p className="text-xs font-bold text-red-700 uppercase tracking-wider mb-2">
              The following data will be deleted:
            </p>
            {[
              "Employee profile & personal details",
              "All attendance records",
              "All payroll records",
              "All leave requests",
              "All uploaded documents",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-xs text-red-600">
                <span className="w-1 h-1 rounded-full bg-red-400 shrink-0" />
                {item}
              </div>
            ))}
          </div>

          {/* Error shown inline inside the modal so it persists while modal is open */}
          {error && (
            <div className="flex items-center gap-2.5 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3">
          <button
            onClick={onCancel}
            disabled={deleting}
            className="px-5 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors font-medium disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={deleting}
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {deleting
              ? <><Loader2 className="w-4 h-4 animate-spin" /> Deleting…</>
              : <><Trash2 className="w-4 h-4" /> Delete Employee</>
            }
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main page ──────────────────────────────────────────────────────────────
export default function EmployeesPage() {
  // Use EmployeeWithPayroll[] so stats computation never needs double-casting.
  const [employees,        setEmployees]        = useState<EmployeeWithPayroll[]>([]);
  const [search,           setSearch]           = useState("");
  const [statusFilter,     setStatusFilter]     = useState<StatusFilter>("all");
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeWithPayroll | null>(null);
  const [payrollEmployee,  setPayrollEmployee]  = useState<EmployeeWithPayroll | null>(null);
  const [deleteTarget,     setDeleteTarget]     = useState<EmployeeWithPayroll | null>(null);
  const [deleting,         setDeleting]         = useState(false);
  const [deleteError,      setDeleteError]      = useState("");
  const [loading,          setLoading]          = useState(true);
  const [stats,            setStats]            = useState({ total: 0, active: 0, payrollPending: 0 });

  // useCallback so the stable reference satisfies exhaustive-deps in useEffect.
  const loadEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/employees");
      if (!res.ok) { setEmployees([]); return; }
      const data: unknown = await res.json();
      if (!Array.isArray(data)) { setEmployees([]); return; }

      // Cast once here — all downstream code uses the typed array directly.
      const list = data as EmployeeWithPayroll[];
      setEmployees(list);
      setStats({
        total:          list.length,
        active:         list.filter((e) => e.status === "active").length,
        payrollPending: list.filter((e) => e.payrolls?.some((p) => p.status === "pending")).length,
      });
    } catch (err) {
      console.error("Error loading employees:", err);
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadEmployees(); }, [loadEmployees]);

  // ── Delete handler ─────────────────────────────────────────────────────
  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError("");

    try {
      const res = await fetch(`/api/employees/${deleteTarget.id}`, { method: "DELETE" });

      if (res.ok) {
        // Update local state immediately — avoids a full refetch round-trip.
        setEmployees((prev) => prev.filter((e) => e.id !== deleteTarget.id));
        setStats((prev) => ({
          ...prev,
          total:  prev.total - 1,
          active: deleteTarget.status === "active" ? prev.active - 1 : prev.active,
        }));
        setDeleteTarget(null);
        setDeleteError("");
      } else {
        // Parse the `error` field our route always returns on failure.
        let message = `Delete failed (${res.status}). Please try again.`;
        try {
          const body = await res.json() as { error?: string };
          if (typeof body.error === "string" && body.error) message = body.error;
        } catch { /* empty body — keep default */ }
        setDeleteError(message);
      }
    } catch {
      setDeleteError("Network error — please check your connection and try again.");
    } finally {
      setDeleting(false);
    }
  }

  // ── Derived state ──────────────────────────────────────────────────────
  const filtered = employees.filter((e) => {
    const matchSearch =
      `${e.firstName} ${e.lastName} ${e.employeeId} ${e.designation ?? ""} ${e.email ?? ""}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || e.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const statusCounts = employees.reduce<Record<string, number>>((acc, e) => {
    acc[e.status] = (acc[e.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <DashboardPage>
      <DashboardPageHeader
        title="Employees"
        description={`${stats.total} team members`}
        actions={
          <Link
            href="/dashboard/employees/create"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand/90"
          >
            + Add Employee
          </Link>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: "Total Employees", value: stats.total,          color: "text-gray-900"    },
          { label: "Active",          value: stats.active,         color: "text-emerald-600" },
          { label: "Pending Payroll", value: stats.payrollPending, color: "text-amber-600"   },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-line bg-surface p-4 shadow-sm sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">{s.label}</p>
            <p className={`mt-1 text-2xl font-semibold tabular-nums ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Attendance */}
      <AttendanceManager employees={employees} />

      {/* Table card */}
      <DashboardPanel contentClassName="divide-y divide-line">

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 px-4 py-3 sm:px-5">

          {/* Search */}
          <div className="relative flex-1 min-w-[220px]">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
            <input
              placeholder="Search by name, ID, email, designation..."
              aria-label="Search employees"
              className="w-full rounded-lg border border-line bg-surface py-2 pl-9 pr-4 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand/30"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs">
                ✕
              </button>
            )}
          </div>

          {/* Status filter pills */}
          <div className="flex flex-wrap gap-1.5">
            {STATUS_FILTERS.map((s) => {
              const count  = s === "all" ? employees.length : (statusCounts[s] ?? 0);
              const cfg    = s !== "all" ? STATUS_CONFIG[s] : null;
              const active = statusFilter === s;
              return (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                    active
                      ? s === "all"
                        ? "bg-brand text-white border-brand"
                        : `${cfg!.bg} ${cfg!.color} border-current`
                      : "bg-surface text-muted border-line hover:border-brand/40"
                  }`}
                >
                  {cfg && active && <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />}
                  {s === "all" ? "All" : STATUS_CONFIG[s].label}
                  <span className={`ml-0.5 ${active && s !== "all" ? "opacity-70" : "text-gray-400"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results info */}
        {(search || statusFilter !== "all") && (
          <div className="bg-canvas px-4 py-2 text-xs text-muted sm:px-5">
            Showing <span className="font-semibold text-text">{filtered.length}</span> of {employees.length} employees
            {search && <> matching <span className="font-semibold text-text">&quot;{search}&quot;</span></>}
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="bg-canvas text-xs uppercase tracking-wider text-muted">
                <th className="px-5 py-3 text-left font-semibold">Employee</th>
                <th className="px-4 py-3 text-left font-semibold">Designation</th>
                <th className="px-4 py-3 text-left font-semibold">Status</th>
                <th className="px-4 py-3 text-left font-semibold">Date Joined</th>
                {/* <th className="px-4 py-3 text-left font-semibold">Salary</th> */}
                <th className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 animate-pulse rounded-full bg-line motion-reduce:animate-none" />
                        <div className="space-y-1.5">
                          <div className="h-3 w-28 animate-pulse rounded bg-line motion-reduce:animate-none" />
                          <div className="h-2.5 w-16 animate-pulse rounded bg-line motion-reduce:animate-none" />
                        </div>
                      </div>
                    </td>
                    {[1, 2, 3, 4].map((j) => (
                      <td key={j} className="px-4 py-3">
                        <div className="h-3 w-20 animate-pulse rounded bg-line motion-reduce:animate-none" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-14 text-center text-muted">
                    <p className="mb-2 text-3xl">⌕</p>
                    <p className="font-medium text-text">No employees found</p>
                    {search && (
                      <p className="text-xs mt-1">
                        Try a different search or{" "}
                        <button onClick={() => setSearch("")} className="text-brand underline underline-offset-2">clear it</button>
                      </p>
                    )}
                  </td>
                </tr>
              ) : (
                filtered.map((emp) => {
                  const cfg = STATUS_CONFIG[emp.status] ?? STATUS_CONFIG["active"];
                  return (
                    <tr key={emp.id} className="group transition-colors hover:bg-brand-soft/40">

                      {/* Employee */}
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand">
                            {emp.firstName[0]}{emp.lastName[0]}
                          </div>
                          <div>
                            <p className="font-semibold text-text">{emp.firstName} {emp.lastName}</p>
                            <p className="text-xs text-muted">{emp.employeeId}</p>
                          </div>
                        </div>
                      </td>

                      {/* Designation */}
                      <td className="px-4 py-3 text-muted">
                        {emp.designation || <span className="text-line">—</span>}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.bg} ${cfg.color}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                          {cfg.label}
                        </span>
                      </td>

                      {/* Salary */}
                      {/* <td className="px-4 py-3 font-mono text-sm text-gray-700">
                        {emp.salary
                          ? `PKR ${Number(emp.salary).toLocaleString()}`
                          : <span className="text-gray-300 font-sans">—</span>
                        }
                      </td> */}
                      {/* Date Joined */}
                      <td className="px-4 py-3 text-muted">
                        {emp.joiningDate
                          ? new Date(emp.joiningDate).toLocaleDateString(undefined, {
                              year: "numeric", month: "long", day: "numeric",
                            })
                          : <span className="text-line">—</span>
                        }
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                          <button
                            onClick={() => setSelectedEmployee(emp)}
                            className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:bg-canvas"
                          >
                            View
                          </button>
                          <Link
                            href={`/dashboard/employees/${emp.id}/edit`}
                            className="rounded-lg border border-brand/20 bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand transition-colors hover:bg-brand/10"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => setPayrollEmployee(emp)}
                            className="rounded-lg border border-brand/20 px-3 py-1.5 text-xs font-semibold text-brand transition-colors hover:bg-brand-soft"
                          >
                            Payroll
                          </button>
                          <button
                            onClick={() => { setDeleteTarget(emp); setDeleteError(""); }}
                            className="flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-100"
                            title={`Delete ${emp.firstName} ${emp.lastName}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        {!loading && filtered.length > 0 && (
          <div className="px-5 py-3 text-xs text-muted">
            {filtered.length} employee{filtered.length !== 1 ? "s" : ""}
          </div>
        )}
      </DashboardPanel>

      {/* ── Modals ──────────────────────────────────────────────────────── */}
      {selectedEmployee && (
        <EmployeeModal
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
        />
      )}

      {payrollEmployee && (
        <PayrollModal
          employee={payrollEmployee}
          onClose={() => setPayrollEmployee(null)}
        />
      )}

      {/* Single modal mount — error lives inside modal, not in a separate toast
          that would disappear when deleteTarget is cleared on success. */}
      {deleteTarget && (
        <DeleteConfirmModal
          employee={deleteTarget}
          onConfirm={handleDelete}
          onCancel={() => { setDeleteTarget(null); setDeleteError(""); }}
          deleting={deleting}
          error={deleteError}
        />
      )}
    </DashboardPage>
  );
}