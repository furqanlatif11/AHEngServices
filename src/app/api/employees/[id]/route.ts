// app/api/employees/[id]/route.ts
import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// ── Field whitelist for PATCH ──────────────────────────────────────────────
// employeeId is intentionally excluded — immutable after creation.
// id, createdAt, updatedAt are always excluded.
const PATCHABLE_FIELDS = new Set([
  "firstName", "lastName", "email", "phone", "cnic",
  "address", "city", "country", "designation", "departmentId",
  "employmentType", "joiningDate", "salary", "bankName", "bankAccount",
  "emergencyContactName", "emergencyContactPhone", "status",
])

// ── GET /api/employees/[id] ────────────────────────────────────────────────
// Used by the edit page and employee modal — fetch full profile.
// Use select instead of include so we only pull columns we render.

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } },
) {
  if (!params.id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 })
  }

  try {
    const employee = await prisma.employee.findUnique({
      where: { id: params.id },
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
        department: {
          select: { id: true, name: true },
        },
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

// ── PATCH /api/employees/[id] ──────────────────────────────────────────────

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  if (!params.id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 })
  }

  let body: any
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  // Only keep fields that are explicitly allowed to be patched
  const safeData: Record<string, any> = {}
  for (const key of PATCHABLE_FIELDS) {
    if (body[key] !== undefined) safeData[key] = body[key]
  }

  if (Object.keys(safeData).length === 0) {
    return NextResponse.json({ error: "No valid fields to update" }, { status: 400 })
  }

  // Coerce types
  if (safeData.joiningDate) safeData.joiningDate = new Date(safeData.joiningDate)
  if (safeData.salary !== undefined) safeData.salary = Number(safeData.salary) || null

  // Blank strings → null for optional unique fields
  for (const field of ["email", "cnic", "phone", "bankAccount"] as const) {
    if (safeData[field] === "") safeData[field] = null
  }

  try {
    const updated = await prisma.employee.update({
      where: { id: params.id },
      data:  safeData,
      select: {
        id: true, employeeId: true, firstName: true, lastName: true,
        designation: true, status: true, salary: true, updatedAt: true,
      },
    })

    return NextResponse.json(updated)
  } catch (err: any) {
    if (err.code === "P2025") {
      return NextResponse.json({ error: "Employee not found" }, { status: 404 })
    }
    if (err.code === "P2002") {
      const field = err.meta?.target?.[0] ?? "field"
      const friendly: Record<string, string> = {
        email: "Email is already in use",
        cnic:  "CNIC is already registered",
      }
      return NextResponse.json(
        { error: friendly[field] ?? `Duplicate value on ${field}` },
        { status: 409 },
      )
    }
    console.error("[PATCH /api/employees/:id]", err)
    return NextResponse.json({ error: "Failed to update employee" }, { status: 500 })
  }
}