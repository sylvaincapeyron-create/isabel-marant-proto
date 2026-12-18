import { NextResponse, type NextRequest } from "next/server";
import { AUTH_COOKIE, tokenFor } from "@/lib/auth";

// Protection applicative par mot de passe (Next.js 16 : "proxy", ex-"middleware").
export async function proxy(request: NextRequest) {
  const password = process.env.SITE_PASSWORD;

  if (!password) {
    // En local sans mot de passe : accès libre. En production : on bloque.
    if (process.env.NODE_ENV !== "production") return NextResponse.next();
    return new NextResponse("Prototype non configuré : définissez SITE_PASSWORD.", { status: 503 });
  }

  const cookie = request.cookies.get(AUTH_COOKIE)?.value;
  if (cookie && cookie === (await tokenFor(password))) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/login";
  url.search = "";
  url.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.redirect(url);
}

export const config = {
  // Tout est protégé sauf la page de connexion, ses routes API et les fichiers techniques.
  matcher: ["/((?!login|api/login|api/check|_next/static|_next/image|favicon.ico|robots.txt|logo-rectorecto.svg|logo-rectorecto-mobile.svg|fonts/).*)"],
};
