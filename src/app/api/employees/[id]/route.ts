// src/app/api/employees/[id]/route.ts

import { NextRequest, NextResponse } from "next/server"
import { Prisma } from "@prisma/client"
import { prisma } from "@/lib/prisma"

interface PrismaError extends Error {
  code?: string
  meta?: { target?: string[] }
}

const PATCHABLE_FIELDS = new Set([
  "firstName",
  "lastName",
  "email",
  "phone",
  "cnic",
  "address",
  "city",
  "country",
  "designation",
  "departmentId",
  "employmentType",
  "joiningDate",
  "salary",
  "bankName",
  "bankAccount",
  "emergencyContactName",
  "emergencyContactPhone",
  "status",
])

// ───────────────── GET ─────────────────
export async function GET(req: NextRequest, context: unknown) {
  const { params } = context as { params: { id: string } }
  const { id } = params

  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 })
  }

  try {
    const employee = await prisma.employee.findUnique({
      where: { id },
      select: {
        id: true,
        employeeId: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        cnic: true,
        address: true,
        city: true,
        country: true,
        designation: true,
        employmentType: true,
        joiningDate: true,
        salary: true,
        bankName: true,
        bankAccount: true,
        emergencyContactName: true,
        emergencyContactPhone: true,
        status: true,
        createdAt: true,
        departmentId: true,
        department: {
          select: { id: true, name: true },
        },
        documents: {
          select: {
            id: true,
            name: true,
            type: true,
            fileUrl: true,
            uploadedAt: true,
          },
          orderBy: { uploadedAt: "desc" },
        },
      },
    })

    if (!employee) {
      return NextResponse.json({ error: "Employee not found" }, { status: 404 })
    }

    return NextResponse.json(employee)
  } catch (error) {
    console.error("GET employee error:", error)
    return NextResponse.json({ error: "Failed to fetch employee" }, { status: 500 })
  }
}

// ───────────────── DELETE ─────────────────
export async function DELETE(req: NextRequest, context: unknown) {
  const { params } = context as { params: { id: string } }
  const { id } = params

  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 })
  }

  try {
    await prisma.employee.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2025") {
        return NextResponse.json({ error: "Employee not found" }, { status: 404 })
      }
    }

    console.error("DELETE employee error:", error)

    return NextResponse.json(
      { error: "Failed to delete employee" },
      { status: 500 }
    )
  }
}

// ───────────────── PATCH ─────────────────
export async function PATCH(req: NextRequest, context: unknown) {
  const { params } = context as { params: { id: string } }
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
    if (requestBody[key] !== undefined) {
      safeData[key] = requestBody[key]
    }
  }

  if (Object.keys(safeData).length === 0) {
    return NextResponse.json(
      { error: "No valid fields to update" },
      { status: 400 }
    )
  }

  // convert types
  if (safeData.joiningDate && typeof safeData.joiningDate === "string") {
    safeData.joiningDate = new Date(safeData.joiningDate)
  }

  if (safeData.salary !== undefined) {
    safeData.salary =
      safeData.salary !== null ? Number(safeData.salary) || null : null
  }

  // empty string → null
  for (const field of [
    "email",
    "cnic",
    "phone",
    "bankAccount",
    "departmentId",
  ] as const) {
    if (safeData[field] === "") {
      safeData[field] = null
    }
  }

  try {
    const updated = await prisma.employee.update({
      where: { id },
      data: safeData as Prisma.EmployeeUpdateInput,
      select: {
        id: true,
        employeeId: true,
        firstName: true,
        lastName: true,
        designation: true,
        status: true,
        salary: true,
        updatedAt: true,
      },
    })

    return NextResponse.json(updated)
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2025") {
        return NextResponse.json({ error: "Employee not found" }, { status: 404 })
      }

      if (err.code === "P2002") {
        const prismaErr = err as PrismaError
        const field = prismaErr.meta?.target?.[0] ?? "field"

        const friendly: Record<string, string> = {
          email: "Email is already in use",
          cnic: "CNIC is already registered",
        }

        return NextResponse.json(
          { error: friendly[field] ?? `Duplicate value on ${field}` },
          { status: 409 }
        )
      }
    }

    console.error("PATCH employee error:", err)

    return NextResponse.json(
      { error: "Failed to update employee" },
      { status: 500 }
    )
  }
}