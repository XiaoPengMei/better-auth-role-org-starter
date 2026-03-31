export const organizationPluginSchema = {
  session: {
    fields: {
      activeOrganizationId: "activeOrganizationId",
    },
  },
  organization: {
    modelName: "organization",
    fields: {
      name: "name",
      slug: "slug",
      logo: "logo",
      metadata: "metadata",
      createdAt: "createdAt",
    },
  },
  member: {
    modelName: "member",
    fields: {
      organizationId: "organizationId",
      userId: "userId",
      role: "role",
      createdAt: "createdAt",
    },
  },
  invitation: {
    modelName: "invitation",
    fields: {
      organizationId: "organizationId",
      email: "email",
      role: "role",
      status: "status",
      expiresAt: "expiresAt",
      inviterId: "inviterId",
      createdAt: "createdAt",
    },
  },
} as const;
