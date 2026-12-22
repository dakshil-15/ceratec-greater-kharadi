"use client";

import { useActionState } from "react";
import { login, type LoginState } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="adm-form">
      <label className="adm-field">
        <span>Email</span>
        <input name="email" type="email" required autoComplete="username" defaultValue={state.email} />
      </label>
      <label className="adm-field">
        <span>Password</span>
        <input name="password" type="password" required autoComplete="current-password" />
      </label>
      {state.error && (
        <p className="adm-alert" role="alert">
          {state.error}
        </p>
      )}
      <button type="submit" className="adm-btn adm-btn--primary" disabled={pending}>
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
