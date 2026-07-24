import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { MandateStore } from './mandate-store.js';
import { newMandateId } from './mandate-store.js';
import { requireRole } from './auth.js';

const addressSchema = z.string().regex(/^0x[a-fA-F0-9]{40}$/).transform((value) => value as `0x${string}`);
const createMandateSchema = z.object({
  chainId: z.number().int().positive(), tokenAddress: addressSchema, allowedRecipients: z.array(addressSchema).min(1),
  maxActionAmountBaseUnits: z.string().regex(/^\d+$/), autoExecuteLimitBaseUnits: z.string().regex(/^\d+$/), dailyBudgetBaseUnits: z.string().regex(/^\d+$/),
  maxSlippageBps: z.number().int().min(0).max(10_000), requiredApprovals: z.number().int().min(0).max(10),
}).superRefine((input, context) => {
  if (BigInt(input.autoExecuteLimitBaseUnits) > BigInt(input.maxActionAmountBaseUnits)) context.addIssue({ code: 'custom', message: 'autoExecuteLimitBaseUnits cannot exceed maxActionAmountBaseUnits.' });
});

export async function registerMandateRoutes(app: FastifyInstance, store: MandateStore): Promise<void> {
  app.get('/v1/mandates', { preHandler: requireRole('owner', 'admin', 'operator', 'approver', 'viewer') }, async (request) => store.listByOrganization(request.actor.organizationId));
  app.post('/v1/mandates', { preHandler: requireRole('owner', 'admin') }, async (request, reply) => {
    const input = createMandateSchema.parse(request.body);
    const now = new Date();
    const mandate = await store.create({ mandateId: newMandateId(), organizationId: request.actor.organizationId, version: 1, status: 'draft', effectiveAt: now, createdAt: now, updatedAt: now, policy: { chainId: input.chainId, tokenAddress: input.tokenAddress, allowedRecipients: input.allowedRecipients, maxActionAmountBaseUnits: BigInt(input.maxActionAmountBaseUnits), autoExecuteLimitBaseUnits: BigInt(input.autoExecuteLimitBaseUnits), dailyBudgetBaseUnits: BigInt(input.dailyBudgetBaseUnits), maxSlippageBps: input.maxSlippageBps, requiredApprovals: input.requiredApprovals } });
    return reply.code(201).send(serializeMandate(mandate));
  });
  app.get('/v1/mandates/:mandateId', { preHandler: requireRole('owner', 'admin', 'operator', 'approver', 'viewer') }, async (request) => {
    const { mandateId } = z.object({ mandateId: z.string().uuid() }).parse(request.params);
    const mandate = await store.findById(request.actor.organizationId, mandateId);
    if (!mandate) throw app.httpErrors.notFound('Mandate not found.');
    return serializeMandate(mandate);
  });
}

function serializeMandate(mandate: Awaited<ReturnType<MandateStore['create']>>) {
  return { ...mandate, policy: { ...mandate.policy, maxActionAmountBaseUnits: mandate.policy.maxActionAmountBaseUnits.toString(), autoExecuteLimitBaseUnits: mandate.policy.autoExecuteLimitBaseUnits.toString(), dailyBudgetBaseUnits: mandate.policy.dailyBudgetBaseUnits.toString() } };
}
