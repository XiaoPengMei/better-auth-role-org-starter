"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

type Mode = "signup" | "signin";

function resolveErrorMessage(error: unknown) {
  if (!error || typeof error !== "object") {
    return "Request failed. Please try again.";
  }

  if ("message" in error && typeof error.message === "string") {
    return error.message;
  }

  return "Request failed. Please try again.";
}

export function AuthForm() {
  const [mode, setMode] = useState<Mode>("signup");
  const [isPending, setIsPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);
    setErrorMessage(null);

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    const response =
      mode === "signup"
        ? await authClient.signUp.email({ name, email, password })
        : await authClient.signIn.email({ email, password, rememberMe: true });

    if (response.error) {
      setErrorMessage(resolveErrorMessage(response.error));
      setIsPending(false);
      return;
    }

    router.push(mode === "signup" ? "/org/create" : "/members");
    router.refresh();
    setIsPending(false);
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <div className="segmented-toggle" role="tablist" aria-label="Auth mode">
        <button
          aria-selected={mode === "signup"}
          className="segmented-toggle__item"
          onClick={() => setMode("signup")}
          role="tab"
          type="button"
        >
          Sign up
        </button>
        <button
          aria-selected={mode === "signin"}
          className="segmented-toggle__item"
          onClick={() => setMode("signin")}
          role="tab"
          type="button"
        >
          Sign in
        </button>
      </div>

      {mode === "signup" ? (
        <label className="field">
          <span className="field__label">Display name</span>
          <Input autoComplete="name" name="name" required />
        </label>
      ) : null}

      <label className="field">
        <span className="field__label">Email</span>
        <Input autoComplete="email" name="email" required type="email" />
      </label>

      <label className="field">
        <span className="field__label">Password</span>
        <Input
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          minLength={8}
          name="password"
          required
          type="password"
        />
      </label>

      {errorMessage ? <p className="form-error">{errorMessage}</p> : null}

      <Button disabled={isPending} type="submit">
        {isPending
          ? "Working…"
          : mode === "signup"
            ? "Create account"
            : "Sign in"}
      </Button>
    </form>
  );
}
