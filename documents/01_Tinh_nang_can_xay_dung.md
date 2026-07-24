# FlowAgent — Tính năng cần xây dựng

## Phạm vi MVP đề xuất

MVP chứng minh một vòng lặp vận hành vốn hoàn chỉnh: người dùng tạo mandate, agent quan sát dữ liệu, tạo đề xuất, kiểm tra chính sách, chờ phê duyệt hoặc thực thi trong hạn mức, và lưu dấu vết kiểm toán.

Use case khởi đầu đề xuất là **treasury USDC trên Arc Testnet**, với một ví/tổ chức và một protocol adapter mô phỏng hoặc được chấp thuận. Đây là lựa chọn kỹ thuật để giảm rủi ro; không phải cam kết về chain hoặc giao thức lâu dài.

## Nhóm tính năng

| Ưu tiên | Nhóm tính năng | Kết quả người dùng nhận được |
| --- | --- | --- |
| P0 | Xác thực và tổ chức | Đúng người, đúng vai trò, đúng phạm vi dữ liệu. |
| P0 | Ví và tài sản | Xem số dư, kết nối ví không-custodial và chọn tài sản được quản lý. |
| P0 | Mandate | Biến mục tiêu, ngân sách, hạn mức và quy trình phê duyệt thành cấu hình có hiệu lực. |
| P0 | Policy engine | Chặn hành động trái policy trước khi ký/gửi giao dịch. |
| P0 | Agent orchestration | Chạy vòng lặp quan sát → đánh giá → quyết định → thực thi. |
| P0 | Phê duyệt | Cho phép người có thẩm quyền duyệt, từ chối hoặc hết hạn đề xuất. |
| P0 | Thực thi onchain | Mô phỏng, ký/gửi giao dịch, theo dõi trạng thái và xử lý lỗi an toàn. |
| P0 | Audit & observability | Dashboard, nhật ký quyết định, lịch sử giao dịch và lý do có thể truy vết. |
| P1 | Thông báo | Cảnh báo action cần duyệt, policy bị vi phạm, giao dịch thất bại và giới hạn sắp chạm. |
| P1 | Tích hợp mở | Adapter tiêu chuẩn cho ví, nguồn dữ liệu và protocol. |
| P1 | Báo cáo | Xuất lịch sử, tuân thủ policy và hiệu quả vận hành theo mandate. |
| P2 | Đa chain/đa protocol | Mở rộng sau khi mô hình policy và audit của một chain ổn định. |
| P2 | Marketplace chiến lược | Cài/chia sẻ strategy có phiên bản và sandbox đánh giá. |

## Ngoài phạm vi MVP

- Cam kết lợi nhuận, tư vấn đầu tư hoặc tự động giao dịch không có giới hạn.
- Custody mặc định hay lưu private key của người dùng.
- Hỗ trợ mọi chain, mọi token và mọi giao thức ngay từ đầu.
- Tự sửa policy hoặc tự tăng quyền hạn mà không có sự chấp thuận của người có thẩm quyền.

## Tiêu chí hoàn thành MVP

1. Một Admin tạo mandate USDC với ngân sách, allowlist, ngưỡng auto-execute và luồng phê duyệt.
2. Agent phát hiện một cơ hội hoặc lịch tác vụ, tạo decision record có dữ liệu đầu vào và lý do.
3. Policy engine trả về kết quả cho từng rule; action vi phạm không thể được gửi đi.
4. Action trong hạn mức được mô phỏng trước khi thực thi; action ngoài hạn mức cần phê duyệt.
5. Người dùng truy được toàn bộ chuỗi mandate → decision → approval → transaction bằng ID liên kết.
