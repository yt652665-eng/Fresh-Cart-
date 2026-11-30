
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(req: NextRequest) {
  const pathname = req.nextUrl.pathname.toLowerCase();

  const authPages = ["/register", "/login"];
  const protectPages = ["/wishlist", "/cart"];

  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const isLoggedIn = Boolean(token);

  const isAuthPage = authPages.some(
    (page) => pathname === page || pathname.startsWith(`${page}/`)
  );

  const isProtectedPage = protectPages.some(
    (page) => pathname === page || pathname.startsWith(`${page}/`)
  );

  if (!isLoggedIn && isProtectedPage) {
    return NextResponse.redirect(new URL("/Login", req.url));
  }

  if (isLoggedIn && isAuthPage) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
