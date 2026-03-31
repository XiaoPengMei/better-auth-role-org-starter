import "server-only";

import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { db } from "@/db";
import { member } from "@/db/schema";
import { auth } from "@/lib/auth";
import {
  canAccessAdmin,
  canAccessMember,
  toAppRole,
  type AppRole,
} from "@/lib/role-policy";

export type MembershipContext = {
  id: string;
  organizationId: string;
  userId: string;
  role: AppRole;
  createdAt: Date;
};

export type AuthContext = {
  session: NonNullable<Awaited<ReturnType<typeof auth.api.getSession>>>;
  membership: MembershipContext | null;
};

async function resolveMembership(
  userId: string,
  activeOrganizationId?: string | null,
): Promise<MembershipContext | null> {
  const memberships = await db
    .select()
    .from(member)
    .where(eq(member.userId, userId));

  if (memberships.length === 0) {
    return null;
  }

  const activeMembership =
    memberships.find((item) => item.organizationId === activeOrganizationId) ??
    memberships[0];

  const role = toAppRole(activeMembership.role);

  if (!role) {
    return null;
  }

  return {
    ...activeMembership,
    role,
  };
}

export async function getAuthContext(): Promise<AuthContext | null> {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return null;
  }

  const membership = await resolveMembership(
    session.user.id,
    session.session.activeOrganizationId,
  );

  return {
    session,
    membership,
  };
}

export async function requireUserContext() {
  const context = await getAuthContext();

  if (!context) {
    redirect("/sign-up");
  }

  return context;
}

export async function requireMembershipContext() {
  const context = await requireUserContext();

  if (!context.membership) {
    redirect("/org/create");
  }

  return context as AuthContext & { membership: MembershipContext };
}

export async function requireAdminContext() {
  const context = await requireMembershipContext();

  if (!canAccessAdmin(context.membership.role)) {
    redirect("/member?notice=admin-only");
  }

  return context;
}

export async function requireMemberContext() {
  const context = await requireMembershipContext();

  if (!canAccessMember(context.membership.role)) {
    redirect("/members");
  }

  return context;
}
