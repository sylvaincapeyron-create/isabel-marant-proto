export const AUTH_COOKIE = "proto_auth";

/** Jeton stocké dans le cookie : empreinte SHA-256 du mot de passe (jamais le mot de passe en clair). */
export async function tokenFor(password: string): Promise<string> {
  const data = new TextEncoder().encode(`proto-v1:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** N'accepte que des chemins internes pour la redirection après connexion. */
export function safeNext(next: string | null | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//")) return "/";
  return next;
}
