# FlowAgent — Quy trình review

## Trước khi mở pull request

- Đồng bộ với branch đích, phạm vi thay đổi nhỏ và có mô tả vấn đề/giải pháp/rủi ro.
- Chạy formatter, lint, typecheck và test liên quan; đính kèm kết quả hoặc CI link.
- UI có ảnh/video cho trạng thái chính; API có thay đổi OpenAPI/migration/compatibility note.
- Thay đổi policy/execution/bảo mật có test evidence, rollback plan và cập nhật tài liệu liên quan.

## Mức review

| Loại thay đổi | Yêu cầu |
| --- | --- |
| Thông thường | 1 reviewer am hiểu module, CI xanh. |
| Domain/persistence/API public | 1 domain reviewer; migration và backward compatibility được kiểm tra. |
| Policy, execution, ví, quyền hoặc secret | 2 approver, gồm security/domain owner; không tự duyệt. |
| Thay đổi kiến trúc | ADR được chấp thuận trước hoặc cùng PR; tech lead review. |

## Checklist reviewer

1. Thay đổi có đúng intent và không vượt phạm vi không?
2. Authorization, tenant isolation, validation và error handling đã đủ chưa?
3. Money units, rounding, limit, idempotency, concurrency và finality có được xử lý không?
4. Có audit event/rationale/correlation để tái dựng quyết định không?
5. Test bao phủ happy path, boundary và failure path; UI có accessible states không?
6. Có secret, dữ liệu nhạy cảm, dependency rủi ro hay migration không đảo ngược không?
7. Tài liệu, API contract, changelog/feature flag có cần cập nhật không?

## Kết quả và merge

- Reviewer dùng `comment`, `suggestion`, `approve`, hoặc `request changes`; blocking comment phải nêu rõ lý do/rủi ro.
- Tác giả phản hồi từng comment hoặc giải thích lý do không áp dụng. Không resolve comment của reviewer khi chưa thống nhất.
- Merge chỉ khi mọi required check/approval đạt, branch cập nhật nếu policy repo yêu cầu và không còn thread blocking.
- Sự cố sau merge được ghi issue/postmortem; không đổ lỗi cá nhân, ưu tiên bổ sung guardrail/test/process.
