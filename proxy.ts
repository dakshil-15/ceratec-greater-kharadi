import { NextResponse, type NextRequest } from "next/server";

// Local, staging (dev.*) and agency preview hosts must never be indexed.
const NON_PRODUCTION_HOST = /(^|\.)(localhost|127\.0\.0\.1)$|firsteconomy\.com$|^dev\./;

// Must match SESSION_COOKIE in lib/server/auth.ts.
const ADMIN_COOKIE = "gk_admin";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  // Optimistic check only: pages, actions and the export route verify the signed session themselves.
  if (isAdmin && pathname !== "/admin/login" && !request.cookies.has(ADMIN_COOKIE)) {
    const response = NextResponse.redirect(new URL("/admin/login", request.url));
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }

  const response = NextResponse.next();
  const host = (request.headers.get("host") ?? "").replace(/:\d+$/, "");
  if (NON_PRODUCTION_HOST.test(host) || isAdmin) response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|assets/|api/|favicon.ico).*)"],
};
