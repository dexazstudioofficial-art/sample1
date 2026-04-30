export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join, extname } from "path";
import { db } from "@/lib/db";
import { audit } from "@/lib/auth";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
const MAX_BYTES = parseInt(process.env.MAX_FILE_SIZE_MB || "5") * 1024 * 1024;

export async function POST(req: NextRequest) {
  const adminId = req.headers.get("x-admin-id")!;
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";

  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  const folder = (formData.get("folder") as string) || "general";
  const altText = (formData.get("alt") as string) || "";

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  // Validate type
  if (!ALLOWED_TYPES.includes(file.type)) {
    return NextResponse.json(
      { error: "File type not allowed. Use JPEG, PNG, WebP or SVG." },
      { status: 415 }
    );
  }

  // Validate size
  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: `File too large. Max ${process.env.MAX_FILE_SIZE_MB || 5}MB.` },
      { status: 413 }
    );
  }

  // Sanitise filename
  const ext = extname(file.name).toLowerCase();
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`;
  const uploadDir = join(process.cwd(), "public", "uploads", folder);

  await mkdir(uploadDir, { recursive: true });

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // Optional compression using sharp (skip SVG)
  let finalBuffer: Buffer = buffer;

  if (file.type !== "image/svg+xml") {
    try {
      const sharp = (await import("sharp")).default;
      finalBuffer = await sharp(buffer)
        .resize({ width: 2000, withoutEnlargement: true })
        .jpeg({ quality: 85 })
        .toBuffer();
    } catch {
      // sharp may fail on Vercel fallback — ignore
    }
  }

  await writeFile(join(uploadDir, safeName), finalBuffer);

  const url = `/uploads/${folder}/${safeName}`;

  const media = await db.media.create({
    data: {
      filename: safeName,
      url,
      alt: altText,
      size: finalBuffer.length,
      mimeType: file.type,
      folder,
    },
  });

  await audit(adminId, "CREATE", "Media", media.id, { filename: safeName, folder }, ip);

  return NextResponse.json({ ok: true, media }, { status: 201 });
}

// GET /api/cms/upload?folder=products
export async function GET(req: NextRequest) {
  const folder = req.nextUrl.searchParams.get("folder");

  const media = await db.media.findMany({
    where: folder ? { folder } : undefined,
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return NextResponse.json(media);
}