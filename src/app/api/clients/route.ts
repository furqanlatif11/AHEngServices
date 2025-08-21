import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET all clients
export async function GET() {
  try {
    const clients = await prisma.client.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(clients);
  } catch (error) {
    console.error("Error fetching clients:", error);
    return NextResponse.json({ error: "Failed to fetch clients" }, { status: 500 });
  }
}

// CREATE new client
export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Validate required fields
    if (!body.clientName) {
      return NextResponse.json({ error: "Client name is required" }, { status: 400 });
    }

    // Optional: check for duplicate email
    if (body.email) {
      const existing = await prisma.client.findUnique({ where: { email: body.email } });
      if (existing) {
        return NextResponse.json({ error: "Email already exists" }, { status: 400 });
      }
    }

    const newClient = await prisma.client.create({
      data: {
        clientName: body.clientName,
        contactPerson: body.contactPerson || null,
        email: body.email || null,
        phone: body.phone || null,
        address: body.address || null,
        city: body.city || null,
        country: body.country || "Pakistan",
        industry: body.industry || null,
        clientNTN: body.clientNTN || null,
        clientGST: body.clientGST || null,
        sitePerson: body.sitePerson || null,
        siteAddress: body.siteAddress || null,
        sitePersonContact: body.sitePersonContact || null,
      },
    });

    return NextResponse.json(newClient);
  } catch (error: any) {
    console.error("Error creating client:", error);

    // Prisma unique constraint error
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "Duplicate field value, a client with this email already exists" },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: "Failed to create client" }, { status: 500 });
  }
}
