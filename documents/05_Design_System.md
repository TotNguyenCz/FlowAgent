# FlowAgent — Design System

## Nguyên tắc

Giao diện là bề mặt tin cậy: ưu tiên trạng thái, hậu quả và khả năng kiểm tra hơn hiệu ứng trang trí. Mọi action liên quan vốn phải cho thấy phạm vi, trạng thái policy và mức độ không thể đảo ngược.

## Design tokens

| Nhóm | Quy ước | Ví dụ |
| --- | --- | --- |
| Màu semantic | Không dùng tên màu trong component | `--color-success`, `--color-warning`, `--color-danger`, `--color-info` |
| Bề mặt | Phân lớp rõ, tương phản đủ | `canvas`, `surface`, `surface-raised`, `border` |
| Chữ | 4 mức: display, heading, body, meta | Meta vẫn đạt độ đọc, không dùng cho thông tin quan trọng duy nhất. |
| Spacing | Thang 4 px | 4, 8, 12, 16, 24, 32, 48, 64 |
| Bo góc/shadow | Ít cấp, không lạm dụng | radius 6/10/14; shadow chỉ cho overlay/raised surface |
| Motion | 150–250 ms, tôn trọng reduced motion | Không dùng motion để che trạng thái đang xử lý. |

## Màu và trạng thái nghiệp vụ

Không truyền đạt ý nghĩa chỉ bằng màu. Luôn kèm nhãn/text/icon.

| Trạng thái | Nhãn | Cách dùng |
| --- | --- | --- |
| An toàn | Success / Confirmed | Giao dịch đã final, policy pass. |
| Cần chú ý | Warning / Pending | Chờ duyệt, sắp chạm hạn mức, dữ liệu stale. |
| Bị chặn | Denied / Failed | Policy deny, giao dịch revert, lỗi cần can thiệp. |
| Thông tin | Info / Simulated | Mô phỏng, draft hoặc trạng thái không phải kết quả cuối. |

## Component nền tảng

- `Button`: primary chỉ cho một hành động chính mỗi khu vực; destructive phải dùng biến thể nguy hiểm.
- `StatusBadge`: dùng enum trạng thái chuẩn, không tự tạo màu/nhãn tại từng màn hình.
- `DataTable`: sort/filter, cột trạng thái, timestamp theo locale, empty/error/loading state.
- `Amount`: token symbol, số decimals theo ngữ cảnh, tooltip giá trị đơn vị nhỏ nhất khi cần.
- `PolicyResult`: danh sách rule pass/deny/approval-required, dữ liệu đánh giá và liên kết mandate version.
- `TransactionCard` và `ApprovalPanel`: hiển thị chain, from/to, amount, fee, simulation, deadline, tx hash/explorer link.
- `ConfirmDialog`: dùng cho pause, revoke, reject và action không thể đảo ngược; mô tả hậu quả cụ thể.

## Accessibility và responsive

- Tuân WCAG 2.2 AA: tương phản, focus visible, keyboard, label, thông báo lỗi và semantic HTML.
- Không dùng hover là cách duy nhất để xem dữ liệu quan trọng; hỗ trợ màn hình 320 px đến desktop.
- Toast không được là nơi duy nhất báo lỗi/action quan trọng; trạng thái phải tồn tại ở trang liên quan.

## Nguồn chuẩn

Tokens, component API và ví dụ được phát hành qua Storybook. Thay đổi token/component public cần changelog và review thiết kế.
