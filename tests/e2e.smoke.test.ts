import { organizationPluginSchema } from "@/lib/auth/organization-plugin-schema";

describe("e2e smoke equivalent", () => {
  it("uses explicit conservative organization schema mappings", () => {
    expect(organizationPluginSchema.organization.modelName).toBe("organization");
    expect(organizationPluginSchema.member.modelName).toBe("member");
    expect(organizationPluginSchema.member.fields.role).toBe("role");
    expect(organizationPluginSchema.session.fields.activeOrganizationId).toBe(
      "activeOrganizationId",
    );
  });
});
