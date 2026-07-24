# Operations baseline

- Supply PostgreSQL, Redis, OIDC/JWT verification material, OTEL exporter, and Sentry DSN via the secret manager; never commit them.
- `FLOWAGENT_NODE_ENV=production` fails startup without a valid production configuration.
- Alert on API 5xx, worker failures, policy denies, dead-letter jobs, circuit-breaker openings, and unconfirmed executions.
- Emergency response: pause the affected mandate or organization; do not delete audit records. Investigate by `requestId`, `decisionId`, and `executionId`.
