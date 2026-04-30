import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { audit } from "@/lib/auth";

const UpdateSchema = z.object({
  name: z.string().min(2).optional(),
  category: z.string().optional(),
  description: z.string().optional(),
  image: z.string().url().optional(),
  specs: z.array(z.string()).optional(),
  features: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  isActive: z.boolean().optional(),
  sortOrder: z.number().optional(),
});

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const product = await db.product.findUnique({
    where: { id },
    include: { variants: { orderBy: { sortOrder: "asc" } } },
  });
  if (!product)
    return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json({
    ...product,
    specs: product.specs ? JSON.parse(product.specs) : [],
    features: product.features ? JSON.parse(product.features) : [],
    tags: product.tags ? JSON.parse(product.tags) : [],
    variants: product.variants.map((v) => ({
      ...v,
      tags: v.tags ? JSON.parse(v.tags) : [],
    })),
  });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const adminId = req.headers.get("x-admin-id")!;
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = UpdateSchema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(
      { error: parsed.error.flatten() },
      { status: 400 },
    );

  const { specs, features, tags, ...rest } = parsed.data;
  const data: Record<string, unknown> = { ...rest };
  if (specs) data.specs = JSON.stringify(specs);
  if (features) data.features = JSON.stringify(features);
  if (tags) data.tags = JSON.stringify(tags);

  const product = await db.product.update({ where: { id }, data });
  await audit(adminId, "UPDATE", "Product", id, { name: product.name }, ip);
  return NextResponse.json({ ok: true, product });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const adminId = req.headers.get("x-admin-id")!;
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";

  const product = await db.product.findUnique({ where: { id } });
  if (!product)
    return NextResponse.json({ error: "Not found" }, { status: 404 });

  await db.product.delete({ where: { id } });
  await audit(adminId, "DELETE", "Product", id, { name: product.name }, ip);
  return NextResponse.json({ ok: true });
}
