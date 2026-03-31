import Link from "next/link";

import { CreateOrgForm } from "@/components/org/create-org-form";
import { buttonClassName } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireUserContext } from "@/lib/server/auth-context";

export default async function CreateOrgPage() {
  const context = await requireUserContext();

  if (context.membership) {
    return (
      <div className="content-grid">
        <Card>
          <CardHeader>
            <CardTitle>Organization already available</CardTitle>
            <CardDescription>
              This starter stays narrow and uses a single active organization per demo
              user.
            </CardDescription>
          </CardHeader>
          <Link className={buttonClassName({ variant: "primary" })} href="/members">
            Go to members page
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="content-grid">
      <Card>
        <CardHeader>
          <CardTitle>Create your first organization</CardTitle>
          <CardDescription>
            A newly created organization starts with your account as <strong>admin</strong>.
          </CardDescription>
        </CardHeader>
        <CreateOrgForm />
      </Card>
    </div>
  );
}
