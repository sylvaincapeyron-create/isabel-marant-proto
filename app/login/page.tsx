import { safeNext } from "@/lib/auth";
import { PasswordForm } from "@/components/PasswordForm";

export const metadata = { title: "Private prototype" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; erreur?: string }>;
}) {
  const { next, erreur } = await searchParams;
  return (
    <main className="login">
      <PasswordForm next={safeNext(next)} error={Boolean(erreur)} />
      <div className="login__logo">
        <picture>
          <source media="(max-width: 767px)" srcSet="/logo-rectorecto-mobile.svg" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-rectorecto.svg" alt="RectoRecto" />
        </picture>
      </div>
    </main>
  );
}
