import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { audit } from "@/lib/auth";

// GET enquiries
export async function GET(req: NextRequest) {
  try {
    const status = req.nextUrl.searchParams.get("status");

    const enquiries = await db.enquiry.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: "desc" },
      take: 100,
    });

    return NextResponse.json(enquiries);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch enquiries" },
      { status: 500 },
    );
  }
}

// UPDATE enquiry status (admin only)
export async function PATCH(req: NextRequest) {
  try {
    const adminId = req.headers.get("x-admin-id");
    const ip =
      req.headers.get("x-forwarded-for") ??
      req.headers.get("x-real-ip") ??
      "unknown";

    if (!adminId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, status } = await req.json();

    if (!id || !status) {
      return NextResponse.json(
        { error: "Missing id or status" },
        { status: 400 },
      );
    }

    const e = await db.enquiry.update({
      where: { id },
      data: { status },
    });

    await audit(adminId, "UPDATE", "Enquiry", id, { status }, ip);

    return NextResponse.json({ ok: true, enquiry: e });
  } catch (error) {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

// CREATE enquiry (public form)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { name, phone, email, productName, message } = body;

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const e = await db.enquiry.create({
      data: {
        name,
        phone,
        email: email ?? null,
        productName: productName ?? null,
        message,
        status: "new",
      },
    });

    return NextResponse.json({ ok: true, id: e.id }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create enquiry" },
      { status: 500 },
    );
  }
}
