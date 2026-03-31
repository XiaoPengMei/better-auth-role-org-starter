import { z } from "zod";

export const ROLE_VALUES = ["admin", "member"] as const;

export const appRoleSchema = z.enum(ROLE_VALUES);

export type AppRole = z.infer<typeof appRoleSchema>;

export const DEFAULT_MEMBER_ROLE: AppRole = "member";
export const DEFAULT_ORG_CREATOR_ROLE: AppRole = "admin";

export const roleLabel: Record<AppRole, string> = {
  admin: "Administrator",
  member: "Member",
};

export function isAppRole(value: unknown): value is AppRole {
  return typeof value === "string" && ROLE_VALUES.includes(value as AppRole);
}

export function toAppRole(value: unknown): AppRole | null {
  return isAppRole(value) ? value : null;
}

export function canAccessAdmin(role: AppRole) {
  return role === "admin";
}

export function canAccessMember(role: AppRole) {
  return role === "admin" || role === "member";
}

export function canManageMemberRoles(role: AppRole) {
  return role === "admin";
}
