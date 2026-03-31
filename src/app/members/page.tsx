import { asc, eq } from "drizzle-orm";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardBody,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { db } from "@/db";
import { member, organization, user } from "@/db/schema";
import { roleLabel } from "@/lib/role-policy";
import { requireMembershipContext } from "@/lib/server/auth-context";

import { toggleMyRoleAction } from "./actions";

export default async function MembersPage() {
  const context = await requireMembershipContext();

  const organizationRecord = await db.query.organization.findFirst({
    where: eq(organization.id, context.membership.organizationId),
  });

  const members = await db
    .select({
      id: member.id,
      role: member.role,
      email: user.email,
      name: user.name,
    })
    .from(member)
    .innerJoin(user, eq(member.userId, user.id))
    .where(eq(member.organizationId, context.membership.organizationId))
    .orderBy(asc(user.name));

  const nextRole = context.membership.role === "admin" ? "member" : "admin";

  return (
    <div className="content-grid">
      <Card>
        <CardHeader>
          <CardTitle>Members</CardTitle>
          <CardDescription>
            Org: <strong>{organizationRecord?.name ?? "Unknown organization"}</strong>
          </CardDescription>
        </CardHeader>
        <CardBody>
          <div className="members-list">
            {members.map((item) => (
              <article className="members-row" key={item.id}>
                <div className="members-row__meta">
                  <p className="members-row__name">{item.name}</p>
                  <p className="members-row__email">{item.email}</p>
                </div>
                <Badge tone={item.role === "admin" ? "positive" : "neutral"}>
                  {roleLabel[item.role]}
                </Badge>
              </article>
            ))}
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Role switch proof</CardTitle>
          <CardDescription>
            This control flips your own membership role between <code>admin</code> and
            <code>member</code>. Admin/member pages and nav visibility update from the same
            role policy module.
          </CardDescription>
        </CardHeader>
        <CardBody>
          <form action={toggleMyRoleAction}>
            <Button type="submit">Switch my role to {roleLabel[nextRole]}</Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
