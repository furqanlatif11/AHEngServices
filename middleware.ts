import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const isSignin = req.nextUrl.pathname.startsWith("/auth/signin");
  const isDashboard = req.nextUrl.pathname.startsWith("/dashboard");

  // Not logged in → redirect to signin
  if (!token && isDashboard) {
    return NextResponse.redirect(new URL("/auth/signin", req.url));
  }

  // Already logged in → prevent visiting signin
  if (token && isSignin) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // Prevent cached pages after logout
  const res = NextResponse.next();
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = {
  matcher: ["/dashboard/:path*", "/auth/signin"],
};
