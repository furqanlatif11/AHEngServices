"use client"

import { useEffect, useState, useCallback, useMemo, useRef } from "react"
import { Employee } from "@/types/employee"
import {
  Calendar, ChevronDown, Save, RotateCcw,
  TrendingUp, ClipboardList, CheckSquare,
  AlertTriangle, Search, Filter, Download,
  Clock, CheckCircle2, XCircle, MinusCircle,
  Umbrella, HelpCircle, Loader2
} from "lucide-react"

// ── Types ──────────────────────────────────────────────────────────────────────
type AttendanceStatus = "present" | "absent" | "late" | "halfday" | "leave"
type ViewType = "mark" | "records" | "summary"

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

// ── Config ─────────────────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<
  AttendanceStatus,
  { label: string; icon: React.ElementType; ring: string; chip: string; row: string; dot: string }
> = {
  present: {
    label: "Present",
    icon: CheckCircle2,
    ring:  "ring-2 ring-emerald-500 bg-emerald-50 text-emerald-700",
    chip:  "bg-emerald-50 border border-emerald-200 text-emerald-700",
    row:   "bg-emerald-50/30",
    dot:   "bg-emerald-500",
  },
  absent: {
    label: "Absent",
    icon: XCircle,
    ring:  "ring-2 ring-red-400 bg-red-50 text-red-700",
    chip:  "bg-red-50 border border-red-200 text-red-700",
    row:   "bg-red-50/20",
    dot:   "bg-red-500",
  },
  late: {
    label: "Late",
    icon: Clock,
    ring:  "ring-2 ring-amber-400 bg-amber-50 text-amber-700",
    chip:  "bg-amber-50 border border-amber-200 text-amber-700",
    row:   "bg-amber-50/20",
    dot:   "bg-amber-500",
  },
  halfday: {
    label: "Half Day",
    icon: MinusCircle,
    ring:  "ring-2 ring-blue-400 bg-blue-50 text-blue-700",
    chip:  "bg-blue-50 border border-blue-200 text-blue-700",
    row:   "bg-blue-50/20",
    dot:   "bg-blue-500",
  },
  leave: {
    label: "On Leave",
    icon: Umbrella,
    ring:  "ring-2 ring-violet-400 bg-violet-50 text-violet-700",
    chip:  "bg-violet-50 border border-violet-200 text-violet-700",
    row:   "bg-violet-50/20",
    dot:   "bg-violet-500",
  },
}

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
]

const YEARS = [2023, 2024, 2025, 2026]

// ── Helpers ────────────────────────────────────────────────────────────────────
function fmt(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-PK", {
    weekday: "short", day: "numeric", month: "short", year: "numeric",
  })
}

function initials(first?: string, last?: string) {
  return `${first?.[0] ?? ""}${last?.[0] ?? ""}`.toUpperCase()
}

// ── Sub-components ─────────────────────────────────────────────────────────────
function Spinner() {
  return <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <ClipboardList className="w-10 h-10 text-gray-200" />
      <p className="text-sm text-gray-400">{message}</p>
    </div>
  )
}

function MonthYearPicker({
  month, year, onMonth, onYear,
}: {
  month: number; year: number; onMonth: (m: number) => void; onYear: (y: number) => void
}) {
  const sel = "border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-gray-900 appearance-none pr-8 cursor-pointer"
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <select value={month} onChange={e => onMonth(Number(e.target.value))} className={sel}>
          {MONTH_NAMES.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
        </select>
        <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
      <div className="relative">
        <select value={year} onChange={e => onYear(Number(e.target.value))} className={sel}>
          {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
        <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
    </div>
  )
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function AttendanceManager({ employees }: { employees: Employee[] }) {
  const today        = new Date().toISOString().split("T")[0]
  const currentMonth = new Date().getMonth() + 1
  const currentYear  = new Date().getFullYear()

  // ── State ────────────────────────────────────────────────────────────
  const [view,          setView]          = useState<ViewType>("mark")
  const [selectedDate,  setSelectedDate]  = useState(today)
  const [filterMonth,   setFilterMonth]   = useState(currentMonth)
  const [filterYear,    setFilterYear]    = useState(currentYear)

  // Attendance state: undefined = not marked yet
  const [attendanceMap, setAttendanceMap] = useState<Record<string, AttendanceStatus | undefined>>({})
  const [notesMap,      setNotesMap]      = useState<Record<string, string>>({})
  const [expandedNotes, setExpandedNotes] = useState<Record<string, boolean>>({})

  // Persisted snapshot — used to detect unsaved changes
  const savedSnapshot = useRef<{ map: typeof attendanceMap; notes: typeof notesMap }>({ map: {}, notes: {} })

  const [records,  setRecords]  = useState<AttendanceRecord[]>([])
  const [summary,  setSummary]  = useState<AttendanceSummary[]>([])
  const [loading,  setLoading]  = useState(false)
  const [saving,   setSaving]   = useState(false)
  const [saveFlash, setSaveFlash] = useState(false)

  // Search / filter
  const [search,       setSearch]       = useState("")
  const [statusFilter, setStatusFilter] = useState<AttendanceStatus | "all" | "unmarked">("all")

  // ── Dirty detection ──────────────────────────────────────────────────
  const isDirty = useMemo(() => {
    const snap = savedSnapshot.current
    for (const emp of employees) {
      if (attendanceMap[emp.id] !== snap.map[emp.id]) return true
      if ((notesMap[emp.id] ?? "") !== (snap.notes[emp.id] ?? "")) return true
    }
    return false
  }, [attendanceMap, notesMap, employees])

  // ── Data loaders ─────────────────────────────────────────────────────
  const loadDayAttendance = useCallback(async (date: string) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/attendance?date=${date}`)
      if (!res.ok) return
      const data: AttendanceRecord[] = await res.json()

      const statusMap: Record<string, AttendanceStatus | undefined> = {}
      const nMap: Record<string, string> = {}

      // Start with undefined (= unmarked) for all employees
      employees.forEach(e => { statusMap[e.id] = undefined })

      data.forEach(r => {
        statusMap[r.employeeId] = r.status
        if (r.notes) nMap[r.employeeId] = r.notes
      })

      setAttendanceMap(statusMap)
      setNotesMap(nMap)
      // Save snapshot after load so isDirty is false
      savedSnapshot.current = { map: { ...statusMap }, notes: { ...nMap } }
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }, [employees])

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

  // ── Effects ──────────────────────────────────────────────────────────
  useEffect(() => { if (view === "mark")    loadDayAttendance(selectedDate) }, [view, selectedDate, loadDayAttendance])
  useEffect(() => { if (view === "records") loadRecords()                   }, [view, filterMonth, filterYear, loadRecords])
  useEffect(() => { if (view === "summary") loadSummary()                   }, [view, filterMonth, filterYear, loadSummary])

  // ── Actions ──────────────────────────────────────────────────────────
  function setStatus(empId: string, status: AttendanceStatus) {
    setAttendanceMap(prev => ({ ...prev, [empId]: status }))
  }

  function bulkMark(status: AttendanceStatus) {
    const next: Record<string, AttendanceStatus> = {}
    employees.forEach(e => { next[e.id] = status })
    setAttendanceMap(next)
  }

  function resetChanges() {
    setAttendanceMap({ ...savedSnapshot.current.map })
    setNotesMap({ ...savedSnapshot.current.notes })
    setExpandedNotes({})
  }

  async function saveAttendance() {
    if (!isDirty || saving) return
    setSaving(true)
    try {
      const payload = employees.map(emp => ({
        employeeId: emp.id,
        date:       selectedDate,
        status:     attendanceMap[emp.id] ?? "absent",
        notes:      notesMap[emp.id] || null,
      }))
      const res = await fetch("/api/attendance", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ records: payload }),
      })
      if (res.ok) {
        savedSnapshot.current = {
          map:   { ...attendanceMap },
          notes: { ...notesMap },
        }
        setSaveFlash(true)
        setTimeout(() => setSaveFlash(false), 2000)
      }
    } catch (e) { console.error(e) }
    finally { setSaving(false) }
  }

  // ── Derived data ──────────────────────────────────────────────────────
  const counts = useMemo(() => {
    const c: Record<AttendanceStatus | "unmarked", number> = {
      present: 0, absent: 0, late: 0, halfday: 0, leave: 0, unmarked: 0,
    }
    employees.forEach(e => {
      const s = attendanceMap[e.id]
      if (s === undefined) c.unmarked++
      else c[s]++
    })
    return c
  }, [attendanceMap, employees])

  const filteredEmployees = useMemo(() => {
    let list = employees
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(e =>
        `${e.firstName} ${e.lastName}`.toLowerCase().includes(q) ||
        e.employeeId?.toLowerCase().includes(q) ||
        e.designation?.toLowerCase().includes(q)
      )
    }
    if (statusFilter !== "all") {
      list = list.filter(e => {
        const s = attendanceMap[e.id]
        return statusFilter === "unmarked" ? s === undefined : s === statusFilter
      })
    }
    return list
  }, [employees, search, statusFilter, attendanceMap])

  const markedCount = employees.length - counts.unmarked

  // ── Render ────────────────────────────────────────────────────────────
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">

      {/* ── Header ──────────────────────────────────────────────────── */}
      <div className="flex flex-col gap-4 border-b border-line bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-text">Attendance</h2>
            <p className="mt-0.5 text-sm text-muted">
              {employees.length} employees
              {view === "mark" && ` · ${fmt(selectedDate)}`}
            </p>
          </div>

          {/* View switcher */}
          <div className="flex w-fit gap-1 rounded-lg border border-line bg-canvas p-1">
            {([
              { key: "mark",    label: "Mark",    icon: CheckSquare   },
              { key: "records", label: "Records", icon: ClipboardList },
              { key: "summary", label: "Summary", icon: TrendingUp    },
            ] as const).map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setView(key)}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  view === key
                    ? "bg-surface text-text shadow-sm"
                    : "text-muted hover:text-text"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── MARK VIEW ────────────────────────────────────────────────── */}
      {view === "mark" && (
        <>
          {/* Toolbar */}
          <div className="px-6 py-4 border-b border-gray-100 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              {/* Date picker */}
              <div className="relative">
                <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="date"
                  value={selectedDate}
                  max={today}
                  onChange={e => setSelectedDate(e.target.value)}
                  className="pl-9 pr-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 text-gray-700"
                />
              </div>

              <div className="h-5 w-px bg-gray-200" />

              {/* Bulk mark */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider mr-1">
                  Mark all:
                </span>
                {(["present", "absent", "leave"] as AttendanceStatus[]).map(s => {
                  const cfg = STATUS_CONFIG[s]
                  const Icon = cfg.icon
                  return (
                    <button
                      key={s}
                      onClick={() => bulkMark(s)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all hover:opacity-80 ${cfg.chip}`}
                    >
                      <Icon className="w-3 h-3" />
                      {cfg.label}
                    </button>
                  )
                })}
              </div>

              {/* Right side: unsaved indicator */}
              <div className="ml-auto flex items-center gap-2">
                {isDirty && !saveFlash && (
                  <span className="flex items-center gap-1.5 text-xs text-amber-600 font-medium bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Unsaved changes
                  </span>
                )}
              </div>
            </div>

            {/* Status filter chips */}
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="w-3.5 h-3.5 text-gray-400 shrink-0" />
              {/* Unmarked chip */}
              <button
                onClick={() => setStatusFilter(s => s === "unmarked" ? "all" : "unmarked")}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${
                  statusFilter === "unmarked"
                    ? "bg-gray-900 text-white border-gray-900"
                    : counts.unmarked > 0
                      ? "bg-orange-50 border-orange-200 text-orange-700"
                      : "bg-gray-50 border-gray-200 text-gray-500"
                }`}
              >
                <HelpCircle className="w-3 h-3" />
                Not Marked · {counts.unmarked}
              </button>

              {(Object.keys(STATUS_CONFIG) as AttendanceStatus[]).map(s => {
                const cfg = STATUS_CONFIG[s]
                return (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(cur => cur === s ? "all" : s)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${
                      statusFilter === s
                        ? "bg-gray-900 text-white border-gray-900"
                        : `${cfg.chip} opacity-${counts[s] === 0 ? "40" : "100"}`
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${statusFilter === s ? "bg-white" : cfg.dot}`} />
                    {cfg.label} · {counts[s]}
                  </button>
                )
              })}

              {/* Search */}
              <div className="relative ml-auto">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search employees…"
                  className="pl-8 pr-3 py-1.5 border border-gray-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-gray-900 w-48 text-gray-700 placeholder-gray-400"
                />
              </div>
            </div>
          </div>

          {/* Employee list */}
          <div className="divide-y divide-gray-50 max-h-[560px] overflow-y-auto">
            {loading ? (
              <div className="flex justify-center items-center py-14 gap-2 text-sm text-gray-400">
                <Spinner /> Loading attendance…
              </div>
            ) : filteredEmployees.length === 0 ? (
              <EmptyState message="No employees match your filters" />
            ) : filteredEmployees.map(emp => {
              const status  = attendanceMap[emp.id]
              const noteOpen = expandedNotes[emp.id]
              const warnNote = (status === "late" || status === "halfday") && !notesMap[emp.id]
              const isChanged = status !== savedSnapshot.current.map[emp.id] ||
                                (notesMap[emp.id] ?? "") !== (savedSnapshot.current.notes[emp.id] ?? "")

              return (
                <div
                  key={emp.id}
                  className={`px-6 py-3.5 transition-colors ${
                    status ? STATUS_CONFIG[status].row : "hover:bg-gray-50/60"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all ${
                      status
                        ? STATUS_CONFIG[status].ring
                        : "bg-gray-100 text-gray-500 ring-2 ring-gray-200"
                    }`}>
                      {initials(emp.firstName, emp.lastName)}
                    </div>

                    {/* Name */}
                    <div className="w-48 shrink-0 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="font-medium text-gray-900 text-sm truncate">
                          {emp.firstName} {emp.lastName}
                        </p>
                        {isChanged && (
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" title="Unsaved change" />
                        )}
                      </div>
                      <p className="text-xs text-gray-400 truncate">{emp.designation || emp.employeeId}</p>
                    </div>

                    {/* Status buttons */}
                    <div className="flex gap-1.5 flex-wrap flex-1">
                      {/* "Not Marked" ghost option */}
                      {status === undefined && (
                        <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-100 text-gray-500 border border-dashed border-gray-300">
                          <HelpCircle className="w-3 h-3" />
                          Not marked
                        </span>
                      )}
                      {(Object.keys(STATUS_CONFIG) as AttendanceStatus[]).map(s => {
                        const cfg    = STATUS_CONFIG[s]
                        const active = status === s
                        const Icon   = cfg.icon
                        return (
                          <button
                            key={s}
                            onClick={() => setStatus(emp.id, s)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                              active
                                ? cfg.ring
                                : "bg-white text-gray-400 border-gray-200 hover:border-gray-300 hover:text-gray-700 hover:bg-gray-50"
                            }`}
                          >
                            <Icon className="w-3 h-3" />
                            {cfg.label}
                          </button>
                        )
                      })}
                    </div>

                    {/* Note button */}
                    <button
                      onClick={() => setExpandedNotes(prev => ({ ...prev, [emp.id]: !prev[emp.id] }))}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-all shrink-0 flex items-center gap-1.5 ${
                        notesMap[emp.id]
                          ? "bg-amber-50 border-amber-200 text-amber-700 font-medium"
                          : warnNote
                            ? "bg-orange-50 border-orange-300 text-orange-600 font-semibold animate-pulse"
                            : "border-gray-200 text-gray-400 hover:text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      {warnNote ? (
                        <><AlertTriangle className="w-3 h-3" /> Add note</>
                      ) : notesMap[emp.id] ? (
                        "📝 Note"
                      ) : (
                        "+ Note"
                      )}
                    </button>
                  </div>

                  {/* Expandable note */}
                  {noteOpen && (
                    <div className="mt-2.5 pl-[3.25rem] pr-1">
                      <input
                        type="text"
                        value={notesMap[emp.id] || ""}
                        onChange={e => setNotesMap(prev => ({ ...prev, [emp.id]: e.target.value }))}
                        placeholder={
                          status === "late"    ? "e.g. Arrived at 10:30 AM — traffic" :
                          status === "halfday" ? "e.g. Left at 1 PM — doctor appointment" :
                          status === "leave"   ? "e.g. Approved annual leave" :
                          status === "absent"  ? "e.g. No show — unplanned absence" :
                          "Optional note or reason…"
                        }
                        className="w-full border border-amber-200 bg-amber-50/40 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300 placeholder-gray-400"
                        autoFocus
                      />
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Save footer */}
          <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {/* Progress bar */}
              <div className="flex items-center gap-2">
                <div className="w-32 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                    style={{ width: `${employees.length ? (markedCount / employees.length) * 100 : 0}%` }}
                  />
                </div>
                <span className="text-xs text-gray-500">
                  <span className="font-semibold text-gray-800">{markedCount}</span> / {employees.length} marked
                </span>
              </div>

              {counts.unmarked > 0 && (
                <span className="text-xs text-orange-600 font-medium">
                  {counts.unmarked} not marked — will save as Absent
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {isDirty && (
                <button
                  onClick={resetChanges}
                  disabled={saving}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-500 hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}

              <button
                onClick={saveAttendance}
                disabled={!isDirty || saving}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                  saveFlash
                    ? "bg-emerald-600 text-white"
                    : isDirty
                      ? "bg-gray-950 text-white hover:bg-gray-800"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
              >
                {saving ? (
                  <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving…</>
                ) : saveFlash ? (
                  <><CheckCircle2 className="w-3.5 h-3.5" /> Saved!</>
                ) : (
                  <><Save className="w-3.5 h-3.5" /> Save Attendance</>
                )}
              </button>
            </div>
          </div>
        </>
      )}

      {/* ── RECORDS VIEW ─────────────────────────────────────────────── */}
      {view === "records" && (
        <>
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              <MonthYearPicker
                month={filterMonth} year={filterYear}
                onMonth={setFilterMonth} onYear={setFilterYear}
              />
              <span className="text-sm text-gray-500">
                <span className="font-semibold text-gray-800">{records.length}</span> records
              </span>
            </div>
            <button className="flex items-center gap-1.5 text-xs text-gray-500 border border-gray-200 rounded-xl px-3 py-2 hover:bg-gray-50 transition-colors">
              <Download className="w-3.5 h-3.5" /> Export CSV
            </button>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex justify-center items-center py-14 gap-2 text-sm text-gray-400">
                <Spinner /> Loading records…
              </div>
            ) : records.length === 0 ? (
              <EmptyState message={`No attendance records for ${MONTH_NAMES[filterMonth - 1]} ${filterYear}`} />
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-xs uppercase tracking-wider">
                    <th className="px-6 py-3 text-left font-semibold">Date</th>
                    <th className="px-6 py-3 text-left font-semibold">Employee</th>
                    <th className="px-4 py-3 text-left font-semibold">Status</th>
                    <th className="px-4 py-3 text-left font-semibold">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {records.map(r => {
                    const cfg  = STATUS_CONFIG[r.status]
                    const Icon = cfg.icon
                    return (
                      <tr key={r.id} className="hover:bg-gray-50/60 transition-colors">
                        <td className="px-6 py-3.5">
                          <span className="text-xs font-mono text-gray-500 bg-gray-50 border border-gray-100 px-2 py-1 rounded-lg">
                            {r.date}
                          </span>
                        </td>
                        <td className="px-6 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 shrink-0">
                              {initials(r.employee?.firstName, r.employee?.lastName)}
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 text-sm">
                                {r.employee?.firstName} {r.employee?.lastName}
                              </p>
                              <p className="text-xs text-gray-400">{r.employee?.designation}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.chip}`}>
                            <Icon className="w-3 h-3" />
                            {cfg.label}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-gray-500 max-w-xs">
                          {r.notes
                            ? <span className="italic">{r.notes}</span>
                            : <span className="text-gray-300">—</span>
                          }
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}

      {/* ── SUMMARY VIEW ─────────────────────────────────────────────── */}
      {view === "summary" && (
        <>
          <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3 flex-wrap">
            <MonthYearPicker
              month={filterMonth} year={filterYear}
              onMonth={setFilterMonth} onYear={setFilterYear}
            />
            {!loading && summary.length > 0 && (
              <div className="ml-auto flex items-center gap-4 text-xs text-gray-500">
                <span>
                  Avg rate:{" "}
                  <span className="font-bold text-gray-800">
                    {(summary.reduce((a, s) => a + s.attendanceRate, 0) / summary.length).toFixed(1)}%
                  </span>
                </span>
                <span>
                  Perfect attendance:{" "}
                  <span className="font-bold text-emerald-700">
                    {summary.filter(s => s.attendanceRate === 100).length}
                  </span>
                </span>
              </div>
            )}
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex justify-center items-center py-14 gap-2 text-sm text-gray-400">
                <Spinner /> Computing summary…
              </div>
            ) : summary.length === 0 ? (
              <EmptyState message={`No data for ${MONTH_NAMES[filterMonth - 1]} ${filterYear}`} />
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-xs uppercase tracking-wider">
                    <th className="px-6 py-3 text-left font-semibold">Employee</th>
                    {[
                      { label: "Present", color: "text-emerald-600" },
                      { label: "Absent",  color: "text-red-600"     },
                      { label: "Late",    color: "text-amber-600"   },
                      { label: "½ Day",   color: "text-blue-600"    },
                      { label: "Leave",   color: "text-violet-600"  },
                    ].map(col => (
                      <th key={col.label} className={`px-4 py-3 text-center font-semibold ${col.color}`}>
                        {col.label}
                      </th>
                    ))}
                    <th className="px-6 py-3 text-left font-semibold">Attendance Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {summary
                    .sort((a, b) => b.attendanceRate - a.attendanceRate)
                    .map(s => {
                      const rate = s.attendanceRate
                      const barColor = rate >= 90 ? "bg-emerald-500" : rate >= 70 ? "bg-amber-500" : "bg-red-500"
                      const textColor = rate >= 90 ? "text-emerald-700 font-bold" : rate >= 70 ? "text-amber-700 font-bold" : "text-red-700 font-bold"

                      return (
                        <tr key={s.employeeId} className="hover:bg-gray-50/60 transition-colors">
                          <td className="px-6 py-3.5">
                            <p className="font-medium text-gray-900">{s.employeeName}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{s.designation}</p>
                          </td>

                          {[
                            { val: s.present, bg: "bg-emerald-50", text: "text-emerald-700" },
                            { val: s.absent,  bg: "bg-red-50",     text: "text-red-700"     },
                            { val: s.late,    bg: "bg-amber-50",   text: "text-amber-700"   },
                            { val: s.halfday, bg: "bg-blue-50",    text: "text-blue-700"    },
                            { val: s.leave,   bg: "bg-violet-50",  text: "text-violet-700"  },
                          ].map((c, i) => (
                            <td key={i} className="px-4 py-3.5 text-center">
                              <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${c.bg} ${c.text}`}>
                                {c.val}
                              </span>
                            </td>
                          ))}

                          <td className="px-6 py-3.5">
                            <div className="flex items-center gap-3">
                              <div className="flex-1 bg-gray-100 rounded-full h-2 max-w-[120px] overflow-hidden">
                                <div
                                  className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                                  style={{ width: `${rate}%` }}
                                />
                              </div>
                              <span className={`text-sm min-w-[2.5rem] ${textColor}`}>
                                {rate.toFixed(0)}%
                              </span>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  )
}