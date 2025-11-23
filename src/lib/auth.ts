import { betterAuth } from "better-auth";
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
        }
    });
}
