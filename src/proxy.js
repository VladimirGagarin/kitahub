import { NextResponse } from "next/server";
import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;

  if (nextUrl.pathname.startsWith("/buy") && !isLoggedIn) {
    return NextResponse.next();
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/buy/:path*"],
};
