// src/app/api/employees/[id]/route.ts
import { NextRequest, NextResponse } from "next/server"
import { Prisma } from "@prisma/client"
import { prisma } from "@/lib/prisma"

// ── Types ──────────────────────────────────────────────────────────────────
interface PrismaError extends Error {
  code?: string
  meta?: { target?: string[] }
}

// Single shared context type — { params: { id: string } } is the only shape
// accepted by Vercel's type checker across Next.js 14 and stable Next.js 15.
// Do NOT use Promise<{ id: string }> (breaks Next 14) or Record<string, string>
// (too loose — Vercel rejects it at build time).
type RouteContext = { params: { id: string } }

// ── Fields allowed for PATCH ───────────────────────────────────────────────
// employeeId intentionally excluded — immutable after creation.
const PATCHABLE_FIELDS = new Set([
  "firstName", "lastName", "email", "phone", "cnic",
  "address", "city", "country", "designation", "departmentId",
  "employmentType", "joiningDate", "salary", "bankName", "bankAccount",
  "emergencyContactName", "emergencyContactPhone", "status",
])

// ── GET /api/employees/[id] ────────────────────────────────────────────────
export async function GET(
  _req: NextRequest,
  { params }: RouteContext,
) {
  const { id } = params

  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 })
  }

  try {
    const employee = await prisma.employee.findUnique({
      where: { id },
      select: {
        id:                    true,
        employeeId:            true,
        firstName:             true,
        lastName:              true,
        email:                 true,
        phone:                 true,
        cnic:                  true,
        address:               true,
        city:                  true,
        country:               true,
        designation:           true,
        employmentType:        true,
        joiningDate:           true,
        salary:                true,
        bankName:              true,
        bankAccount:           true,
        emergencyContactName:  true,
        emergencyContactPhone: true,
        status:                true,
        createdAt:             true,
        departmentId:          true,
        department: { select: { id: true, name: true } },
        documents: {
          select: { id: true, name: true, type: true, fileUrl: true, uploadedAt: true },
          orderBy: { uploadedAt: "desc" },
        },
      },
    })

    if (!employee) {
      return NextResponse.json({ error: "Employee not found" }, { status: 404 })
    }

    return NextResponse.json(employee)
  } catch (error) {
    console.error("[GET /api/employees/:id]", error)
    return NextResponse.json({ error: "Failed to fetch employee" }, { status: 500 })
  }
}

// ── DELETE /api/employees/[id] ─────────────────────────────────────────────
export async function DELETE(
  _req: NextRequest,
  { params }: RouteContext,
) {
  const { id } = params

  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 })
  }

  try {
    await prisma.employee.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    // instanceof is the correct way — loose PrismaError cast misses non-Prisma
    // errors and gives false positives on connection/timeout failures.
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2025") {
        return NextResponse.json({ error: "Employee not found" }, { status: 404 })
      }
    }
    console.error("[DELETE /api/employees/:id]", error)
    return NextResponse.json({ error: "Failed to delete employee" }, { status: 500 })
  }
}

// ── PATCH /api/employees/[id] ──────────────────────────────────────────────
export async function PATCH(
  req: NextRequest,
  { params }: RouteContext,
) {
  const { id } = params

  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }

  const requestBody = body as Record<string, unknown>
  const safeData: Record<string, unknown> = {}

  for (const key of PATCHABLE_FIELDS) {
    if (requestBody[key] !== undefined) safeData[key] = requestBody[key]
  }

  if (Object.keys(safeData).length === 0) {
    return NextResponse.json({ error: "No valid fields to update" }, { status: 400 })
  }

  // Type coercions
  if (safeData.joiningDate && typeof safeData.joiningDate === "string") {
    safeData.joiningDate = new Date(safeData.joiningDate)
  }
  if (safeData.salary !== undefined) {
    safeData.salary = safeData.salary !== null ? Number(safeData.salary) || null : null
  }

  // Empty string → null for nullable/unique fields
  for (const field of ["email", "cnic", "phone", "bankAccount", "departmentId"] as const) {
    if (safeData[field] === "") safeData[field] = null
  }

  try {
    const updated = await prisma.employee.update({
      where: { id },
      data:  safeData as Prisma.EmployeeUpdateInput,
      select: {
        id:          true,
        employeeId:  true,
        firstName:   true,
        lastName:    true,
        designation: true,
        status:      true,
        salary:      true,
        updatedAt:   true,
      },
    })
    return NextResponse.json(updated)
  } catch (err: unknown) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2025") {
        return NextResponse.json({ error: "Employee not found" }, { status: 404 })
      }
      if (err.code === "P2002") {
        const prismaErr = err as PrismaError
        const field = prismaErr.meta?.target?.[0] ?? "field"
        const friendly: Record<string, string> = {
          email: "Email is already in use",
          cnic:  "CNIC is already registered",
        }
        return NextResponse.json(
          { error: friendly[field] ?? `Duplicate value on ${field}` },
          { status: 409 },
        )
      }
    }
    console.error("[PATCH /api/employees/:id]", err)
    return NextResponse.json({ error: "Failed to update employee" }, { status: 500 })
  }
}