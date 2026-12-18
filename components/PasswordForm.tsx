"use client";

import { useRef, useState } from "react";

/**
 * Saisie du mot de passe sans champ visible : on tape directement,
 * chaque caractère s'affiche comme un point. Entrée pour valider.
 * Le vrai <input> est invisible et couvre toute la page (un tap ouvre le clavier sur mobile).
 */
export function PasswordForm({ next, error }: { next: string; error: boolean }) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <form method="post" action="/api/login" className="login__form" onClick={() => inputRef.current?.focus()}>
      <div className="login__copy">
        <p>PRIVATE PROTOTYPE</p>
        {error && value.length === 0 ? (
          <p className="login__error">WRONG PASSWORD, PLEASE TRY AGAIN</p>
        ) : (
          <p className="login__hint">PLEASE TYPE PASSWORD TO CONTINUE</p>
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
      />
      <div className={value.length ? "login__dots" : "login__dots login__dots--empty"} aria-hidden>
        {value.length ? Array.from(value, (_, i) => <span key={i} className="login__dot" />) : <span className="login__dot" />}
      </div>
    </form>
  );
}
