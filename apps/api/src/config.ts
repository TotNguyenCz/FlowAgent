import { z } from 'zod';

const environmentSchema = z.object({
  FLOWAGENT_NODE_ENV: z.enum(['development', 'test', 'staging', 'production']).default('development'),
  FLOWAGENT_API_HOST: z.string().default('0.0.0.0'),
  FLOWAGENT_API_PORT: z.coerce.number().int().min(1).max(65535).default(3001),
  FLOWAGENT_DATABASE_URL: z.string().url(),
  FLOWAGENT_JWT_ISSUER: z.string().url(),
  FLOWAGENT_JWT_AUDIENCE: z.string().min(1),
  FLOWAGENT_JWT_PUBLIC_KEY: z.string().min(32),
});

export type AppConfig = z.infer<typeof environmentSchema>;

/** Fails closed at startup: request authentication cannot be silently disabled. */
export function loadConfig(environment: NodeJS.ProcessEnv): AppConfig {
  return environmentSchema.parse(environment);
}
