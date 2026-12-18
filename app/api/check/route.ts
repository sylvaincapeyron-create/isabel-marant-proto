import { NextResponse, type NextRequest } from "next/server";

// Vérification en direct du mot de passe (affiche le bouton quand il est bon). Ne pose aucun cookie.
export async function POST(request: NextRequest) {
  const { password } = (await request.json().catch(() => ({}))) as { password?: unknown };
  const expected = process.env.SITE_PASSWORD;
  const ok = Boolean(expected) && typeof password === "string" && password === expected;
  return NextResponse.json({ ok }, { headers: { "Cache-Control": "no-store" } });
}
