# FlowAgent — Coding rules

## Quy tắc bắt buộc

1. Mọi request được authenticate, authorize theo tổ chức và validate schema trước business logic.
2. Mọi action tiền tệ chạy qua policy engine; không có đường tắt từ UI, worker hay adapter đến broadcast.
3. Policy evaluation và execution luôn ghi mandate version, input snapshot, outcome và correlation ID.
4. Re-evaluate policy ngay trước ký/broadcast; nếu payload, approval, mandate hoặc dữ liệu đầu vào material thay đổi thì vô hiệu luồng cũ.
5. Consumer event/job phải idempotent; side effect dùng outbox và idempotency key.
6. Không lưu/log private key, seed phrase, raw access token, signature hoặc PII không cần thiết. Redact cả error context.
7. Không dùng floating point cho money/risk threshold; dùng `bigint` hoặc decimal library có rounding được chỉ định.
8. Không catch và nuốt lỗi. Phân loại lỗi retryable/non-retryable, có backoff/jitter và dead-letter hoặc thao tác can thiệp.
9. Không tin dữ liệu external chưa validate; RPC/price/provider cần timeout, retry policy, circuit breaker và timestamp nguồn.
10. Không thay đổi audit event; sửa dữ liệu bằng event mới liên kết event cũ. Audit log append-only.

## Quy tắc transaction và concurrency

- Lock hoặc optimistic concurrency trên mandate version/budget reservation để tránh hai worker cùng chi một hạn mức.
- Reserve budget trước execution; finalize/release theo receipt hoặc trạng thái xử lý được audit.
- Database transaction chỉ bao gồm mutation nội bộ; không giữ transaction trong lúc chờ RPC/wallet/user approval.
- Tx hash không đồng nghĩa confirmed. Chỉ đánh dấu thành công sau mức finality đã cấu hình.

## Quy tắc dependency và cấu hình

- Dependency mới cần license/security review, phiên bản pin phù hợp và lý do trong PR khi ảnh hưởng execution/bảo mật.
- Config validate lúc khởi động; production fail closed nếu thiếu biến bảo mật hoặc chain config mâu thuẫn.
- Feature flag có owner, mô tả, ngày hết hạn; không dùng flag để bỏ qua policy/security control.

## Quy tắc test tối thiểu

- Rule policy mới: unit test pass/deny/boundary và property/invariant test nếu có công thức.
- Integration mới: test authorization, persistence và event idempotency.
- Luồng execution: test simulation fail, approval expiry, policy re-check, broadcast fail và finality state.

## Cấm tuyệt đối

- `skipPolicyCheck`, hard-code allowlist/limit production, `as any` để né type, hoặc bypass feature có kiểm soát.
- Merge code làm giảm auditability hoặc quyền pause/revoke mà không có ADR và security sign-off.
