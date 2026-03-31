import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireAdminContext } from "@/lib/server/auth-context";

export default async function AdminPage() {
  const context = await requireAdminContext();

  return (
    <div className="content-grid">
      <Card>
        <CardHeader>
          <CardTitle>Admin-only page</CardTitle>
          <CardDescription>
            Access granted for <strong>{context.session.user.email}</strong>. This route is
            gated server-side using the shared role policy.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
