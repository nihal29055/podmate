import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Seamless alias: redirect /dashboard to /my-listings
  if (pathname === "/dashboard") {
    return NextResponse.redirect(new URL("/my-listings", request.url));
  }

  // Alias /dashboard/<subroute> to /<subroute>
  if (pathname.startsWith("/dashboard/")) {
    const newPath = pathname.replace(/^\/dashboard/, "");
    return NextResponse.redirect(new URL(newPath, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (svg, png, jpg, etc.)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
