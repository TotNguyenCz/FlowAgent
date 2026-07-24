import { randomUUID } from 'node:crypto';
import { Pool } from 'pg';
import type { MandateVersion } from '@flowagent/domain';

export interface MandateRecord extends MandateVersion {
  readonly organizationId: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export interface MandateStore {
  create(record: MandateRecord): Promise<MandateRecord>;
  listByOrganization(organizationId: string): Promise<readonly MandateRecord[]>;
  findById(organizationId: string, mandateId: string): Promise<MandateRecord | undefined>;
}

/** Development adapter only. Production binds this port to PostgreSQL with tenant filters and optimistic locking. */
export class InMemoryMandateStore implements MandateStore {
  private readonly mandates = new Map<string, MandateRecord>();
  async create(record: MandateRecord): Promise<MandateRecord> { this.mandates.set(record.mandateId, record); return record; }
  async listByOrganization(organizationId: string): Promise<readonly MandateRecord[]> { return [...this.mandates.values()].filter((mandate) => mandate.organizationId === organizationId); }
  async findById(organizationId: string, mandateId: string): Promise<MandateRecord | undefined> { const mandate = this.mandates.get(mandateId); return mandate?.organizationId === organizationId ? mandate : undefined; }
}

interface MandateRow { mandate_id: string; organization_id: string; version: number; status: MandateRecord['status']; policy: { chainId: number; tokenAddress: `0x${string}`; allowedRecipients: `0x${string}`[]; maxActionAmountBaseUnits: string; autoExecuteLimitBaseUnits: string; dailyBudgetBaseUnits: string; maxSlippageBps: number; requiredApprovals: number }; effective_at: Date; created_at: Date; updated_at: Date; }

/** PostgreSQL adapter scopes every read by organization; `mandate_versions` is immutable once active. */
export class PostgresMandateStore implements MandateStore {
  public constructor(private readonly pool: Pool) {}
  async create(record: MandateRecord): Promise<MandateRecord> {
    const policy = stringifyPolicy(record);
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('INSERT INTO mandates (id, organization_id, status, created_at, updated_at) VALUES ($1, $2, $3, $4, $4)', [record.mandateId, record.organizationId, record.status, record.createdAt]);
      await client.query('INSERT INTO mandate_versions (mandate_id, version, policy, effective_at, created_at) VALUES ($1, $2, $3::jsonb, $4, $4)', [record.mandateId, record.version, JSON.stringify(policy), record.effectiveAt]);
      const auditEventId = randomUUID();
      await client.query('INSERT INTO audit_events (id, organization_id, aggregate_type, aggregate_id, event_type, payload, correlation_id) VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7)', [auditEventId, record.organizationId, 'mandate', record.mandateId, 'mandate.created', JSON.stringify({ mandateVersion: record.version }), auditEventId]);
      await client.query('INSERT INTO outbox_events (id, organization_id, event_type, payload, idempotency_key) VALUES ($1, $2, $3, $4::jsonb, $5)', [randomUUID(), record.organizationId, 'mandate.created.v1', JSON.stringify({ mandateId: record.mandateId, mandateVersion: record.version }), `mandate-created:${record.mandateId}:v${record.version}`]);
      await client.query('COMMIT');
    } catch (error: unknown) {
      await client.query('ROLLBACK');
      throw error;
    } finally { client.release(); }
    return record;
  }
  async listByOrganization(organizationId: string): Promise<readonly MandateRecord[]> {
    const response = await this.pool.query<MandateRow>('SELECT m.id AS mandate_id, m.organization_id, m.status, m.created_at, m.updated_at, v.version, v.policy, v.effective_at FROM mandates m JOIN LATERAL (SELECT * FROM mandate_versions WHERE mandate_id = m.id ORDER BY version DESC LIMIT 1) v ON true WHERE m.organization_id = $1 AND m.deleted_at IS NULL ORDER BY m.created_at DESC', [organizationId]);
    return response.rows.map(toRecord);
  }
  async findById(organizationId: string, mandateId: string): Promise<MandateRecord | undefined> {
    const response = await this.pool.query<MandateRow>('SELECT m.id AS mandate_id, m.organization_id, m.status, m.created_at, m.updated_at, v.version, v.policy, v.effective_at FROM mandates m JOIN LATERAL (SELECT * FROM mandate_versions WHERE mandate_id = m.id ORDER BY version DESC LIMIT 1) v ON true WHERE m.organization_id = $1 AND m.id = $2 AND m.deleted_at IS NULL', [organizationId, mandateId]);
    return response.rows[0] ? toRecord(response.rows[0]) : undefined;
  }
}
function stringifyPolicy(record: MandateRecord) { return { ...record.policy, maxActionAmountBaseUnits: record.policy.maxActionAmountBaseUnits.toString(), autoExecuteLimitBaseUnits: record.policy.autoExecuteLimitBaseUnits.toString(), dailyBudgetBaseUnits: record.policy.dailyBudgetBaseUnits.toString() }; }
function toRecord(row: MandateRow): MandateRecord { return { mandateId: row.mandate_id, organizationId: row.organization_id, version: row.version, status: row.status, effectiveAt: row.effective_at, createdAt: row.created_at, updatedAt: row.updated_at, policy: { ...row.policy, maxActionAmountBaseUnits: BigInt(row.policy.maxActionAmountBaseUnits), autoExecuteLimitBaseUnits: BigInt(row.policy.autoExecuteLimitBaseUnits), dailyBudgetBaseUnits: BigInt(row.policy.dailyBudgetBaseUnits) } }; }

export function newMandateId(): string { return randomUUID(); }
