# FlowAgent — Quy tắc đặt tên

## Nguyên tắc

Tên mô tả ý định, nhất quán với domain và tránh viết tắt khó hiểu. Dùng thuật ngữ chuẩn: `mandate`, `policy`, `decision`, `proposal`, `approval`, `execution`, `transaction`, `organization`.

| Đối tượng | Quy tắc | Ví dụ |
| --- | --- | --- |
| Biến/hàm | `camelCase`, động từ cho hàm | `evaluatePolicy`, `isWithinBudget` |
| Type/interface/class | `PascalCase`, danh từ | `PolicyEvaluation`, `ExecutionPlan` |
| React component | `PascalCase` | `MandateStatusBadge.tsx` |
| Hook | `use` + `camelCase` | `useMandateDetails` |
| Constant | `UPPER_SNAKE_CASE` cho hằng module thật sự | `MAX_RETRY_ATTEMPTS` |
| File/module TS | `kebab-case` | `policy-evaluator.ts` |
| Test | tên đối tượng + `.test.ts`/`.spec.ts` | `policy-evaluator.test.ts` |
| Database | `snake_case`, số nhiều cho table | `mandate_versions`, `audit_events` |
| API path | plural, `kebab-case` | `/v1/mandates/{mandateId}/proposals` |
| JSON/API field | `camelCase` | `autoExecuteLimit` |
| Environment variable | `UPPER_SNAKE_CASE`, có prefix ứng dụng | `FLOWAGENT_DATABASE_URL` |
| Feature flag | `domain.capability` | `execution.simulation-required` |

## Tên domain có ngữ cảnh tiền

- Gắn đơn vị vào tên: `amountBaseUnits`, `tokenDecimals`, `maxSlippageBps`, `budgetUsd`, `observedAt`.
- Không dùng tên mơ hồ như `value`, `data`, `result`, `item`, `handle`, `process` nếu có thể gọi đúng domain object.
- `id` chỉ dùng trong scope ngắn; ở boundary dùng `mandateId`, `organizationId`, `transactionHash`.
- Boolean bắt đầu bằng `is`, `has`, `can`, `should`, `will`: `isPaused`, `hasRequiredApprovals`, `canAutoExecute`.
- Tên trạng thái dùng enum literal đã chuẩn hóa; không dùng chuỗi tự do như `done`, `ok`, `pending2`.

## ID và thời gian

- ID nội bộ dùng UUID/ULID, không tái sử dụng; ID public không làm lộ thông tin tuần tự.
- Timestamp UTC ISO 8601, hậu tố `At`: `createdAt`, `expiresAt`, `confirmedAt`.
- Duration có hậu tố đơn vị: `retryDelayMs`, `approvalTtlHours`.

## Cấm

- Không đổi tên domain để né nghĩa rủi ro: `execute` không được gọi là `save` hay `submit`.
- Không đặt tên theo implementation ở public contract (`postgresMandate`, `redisPolicy`).
- Không dùng tiền tố kiểu Hungarian notation hoặc tên một ký tự ngoài index/vòng lặp cực ngắn.
