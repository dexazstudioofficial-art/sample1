import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { audit } from "@/lib/auth";

const ServiceSchema = z.object({
  slug:        z.string().min(2),
  number:      z.string(),
  title:       z.string().min(2),
  description: z.string(),
  image:       z.string().url().or(z.literal("")).default(""),
  icon:        z.string(),
  badge:       z.string().optional(),
  isActive:    z.boolean().default(true),
  sortOrder:   z.number().default(0),
});

export async function GET() {
  const services = await db.service.findMany({ orderBy: { sortOrder: "asc" } });
  return NextResponse.json(services);
}

export async function POST(req: NextRequest) {
  const adminId = req.headers.get("x-admin-id")!;
  const ip      = req.headers.get("x-forwarded-for") ?? "unknown";

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }

  const parsed = ServiceSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const existing = await db.service.findUnique({ where: { slug: parsed.data.slug } });
  if (existing) return NextResponse.json({ error: "Slug already exists" }, { status: 409 });

  const service = await db.service.create({ data: parsed.data });
  await audit(adminId, "CREATE", "Service", service.id, { title: service.title }, ip);
  return NextResponse.json(service, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const adminId = req.headers.get("x-admin-id")!;
  const ip      = req.headers.get("x-forwarded-for") ?? "unknown";

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }

  const { id, ...data } = body as { id: string; [k: string]: unknown };
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const service = await db.service.update({ where: { id }, data });
  await audit(adminId, "UPDATE", "Service", id, { title: service.title }, ip);
  return NextResponse.json({ ok: true, service });
}

export async function DELETE(req: NextRequest) {
  const adminId = req.headers.get("x-admin-id")!;
  const ip      = req.headers.get("x-forwarded-for") ?? "unknown";

  const { id } = await req.json();
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  await db.service.delete({ where: { id } });
  await audit(adminId, "DELETE", "Service", id, {}, ip);
  return NextResponse.json({ ok: true });
}
