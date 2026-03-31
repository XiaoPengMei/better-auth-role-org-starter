import {
  canAccessAdmin,
  canAccessMember,
  canManageMemberRoles,
  ROLE_VALUES,
  toAppRole,
} from "@/lib/role-policy";

describe("role policy", () => {
  it("keeps allowed role values narrow", () => {
    expect(ROLE_VALUES).toEqual(["admin", "member"]);
    expect(toAppRole("admin")).toBe("admin");
    expect(toAppRole("member")).toBe("member");
    expect(toAppRole("owner")).toBeNull();
  });

  it("enforces admin and member gates consistently", () => {
    expect(canAccessAdmin("admin")).toBe(true);
    expect(canAccessAdmin("member")).toBe(false);

    expect(canAccessMember("admin")).toBe(true);
    expect(canAccessMember("member")).toBe(true);

    expect(canManageMemberRoles("admin")).toBe(true);
    expect(canManageMemberRoles("member")).toBe(false);
  });
});
