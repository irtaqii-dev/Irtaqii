import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  /* ═════════════════ ROUTES PUBLIQUES ═════════════════ */
  const publicRoutes = ["/", "/login", "/register", "/reset-password"];
  const isPublic =
    publicRoutes.includes(pathname) || pathname.startsWith("/auth/");

  if (isPublic) {
    return NextResponse.next();
  }

  /* ═════════════════ VÉRIFIER SESSION ═════════════════ */
  const accessToken = request.cookies.get("sb-access-token")?.value;

  if (!accessToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser(accessToken);

  if (error || !user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  /* ═════════════════ VÉRIFIER RÔLES ═════════════════ */
  const role = user.user_metadata?.role || "student";

  /* Admin routes */
  if (pathname.startsWith("/admin")) {
    if (role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  /* Tutor routes */
  if (pathname.startsWith("/tutor")) {
    if (role !== "tutor") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  /* Student/Parent routes (/dashboard) */
  if (pathname.startsWith("/dashboard")) {
    if (role === "admin") {
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    }
    if (role === "tutor") {
      return NextResponse.redirect(new URL("/tutor/dashboard", request.url));
    }
    if (role !== "student" && role !== "parent") {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export default proxy;

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};