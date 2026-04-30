import { NextRequest, NextResponse } from "next/server";
import { proxy } from "@/app/proxy";

export function middleware(req: NextRequest): Promise<NextResponse> | NextResponse {
  return proxy(req);
}

export const config = {
  matcher: ["/admin/:path*", "/api/cms/:path*"],
};
