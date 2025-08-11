import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const name = formData.get("name")?.toString() || "";
    const email = formData.get("email")?.toString() || "";
    const phone = formData.get("phone")?.toString() || "";
    const company = formData.get("company")?.toString() || "";
    const product = formData.get("product")?.toString() || "";
    const quantity = formData.get("quantity")?.toString() || "";
    const message = formData.get("message")?.toString() || "";
    const attachment = formData.get("attachment") as File | null;

    // 🔁 Flexible SMTP config
    const transporter = nodemailer.createTransport(
      process.env.SMTP_SERVICE === "gmail"
        ? {
            service: "gmail",
            auth: {
              user: process.env.SMTP_USER!,
              pass: process.env.SMTP_PASS!,
            },
          }
        : {
            host: process.env.SMTP_HOST!,
            port: Number(process.env.SMTP_PORT!) || 587,
            secure: false,
            auth: {
              user: process.env.SMTP_USER!,
              pass: process.env.SMTP_PASS!,
            },
          }
    );

    const htmlContent = `
      <h2>Quote Request</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Company:</strong> ${company}</p>
      <p><strong>Product:</strong> ${product}</p>
      <p><strong>Quantity:</strong> ${quantity}</p>
      <p><strong>Message:</strong> ${message}</p>
    `;

    const attachments =
      attachment && attachment.size > 0
        ? [
            {
              filename: attachment.name,
              content: Buffer.from(await attachment.arrayBuffer()),
            },
          ]
        : [];

    await transporter.sendMail({
      from: `"Quote Request" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL!,
      subject: `Quote Request – ${product}`,
      html: htmlContent,
      attachments,
    });

    return NextResponse.json({ success: true, message: "Quote request sent!" });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
