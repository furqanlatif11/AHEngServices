import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const formData = await req.formData();

    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const company = formData.get("company");
    const product = formData.get("product");
    const quantity = formData.get("quantity");
    const message = formData.get("message");

    const attachments = [];
    if (formData.has("attachment")) {
      const file = formData.get("attachment") as File;
      if (file && file.size > 0) {
        attachments.push({
          filename: file.name,
          content: Buffer.from(await file.arrayBuffer()),
        });
      }
    }

    const html = `
      <h2>New Quote Request</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Company:</strong> ${company}</p>
      <p><strong>Product:</strong> ${product}</p>
      <p><strong>Quantity:</strong> ${quantity}</p>
      <p><strong>Message:</strong><br/>${message}</p>
    `;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Quote Request" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL!,
      subject: `Quote Request: ${product}`,
      html,
      attachments,
    });

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const msg =
      error instanceof Error ? error.message : "Internal Server Error";
    console.error("Error sending quote request:", msg);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
