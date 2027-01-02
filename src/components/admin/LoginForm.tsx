"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";

const inputClass =
  "mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, null);

  return (
    <form action={action} className="mt-8 space-y-5">
      <label className="block text-sm font-medium text-gray-800">
        Email
        <input name="email" type="email" required autoComplete="username" defaultValue={state?.email} className={inputClass} />
      </label>
      <label className="block text-sm font-medium text-gray-800">
        Password
        <input name="password" type="password" required autoComplete="current-password" className={inputClass} />
      </label>
      <div role="alert">
        {state && !pending && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-primary-dark">{state.error}</p>}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full cursor-pointer rounded-lg bg-primary px-4 py-3 font-semibold text-white transition-colors hover:bg-primary-dark disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
