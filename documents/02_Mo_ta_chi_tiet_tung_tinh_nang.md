# FlowAgent — Mô tả chi tiết từng tính năng

## 1. Xác thực, tổ chức và phân quyền

**Mục tiêu:** cô lập dữ liệu theo tổ chức và bảo đảm chỉ đúng người mới được tạo/sửa mandate hoặc phê duyệt action.

- Đăng nhập bằng wallet signature hoặc nhà cung cấp OIDC; liên kết danh tính với tổ chức.
- Vai trò MVP: `owner`, `admin`, `operator`, `approver`, `viewer`.
- RBAC theo tổ chức; mọi thay đổi vai trò và cấu hình nhạy cảm được audit.
- Tiêu chí chấp nhận: `viewer` không thể tạo/sửa/xác nhận action; quyền bị thu hồi có hiệu lực ở request kế tiếp.

## 2. Quản lý ví, tài sản và kết nối

**Mục tiêu:** hiển thị nguồn vốn và giới hạn agent chỉ trên những tài khoản/tài sản được cấp quyền.

- Kết nối ví non-custodial; không gửi private key về FlowAgent.
- Lưu metadata ví, chain, token allowlist, số dư và trạng thái đồng bộ.
- Adapter ví chịu trách nhiệm tạo yêu cầu ký; adapter chain chịu trách nhiệm đọc trạng thái và broadcast.
- Tiêu chí chấp nhận: số dư có timestamp nguồn; ví chưa được ủy quyền không xuất hiện trong phạm vi mandate.

## 3. Mandate và phiên bản cấu hình

**Mục tiêu:** biểu diễn ý định vận hành vốn thành một hợp đồng cấu hình rõ ràng, có thể kiểm tra.

Mandate gồm: mục tiêu, ví/tài sản được phép, ngân sách theo chu kỳ, allowlist protocol/recipient, ngưỡng rủi ro, lịch chạy, chế độ thực thi, số người duyệt và điều kiện dừng. Mandate có trạng thái `draft`, `active`, `paused`, `archived`; thay đổi sau khi active tạo phiên bản mới, không ghi đè lịch sử.

- Auto-execute chỉ cho action khớp mọi rule và không vượt `autoExecuteLimit`.
- `paused` chặn action mới nhưng vẫn giữ audit và theo dõi giao dịch đang chờ xác nhận.
- Tiêu chí chấp nhận: policy evaluation luôn tham chiếu ID và version mandate bất biến.

## 4. Policy engine

**Mục tiêu:** đánh giá có xác định (deterministic) và giải thích được trước, trong và sau thực thi.

- Rule cốt lõi: chain, token, protocol/recipient, giá trị mỗi action, ngân sách ngày/tuần, slippage, deadline, tần suất, yêu cầu phê duyệt.
- Kết quả gồm `allow`, `require_approval`, hoặc `deny`, kèm danh sách rule, dữ liệu đầu vào và lý do.
- Engine không gọi LLM để quyết định allow/deny; LLM chỉ có thể hỗ trợ diễn giải/đề xuất.
- Re-check policy ngay trước broadcast vì số dư, giá hoặc policy có thể đổi.

## 5. Agent orchestration và chiến lược

**Mục tiêu:** điều phối vòng lặp vận hành mà không vượt mandate.

- Trigger theo lịch, webhook hoặc tín hiệu; có idempotency key.
- Strategy tạo candidate action và rationale có cấu trúc; orchestrator gọi policy engine và chọn nhánh auto-execute/phê duyệt/từ chối.
- Mỗi run có trạng thái `queued`, `running`, `completed`, `failed`, `cancelled` và giới hạn thời gian/lần thử lại.
- Tiêu chí chấp nhận: chạy lại một event không tạo giao dịch trùng; chiến lược không có quyền broadcast trực tiếp.

## 6. Đề xuất và phê duyệt

**Mục tiêu:** con người giữ quyền quyết định với action vượt ủy quyền.

- Proposal hiển thị action dự kiến, amount, phí ước tính, simulation, policy result, rationale, thời hạn và mandate version.
- Approver có thể approve, reject hoặc để proposal hết hạn; có thể yêu cầu nhiều chữ ký theo mandate.
- Mọi chỉnh sửa material (amount, recipient, calldata, chain) làm proposal cũ vô hiệu và tạo proposal mới.
- Tiêu chí chấp nhận: không thể phê duyệt proposal hết hạn hay proposal đã đổi payload.

## 7. Mô phỏng và thực thi giao dịch

**Mục tiêu:** thực hiện action an toàn và minh bạch.

- Tạo execution plan chuẩn hóa, mô phỏng/read-only trước broadcast, hiển thị phí và cảnh báo lỗi.
- Sau approval (nếu cần), policy được kiểm tra lại; ví ký theo mô hình đã chọn; hệ thống theo dõi transaction receipt/finality.
- Phân biệt rõ `simulated`, `submitted`, `confirmed`, `reverted`, `dropped`, `unknown`; không suy diễn thành công chỉ từ tx hash.
- Có circuit breaker theo mandate/tổ chức khi tỷ lệ thất bại, limit rủi ro hoặc tín hiệu bất thường vượt ngưỡng.

## 8. Dashboard, nhật ký và báo cáo

**Mục tiêu:** một nguồn sự thật để vận hành và kiểm toán.

- Dashboard: tổng vốn, phân bổ, trạng thái mandate, ngân sách đã dùng, action chờ duyệt và cảnh báo.
- Decision log: snapshot input, strategy/version, candidate action, policy evaluation, rationale và actor/time.
- Transaction history liên kết tx hash, chain, finality và proposal/approval.
- Có bộ lọc thời gian/mandate/trạng thái, export CSV/JSON và deep link tới explorer.

## 9. Thông báo và tích hợp

**Mục tiêu:** người dùng không bỏ lỡ trạng thái cần can thiệp, đồng thời giữ kiến trúc mở.

- Kênh P1: in-app và email/webhook; event có schema phiên bản.
- Event tối thiểu: proposal created/expired, policy denied, transaction confirmed/failed, mandate paused, circuit breaker opened.
- Adapter contract thống nhất cho wallet, price/data provider, protocol và notification provider; từng adapter khai báo chain/token/capability hỗ trợ.
