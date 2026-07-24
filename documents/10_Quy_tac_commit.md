# FlowAgent — Quy tắc commit

## Định dạng

Dùng Conventional Commits:

```text
<type>(<scope>): <mô tả mệnh lệnh, ngắn gọn>
```

Ví dụ:

```text
feat(mandate): add weekly USDC budget rule
fix(execution): recheck policy before broadcast
docs(ux): clarify approval expiry states
```

## Type và scope

| Type | Dùng khi |
| --- | --- |
| `feat` | Thêm khả năng hướng người dùng hoặc domain mới. |
| `fix` | Sửa lỗi hành vi. |
| `security` | Sửa/làm cứng kiểm soát bảo mật; liên kết advisory nội bộ nếu có. |
| `refactor` | Đổi cấu trúc nhưng không đổi hành vi. |
| `test` | Thêm/sửa test. |
| `docs` | Tài liệu. |
| `chore` | Tooling, dependency, CI, housekeeping. |
| `perf` | Cải thiện hiệu năng có số liệu. |

Scope ưu tiên domain: `identity`, `wallet`, `mandate`, `policy`, `agent`, `approval`, `execution`, `audit`, `ui`, `api`, `infra`.

## Quy tắc nội dung

- Subject ở thì mệnh lệnh, không dấu chấm cuối, tối đa khoảng 72 ký tự.
- Một commit là một thay đổi logic có thể review/revert; không trộn refactor lớn với thay đổi hành vi.
- Body (khi cần) giải thích **vì sao**, rủi ro, migration và hành vi thay đổi; trailer tham chiếu issue/ADR.
- Breaking change ghi `!` sau type/scope và `BREAKING CHANGE:` trong footer.
- Không commit secret, file local, output build, dữ liệu production, private key hoặc token. Pre-commit hook không thay thế review.

## Lịch sử branch

- Commit WIP chỉ được phép ở branch cá nhân; trước merge, squash/rebase theo chính sách repo để lịch sử đọc được.
- Không force-push branch dùng chung trừ khi cả nhóm đã thống nhất. Không sửa lịch sử main/release branch.
