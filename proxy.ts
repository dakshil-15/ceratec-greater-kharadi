import { NextResponse, type NextRequest } from "next/server";

// Local, staging (dev.*) and agency preview hosts must never be indexed.
const NON_PRODUCTION_HOST = /(^|\.)(localhost|127\.0\.0\.1)$|firsteconomy\.com$|^dev\./;

export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const host = (request.headers.get("host") ?? "").replace(/:\d+$/, "");
  if (NON_PRODUCTION_HOST.test(host)) response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|assets/|api/|favicon.ico).*)"],
};
