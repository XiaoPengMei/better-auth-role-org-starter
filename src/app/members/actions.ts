"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import { db } from "@/db";
import { member } from "@/db/schema";
import { requireMembershipContext } from "@/lib/server/auth-context";

export async function toggleMyRoleAction() {
  const context = await requireMembershipContext();
  const nextRole = context.membership.role === "admin" ? "member" : "admin";

  await db
    .update(member)
    .set({ role: nextRole })
    .where(
      and(
        eq(member.id, context.membership.id),
        eq(member.organizationId, context.membership.organizationId),
      ),
    );

  revalidatePath("/");
  revalidatePath("/members");
  revalidatePath("/admin");
  revalidatePath("/member");
}
