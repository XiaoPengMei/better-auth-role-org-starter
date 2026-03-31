import { redirect } from "next/navigation";

import { AuthForm } from "@/components/auth/auth-form";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getAuthContext } from "@/lib/server/auth-context";

export default async function SignUpPage() {
  const context = await getAuthContext();

  if (context?.membership) {
    redirect("/members");
  }

  return (
    <div className="content-grid">
      <Card>
        <CardHeader>
          <CardTitle>Sign up or sign in</CardTitle>
          <CardDescription>
            Email/password auth is intentionally the only supported auth method in this
            starter.
          </CardDescription>
        </CardHeader>
        <AuthForm />
      </Card>
    </div>
  );
}
