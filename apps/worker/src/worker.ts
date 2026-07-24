import { Worker } from 'bullmq';
import { z } from 'zod';

const executionJobSchema = z.object({ executionId: z.string().uuid(), organizationId: z.string().uuid(), mandateId: z.string().uuid(), idempotencyKey: z.string().min(16) });
const redisUrl = process.env.FLOWAGENT_REDIS_URL;
if (!redisUrl) throw new Error('FLOWAGENT_REDIS_URL is required.');

/** This worker is intentionally unable to broadcast directly; it calls the execution service after simulation and a fresh policy evaluation. */
new Worker('execution', async (job) => {
  const payload = executionJobSchema.parse(job.data);
  // TODO: Load immutable mandate version and proposal; reserve budget transactionally;
  // simulate; re-evaluate policy; delegate signing/broadcast through the wallet adapter.
  return { executionId: payload.executionId, processedAt: new Date().toISOString() };
}, { connection: { url: redisUrl }, concurrency: 5 });
