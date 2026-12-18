import { safeNext } from "@/lib/auth";

export const metadata = { title: "Private prototype" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; erreur?: string }>;
}) {
  const { next, erreur } = await searchParams;
  return (
    <main className="login">
      <form method="post" action="/api/login" className="login__form">
        <div className="login__copy">
          <p>PRIVATE PROTOTYPE</p>
          {erreur ? (
            <p className="login__error">WRONG PASSWORD, PLEASE TRY AGAIN</p>
          ) : (
            <p className="login__hint">PLEASE TYPE PASSWORD TO CONTINUE</p>
          )}
        </div>
        <input type="hidden" name="next" value={safeNext(next)} />
        <div className="login__row">
          <input
            className="login__field"
            type="password"
            name="password"
            placeholder="PASSWORD"
            aria-label="Password"
            autoComplete="current-password"
            autoFocus
            required
          />
          <button type="submit" className="login__cta" aria-label="Continue">→</button>
        </div>
      </form>
      <div className="login__logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-rectorecto.svg" alt="RectoRecto" />
      </div>
    </main>
  );
}
