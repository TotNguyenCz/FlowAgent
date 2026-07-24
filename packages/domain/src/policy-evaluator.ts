import type { BudgetSnapshot, CandidateAction, MandateVersion } from './mandate.js';

export const POLICY_OUTCOMES = ['allow', 'require_approval', 'deny'] as const;
export type PolicyOutcome = (typeof POLICY_OUTCOMES)[number];
export type PolicyRuleCode =
  | 'mandate_not_active'
  | 'chain_not_allowed'
  | 'token_not_allowed'
  | 'recipient_not_allowlisted'
  | 'action_limit_exceeded'
  | 'daily_budget_exceeded'
  | 'slippage_exceeded'
  | 'deadline_expired'
  | 'approval_required';

export interface PolicyRuleResult {
  readonly code: PolicyRuleCode;
  readonly passed: boolean;
  readonly reason: string;
}

export interface PolicyEvaluation {
  readonly outcome: PolicyOutcome;
  readonly mandateId: string;
  readonly mandateVersion: number;
  readonly evaluatedAt: Date;
  readonly rules: readonly PolicyRuleResult[];
}

/** Deterministic and side-effect-free. A denied action must never reach signing or broadcast. */
export function evaluatePolicy(
  mandate: MandateVersion,
  action: CandidateAction,
  budget: BudgetSnapshot,
  evaluatedAt: Date,
): PolicyEvaluation {
  const rules: PolicyRuleResult[] = [
    rule('mandate_not_active', mandate.status === 'active', 'Mandate must be active.'),
    rule('chain_not_allowed', mandate.policy.chainId === action.chainId, 'Chain is not permitted by this mandate.'),
    rule('token_not_allowed', mandate.policy.tokenAddress.toLowerCase() === action.tokenAddress.toLowerCase(), 'Token is not permitted by this mandate.'),
    rule('recipient_not_allowlisted', mandate.policy.allowedRecipients.some((recipient) => recipient.toLowerCase() === action.recipientAddress.toLowerCase()), 'Recipient is not on the allowlist.'),
    rule('action_limit_exceeded', action.amountBaseUnits <= mandate.policy.maxActionAmountBaseUnits, 'Action exceeds the maximum amount.'),
    rule('daily_budget_exceeded', budget.spentTodayBaseUnits + action.amountBaseUnits <= mandate.policy.dailyBudgetBaseUnits, 'Action exceeds the remaining daily budget.'),
    rule('slippage_exceeded', action.slippageBps <= mandate.policy.maxSlippageBps, 'Slippage exceeds the configured maximum.'),
    rule('deadline_expired', action.deadlineAt > evaluatedAt, 'Action deadline has expired.'),
  ];
  const hasHardDeny = rules.some((ruleResult) => !ruleResult.passed);
  if (!hasHardDeny && action.amountBaseUnits > mandate.policy.autoExecuteLimitBaseUnits) {
    rules.push(rule('approval_required', false, 'Amount exceeds the auto-execution limit.'));
  }
  const outcome: PolicyOutcome = hasHardDeny ? 'deny' : rules.some((ruleResult) => ruleResult.code === 'approval_required') ? 'require_approval' : 'allow';
  return { outcome, mandateId: mandate.mandateId, mandateVersion: mandate.version, evaluatedAt, rules };
}

function rule(code: PolicyRuleCode, passed: boolean, reason: string): PolicyRuleResult {
  return { code, passed, reason };
}
