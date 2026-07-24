# FlowAgent — Các tiêu chuẩn chất lượng

## Quality gates bắt buộc

| Khía cạnh | Tiêu chuẩn release |
| --- | --- |
| Chức năng | Acceptance criteria đạt; không còn lỗi P0/P1 mở trong phạm vi release. |
| Correctness | Policy deterministic; mọi execution có mandate version, audit trail và idempotency evidence. |
| Bảo mật | Không có secret trong code/log; dependency/secret scan đạt; thay đổi critical đã security review. |
| Kiểm thử | Lint, typecheck, unit/integration/E2E liên quan xanh; execution failure paths được test. |
| Khả dụng | SLO được đo, alert có owner/runbook; graceful degradation khi RPC/provider lỗi. |
| Accessibility | Luồng chính đạt WCAG 2.2 AA và keyboard-only test. |
| Quan sát | Log/traces/metrics có correlation ID; dashboard và alert cho job/execution/policy deny. |
| Tài liệu | API, migration, config, runbook, UX/copy ảnh hưởng người dùng được cập nhật. |

## Chỉ số mục tiêu ban đầu

Các ngưỡng sau là baseline để theo dõi và cần điều chỉnh sau beta, không thay thế đánh giá rủi ro.

- 100% action được tạo có decision/audit record; 100% broadcast có policy result và execution ID.
- 100% action vi phạm hard policy bị chặn trước signing/broadcast trong test và production telemetry.
- 99% API read request trong SLO đã thỏa thuận; job/execution có metric latency riêng, không che bởi trung bình API.
- 0 secret/private key/seed phrase trong repository, artifact, log và error-tracking.
- Coverage là tín hiệu, không phải mục tiêu duy nhất: domain policy/execution phải có coverage meaningful cho branch và boundary; mọi lỗi production cần regression test nếu có thể tái lập.

## Definition of Done

Một work item hoàn thành khi:

1. Scope và acceptance criteria được đáp ứng, bao gồm error/empty/permission states.
2. Code tuân style/rules, review và CI pass.
3. Migration có kế hoạch rollout/rollback và tương thích dữ liệu khi áp dụng.
4. Telemetry, audit event, alert/runbook cần thiết đã có.
5. Tài liệu và feature flag/config được cập nhật; không còn TODO làm suy yếu security/policy.

## Release và vận hành

- Triển khai theo môi trường, canary/feature flag nếu rủi ro cao; kiểm tra metric/error sau deploy.
- Luôn có kill switch để pause mandate/worker/execution mà không làm mất audit history.
- Sự cố liên quan tiền, policy hoặc quyền được ưu tiên theo severity, đóng băng action liên quan khi cần và có postmortem với corrective actions.
- Không release thay đổi execution/policy chỉ dựa vào test unit; cần integration test với chain/RPC sandbox và kịch bản rollback.
