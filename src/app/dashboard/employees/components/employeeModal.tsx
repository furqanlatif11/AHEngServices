"use client"

import { Employee } from "@/types/employee"

const STATUS_CONFIG: Record<string, { label: string; bg: string; color: string; dot: string }> = {
  active:     { label: "Active",      bg: "bg-emerald-50", color: "text-emerald-700", dot: "bg-emerald-500" },
  inactive:   { label: "Inactive",    bg: "bg-gray-100",   color: "text-gray-600",    dot: "bg-gray-400"    },
  "on-leave": { label: "On Leave",    bg: "bg-amber-50",   color: "text-amber-700",   dot: "bg-amber-500"   },
  terminated: { label: "Terminated",  bg: "bg-red-50",     color: "text-red-700",     dot: "bg-red-500"     },
}

function Row({ label, value }: { label: string; value?: string | number | null }) {
  if (!value && value !== 0) return null
  return (
    <div className="flex gap-4 py-2.5 border-b border-gray-50 last:border-0">
      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider w-36 shrink-0 pt-0.5">
        {label}
      </span>
      <span className="text-sm text-gray-800 font-medium break-all">{value}</span>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 px-1">{title}</p>
      <div className="bg-gray-50 rounded-xl px-4 py-1">{children}</div>
    </div>
  )
}

export default function EmployeeModal({
  employee,
  onClose,
}: {
  employee: Employee & {
    department?: { name: string }
    cnic?: string
    address?: string
    city?: string
    country?: string
    employmentType?: string
    joiningDate?: string
    bankName?: string
    bankAccount?: string
    emergencyContactName?: string
    emergencyContactPhone?: string
  }
  onClose: () => void
}) {
  const status = STATUS_CONFIG[employee.status] ?? STATUS_CONFIG["active"]

  const initials =
    (employee.firstName?.[0] ?? "") + (employee.lastName?.[0] ?? "")

  const joinDate = employee.joiningDate
    ? new Date(employee.joiningDate).toLocaleDateString("en-PK", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">

        {/* ── Header ──────────────────────────────────────────────── */}
        <div className="bg-gray-950 px-6 py-6 shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="w-14 h-14 rounded-2xl bg-gray-700 flex items-center justify-center text-xl font-bold text-white shrink-0">
                {initials}
              </div>

              {/* Name + meta */}
              <div>
                <h2 className="text-xl font-bold text-white leading-tight">
                  {employee.firstName} {employee.lastName}
                </h2>
                <p className="text-gray-400 text-sm mt-0.5">
                  {employee.designation || "—"}
                  {employee.department?.name ? ` · ${employee.department.name}` : ""}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.color}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                    {status.label}
                  </span>
                  {employee.employmentType && (
                    <span className="text-xs text-gray-500 bg-gray-800 px-2.5 py-1 rounded-full">
                      {employee.employmentType}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Close */}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors shrink-0"
            >
              ✕
            </button>
          </div>

          {/* Key stats strip */}
          <div className="grid grid-cols-3 gap-3 mt-5">
            {[
              { label: "Employee ID", value: employee.employeeId },
              { label: "Monthly Salary", value: employee.salary ? `PKR ${Number(employee.salary).toLocaleString()}` : "—" },
              { label: "Joined", value: joinDate ?? "—" },
            ].map((item) => (
              <div key={item.label} className="bg-gray-800/60 rounded-xl px-3 py-2.5">
                <p className="text-xs text-gray-500">{item.label}</p>
                <p className="text-sm font-semibold text-white mt-0.5 truncate">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Scrollable body ─────────────────────────────────────── */}
        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">

          {/* Contact */}
          <Section title="Contact">
            <Row label="Email"   value={employee.email} />
            <Row label="Phone"   value={employee.phone} />
            <Row label="CNIC"    value={employee.cnic} />
            <Row label="Address" value={employee.address} />
            <Row label="City"    value={employee.city} />
            <Row label="Country" value={employee.country} />
          </Section>

          {/* Banking — only show if any banking info exists */}
          {(employee.bankName || employee.bankAccount) && (
            <Section title="Banking">
              <Row label="Bank Name"       value={employee.bankName} />
              <Row label="Account Number"  value={employee.bankAccount} />
            </Section>
          )}

          {/* Emergency Contact */}
          {(employee.emergencyContactName || employee.emergencyContactPhone) && (
            <Section title="Emergency Contact">
              <Row label="Name"  value={employee.emergencyContactName} />
              <Row label="Phone" value={employee.emergencyContactPhone} />
            </Section>
          )}
        </div>

        {/* ── Footer ──────────────────────────────────────────────── */}
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}