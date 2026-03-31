"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";

function toSlug(raw: string) {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 40);
}

function resolveErrorMessage(error: unknown) {
  if (!error || typeof error !== "object") {
    return "Unable to create organization.";
  }

  if ("message" in error && typeof error.message === "string") {
    return error.message;
  }

  return "Unable to create organization.";
}

export function CreateOrgForm() {
  const router = useRouter();

  const [isPending, setIsPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setIsPending(true);

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const slug = toSlug(String(formData.get("slug") ?? ""));

    const response = await authClient.organization.create({
      name,
      slug,
    });

    if (response.error) {
      setErrorMessage(resolveErrorMessage(response.error));
      setIsPending(false);
      return;
    }

    router.push("/members");
    router.refresh();
    setIsPending(false);
  }

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <label className="field">
        <span className="field__label">Organization name</span>
        <Input name="name" placeholder="Northwind Studio" required />
      </label>

      <label className="field">
        <span className="field__label">Slug</span>
        <Input
          name="slug"
          pattern="[a-z0-9-]+"
          placeholder="northwind-studio"
          required
        />
      </label>

      {errorMessage ? <p className="form-error">{errorMessage}</p> : null}

      <Button disabled={isPending} type="submit">
        {isPending ? "Creating…" : "Create organization"}
      </Button>
    </form>
  );
}
