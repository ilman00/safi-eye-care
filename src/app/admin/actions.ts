"use server";

import { redirect } from "next/navigation";
import { loginSchema } from "@/lib/loginSchema";
import { signIn } from "@/server/auth/login";

export type LoginState = { error: string; email: string } | null;

export async function login(_previous: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "");
  const details = loginSchema.safeParse({ email, password: form.get("password") });
  if (!details.success) return { error: "Please enter your email and password.", email };

  let result;
  try {
    result = await signIn(details.data);
  } catch (error) {
    console.error("Sign-in failed:", error);
    return { error: "The database could not be reached. Please try again in a few minutes.", email };
  }

  if (result === "blocked") return { error: "Too many attempts. Please wait 15 minutes and try again.", email };
  if (result === "wrong") return { error: "The email or password is not correct.", email };
  redirect("/admin");
}
