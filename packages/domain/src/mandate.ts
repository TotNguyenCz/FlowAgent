export const MANDATE_STATUSES = ['draft', 'active', 'paused', 'archived'] as const;
export type MandateStatus = (typeof MANDATE_STATUSES)[number];

export interface MandatePolicy {
  readonly chainId: number;
  readonly tokenAddress: `0x${string}`;
  readonly allowedRecipients: readonly `0x${string}`[];
  readonly maxActionAmountBaseUnits: bigint;
  readonly autoExecuteLimitBaseUnits: bigint;
  readonly dailyBudgetBaseUnits: bigint;
  readonly maxSlippageBps: number;
  readonly requiredApprovals: number;
}

export interface MandateVersion {
  readonly mandateId: string;
  readonly version: number;
  readonly status: MandateStatus;
  readonly policy: MandatePolicy;
  readonly effectiveAt: Date;
}

export interface CandidateAction {
  readonly chainId: number;
  readonly tokenAddress: `0x${string}`;
  readonly recipientAddress: `0x${string}`;
  readonly amountBaseUnits: bigint;
  readonly slippageBps: number;
  readonly deadlineAt: Date;
  readonly payloadHash: string;
}

export interface BudgetSnapshot {
  readonly spentTodayBaseUnits: bigint;
  readonly observedAt: Date;
}
