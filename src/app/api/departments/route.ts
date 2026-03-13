// app/api/departments/route.ts

import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";

// Predefined departments to seed if the table is empty
const PREDEFINED_DEPARTMENTS = [
  "Engineering",
  "Human Resources",
  "Finance & Accounts",
  "Sales & Marketing",
  "Operations",
  "Administration",
  "IT & Infrastructure",
  "Legal & Compliance",
  "Procurement",
  "Customer Support",
];

export async function GET() {
  try {
    // Auto-seed predefined departments if none exist
    const count = await prisma.department.count();
    if (count === 0) {
      await prisma.department.createMany({
        data: PREDEFINED_DEPARTMENTS.map((name) => ({ name })),
        skipDuplicates: true,
      });
    }

    const departments = await prisma.department.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { employees: true } } },
    });

    return NextResponse.json(departments);
  } catch (error: unknown) {
    const err = error as Error;
    console.error("[GET /api/departments]", err.message);
    return NextResponse.json(
      { error: "Failed to fetch departments" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const { name } = await req.json();

    if (!name?.trim()) {
      return NextResponse.json(
        { error: "Department name is required" },
        { status: 400 },
      );
    }

    const department = await prisma.department.create({
      data: { name: name.trim() },
    });

    return NextResponse.json(department, { status: 201 });
  } catch (error: unknown) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { error: "A department with this name already exists" },
        { status: 409 },
      );
    }
    const err = error as Error;
    console.error("[POST /api/departments]", err.message);
    return NextResponse.json(
      { error: "Failed to create department" },
      { status: 500 },
    );
  }
}