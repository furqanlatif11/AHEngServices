import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const formData = await req.formData();

    const name = formData.get("name")?.toString() || "N/A";
    const email = formData.get("email")?.toString() || "N/A";
    const contact = formData.get("contact")?.toString() || "N/A";
    const subject = formData.get("subject")?.toString() || "Contact Inquiry";
    const message = formData.get("message")?.toString() || "";

    // Handle file attachment
    const attachments = [];
    const file = formData.get("file") as File | null;
    if (file && file.size > 0) {
      attachments.push({
        filename: file.name,
        content: Buffer.from(await file.arrayBuffer()),
      });
    }

    const html = `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${contact}</p>
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong><br/>${message}</p>
    `;

    // Brevo SMTP Transport
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: `"A. H. Engineering Services" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL!,
      subject: `New Contact Form: ${subject}`,
      html,
      attachments,
    });

    return NextResponse.json({ success: true, messageId: info.messageId });
  } catch (error: unknown) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
