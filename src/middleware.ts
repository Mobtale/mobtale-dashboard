import { NextResponse, type NextRequest } from "next/server";
import { sessionCookieName } from "./lib/auth/session-cookie-name";

export function middleware(request: NextRequest) {
  if (request.cookies.has(sessionCookieName)) return NextResponse.next();
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  matcher: ["/", "/admin/:path*", "/brand/:path*", "/publisher/:path*", "/reports/:path*"],
};
