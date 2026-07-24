import { randomUUID } from 'node:crypto';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import jwt from '@fastify/jwt';
import sensible from '@fastify/sensible';
import Fastify from 'fastify';
import { ZodError } from 'zod';
import { registerAuth } from './auth.js';
import { loadConfig } from './config.js';
import { InMemoryMandateStore } from './mandate-store.js';
import { PostgresMandateStore } from './mandate-store.js';
import { Pool } from 'pg';
import { registerMandateRoutes } from './mandates.js';

const config = loadConfig(process.env);
const app = Fastify({
  logger: { level: config.FLOWAGENT_NODE_ENV === 'production' ? 'info' : 'debug', redact: ['req.headers.authorization', 'req.body.signature', '*.privateKey', '*.seedPhrase'] },
  genReqId: () => randomUUID(),
  requestIdHeader: 'x-request-id',
});

await app.register(sensible);
await app.register(helmet);
await app.register(cors, { origin: false });
await app.register(jwt, { secret: { public: config.FLOWAGENT_JWT_PUBLIC_KEY }, verify: { allowedIss: config.FLOWAGENT_JWT_ISSUER, allowedAud: config.FLOWAGENT_JWT_AUDIENCE } });
app.get('/health', async () => ({ status: 'ok' }));
await registerAuth(app);
const mandateStore = config.FLOWAGENT_NODE_ENV === 'development' ? new InMemoryMandateStore() : new PostgresMandateStore(new Pool({ connectionString: config.FLOWAGENT_DATABASE_URL, max: 10, ssl: config.FLOWAGENT_NODE_ENV === 'production' ? { rejectUnauthorized: true } : undefined }));
await registerMandateRoutes(app, mandateStore);
app.setErrorHandler((error, request, reply) => {
  const statusCode = error instanceof ZodError ? 400 : error.statusCode ?? 500;
  request.log.error({ err: error, requestId: request.id }, 'Request failed');
  reply.code(statusCode).send({ error: { code: error instanceof ZodError ? 'VALIDATION_ERROR' : error.code ?? 'INTERNAL_ERROR', message: statusCode >= 500 ? 'An unexpected error occurred.' : error.message, requestId: request.id } });
});

await app.listen({ host: config.FLOWAGENT_API_HOST, port: config.FLOWAGENT_API_PORT });
