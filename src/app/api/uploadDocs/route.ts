// app/api/upload/route.ts
// Handles file uploads and returns a public URL.
// Swap the storage backend (local disk shown here) for S3 / Cloudinary / Supabase Storage as needed.

import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json({ error: "File exceeds 10 MB limit" }, { status: 413 });
    }

    // ── Sanitise filename ──────────────────────────────────────────────────
    const ext      = path.extname(file.name).toLowerCase();
    const allowed  = [".jpg", ".jpeg", ".png", ".gif", ".webp", ".pdf", ".doc", ".docx"];
    if (!allowed.includes(ext)) {
      return NextResponse.json({ error: "File type not allowed" }, { status: 415 });
    }

    const uniqueName = `${randomUUID()}${ext}`;

    // ── Option A: save to /public/uploads (works for local dev & simple VPS) ──
    //    For production replace this block with S3 / Cloudinary / Supabase Storage
    const uploadDir = path.join(process.cwd(), "public", "uploads", "documents");
    await mkdir(uploadDir, { recursive: true });

    const bytes  = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(path.join(uploadDir, uniqueName), buffer);

    const url = `/uploads/documents/${uniqueName}`;

    // ── Option B: Cloudinary (uncomment and remove Option A) ──────────────
    // import { v2 as cloudinary } from "cloudinary";
    // const b64    = Buffer.from(await file.arrayBuffer()).toString("base64");
    // const result = await cloudinary.uploader.upload(`data:${file.type};base64,${b64}`, {
    //   folder: "employee-documents",
    //   resource_type: "auto",
    // });
    // const url = result.secure_url;

    // ── Option C: AWS S3 (uncomment and remove Option A) ──────────────────
    // import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
    // const s3 = new S3Client({ region: process.env.AWS_REGION });
    // await s3.send(new PutObjectCommand({
    //   Bucket: process.env.S3_BUCKET,
    //   Key:    `employee-documents/${uniqueName}`,
    //   Body:   Buffer.from(await file.arrayBuffer()),
    //   ContentType: file.type,
    // }));
    // const url = `https://${process.env.S3_BUCKET}.s3.amazonaws.com/employee-documents/${uniqueName}`;

    return NextResponse.json({ url });
  } catch (err) {
    console.error("[upload]", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}