import { createFileRoute } from '@tanstack/react-router'
import { env } from "cloudflare:workers";

import { getAuth } from '@/lib/auth'

export const Route = createFileRoute('/api/auth/$')({
server: {
    handlers: {
        GET: async ({ request }:{ request: Request }) => {
            return await getAuth(env.D1_DATABASE).handler(request)
        },
        POST: async ({ request }:{ request: Request }) => {
            return await getAuth(env.D1_DATABASE).handler(request)
        },
    },
},
})
