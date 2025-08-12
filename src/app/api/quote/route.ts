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

    // ✅ Step 1 — Check env vars before proceeding
    const requiredEnv = [
      "SMTP_USER",
      "SMTP_PASS",
      "ADMIN_EMAIL",
      process.env.SMTP_SERVICE ? null : "SMTP_HOST",
      process.env.SMTP_SERVICE ? null : "SMTP_PORT",
    ].filter(Boolean) as string[];

    for (const key of requiredEnv) {
      if (!process.env[key]) {
        console.error(`❌ Missing environment variable: ${key}`);
        return NextResponse.json(
          { success: false, error: `Missing env var: ${key}` },
          { status: 500 }
        );
      }
    }

    // ✅ Step 2 — Configure transporter
    let transporter;
    try {
      transporter = nodemailer.createTransport(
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
              secure: Number(process.env.SMTP_PORT) === 465,
              auth: {
                user: process.env.SMTP_USER!,
                pass: process.env.SMTP_PASS!,
              },
            }
      );
    } catch (err: any) {
      console.error("❌ SMTP transporter creation failed:", err);
      return NextResponse.json(
        { success: false, error: "Invalid SMTP configuration" },
        { status: 500 }
      );
    }

    // ✅ Step 3 — Prepare HTML email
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

    // ✅ Step 4 — Try sending the email
    try {
      await transporter.sendMail({
        from: `"Quote Request" <${process.env.SMTP_USER}>`,
        to: process.env.ADMIN_EMAIL!,
        subject: `Quote Request – ${product}`,
        html: htmlContent,
        attachments,
      });
    } catch (err: any) {
      console.error("❌ Email send error:", err);

      // Nodemailer-specific helpful hints
      let errorMessage = "Email server not reachable";
      if (err.code === "ECONNECTION") errorMessage = "Cannot connect to SMTP server";
      if (err.code === "EAUTH") errorMessage = "SMTP authentication failed — check username/password";
      if (err.code === "ETIMEDOUT") errorMessage = "SMTP connection timed out";
      if (err.responseCode === 550) errorMessage = "Recipient address rejected by SMTP server";

      return NextResponse.json(
        { success: false, error: errorMessage },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Quote request sent successfully!",
    });
  } catch (error) {
    console.error("❌ API route error:", error);
    return NextResponse.json(
      { success: false, error: "Unexpected server error" },
      { status: 500 }
    );
  }
}
