// app/api/attendance/summary/route.ts
import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

function monthRange(year: number, month: number) {
  return {
    start: new Date(Date.UTC(year, month - 1, 1)),
    end:   new Date(Date.UTC(year, month, 1)),   // exclusive
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const month      = Number(searchParams.get("month") ?? new Date().getMonth() + 1)
  const year       = Number(searchParams.get("year")  ?? new Date().getFullYear())
  const employeeId = searchParams.get("employeeId")   // optional

  if (isNaN(month) || isNaN(year) || month < 1 || month > 12) {
    return NextResponse.json({ error: "Invalid month/year" }, { status: 400 })
  }

  const { start, end } = monthRange(year, month)

  // ── Single employee summary ──────────────────────────────────────────────
  // Use groupBy instead of fetching all rows then filtering in JS.
  // One aggregation query vs N individual rows.
  if (employeeId) {
    const groups = await prisma.attendance.groupBy({
      by:     ["status"],
      where:  { employeeId, date: { gte: start, lt: end } },
      _count: { status: true },
    })

    const summary = { present: 0, absent: 0, late: 0, halfday: 0, leave: 0, totalDays: 0 }

    for (const g of groups) {
      const key = g.status as keyof typeof summary
      if (key in summary) {
        summary[key] = g._count.status
        summary.totalDays += g._count.status
      }
    }

    return NextResponse.json(summary)
  }

  // ── All employees summary ────────────────────────────────────────────────
  // groupBy on (employeeId, status) — one query instead of fetching every row
  // then grouping in JS.
  const groups = await prisma.attendance.groupBy({
    by:     ["employeeId", "status"],
    where:  { date: { gte: start, lt: end } },
    _count: { status: true },
  })

  if (groups.length === 0) {
    return NextResponse.json([])
  }

  // Collect unique employeeIds so we can fetch names in one query
  const employeeIds = [...new Set(groups.map(g => g.employeeId))]

  const employees = await prisma.employee.findMany({
    where:  { id: { in: employeeIds } },
    select: { id: true, firstName: true, lastName: true, designation: true },
  })

  // Map id → employee for O(1) lookup
  const empMap = new Map(employees.map(e => [e.id, e]))

  // Aggregate counts per employee
  type EmployeeSummary = {
    employeeId:    string
    employeeName:  string
    designation:   string
    present:       number
    absent:        number
    late:          number
    halfday:       number
    leave:         number
    totalDays:     number
    attendanceRate: number
  }

  const summaryMap = new Map<string, EmployeeSummary>()

  for (const g of groups) {
    const emp = empMap.get(g.employeeId)
    if (!emp) continue   // employee deleted — skip orphan records

    if (!summaryMap.has(g.employeeId)) {
      summaryMap.set(g.employeeId, {
        employeeId:    g.employeeId,
        employeeName:  `${emp.firstName} ${emp.lastName}`,
        designation:   emp.designation ?? "",
        present:       0,
        absent:        0,
        late:          0,
        halfday:       0,
        leave:         0,
        totalDays:     0,
        attendanceRate: 0,
      })
    }

    const entry = summaryMap.get(g.employeeId)!
    const count = g._count.status
    const status = g.status as "present" | "absent" | "late" | "halfday" | "leave"

    if (status in entry) entry[status] += count
    entry.totalDays += count
  }

  // Compute attendance rate and return sorted by name
  const result = Array.from(summaryMap.values())
    .map(e => ({
      ...e,
      attendanceRate: e.totalDays > 0
        ? Math.round(((e.present + e.late * 0.8 + e.halfday * 0.5) / e.totalDays) * 100)
        : 0,
    }))
    .sort((a, b) => a.employeeName.localeCompare(b.employeeName))

  return NextResponse.json(result)
}