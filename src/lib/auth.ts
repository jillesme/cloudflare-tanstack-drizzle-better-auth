import { betterAuth } from "better-auth";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { drizzle } from "drizzle-orm/d1"

import * as schema from "../db/schema/schema"
import * as authSchema from "../db/schema/auth-schema"

export function getAuth(db: D1Database) {
    return betterAuth({
        database: drizzleAdapter(drizzle(db), {
            provider: "sqlite",
            schema: { ...schema, ...authSchema }
        }),
        emailAndPassword: {
            enabled: true,
            // If you are on the workers FREE plan, you will hit the 10ms CPU limit when hashing
            // passwords using the default scrypt library.
            // See https://www.better-auth.com/docs/authentication/email-password#configuration
            // (I recommend just paying the $5 per month if for Workers Paid)
            // otherwise, you could use https://www.npmjs.com/package/pbkdf2-lite 
            // password: {
            //     hash: async (password: string) => password,
            //     verify: async ({password, hash }) => password === hash
            // }
        },
        plugins: [tanstackStartCookies()]
    });
}
