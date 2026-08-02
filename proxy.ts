import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseProxy } from "@/lib/supabase/proxy";

const PUBLIC_AUTH_PATHS = [
  "/login",
  "/register",
  "/forgot-password",
  "/verify-email",
];

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isProtected = pathname.startsWith("/dashboard") || pathname.startsWith("/workspace");
  const isAuthPage = PUBLIC_AUTH_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );
  const isGuest = request.cookies.get("dev_guest")?.value === "true";

  const client = getSupabaseProxy(request);

  if (!client) {
    if (isProtected && !isGuest) {
      const redirectUrl = new URL("/login", request.nextUrl);
      redirectUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(redirectUrl);
    }
    if (isAuthPage && isGuest) {
      return NextResponse.redirect(new URL("/dashboard", request.nextUrl));
    }
    return NextResponse.next();
  }

  const { supabase, response } = client;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAuthenticated = Boolean(user || isGuest);

  if (isProtected && !isAuthenticated) {
    const redirectUrl = new URL("/login", request.nextUrl);
    redirectUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  if (isAuthPage && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.nextUrl));
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
