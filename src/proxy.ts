import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

/* Helper: redirection selon le rôle de l'utilisateur */
function getDashboardUrl(role: string): string {
  if (role === "admin") return "/admin/dashboard";
  if (role === "tutor") return "/tutor/dashboard";
  if (role === "student" || role === "parent") return "/student/dashboard";
  return "/login";
}

async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  /* ═════════════════ ROUTES PUBLIQUES ═════════════════ */
  const publicRoutes = [
    "/",
    "/login",
    "/register",
    "/reset-password",
    "/about",
    "/contact",
    "/faq",
    "/terms",
    "/privacy",
    "/refund-policy",
    "/child-safety",
    "/cookies",
    "/careers",
    "/blog",
    "/press",
    "/status",
  ];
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
      return NextResponse.redirect(new URL(getDashboardUrl(role), request.url));
    }
  }

  /* Tutor routes */
  if (pathname.startsWith("/tutor")) {
    if (role !== "tutor") {
      return NextResponse.redirect(new URL(getDashboardUrl(role), request.url));
    }
  }

  /* Student/Parent routes */
  if (pathname.startsWith("/student")) {
    if (role !== "student" && role !== "parent") {
      return NextResponse.redirect(new URL(getDashboardUrl(role), request.url));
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