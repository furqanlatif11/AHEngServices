import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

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
    console.error("[GET /api/employees]", err.message, err.stack);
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
        employeeId: body.employeeId,
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        phone: body.phone,
        cnic: body.cnic,
        address: body.address,
        city: body.city,
        country: body.country,
        designation: body.designation,
        departmentId: body.departmentId,
        employmentType: body.employmentType,
        joiningDate: body.joiningDate ? new Date(body.joiningDate) : undefined,
        salary: body.salary,
        bankName: body.bankName,
        bankAccount: body.bankAccount,
        emergencyContactName: body.emergencyContactName,
        emergencyContactPhone: body.emergencyContactPhone,
        status: body.status,
      },
    });

    return NextResponse.json(employee);
  } catch (error: unknown) {
    const err = error as Error;
    console.error("[POST /api/employees]", err.message, err.stack);
    return NextResponse.json(
      { error: "Failed to create employee", details: err.message },
      { status: 500 },
    );
  }
}
