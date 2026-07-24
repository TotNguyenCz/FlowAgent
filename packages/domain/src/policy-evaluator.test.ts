import { describe, expect, it } from 'vitest';
import { evaluatePolicy } from './policy-evaluator.js';
import type { CandidateAction, MandateVersion } from './mandate.js';

const mandate: MandateVersion = { mandateId: 'm-1', version: 1, status: 'active', effectiveAt: new Date('2026-01-01T00:00:00Z'), policy: { chainId: 5042002, tokenAddress: '0x0000000000000000000000000000000000000001', allowedRecipients: ['0x0000000000000000000000000000000000000002'], maxActionAmountBaseUnits: 1_000_000n, autoExecuteLimitBaseUnits: 100_000n, dailyBudgetBaseUnits: 2_000_000n, maxSlippageBps: 50, requiredApprovals: 1 } };
const action: CandidateAction = { chainId: 5042002, tokenAddress: '0x0000000000000000000000000000000000000001', recipientAddress: '0x0000000000000000000000000000000000000002', amountBaseUnits: 100_000n, slippageBps: 50, deadlineAt: new Date('2026-02-01T00:00:00Z'), payloadHash: 'sha256:example' };

describe('evaluatePolicy', () => {
  it('allows an action exactly at configured boundaries', () => expect(evaluatePolicy(mandate, action, { spentTodayBaseUnits: 1_900_000n, observedAt: new Date() }, new Date('2026-01-15T00:00:00Z')).outcome).toBe('allow'));
  it('denies a budget overrun', () => expect(evaluatePolicy(mandate, { ...action, amountBaseUnits: 100_001n }, { spentTodayBaseUnits: 1_900_000n, observedAt: new Date() }, new Date('2026-01-15T00:00:00Z')).outcome).toBe('deny'));
  it('requires approval above the automatic limit', () => expect(evaluatePolicy(mandate, { ...action, amountBaseUnits: 100_001n }, { spentTodayBaseUnits: 0n, observedAt: new Date() }, new Date('2026-01-15T00:00:00Z')).outcome).toBe('require_approval'));
});
