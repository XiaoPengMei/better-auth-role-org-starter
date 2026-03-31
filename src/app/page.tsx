import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonClassName } from "@/components/ui/button";
import {
  Card,
  CardBody,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { canAccessAdmin, roleLabel } from "@/lib/role-policy";
import { getAuthContext } from "@/lib/server/auth-context";

export default async function Home() {
  const context = await getAuthContext();

  return (
    <div className="content-grid">
      <section className="hero">
        <h1 className="hero__title">Small Better Auth role/org proof starter.</h1>
        <p className="hero__lead">
          This starter intentionally proves one narrow flow only: sign up, create
          one organization, switch one member role, and enforce admin/member
          pages from the same role policy source.
        </p>
        <div className="cluster">
          {context ? (
            <>
              {context.membership ? (
                <>
                  <Badge tone="positive">{roleLabel[context.membership.role]}</Badge>
                  <Link className={buttonClassName({ variant: "primary" })} href="/members">
                    Continue demo
                  </Link>
                </>
              ) : (
                <Link className={buttonClassName({ variant: "primary" })} href="/org/create">
                  Create organization
                </Link>
              )}
            </>
          ) : (
            <Link className={buttonClassName({ variant: "primary" })} href="/sign-up">
              Start with sign-up
            </Link>
          )}
        </div>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Narrow project surface</CardTitle>
          <CardDescription>
            The UI intentionally stays constrained to six pages.
          </CardDescription>
        </CardHeader>
        <CardBody>
          <ul className="content-grid muted">
            <li>Landing page</li>
            <li>Sign-up/sign-in page</li>
            <li>Organization creation page</li>
            <li>Members page with one role switch control</li>
            <li>Admin-only page</li>
            <li>Member page</li>
          </ul>
        </CardBody>
      </Card>

      {context?.membership ? (
        <Card>
          <CardHeader>
            <CardTitle>Current enforcement snapshot</CardTitle>
            <CardDescription>
              These links are rendered from the same role policy used by server
              guards.
            </CardDescription>
          </CardHeader>
          <CardBody>
            <div className="cluster">
              <Link className={buttonClassName({ variant: "secondary" })} href="/member">
                Member page
              </Link>
              {canAccessAdmin(context.membership.role) ? (
                <Link className={buttonClassName({ variant: "secondary" })} href="/admin">
                  Admin page
                </Link>
              ) : (
                <span className="muted">Admin page hidden for member role.</span>
              )}
            </div>
          </CardBody>
        </Card>
      ) : null}
    </div>
  );
}
