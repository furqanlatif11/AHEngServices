// app/api/attendance/route.ts
import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// ── Types ──────────────────────────────────────────────────────────────────

interface AttendanceRecord {
  employeeId: string
  date: string
  status: string
  notes?: string | null
}

interface PostRequestBody {
  records: AttendanceRecord[]
}

interface FormattedAttendanceRecord {
  id: string
  employeeId: string
  date: string
  status: string
  notes: string | null
  employee: {
    firstName: string
    lastName: string
    employeeId: string
    designation: string | null
  }
}

// ── Helpers ────────────────────────────────────────────────────────────────

/** Parse YYYY-MM-DD as UTC midnight — avoids timezone drift from new Date(str) */
function parseLocalDate(str: string): Date {
  const [y, m, d] = str.split("-").map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

function monthRange(year: number, month: number) {
  return {
    start: new Date(Date.UTC(year, month - 1, 1)),
    end:   new Date(Date.UTC(year, month, 1)),     // exclusive start of next month
  }
}

/** Only pull what the frontend actually uses */
const EMPLOYEE_SELECT = {
  firstName:   true,
  lastName:    true,
  employeeId:  true,
  designation: true,
} as const

const formatRecord = (r: Omit<FormattedAttendanceRecord, 'date'> & { date: Date }): FormattedAttendanceRecord => ({
  ...r,
  date: r.date.toISOString().split("T")[0],
})

const VALID_STATUSES = new Set(["present", "absent", "late", "halfday", "leave"])

// ── GET ────────────────────────────────────────────────────────────────────

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const date  = searchParams.get("date")
  const month = searchParams.get("month")
  const year  = searchParams.get("year")

  try {
    // Single day ──────────────────────────────────────────────────────────────
    if (date) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return NextResponse.json({ error: "date must be YYYY-MM-DD" }, { status: 400 })
      }

      const records = await prisma.attendance.findMany({
        where: { date: parseLocalDate(date) },
        select: {
          id: true, employeeId: true, date: true,
          status: true, notes: true,
          employee: { select: EMPLOYEE_SELECT },
        },
        orderBy: { employee: { firstName: "asc" } },
      })

      return NextResponse.json(records.map(formatRecord))
    }

    // Month range ─────────────────────────────────────────────────────────────
    if (month && year) {
      const m = Number(month)
      const y = Number(year)

      if (!Number.isInteger(m) || !Number.isInteger(y) || m < 1 || m > 12) {
        return NextResponse.json({ error: "Invalid month/year" }, { status: 400 })
      }

      const { start, end } = monthRange(y, m)

      const records = await prisma.attendance.findMany({
        where: { date: { gte: start, lt: end } },   // lt avoids the 23:59:59 gap
        select: {
          id: true, employeeId: true, date: true,
          status: true, notes: true,
          employee: { select: EMPLOYEE_SELECT },
        },
        orderBy: [{ date: "desc" }, { employee: { firstName: "asc" } }],
      })

      return NextResponse.json(records.map(formatRecord))
    }

    return NextResponse.json({ error: "Provide ?date= or ?month=&year=" }, { status: 400 })
  } catch (error: unknown) {
    const err = error as Error
    console.error("[GET /api/attendance]", err.message, err.stack)
    return NextResponse.json(
      { error: "Failed to fetch attendance", details: err.message },
      { status: 500 },
    )
  }
}

// ── POST ───────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  // Type guard for request body
  if (typeof body !== "object" || body === null || !("records" in body)) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }

  const { records } = body as PostRequestBody

  if (!Array.isArray(records) || records.length === 0) {
    return NextResponse.json({ error: "records must be a non-empty array" }, { status: 400 })
  }

  // Validate all records before touching the DB
  for (const r of records) {
    if (!r.employeeId || typeof r.employeeId !== "string") {
      return NextResponse.json({ error: "Each record needs a string employeeId" }, { status: 400 })
    }
    if (!r.date || !/^\d{4}-\d{2}-\d{2}$/.test(r.date)) {
      return NextResponse.json({ error: `Invalid date: ${r.date}` }, { status: 400 })
    }
    if (!VALID_STATUSES.has(r.status)) {
      return NextResponse.json({ error: `Invalid status: ${r.status}` }, { status: 400 })
    }
  }

  // Build all upsert operations and run inside a single transaction.
  // This is a single round-trip to the DB instead of N sequential awaits —
  // critical for large teams (e.g. 50 employees = 50x faster than the old loop).
  try {
    const ops = records.map((r: AttendanceRecord) => {
      const date  = parseLocalDate(r.date)
      const notes = r.notes ?? null

      return prisma.attendance.upsert({
        where: {
          employeeId_date: { employeeId: r.employeeId, date },
        },
        update:  { status: r.status, notes },
        create:  { employeeId: r.employeeId, date, status: r.status, notes },
        select:  { id: true },  // don't return full rows — saves bandwidth
      })
    })

    const results = await prisma.$transaction(ops)

    return NextResponse.json({ success: true, count: results.length })
  } catch (error: unknown) {
    const err = error as Error
    console.error("[POST /api/attendance]", err.message, err.stack)
    return NextResponse.json(
      { error: "Failed to save attendance", details: err.message },
      { status: 500 },
    )
  }
}