import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './drizzle/migrations',
  schema: './src/db/schema',
  dialect: 'sqlite',
  driver: 'd1-http',
});
