import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { audit } from "@/lib/auth";

const ProductSchema = z.object({
  slug: z.string().min(2),
  name: z.string().min(2),
  category: z.string(),
  subCategory: z.string().optional(),
  description: z.string(),
  image: z.string().url().or(z.literal("")).default(""),
  specs: z.array(z.string()),
  features: z.array(z.string()),
  tags: z.array(z.string()).default([]),
  isActive: z.boolean().default(true),
  sortOrder: z.number().default(0),
});

// GET /api/cms/products
export async function GET(req: NextRequest) {
  const category = req.nextUrl.searchParams.get("category");
  const products = await db.product.findMany({
    where: category ? { category } : undefined,
    include: {
      variants: {
        orderBy: { sortOrder: "asc" },
      },
    },
    orderBy: { sortOrder: "asc" },
  });

  return NextResponse.json(
    products.map((p) => ({
      ...p,
      specs: p.specs ? JSON.parse(p.specs) : [],
      features: p.features ? JSON.parse(p.features) : [],
      tags: p.tags ? JSON.parse(p.tags) : [],
      variants: p.variants.map((v) => ({
        ...v,
        tags: v.tags ? JSON.parse(v.tags) : [],
      })),
    })),
  );
}

// POST /api/cms/products
export async function POST(req: NextRequest) {
  const adminId = req.headers.get("x-admin-id")!;
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = ProductSchema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(
      { error: parsed.error.flatten() },
      { status: 400 },
    );

  const { specs, features, tags, ...rest } = parsed.data;

  const existing = await db.product.findUnique({ where: { slug: rest.slug } });
  if (existing)
    return NextResponse.json({ error: "Slug already exists" }, { status: 409 });

  const product = await db.product.create({
    data: {
      ...rest,
      specs: JSON.stringify(specs),
      features: JSON.stringify(features),
      tags: JSON.stringify(tags),
    },
  });

  await audit(
    adminId,
    "CREATE",
    "Product",
    product.id,
    { name: product.name },
    ip,
  );
  return NextResponse.json(product, { status: 201 });
}
