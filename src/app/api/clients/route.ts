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
    const newClient = await prisma.client.create({
      data: {
        clientName: body.clientName,
        contactPerson: body.contactPerson,
        email: body.email,
        phone: body.phone,
        address: body.address,
        city: body.city,
        country: body.country || "Pakistan",
        industry: body.industry,
        clientNTN: body.clientNTN,
        clientGST: body.clientGST,
        sitePerson: body.sitePerson,
        siteAddress: body.siteAddress,
        sitePersonContact: body.sitePersonContact,
      },
    });
    return NextResponse.json(newClient);
  } catch (error) {
    console.error("Error creating client:", error);
    return NextResponse.json({ error: "Failed to create client" }, { status: 500 });
  }
}
