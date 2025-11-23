import { createFileRoute } from '@tanstack/react-router'
import { json } from '@tanstack/react-start'
import { getAuth } from '@/lib/auth';
import {env } from "cloudflare:workers"

export const Route = createFileRoute('/demo/api/names')({
  server: {
    handlers: {
      GET: async ({ request} ) => {
        const session = await getAuth(env.D1_DATABASE).api.getSession({
          headers: request.headers
        });

        return json(['Alice', 'Bob', 'Charlie', session?.user?.name || 'Anonymous']);
      },
    },
  },
})
