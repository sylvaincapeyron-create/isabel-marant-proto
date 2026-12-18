import { safeNext } from "@/lib/auth";

export const metadata = { title: "Accès au prototype" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; erreur?: string }>;
}) {
  const { next, erreur } = await searchParams;
  return (
    <main className="login">
      <form method="post" action="/api/login" className="login__form">
        <h1>Prototype privé</h1>
        <p>Saisissez le mot de passe pour continuer.</p>
        <input type="hidden" name="next" value={safeNext(next)} />
        <input type="password" name="password" placeholder="Mot de passe" autoFocus required />
        {erreur && <p className="login__error">Mot de passe incorrect.</p>}
        <button type="submit">Entrer</button>
      </form>
    </main>
  );
}
