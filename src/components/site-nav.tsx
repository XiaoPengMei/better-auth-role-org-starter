import Link from "next/link";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { Badge } from "@/components/ui/badge";
import { buttonClassName } from "@/components/ui/button";
import { canAccessAdmin, roleLabel } from "@/lib/role-policy";
import { getAuthContext } from "@/lib/server/auth-context";

export async function SiteNav() {
  const context = await getAuthContext();
  const role = context?.membership?.role;

  return (
    <header className="site-nav">
      <div className="site-nav__inner">
        <Link className="site-nav__brand" href="/">
          Better Auth Role/Org Starter
        </Link>

        <nav className="site-nav__links">
          {context ? (
            <>
              {context.membership ? (
                <>
                  <Link href="/members">Members</Link>
                  <Link href="/member">Member page</Link>
                  {role && canAccessAdmin(role) ? <Link href="/admin">Admin page</Link> : null}
                </>
              ) : (
                <Link href="/org/create">Create org</Link>
              )}
            </>
          ) : (
            <Link href="/sign-up">Sign up</Link>
          )}
        </nav>

        <div className="site-nav__actions">
          {role ? <Badge tone="positive">{roleLabel[role]}</Badge> : null}
          {context ? (
            <SignOutButton />
          ) : (
            <Link
              className={buttonClassName({ variant: "primary", size: "sm" })}
              href="/sign-up"
            >
              Start demo
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
