import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { roleLabel } from "@/lib/role-policy";
import { requireMemberContext } from "@/lib/server/auth-context";

type MemberPageProps = {
  searchParams: Promise<{ notice?: string }>;
};

export default async function MemberPage({ searchParams }: MemberPageProps) {
  const context = await requireMemberContext();
  const params = await searchParams;

  return (
    <div className="content-grid">
      <Card>
        <CardHeader>
          <CardTitle>Member page</CardTitle>
          <CardDescription>
            You are currently signed in as <strong>{roleLabel[context.membership.role]}</strong>.
          </CardDescription>
        </CardHeader>
      </Card>

      {params.notice === "admin-only" ? (
        <Card>
          <CardHeader>
            <CardTitle>Admin access denied</CardTitle>
            <CardDescription>
              You were redirected from the admin route because your membership role no longer
              satisfies the server admin gate.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : null}
    </div>
  );
}
