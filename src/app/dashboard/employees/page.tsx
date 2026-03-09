"use client";

import { useEffect, useState } from "react";
import { Employee } from "@/types/employee";
import EmployeeModal from "./components/employeeModal";
import PayrollModal from "./components/payrollModal";
import AttendanceManager from "./components/attendanecManager";
import Link from "next/link";

type StatusFilter = "all" | "active" | "inactive" | "on-leave" | "terminated";

interface EmployeeWithPayroll extends Employee {
  payrolls?: Array<{ status: string }>
}

const STATUS_CONFIG: Record<string, { label: string; bg: string; color: string; dot: string }> = {
  active:     { label: "Active",     bg: "bg-emerald-50", color: "text-emerald-700", dot: "bg-emerald-500" },
  inactive:   { label: "Inactive",   bg: "bg-gray-100",   color: "text-gray-500",    dot: "bg-gray-400"    },
  "on-leave": { label: "On Leave",   bg: "bg-amber-50",   color: "text-amber-700",   dot: "bg-amber-500"   },
  terminated: { label: "Terminated", bg: "bg-red-50",     color: "text-red-700",     dot: "bg-red-500"     },
};

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [payrollEmployee, setPayrollEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    payrollPending: 0,
  });

  useEffect(() => { loadEmployees() }, []);

  async function loadEmployees() {
    setLoading(true);
    try {
      const res = await fetch("/api/employees");
      if (!res.ok) {
        console.error("Failed to fetch employees:", res.status);
        setEmployees([]);
        return;
      }
      const data: unknown = await res.json();
      
      // Validate that data is actually an array
      if (!Array.isArray(data)) {
        console.error("API returned invalid data format:", data);
        setEmployees([]);
        return;
      }
      
      setEmployees(data as Employee[]);
      setStats({
        total: data.length,
        active: data.filter((e: unknown) => {
          const emp = e as EmployeeWithPayroll;
          return emp.status === "active";
        }).length,
        payrollPending: data.filter((e: unknown) => {
          const emp = e as EmployeeWithPayroll;
          return emp.payrolls?.some((p: { status: string }) => p.status === "pending");
        }).length,
      });
    } catch (err) {
      console.error("Error loading employees:", err);
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  }

  const filtered = employees.filter((e) => {
    const matchesSearch =
      `${e.firstName} ${e.lastName} ${e.employeeId} ${e.designation ?? ""} ${e.email ?? ""}`
        .toLowerCase()
        .includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || e.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = employees.reduce((acc, e) => {
    acc[e.status] = (acc[e.status] ?? 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="p-6 space-y-6">

      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Employees</h1>
          <p className="text-sm text-gray-500 mt-0.5">{stats.total} team members</p>
        </div>
        <Link
          href="/dashboard/employees/create"
          className="bg-gray-950 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors"
        >
          + Add Employee
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Employees", value: stats.total,          color: "text-gray-900" },
          { label: "Active",          value: stats.active,         color: "text-emerald-600" },
          { label: "Pending Payroll", value: stats.payrollPending, color: "text-amber-600" },
        ].map((s) => (
          <div key={s.label} className="bg-white border border-gray-200 rounded-2xl p-5">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{s.label}</p>
            <p className={`text-3xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Attendance */}
      <AttendanceManager employees={employees} />

      {/* Search + filters */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100 flex flex-wrap gap-3 items-center">

          {/* Search input */}
          <div className="relative flex-1 min-w-[220px]">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
            <input
              placeholder="Search by name, ID, email, designation..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 bg-gray-50"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
              >
                ✕
              </button>
            )}
          </div>

          {/* Status filter pills */}
          <div className="flex gap-1.5 flex-wrap">
            {(["all", "active", "inactive", "on-leave", "terminated"] as StatusFilter[]).map((s) => {
              const count = s === "all" ? employees.length : (statusCounts[s] ?? 0);
              const cfg = s !== "all" ? STATUS_CONFIG[s] : null;
              const active = statusFilter === s;
              return (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                    active
                      ? s === "all"
                        ? "bg-gray-900 text-white border-gray-900"
                        : `${cfg!.bg} ${cfg!.color} border-current`
                      : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"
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

        {/* Results count */}
        {(search || statusFilter !== "all") && (
          <div className="px-4 py-2 bg-gray-50 border-b border-gray-100 text-xs text-gray-500">
            Showing <span className="font-semibold text-gray-700">{filtered.length}</span> of {employees.length} employees
            {search && <> matching <span className="font-semibold text-gray-700">&quot;{search}&quot;</span></>}
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wider">
                <th className="px-5 py-3 text-left font-semibold">Employee</th>
                <th className="px-4 py-3 text-left font-semibold">Designation</th>
                <th className="px-4 py-3 text-left font-semibold">Status</th>
                <th className="px-4 py-3 text-left font-semibold">Salary</th>
                <th className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                // Skeleton rows
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse" />
                        <div className="space-y-1.5">
                          <div className="h-3 w-28 bg-gray-200 rounded animate-pulse" />
                          <div className="h-2.5 w-16 bg-gray-100 rounded animate-pulse" />
                        </div>
                      </div>
                    </td>
                    {[1,2,3,4].map(j => (
                      <td key={j} className="px-4 py-3">
                        <div className="h-3 w-20 bg-gray-100 rounded animate-pulse" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-14 text-gray-400">
                    <p className="text-3xl mb-2">🔍</p>
                    <p className="font-medium text-gray-500">No employees found</p>
                    {search && (
                      <p className="text-xs mt-1">
                        Try a different search or{" "}
                        <button onClick={() => setSearch("")} className="text-gray-700 underline">clear it</button>
                      </p>
                    )}
                  </td>
                </tr>
              ) : (
                filtered.map((emp) => {
                  const status = STATUS_CONFIG[emp.status] ?? STATUS_CONFIG["active"];
                  return (
                    <tr
                      key={emp.id}
                      className="hover:bg-gray-50/80 transition-colors group"
                    >
                      {/* Employee */}
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600 shrink-0">
                            {emp.firstName[0]}{emp.lastName[0]}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">
                              {emp.firstName} {emp.lastName}
                            </p>
                            <p className="text-xs text-gray-400">{emp.employeeId}</p>
                          </div>
                        </div>
                      </td>

                      {/* Designation */}
                      <td className="px-4 py-3 text-gray-600">
                        {emp.designation || <span className="text-gray-300">—</span>}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${status.bg} ${status.color}`}
                          style={{ borderColor: "transparent" }}>
                          <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                          {status.label}
                        </span>
                      </td>

                      {/* Salary */}
                      <td className="px-4 py-3 font-mono text-sm text-gray-700">
                        {emp.salary
                          ? `PKR ${Number(emp.salary).toLocaleString()}`
                          : <span className="text-gray-300 font-sans">—</span>
                        }
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => setSelectedEmployee(emp)}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-gray-200 text-gray-600 hover:bg-gray-100 transition-colors"
                          >
                            View
                          </button>
                          <Link
                            href={`/dashboard/employees/${emp.id}/edit`}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-blue-200 text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => setPayrollEmployee(emp)}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-purple-200 text-purple-700 bg-purple-50 hover:bg-purple-100 transition-colors"
                          >
                            Payroll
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

        {/* Footer count */}
        {!loading && filtered.length > 0 && (
          <div className="px-5 py-3 border-t border-gray-100 text-xs text-gray-400">
            {filtered.length} employee{filtered.length !== 1 ? "s" : ""}
          </div>
        )}
      </div>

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
    </div>
  );
}