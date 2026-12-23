import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { bearer } from "better-auth/plugins";
// defect:feature mcp (off)
// defect:feature passkeys (off)
// defect:feature email (off)
import { drizzle } from "drizzle-orm/node-postgres";
import type pg from "pg";
import {
  account,
  jwks,
  oauthAccessToken,
  oauthClient,
  oauthClientAssertion,
  oauthClientResource,
  oauthConsent,
  oauthRefreshToken,
  oauthResource,
  passkey as passkeyTable,
  authRateLimit,
  session,
  user,
  verification,
} from "./db/platform-schema.js";

// defect:feature mcp (off)

// defect:feature email (off)

export function createAuth(
  pool: pg.Pool,
  secret: string,
  baseURL: string,
  // defect:feature email (off)
) {
  return betterAuth({
    secret,
    baseURL,
    basePath: "/api/auth",
    database: drizzleAdapter(drizzle({ client: pool }), {
      provider: "pg",
      schema: {
        account,
        jwks,
        oauthAccessToken,
        oauthClient,
        oauthClientAssertion,
        oauthClientResource,
        oauthConsent,
        oauthRefreshToken,
        oauthResource,
        passkey: passkeyTable,
        rateLimit: authRateLimit,
        session,
        user,
        verification,
      },
    }),
    emailAndPassword: {
      enabled: true,
      // defect:feature email (off)
    },
    // defect:feature email (off)
    // Per address and route: 100 calls in 10 seconds, and 3 for signing in or up. Kept in the
    // database, so servers share it. `clientAddress` says which address a request is from.
    rateLimit: { enabled: true, storage: "database" },
    plugins: [
      // Lets scripts send the session token as "Authorization: Bearer".
      bearer(),
      // defect:feature mcp (off)
      // defect:feature passkeys (off)
    ],
  });
}

export type Auth = ReturnType<typeof createAuth>;
