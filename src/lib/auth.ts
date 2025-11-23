import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { drizzle } from "drizzle-orm/libsql"

export const auth = betterAuth({
    database: drizzleAdapter(drizzle("file:empty.sqlite"), {
        provider: "sqlite", // or "mysql", "sqlite"
    }),
});
