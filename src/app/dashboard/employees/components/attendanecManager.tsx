"use client"

import { useEffect, useState, useCallback } from "react"
import { Employee } from "@/types/employee"

type AttendanceStatus = "present" | "absent" | "late" | "halfday" | "leave"

interface AttendanceRecord {
  id: string
  employeeId: string
  date: string
  status: AttendanceStatus
  notes?: string
  employee?: {
    firstName: string
    lastName: string
    employeeId: string
    designation: string
  }
}

interface AttendanceSummary {
  employeeId: string
  employeeName: string
  designation: string
  present: number
  absent: number
  late: number
  halfday: number
  leave: number
  totalDays: number
  attendanceRate: number
}

const STATUS_CONFIG: Record<AttendanceStatus, {
  label: string
  color: string
  bg: string
  activeBg: string
  dot: string
}> = {
  present: { label: "Present",  color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-200",  activeBg: "bg-emerald-600 text-white border-emerald-600", dot: "bg-emerald-500" },
  absent:  { label: "Absent",   color: "text-red-700",     bg: "bg-red-50 border-red-200",          activeBg: "bg-red-600 text-white border-red-600",         dot: "bg-red-500"     },
  late:    { label: "Late",     color: "text-amber-700",   bg: "bg-amber-50 border-amber-200",      activeBg: "bg-amber-500 text-white border-amber-500",     dot: "bg-amber-500"   },
  halfday: { label: "Half Day", color: "text-blue-700",    bg: "bg-blue-50 border-blue-200",        activeBg: "bg-blue-600 text-white border-blue-600",       dot: "bg-blue-500"    },
  leave:   { label: "On Leave", color: "text-purple-700",  bg: "bg-purple-50 border-purple-200",    activeBg: "bg-purple-600 text-white border-purple-600",   dot: "bg-purple-500"  },
}

const MONTH_NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]

export default function AttendanceManager({ employees }: { employees: Employee[] }) {
  const today = new Date().toISOString().split("T")[0]
  const currentMonth = new Date().getMonth() + 1
  const currentYear = new Date().getFullYear()

  const [view, setView] = useState<"mark" | "records" | "summary">("mark")
  const [selectedDate, setSelectedDate] = useState(today)
  const [attendanceMap, setAttendanceMap] = useState<Record<string, AttendanceStatus>>({})
  const [notesMap, setNotesMap] = useState<Record<string, string>>({})
  const [expandedNotes, setExpandedNotes] = useState<Record<string, boolean>>({})
  const [records, setRecords] = useState<AttendanceRecord[]>([])
  const [summary, setSummary] = useState<AttendanceSummary[]>([])
  const [filterMonth, setFilterMonth] = useState(currentMonth)
  const [filterYear, setFilterYear] = useState(currentYear)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(false)

  const loadDayAttendance = useCallback(async (date: string) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/attendance?date=${date}`)
      if (res.ok) {
        const data: AttendanceRecord[] = await res.json()
        const statusMap: Record<string, AttendanceStatus> = {}
        const nMap: Record<string, string> = {}
        data.forEach((r) => {
          statusMap[r.employeeId] = r.status
          if (r.notes) nMap[r.employeeId] = r.notes
        })
        setAttendanceMap(statusMap)
        setNotesMap(nMap)
      }
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }, [])

  const loadRecords = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/attendance?month=${filterMonth}&year=${filterYear}`)
      if (res.ok) setRecords(await res.json())
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }, [filterMonth, filterYear])

  const loadSummary = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/attendance/summary?month=${filterMonth}&year=${filterYear}`)
      if (res.ok) setSummary(await res.json())
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }, [filterMonth, filterYear])

  useEffect(() => {
    if (view === "mark") loadDayAttendance(selectedDate)
  }, [view, selectedDate, loadDayAttendance])

  useEffect(() => {
    if (view === "records") loadRecords()
  }, [view, filterMonth, filterYear, loadRecords])

  useEffect(() => {
    if (view === "summary") loadSummary()
  }, [view, filterMonth, filterYear, loadSummary])

  const handleBulkMark = (status: AttendanceStatus) => {
    const newMap: Record<string, AttendanceStatus> = {}
    employees.forEach((e) => { newMap[e.id] = status })
    setAttendanceMap(newMap)
  }

  const saveAttendance = async () => {
    setSaving(true)
    try {
      const payload = employees.map((emp) => ({
        employeeId: emp.id,
        date: selectedDate,
        status: attendanceMap[emp.id] || "absent",
        notes: notesMap[emp.id] || null,
      }))
      await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ records: payload }),
      })
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    } catch (e) { console.error(e) }
    finally { setSaving(false) }
  }

  const counts = (Object.keys(STATUS_CONFIG) as AttendanceStatus[]).reduce((acc, s) => {
    acc[s] = Object.values(attendanceMap).filter(v => v === s).length
    return acc
  }, {} as Record<AttendanceStatus, number>)

  // Warn if Late or Half Day has no note
  const needsNote = (empId: string) => {
    const s = attendanceMap[empId]
    return (s === "late" || s === "halfday") && !notesMap[empId]
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">

      {/* Header */}
      <div className="bg-gray-950 text-white px-6 py-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Attendance</h2>
          <p className="text-gray-400 text-sm mt-0.5">{employees.length} employees</p>
        </div>
        <div className="flex gap-1 bg-gray-800 rounded-xl p-1">
          {(["mark", "records", "summary"] as const).map((v) => (
            <button key={v} onClick={() => setView(v)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all ${
                view === v ? "bg-white text-gray-900" : "text-gray-400 hover:text-white"
              }`}>
              {v === "mark" ? "Mark" : v === "records" ? "Records" : "Summary"}
            </button>
          ))}
        </div>
      </div>

      {/* ── MARK VIEW ────────────────────────────────────────────────────── */}
      {view === "mark" && (
        <div>
          {/* Controls */}
          <div className="px-6 py-4 border-b border-gray-100 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-3 flex-wrap">
              <input type="date" value={selectedDate} max={today}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900" />
              <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Bulk:</span>
              <div className="flex gap-1.5">
                {(["present", "absent", "leave"] as AttendanceStatus[]).map((s) => (
                  <button key={s} onClick={() => handleBulkMark(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${STATUS_CONFIG[s].bg} ${STATUS_CONFIG[s].color}`}>
                    All {STATUS_CONFIG[s].label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live count pills */}
            <div className="flex gap-2 flex-wrap">
              {(Object.keys(STATUS_CONFIG) as AttendanceStatus[]).map((s) =>
                counts[s] > 0 ? (
                  <span key={s} className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${STATUS_CONFIG[s].bg} ${STATUS_CONFIG[s].color}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${STATUS_CONFIG[s].dot}`} />
                    {counts[s]} {STATUS_CONFIG[s].label}
                  </span>
                ) : null
              )}
            </div>
          </div>

          {/* Employee rows */}
          <div className="divide-y divide-gray-50">
            {loading ? (
              <div className="text-center py-12 text-gray-400 text-sm">Loading...</div>
            ) : employees.map((emp) => {
              const status = attendanceMap[emp.id] || "absent"
              const cfg = STATUS_CONFIG[status]
              const noteOpen = expandedNotes[emp.id]
              const warnNote = needsNote(emp.id)

              return (
                <div key={emp.id} className={`px-6 py-3 transition-colors ${warnNote ? "bg-amber-50/40" : "hover:bg-gray-50/60"}`}>
                  <div className="flex items-center gap-4">

                    {/* Avatar + name */}
                    <div className="flex items-center gap-3 w-52 shrink-0">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border ${cfg.activeBg}`}>
                        {emp.firstName[0]}{emp.lastName[0]}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-gray-900 text-sm truncate">{emp.firstName} {emp.lastName}</p>
                        <p className="text-xs text-gray-400 truncate">{emp.designation}</p>
                      </div>
                    </div>

                    {/* Status toggle buttons */}
                    <div className="flex gap-1.5 flex-wrap flex-1">
                      {(Object.keys(STATUS_CONFIG) as AttendanceStatus[]).map((s) => {
                        const active = status === s
                        return (
                          <button key={s}
                            onClick={() => setAttendanceMap(prev => ({ ...prev, [emp.id]: s }))}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                              active ? STATUS_CONFIG[s].activeBg
                              : "bg-white text-gray-400 border-gray-200 hover:border-gray-300 hover:text-gray-600"
                            }`}>
                            {STATUS_CONFIG[s].label}
                          </button>
                        )
                      })}
                    </div>

                    {/* Notes toggle */}
                    <button
                      onClick={() => setExpandedNotes(prev => ({ ...prev, [emp.id]: !prev[emp.id] }))}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-all shrink-0 ${
                        notesMap[emp.id]
                          ? "bg-amber-50 border-amber-200 text-amber-700 font-medium"
                          : warnNote
                          ? "bg-amber-50 border-amber-300 text-amber-600 font-medium"
                          : "border-gray-200 text-gray-400 hover:text-gray-600 hover:border-gray-300"
                      }`}>
                      {notesMap[emp.id] ? "📝 Note saved" : warnNote ? "⚠ Add note" : "+ Note"}
                    </button>
                  </div>

                  {/* Expandable note field */}
                  {noteOpen && (
                    <div className="mt-2.5 ml-12 mr-0">
                      <input
                        type="text"
                        value={notesMap[emp.id] || ""}
                        onChange={(e) => setNotesMap(prev => ({ ...prev, [emp.id]: e.target.value }))}
                        placeholder={
                          status === "late"    ? "e.g. Arrived at 10:30 AM — traffic / personal reason" :
                          status === "halfday" ? "e.g. Left at 1:00 PM — doctor appointment" :
                          status === "leave"   ? "e.g. Approved annual leave" :
                          status === "absent"  ? "e.g. No show — unplanned absence" :
                          "Optional note or reason..."
                        }
                        className="w-full border border-amber-200 bg-amber-50/50 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 placeholder-gray-400"
                        autoFocus
                      />
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Save footer */}
          <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
            <p className="text-xs text-gray-400">
              {Object.values(attendanceMap).filter(Boolean).length} of {employees.length} employees marked
            </p>
            <button onClick={saveAttendance} disabled={saving}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all disabled:opacity-50 ${
                saved ? "bg-emerald-600 text-white" : "bg-gray-950 text-white hover:bg-gray-800"
              }`}>
              {saving ? "Saving..." : saved ? "✓ Saved!" : "Save Attendance"}
            </button>
          </div>
        </div>
      )}

      {/* ── RECORDS VIEW ─────────────────────────────────────────────────── */}
      {view === "records" && (
        <div>
          <div className="px-6 py-4 border-b border-gray-100 flex gap-3 items-center">
            <select value={filterMonth} onChange={e => setFilterMonth(Number(e.target.value))}
              className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900">
              {MONTH_NAMES.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
            </select>
            <select value={filterYear} onChange={e => setFilterYear(Number(e.target.value))}
              className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900">
              {[2023, 2024, 2025, 2026].map(y => <option key={y} value={y}>{y}</option>)}
            </select>
            <span className="text-sm text-gray-500">{records.length} records</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                  <th className="px-6 py-3 text-left font-medium">Date</th>
                  <th className="px-6 py-3 text-left font-medium">Employee</th>
                  <th className="px-4 py-3 text-left font-medium">Status</th>
                  <th className="px-4 py-3 text-left font-medium">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading ? (
                  <tr><td colSpan={4} className="text-center py-10 text-gray-400">Loading...</td></tr>
                ) : records.length === 0 ? (
                  <tr><td colSpan={4} className="text-center py-10 text-gray-400">No records for this period</td></tr>
                ) : records.map((r) => {
                  const cfg = STATUS_CONFIG[r.status]
                  return (
                    <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-3 text-gray-500 font-mono text-xs">{r.date}</td>
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                            {r.employee?.firstName[0]}{r.employee?.lastName[0]}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{r.employee?.firstName} {r.employee?.lastName}</p>
                            <p className="text-xs text-gray-400">{r.employee?.designation}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${cfg.bg} ${cfg.color}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                          {cfg.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-500 italic">
                        {r.notes || <span className="text-gray-300 not-italic">—</span>}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── SUMMARY VIEW ─────────────────────────────────────────────────── */}
      {view === "summary" && (
        <div>
          <div className="px-6 py-4 border-b border-gray-100 flex gap-3 items-center">
            <select value={filterMonth} onChange={e => setFilterMonth(Number(e.target.value))}
              className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900">
              {MONTH_NAMES.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
            </select>
            <select value={filterYear} onChange={e => setFilterYear(Number(e.target.value))}
              className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900">
              {[2023, 2024, 2025, 2026].map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                  <th className="px-6 py-3 text-left font-medium">Employee</th>
                  <th className="px-4 py-3 text-center font-medium">Present</th>
                  <th className="px-4 py-3 text-center font-medium">Absent</th>
                  <th className="px-4 py-3 text-center font-medium">Late</th>
                  <th className="px-4 py-3 text-center font-medium">Half Day</th>
                  <th className="px-4 py-3 text-center font-medium">Leave</th>
                  <th className="px-4 py-3 text-left font-medium">Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading ? (
                  <tr><td colSpan={7} className="text-center py-10 text-gray-400">Loading...</td></tr>
                ) : summary.length === 0 ? (
                  <tr><td colSpan={7} className="text-center py-10 text-gray-400">No data for this period</td></tr>
                ) : summary.map((s) => (
                  <tr key={s.employeeId} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-3">
                      <p className="font-medium text-gray-900">{s.employeeName}</p>
                      <p className="text-xs text-gray-400">{s.designation}</p>
                    </td>
                    {[
                      { val: s.present,  bg: "bg-emerald-50", text: "text-emerald-700" },
                      { val: s.absent,   bg: "bg-red-50",     text: "text-red-700"     },
                      { val: s.late,     bg: "bg-amber-50",   text: "text-amber-700"   },
                      { val: s.halfday,  bg: "bg-blue-50",    text: "text-blue-700"    },
                      { val: s.leave,    bg: "bg-purple-50",  text: "text-purple-700"  },
                    ].map((c, i) => (
                      <td key={i} className="px-4 py-3 text-center">
                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${c.bg} ${c.text} text-xs font-bold`}>
                          {c.val}
                        </span>
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-2 max-w-[100px]">
                          <div className={`h-2 rounded-full transition-all ${
                            s.attendanceRate >= 90 ? "bg-emerald-500" :
                            s.attendanceRate >= 70 ? "bg-amber-500" : "bg-red-500"
                          }`} style={{ width: `${s.attendanceRate}%` }} />
                        </div>
                        <span className={`text-xs font-bold ${
                          s.attendanceRate >= 90 ? "text-emerald-700" :
                          s.attendanceRate >= 70 ? "text-amber-700" : "text-red-700"
                        }`}>{s.attendanceRate.toFixed(0)}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}