"use client"

import { useEffect, useState } from "react"
import { Employee } from "@/types/employee"

interface PayrollRecord {
  id: string
  month: number
  year: number
  basicSalary: number
  bonus: number
  deductions: number
  absenceDeduction: number
  absentDays: number
  halfdayDays: number
  perAbsentDeduction: number
  tax: number
  netSalary: number
  status: string
  paidAt?: string
  attendanceDays?: number
}

interface AttendanceSummary {
  present: number
  absent: number
  late: number
  halfday: number
  leave: number
  totalDays: number
}

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
]

const DEDUCTION_PRESETS = [
  { label: "PKR 500 / absent", value: 500 },
  { label: "PKR 1,000 / absent", value: 1000 },
  { label: "PKR 1,500 / absent", value: 1500 },
  { label: "PKR 2,000 / absent", value: 2000 },
  { label: "Custom", value: -1 },
]

const TAX_SLABS = [
  { min: 0,       max: 50000,    rate: 0    },
  { min: 50000,   max: 100000,   rate: 0.05 },
  { min: 100000,  max: 200000,   rate: 0.10 },
  { min: 200000,  max: 500000,   rate: 0.15 },
  { min: 500000,  max: Infinity, rate: 0.20 },
]

function calcTax(annualGross: number): number {
  let tax = 0
  for (const slab of TAX_SLABS) {
    if (annualGross <= slab.min) break
    const taxable = Math.min(annualGross, slab.max) - slab.min
    tax += taxable * slab.rate
  }
  return tax / 12
}

const fmt = (n: number) =>
  `PKR ${Math.round(n).toLocaleString("en-PK")}`

export default function PayrollModal({
  employee,
  onClose,
}: {
  employee: Employee
  onClose: () => void
}) {
  const now = new Date()
  const [tab, setTab] = useState<"generate" | "history">("generate")

  // Period
  const [month, setMonth] = useState(now.getMonth() + 1)
  const [year, setYear] = useState(now.getFullYear())

  // Earnings
  const [bonus, setBonus] = useState(0)
  const [medicalAllowance, setMedicalAllowance] = useState(0)
  const [transportAllowance, setTransportAllowance] = useState(0)
  const [otherAllowances, setOtherAllowances] = useState(0)

  // Absence deduction config
  const [perAbsentDeduction, setPerAbsentDeduction] = useState(500)
  const [selectedPreset, setSelectedPreset] = useState(500)
  const [customRate, setCustomRate] = useState(500)
  const [isCustom, setIsCustom] = useState(false)

  // Other deductions
  const [providentFund, setProvidentFund] = useState(0)
  const [loanDeduction, setLoanDeduction] = useState(0)
  const [otherDeductions, setOtherDeductions] = useState(0)
  const [applyTax, setApplyTax] = useState(false)

  const [notes, setNotes] = useState("")
  const [saving, setSaving] = useState(false)
  const [showSlip, setShowSlip] = useState(false)
  const [attendanceSummary, setAttendanceSummary] = useState<AttendanceSummary | null>(null)
  const [loadingAttendance, setLoadingAttendance] = useState(false)

  const [history, setHistory] = useState<PayrollRecord[]>([])
  const [loadingHistory, setLoadingHistory] = useState(false)

  // ── Derived values ─────────────────────────────────────────────────────
  const basicSalary = employee.salary || 0
  const totalAllowances = bonus + medicalAllowance + transportAllowance + otherAllowances
  const grossSalary = basicSalary + totalAllowances

  const absentDays = attendanceSummary?.absent ?? 0
  const halfdayDays = attendanceSummary?.halfday ?? 0
  const presentDays = attendanceSummary?.present ?? 0
  const totalMarkedDays = attendanceSummary?.totalDays ?? 0

  // Absence deduction: each absent = full rate, each halfday = half rate
  const absenceDeduction = absentDays * perAbsentDeduction + halfdayDays * (perAbsentDeduction / 2)

  const taxAmount = applyTax ? calcTax(grossSalary * 12) : 0
  const totalDeductions = absenceDeduction + providentFund + loanDeduction + otherDeductions + taxAmount
  const netSalary = Math.max(0, grossSalary - totalDeductions)

  // ── Effects ────────────────────────────────────────────────────────────
  useEffect(() => { fetchAttendanceSummary() }, [month, year])
  useEffect(() => { if (tab === "history") fetchHistory() }, [tab])

  async function fetchAttendanceSummary() {
    setLoadingAttendance(true)
    try {
      const res = await fetch(
        `/api/attendance/summary?employeeId=${employee.id}&month=${month}&year=${year}`
      )
      if (res.ok) setAttendanceSummary(await res.json())
      else setAttendanceSummary(null)
    } catch (e) { setAttendanceSummary(null) }
    finally { setLoadingAttendance(false) }
  }

  async function fetchHistory() {
    setLoadingHistory(true)
    try {
      const res = await fetch(`/api/payroll?employeeId=${employee.id}`)
      if (res.ok) setHistory(await res.json())
    } catch (e) {} finally { setLoadingHistory(false) }
  }

  async function generatePayroll() {
    setSaving(true)
    try {
      const res = await fetch("/api/payroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employeeId: employee.id,
          month,
          year,
          basicSalary,
          bonus,
          medicalAllowance,
          transportAllowance,
          otherAllowances,
          grossSalary,
          absentDays,
          halfdayDays,
          perAbsentDeduction,
          absenceDeduction,
          providentFund,
          loanDeduction,
          otherDeductions,
          tax: taxAmount,
          deductions: totalDeductions,
          netSalary,
          notes,
          attendanceDays: presentDays,
        }),
      })
      if (res.ok) setShowSlip(true)
    } catch (e) {} finally { setSaving(false) }
  }

  async function markAsPaid(id: string) {
    await fetch(`/api/payroll/${id}/pay`, { method: "PATCH" })
    fetchHistory()
  }

  function handlePresetChange(value: number) {
    if (value === -1) {
      setIsCustom(true)
      setPerAbsentDeduction(customRate)
    } else {
      setIsCustom(false)
      setSelectedPreset(value)
      setPerAbsentDeduction(value)
    }
  }

  // ── Small reusable row ─────────────────────────────────────────────────
  const Row = ({
    label, value, sub, highlight, negative,
  }: {
    label: string
    value: number
    sub?: string
    highlight?: boolean
    negative?: boolean
  }) => (
    <div className={`flex justify-between items-center py-2 px-3 rounded-lg ${
      highlight ? "bg-gray-900 text-white mt-1" : "hover:bg-gray-50"
    }`}>
      <div>
        <span className={`text-sm ${highlight ? "text-gray-200 font-semibold" : "text-gray-600"}`}>
          {label}
        </span>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
      <span className={`text-sm font-bold font-mono ${
        highlight ? "text-white text-base" : negative ? "text-red-600" : "text-gray-900"
      }`}>
        {negative && value > 0 ? `− ${fmt(value)}` : fmt(value)}
      </span>
    </div>
  )

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-hidden shadow-2xl flex flex-col">

        {/* Header */}
        <div className="bg-gray-950 text-white px-6 py-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-sm font-bold">
              {employee.firstName[0]}{employee.lastName[0]}
            </div>
            <div>
              <h2 className="font-semibold">{employee.firstName} {employee.lastName}</h2>
              <p className="text-gray-400 text-xs">{employee.employeeId} · {employee.designation}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex gap-1 bg-gray-800 rounded-xl p-1">
              {(["generate", "history"] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all ${
                    tab === t ? "bg-white text-gray-900" : "text-gray-400 hover:text-white"
                  }`}>
                  {t === "generate" ? "Generate" : "History"}
                </button>
              ))}
            </div>
            <button onClick={onClose}
              className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
              ✕
            </button>
          </div>
        </div>

        <div className="overflow-y-auto flex-1">

          {/* ── GENERATE — payslip form ──────────────────────────────── */}
          {tab === "generate" && !showSlip && (
            <div className="p-6 grid grid-cols-2 gap-6">

              {/* LEFT column: inputs */}
              <div className="space-y-5">

                {/* Period */}
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
                    Pay Period
                  </label>
                  <div className="flex gap-2">
                    <select value={month} onChange={e => setMonth(Number(e.target.value))}
                      className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900">
                      {MONTHS.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
                    </select>
                    <select value={year} onChange={e => setYear(Number(e.target.value))}
                      className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900">
                      {[2023, 2024, 2025, 2026].map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </div>
                </div>

                {/* Attendance pull — linked data */}
                <div className={`rounded-xl border overflow-hidden ${
                  attendanceSummary ? "border-blue-100" : "border-gray-200"
                }`}>
                  <div className={`px-4 py-2.5 flex items-center justify-between ${
                    attendanceSummary ? "bg-blue-50" : "bg-gray-50"
                  }`}>
                    <p className="text-xs font-semibold text-blue-700">
                      Attendance — {MONTHS[month - 1]} {year}
                    </p>
                    {loadingAttendance && (
                      <span className="text-xs text-gray-400">Loading...</span>
                    )}
                    {!loadingAttendance && !attendanceSummary && (
                      <span className="text-xs text-gray-400">No data found</span>
                    )}
                  </div>

                  {attendanceSummary ? (
                    <div className="p-3 grid grid-cols-5 gap-2 text-center">
                      {[
                        { label: "Present",  val: attendanceSummary.present,  color: "text-emerald-700", bg: "bg-emerald-50" },
                        { label: "Absent",   val: attendanceSummary.absent,   color: "text-red-700",     bg: "bg-red-50"     },
                        { label: "Late",     val: attendanceSummary.late,     color: "text-amber-700",   bg: "bg-amber-50"   },
                        { label: "Half Day", val: attendanceSummary.halfday,  color: "text-blue-700",    bg: "bg-blue-50"    },
                        { label: "Leave",    val: attendanceSummary.leave,    color: "text-purple-700",  bg: "bg-purple-50"  },
                      ].map((item) => (
                        <div key={item.label} className={`${item.bg} rounded-lg py-2`}>
                          <p className={`text-xl font-bold ${item.color}`}>{item.val}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{item.label}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-gray-400 px-4 py-3">
                      Mark attendance first to auto-calculate absence deductions.
                    </p>
                  )}
                </div>

                {/* ── Absence deduction rate ── */}
                <div className="border border-red-100 rounded-xl overflow-hidden">
                  <div className="bg-red-50 px-4 py-2.5">
                    <p className="text-xs font-semibold text-red-700">Absence Deduction Rate</p>
                    <p className="text-xs text-red-400 mt-0.5">Applied per absent day (half rate for half-days)</p>
                  </div>
                  <div className="p-3 space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      {DEDUCTION_PRESETS.map((p) => (
                        <button key={p.value}
                          onClick={() => handlePresetChange(p.value)}
                          className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all text-left ${
                            (p.value === -1 && isCustom) || (p.value !== -1 && !isCustom && selectedPreset === p.value)
                              ? "bg-red-600 text-white border-red-600"
                              : "bg-white text-gray-600 border-gray-200 hover:border-red-200 hover:text-red-700"
                          }`}>
                          {p.label}
                        </button>
                      ))}
                    </div>

                    {isCustom && (
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">PKR</span>
                        <input
                          type="number" min={0} value={customRate}
                          onChange={e => {
                            setCustomRate(Number(e.target.value))
                            setPerAbsentDeduction(Number(e.target.value))
                          }}
                          placeholder="Enter custom amount per absent"
                          className="w-full border border-red-200 rounded-lg pl-12 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                          autoFocus
                        />
                      </div>
                    )}

                    {/* Live calculation preview */}
                    {attendanceSummary && (absentDays > 0 || halfdayDays > 0) && (
                      <div className="bg-red-50 rounded-lg px-3 py-2 space-y-1">
                        {absentDays > 0 && (
                          <div className="flex justify-between text-xs">
                            <span className="text-red-600">{absentDays} absent × PKR {perAbsentDeduction.toLocaleString()}</span>
                            <span className="font-bold text-red-700">= {fmt(absentDays * perAbsentDeduction)}</span>
                          </div>
                        )}
                        {halfdayDays > 0 && (
                          <div className="flex justify-between text-xs">
                            <span className="text-red-500">{halfdayDays} half-day × PKR {(perAbsentDeduction / 2).toLocaleString()}</span>
                            <span className="font-bold text-red-600">= {fmt(halfdayDays * (perAbsentDeduction / 2))}</span>
                          </div>
                        )}
                        <div className="border-t border-red-200 pt-1 flex justify-between text-xs font-bold">
                          <span className="text-red-700">Total absence deduction</span>
                          <span className="text-red-700">{fmt(absenceDeduction)}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Allowances */}
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
                    Allowances & Bonus
                  </label>
                  <div className="space-y-2">
                    {[
                      { label: "Bonus",               val: bonus,              set: setBonus              },
                      { label: "Medical Allowance",   val: medicalAllowance,   set: setMedicalAllowance   },
                      { label: "Transport Allowance", val: transportAllowance, set: setTransportAllowance },
                      { label: "Other Allowances",    val: otherAllowances,    set: setOtherAllowances    },
                    ].map(({ label, val, set }) => (
                      <div key={label} className="flex items-center gap-2">
                        <label className="text-xs text-gray-500 w-36 shrink-0">{label}</label>
                        <div className="relative flex-1">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">PKR</span>
                          <input type="number" min={0} value={val}
                            onChange={e => set(Number(e.target.value))}
                            className="w-full border border-gray-200 rounded-lg pl-12 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Other deductions */}
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">
                    Other Deductions
                  </label>
                  <div className="space-y-2">
                    {[
                      { label: "Provident Fund",  val: providentFund,  set: setProvidentFund  },
                      { label: "Loan Recovery",   val: loanDeduction,  set: setLoanDeduction  },
                      { label: "Other",           val: otherDeductions, set: setOtherDeductions },
                    ].map(({ label, val, set }) => (
                      <div key={label} className="flex items-center gap-2">
                        <label className="text-xs text-gray-500 w-36 shrink-0">{label}</label>
                        <div className="relative flex-1">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">PKR</span>
                          <input type="number" min={0} value={val}
                            onChange={e => set(Number(e.target.value))}
                            className="w-full border border-gray-200 rounded-lg pl-12 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" />
                        </div>
                      </div>
                    ))}
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={applyTax} onChange={e => setApplyTax(e.target.checked)} className="rounded" />
                      <span className="text-xs text-gray-600">Apply Income Tax (progressive slabs)</span>
                    </label>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-2">Notes (optional)</label>
                  <textarea value={notes} onChange={e => setNotes(e.target.value)}
                    placeholder="Any remarks for this payslip..."
                    rows={2}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none" />
                </div>
              </div>

              {/* RIGHT column: live payslip preview */}
              <div className="space-y-4">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">
                  Live Payslip Preview
                </label>

                {/* Earnings section */}
                <div className="border border-gray-200 rounded-xl overflow-hidden">
                  <div className="bg-gray-50 px-3 py-2 border-b border-gray-100">
                    <p className="text-xs font-semibold text-gray-600">Earnings</p>
                  </div>
                  <div className="p-2 space-y-0.5">
                    <Row label="Basic Salary" value={basicSalary} />
                    {bonus > 0 && <Row label="Bonus" value={bonus} />}
                    {medicalAllowance > 0 && <Row label="Medical Allowance" value={medicalAllowance} />}
                    {transportAllowance > 0 && <Row label="Transport Allowance" value={transportAllowance} />}
                    {otherAllowances > 0 && <Row label="Other Allowances" value={otherAllowances} />}
                    <div className="border-t border-gray-100 pt-1">
                      <Row label="Gross Salary" value={grossSalary} />
                    </div>
                  </div>
                </div>

                {/* Deductions section */}
                <div className="border border-red-100 rounded-xl overflow-hidden">
                  <div className="bg-red-50 px-3 py-2 border-b border-red-100">
                    <p className="text-xs font-semibold text-red-700">Deductions</p>
                  </div>
                  <div className="p-2 space-y-0.5">
                    {absenceDeduction > 0 && (
                      <Row
                        label="Absence Deduction"
                        sub={
                          absentDays > 0 && halfdayDays > 0
                            ? `${absentDays} absent × ${fmt(perAbsentDeduction)} + ${halfdayDays} half-day × ${fmt(perAbsentDeduction / 2)}`
                            : absentDays > 0
                            ? `${absentDays} absent × ${fmt(perAbsentDeduction)}`
                            : `${halfdayDays} half-day × ${fmt(perAbsentDeduction / 2)}`
                        }
                        value={absenceDeduction}
                        negative
                      />
                    )}
                    {providentFund > 0 && <Row label="Provident Fund" value={providentFund} negative />}
                    {loanDeduction > 0 && <Row label="Loan Recovery" value={loanDeduction} negative />}
                    {otherDeductions > 0 && <Row label="Other Deductions" value={otherDeductions} negative />}
                    {applyTax && taxAmount > 0 && <Row label="Income Tax" value={taxAmount} negative />}
                    {totalDeductions === 0 && (
                      <p className="text-xs text-gray-400 px-3 py-3 text-center">No deductions</p>
                    )}
                  </div>
                </div>

                {/* Net salary */}
                <div className="rounded-xl overflow-hidden border border-gray-800">
                  <Row label="NET SALARY" value={netSalary} highlight />
                </div>

                {/* Attendance not found warning */}
                {!loadingAttendance && !attendanceSummary && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                    <p className="text-xs text-amber-700 font-medium">⚠ No attendance data for {MONTHS[month - 1]} {year}</p>
                    <p className="text-xs text-amber-600 mt-0.5">Absence deductions will be PKR 0. Mark attendance first for accuracy.</p>
                  </div>
                )}

                {notes && (
                  <div className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
                    <p className="text-xs text-gray-500 italic">{notes}</p>
                  </div>
                )}

                <button onClick={generatePayroll} disabled={saving}
                  className="w-full bg-gray-950 text-white py-3 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors disabled:opacity-50">
                  {saving ? "Processing..." : `Generate Payslip — ${fmt(netSalary)}`}
                </button>
              </div>
            </div>
          )}

          {/* ── PAYSLIP CONFIRMATION VIEW ─────────────────────────────── */}
          {tab === "generate" && showSlip && (
            <div className="p-8 max-w-md mx-auto">
              <div className="border-2 border-gray-900 rounded-2xl overflow-hidden">
                {/* Slip header */}
                <div className="bg-gray-950 text-white p-6 text-center">
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Salary Slip</p>
                  <h3 className="text-xl font-bold">{employee.firstName} {employee.lastName}</h3>
                  <p className="text-gray-400 text-sm">{employee.designation} · {employee.employeeId}</p>
                  <p className="text-gray-500 text-xs mt-1">{MONTHS[month - 1]} {year}</p>
                </div>

                {/* Slip body */}
                <div className="p-5 space-y-0.5">
                  <Row label="Basic Salary" value={basicSalary} />
                  {totalAllowances > 0 && <Row label="Total Allowances" value={totalAllowances} />}
                  <div className="border-t border-dashed border-gray-200 my-2" />
                  <Row label="Gross Salary" value={grossSalary} />
                  {absenceDeduction > 0 && (
                    <Row
                      label="Absence Deduction"
                      sub={`${absentDays} absent + ${halfdayDays} half-day @ ${fmt(perAbsentDeduction)}/day`}
                      value={absenceDeduction}
                      negative
                    />
                  )}
                  {providentFund > 0 && <Row label="Provident Fund" value={providentFund} negative />}
                  {loanDeduction > 0 && <Row label="Loan Recovery" value={loanDeduction} negative />}
                  {otherDeductions > 0 && <Row label="Other Deductions" value={otherDeductions} negative />}
                  {applyTax && taxAmount > 0 && <Row label="Income Tax" value={taxAmount} negative />}
                  <div className="border-t border-gray-200 my-2" />
                  <Row label="NET SALARY" value={netSalary} highlight />
                </div>

                {/* Attendance summary on slip */}
                {attendanceSummary && (
                  <div className="border-t border-gray-100 px-5 py-3 flex justify-around text-center">
                    <div><p className="text-sm font-bold text-emerald-700">{presentDays}</p><p className="text-xs text-gray-400">Present</p></div>
                    <div><p className="text-sm font-bold text-red-700">{absentDays}</p><p className="text-xs text-gray-400">Absent</p></div>
                    <div><p className="text-sm font-bold text-blue-700">{halfdayDays}</p><p className="text-xs text-gray-400">Half Day</p></div>
                    <div><p className="text-sm font-bold text-purple-700">{attendanceSummary.leave}</p><p className="text-xs text-gray-400">Leave</p></div>
                  </div>
                )}

                <div className="bg-gray-50 px-5 py-3 text-center border-t border-gray-100">
                  <p className="text-xs text-gray-400">Generated on {new Date().toLocaleDateString("en-PK")}</p>
                </div>
              </div>

              <button onClick={() => setShowSlip(false)}
                className="mt-4 w-full border border-gray-200 py-2.5 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                ← Generate Another
              </button>
            </div>
          )}

          {/* ── HISTORY TAB ───────────────────────────────────────────── */}
          {tab === "history" && (
            <div className="p-6">
              {loadingHistory ? (
                <p className="text-center text-gray-400 py-8">Loading...</p>
              ) : history.length === 0 ? (
                <p className="text-center text-gray-400 py-8">No payroll records yet</p>
              ) : (
                <div className="space-y-3">
                  {history.map((p) => (
                    <div key={p.id}
                      className="border border-gray-200 rounded-xl p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{MONTHS[p.month - 1]} {p.year}</p>

                          {/* Key figures row */}
                          <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
                            <span>Basic: <span className="font-medium text-gray-700">{fmt(p.basicSalary)}</span></span>
                            {p.bonus > 0 && <span>Bonus: <span className="font-medium text-gray-700">{fmt(p.bonus)}</span></span>}
                          </div>

                          {/* Absence deduction callout */}
                          {p.absenceDeduction > 0 && (
                            <div className="mt-2 inline-flex items-center gap-2 bg-red-50 border border-red-100 rounded-lg px-2.5 py-1">
                              <span className="text-xs text-red-600">
                                {p.absentDays ?? 0} absent
                                {(p.halfdayDays ?? 0) > 0 ? ` + ${p.halfdayDays} half-day` : ""}
                                {" "}× {fmt(p.perAbsentDeduction ?? 0)}/day
                              </span>
                              <span className="text-xs font-bold text-red-700">= −{fmt(p.absenceDeduction)}</span>
                            </div>
                          )}

                          {p.deductions > 0 && (
                            <p className="text-xs text-gray-400 mt-1">
                              Total deductions: <span className="text-red-600 font-medium">{fmt(p.deductions)}</span>
                            </p>
                          )}
                          {p.paidAt && (
                            <p className="text-xs text-gray-400 mt-1">
                              Paid on {new Date(p.paidAt).toLocaleDateString("en-PK")}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <p className="text-xl font-bold text-gray-900 font-mono">{fmt(p.netSalary)}</p>
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                            p.status === "paid"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}>
                            {p.status === "paid" ? "✓ Paid" : "Pending"}
                          </span>
                          {p.status !== "paid" && (
                            <button onClick={() => markAsPaid(p.id)}
                              className="text-xs border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 hover:bg-gray-100 transition-colors">
                              Mark Paid
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}