// middleware.ts — Multi-role route protection
// /admin/* → ADMIN only, /portal/* → STUDENT or PARENT only

import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const pathname = req.nextUrl.pathname;

    // Admin routes: only ADMIN role
    if (pathname.startsWith("/admin") && token?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }

    // Portal routes: only STUDENT or PARENT role
    if (pathname.startsWith("/portal") && !["STUDENT", "PARENT"].includes(token?.role as string)) {
      return NextResponse.redirect(new URL("/portal/login", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ["/admin/((?!login).*)", "/portal/((?!login).*)"],
};
