import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";

export async function GET() {
  try {
    const employees = await prisma.employee.findMany({
      include: {
        department: true,
        documents: true,
        attendances: true,
        payrolls: true,
        leaves: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(employees);
  } catch (error: unknown) {
    const err = error as Error;
    console.error("[GET /api/employees]", err.message);
    return NextResponse.json(
      { error: "Failed to fetch employees", details: err.message },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const employee = await prisma.employee.create({
      data: {
        employeeId:           body.employeeId,
        firstName:            body.firstName,
        lastName:             body.lastName,
        email:                body.email          ?? null,
        phone:                body.phone          ?? null,
        cnic:                 body.cnic           ?? null,
        address:              body.address        ?? null,
        city:                 body.city           ?? null,
        country:              body.country        ?? "Pakistan",
        designation:          body.designation    ?? null,
        departmentId:         body.departmentId   ?? null,
        employmentType:       body.employmentType ?? null,
        joiningDate:          body.joiningDate ? new Date(body.joiningDate) : null,
        salary:               body.salary         ?? null,
        bankName:             body.bankName       ?? null,
        bankAccount:          body.bankAccount    ?? null,
        emergencyContactName: body.emergencyContactName  ?? null,
        emergencyContactPhone:body.emergencyContactPhone ?? null,
        status:               body.status         ?? "active",
      },
    });

    return NextResponse.json(employee, { status: 201 });

  } catch (error: unknown) {
    // ── Prisma unique constraint violation ───────────────────────────────
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      // error.meta.target is the array of conflicting fields e.g. ["employeeId"]
      const fields = (error.meta?.target as string[]) ?? [];
      const field  = fields[0] ?? "field";

      const messages: Record<string, string> = {
        employeeId:  "employeeId already exists",
        email:       "email already exists",
        cnic:        "cnic already exists",
      };

      return NextResponse.json(
        { error: messages[field] ?? `${field} already exists` },
        { status: 409 },
      );
    }

    const err = error as Error;
    console.error("[POST /api/employees]", err.message);
    return NextResponse.json(
      { error: "Failed to create employee", details: err.message },
      { status: 500 },
    );
  }
}