"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Saisie du mot de passe sans champ visible : on tape directement,
 * chaque caractère s'affiche comme un point. Quand le mot de passe est bon,
 * un bouton → apparaît (Entrée fonctionne aussi).
 * Le vrai <input> est invisible et couvre toute la page (un tap ouvre le clavier sur mobile).
 */
export function PasswordForm({ next, error }: { next: string; error: boolean }) {
  const [value, setValue] = useState("");
  const [valid, setValid] = useState(false);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValid(false);
    if (!value) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch("/api/check", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password: value }),
          signal: controller.signal,
        });
        const data = (await res.json()) as { ok?: boolean };
        setValid(Boolean(data.ok));
      } catch {
        /* requête annulée ou réseau : on garde le bouton caché */
      }
    }, 150);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [value]);

  return (
    <form method="post" action="/api/login" className="login__form" onClick={() => inputRef.current?.focus()}>
      <div className="login__copy">
        <p>PRIVATE PROTOTYPE</p>
        {error && value.length === 0 ? (
          <p className="login__error">WRONG PASSWORD, PLEASE TRY AGAIN</p>
        ) : (
          <p className="login__hint">
            {/* Mobile : le navigateur n'ouvre le clavier qu'après un tap, on l'indique tant que le champ n'a pas le focus. */}
            {focused ? (
              "PLEASE TYPE PASSWORD TO CONTINUE"
            ) : (
              <>
                <span className="login__hint--desktop">PLEASE TYPE PASSWORD TO CONTINUE</span>
                <span className="login__hint--touch">TAP TO TYPE PASSWORD</span>
              </>
            )}
          </p>
        )}
      </div>
      <input type="hidden" name="next" value={next} />
      <input
        ref={inputRef}
        className="login__input"
        type="password"
        name="password"
        aria-label="Password"
        autoComplete="current-password"
        autoFocus
        required
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      <div
        className={["login__dots", !value.length && "login__dots--empty", valid && "login__dots--valid"].filter(Boolean).join(" ")}
        aria-hidden
      >
        {value.length ? (
          Array.from(value, (_, i) => (
            <span key={i} className="login__dot" style={{ "--i": i } as React.CSSProperties} />
          ))
        ) : (
          <span className="login__dot" />
        )}
      </div>
      <button
        type="submit"
        className={valid ? "login__go login__go--on" : "login__go"}
        aria-label="Continue"
        aria-hidden={!valid}
        tabIndex={valid ? 0 : -1}
      >
        →
      </button>
    </form>
  );
}
