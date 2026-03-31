import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { organization } from "better-auth/plugins";

import { db } from "@/db";
import * as schema from "@/db/schema";
import { organizationPluginSchema } from "@/lib/auth/organization-plugin-schema";
import { DEFAULT_ORG_CREATOR_ROLE } from "@/lib/role-policy";

const baseURL =
  process.env.BETTER_AUTH_URL ??
  process.env.NEXT_PUBLIC_BETTER_AUTH_URL ??
  "http://localhost:3000";

const secret =
  process.env.BETTER_AUTH_SECRET ??
  "local-dev-secret-change-me-before-production";

export const auth = betterAuth({
  baseURL,
  secret,
  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema,
    camelCase: true,
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  plugins: [
    nextCookies(),
    organization({
      allowUserToCreateOrganization: true,
      creatorRole: DEFAULT_ORG_CREATOR_ROLE,
      schema: organizationPluginSchema,
      teams: {
        enabled: false,
      },
    }),
  ],
});
