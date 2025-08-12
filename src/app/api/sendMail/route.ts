// /app/api/sendMail/route.ts
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    let data: Record<string, any> = {};
    let isFormData = request.headers.get("content-type")?.includes("multipart/form-data");

    if (isFormData) {
      const formData = await request.formData();
      formData.forEach((value, key) => {
        data[key] = value;
      });
    } else {
      data = await request.json();
    }

    const {
      formType,
      name = "",
      email = "",
      phone = "",
      company = "",
      product = "",
      quantity = "",
      message = "",
    } = data;

    const attachment =
      isFormData && data.attachment instanceof File ? data.attachment : null;

    // ✅ Nodemailer setup (shared)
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

    // ✅ Dynamic email content
    const htmlContent =
      formType === "quote"
        ? `
        <h2>Quote Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Product:</strong> ${product}</p>
        <p><strong>Quantity:</strong> ${quantity}</p>
        <p><strong>Message:</strong> ${message}</p>
      `
        : `
        <h2>Contact Inquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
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
      from: `"${formType === "quote" ? "Quote Request" : "Contact Inquiry"}" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL!,
      subject:
        formType === "quote"
          ? `Quote Request – ${product}`
          : "New Contact Inquiry",
      html: htmlContent,
      attachments,
    });

    return NextResponse.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json({ success: false, error: "Failed to send email" }, { status: 500 });
  }
}
