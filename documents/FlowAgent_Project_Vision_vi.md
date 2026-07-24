# FlowAgent - Project Vision

> **Autonomous onchain agents for programmable fund flows**

**Tài liệu định hướng sản phẩm**  
**Bản nháp 1.0 | 24/07/2026**

> “Dòng tiền nên có thể tự vận hành, nhưng luôn nằm trong ý định và giới hạn mà con người đặt ra.”

## 1. Tóm tắt định hướng

**Tầm nhìn:** FlowAgent trở thành lớp vận hành tin cậy cho dòng tiền onchain - nơi các tác nhân tự chủ có thể quan sát, quyết định và thực thi việc sử dụng vốn theo chính sách do người dùng lập trình.

FlowAgent hướng đến một tương lai trong đó tiền không chỉ được lưu trữ hoặc chuyển đi theo lệnh thủ công. Vốn có thể vận hành như một hệ thống: hiểu mục tiêu, phản ứng với điều kiện thị trường, tối ưu các lựa chọn được phép và báo cáo minh bạch mọi hành động.

## 2. Vấn đề cần giải quyết

Trong môi trường onchain, vốn có thể di chuyển và tham gia vào nhiều giao thức với tốc độ cao. Tuy nhiên, việc quản lý dòng tiền vẫn thường bị phân mảnh, thủ công và khó kiểm soát khi quy mô tăng. Người dùng phải liên tục theo dõi số dư, cơ hội, chi phí, rủi ro và các quy tắc vận hành giữa nhiều công cụ.

- Quyết định sử dụng vốn chậm hơn tốc độ thay đổi của điều kiện onchain.
- Chính sách, phê duyệt và giới hạn rủi ro khó được thực thi nhất quán qua nhiều địa chỉ và giao thức.
- Dữ liệu về lý do ra quyết định và lịch sử thực thi thiếu một nguồn sự thật chung.
- Khả năng lập trình tiền mới dừng ở giao dịch; chưa trở thành vận hành dòng tiền liên tục.

## 3. Sứ mệnh

Trao cho cá nhân, đội ngũ và ứng dụng khả năng vận hành vốn onchain một cách chủ động, có kiểm soát và có thể kiểm chứng - để programmable money trở thành năng lực thực tế thay vì chỉ là một khái niệm kỹ thuật.

## 4. Người dùng và giá trị cốt lõi

### 4.1. Nhóm người dùng ưu tiên

- Người quản lý treasury và quỹ onchain cần tối ưu phân bổ vốn trong các ràng buộc đã xác định.
- DAO, protocol và doanh nghiệp crypto cần thực thi chính sách dòng tiền minh bạch, có quy trình phê duyệt.
- Nhà phát triển muốn nhúng các hành vi tài chính tự động, có kiểm soát vào sản phẩm của mình.
- Người dùng cá nhân nâng cao muốn ủy quyền những tác vụ quản lý vốn lặp lại mà vẫn giữ quyền giám sát.

### 4.2. Lời hứa giá trị

- Biến mục tiêu tài chính và giới hạn vận hành thành mandate có thể thực thi onchain.
- Cho phép agent tối ưu dòng tiền liên tục trong phạm vi quyền hạn được cấp.
- Cung cấp khả năng quan sát, giải thích và kiểm toán cho từng quyết định và giao dịch.

## 5. Luận điểm sản phẩm

FlowAgent là nền tảng để định nghĩa và vận hành vòng lặp quản lý vốn tự chủ. Người dùng không cần điều khiển từng giao dịch; họ định nghĩa mục tiêu, ưu tiên và hàng rào an toàn. Agent sau đó thực hiện công việc liên tục, đồng thời tạo ra một bản ghi có thể kiểm chứng về cách vốn được sử dụng.

### 5.1. Vòng lặp vận hành

1. **Quan sát** - tổng hợp trạng thái vốn, vị thế, điều kiện giao thức và tín hiệu có liên quan.
2. **Đánh giá** - so sánh các hành động được phép với mục tiêu, chi phí, rủi ro và chính sách hiện hành.
3. **Quyết định** - chọn hoặc đề xuất hành động, xác định mức tự động hóa hay yêu cầu phê duyệt.
4. **Thực thi** - ký, gửi hoặc điều phối giao dịch theo đúng quyền hạn được cấp.
5. **Giải thích và học hỏi** - ghi nhận kết quả, lý do và dữ liệu đầu vào để người dùng đánh giá, điều chỉnh mandate.

### 5.2. Nguyên tắc thiết kế

| Nguyên tắc | Ý nghĩa đối với sản phẩm |
| --- | --- |
| **Tự chủ có kiểm soát** | Agent được phép hành động trong mandate rõ ràng; quyền hạn, ngân sách và điều kiện dừng luôn có thể kiểm tra. |
| **Minh bạch trước, tự động hóa sau** | Mỗi quyết định cần có dữ liệu đầu vào, lý do, chính sách áp dụng và dấu vết thực thi có thể truy vết. |
| **Tối ưu theo kết quả** | Đánh giá agent bằng kết quả dòng tiền và mức độ tuân thủ, không chỉ bằng số lượng giao dịch hay mức độ hoạt động. |
| **Composable by default** | Mở để kết hợp với ví, giao thức, chiến lược và ứng dụng mới mà không phải tái thiết lập toàn bộ hệ thống. |

## 6. Phạm vi định hướng

### FlowAgent nên ưu tiên

- **Mandate có thể cấu hình:** mục tiêu, tài sản được phép, ngân sách, ngưỡng rủi ro, lịch và cơ chế phê duyệt.
- **Agent orchestration:** vận hành nhiều tác vụ quản lý và tối ưu dòng tiền theo một chính sách thống nhất.
- **Policy-aware execution:** thực thi giao dịch với kiểm tra chính sách trước, trong và sau hành động.
- **Observability:** dashboard, nhật ký quyết định và lịch sử giao dịch dễ truy vết.
- **Tích hợp composable:** kết nối linh hoạt với ví, giao thức và hạ tầng onchain phù hợp.

### FlowAgent không nên trở thành

- Một hộp đen giao dịch tự động không thể giải thích hoặc kiểm soát.
- Một lời hứa về lợi nhuận, hay sản phẩm thay thế cho đánh giá rủi ro của người dùng.
- Một lớp custody mặc định buộc người dùng từ bỏ quyền sở hữu hoặc quyền chấp thuận.

## 7. Thước đo thành công

Ở giai đoạn vision, thành công được hiểu là bằng chứng rằng FlowAgent giúp người dùng vận hành vốn tốt hơn mà không đánh đổi khả năng kiểm soát.

- Tỷ lệ dòng tiền được vận hành theo mandate thay vì thao tác thủ công.
- Mức độ tuân thủ chính sách và tỷ lệ hành động có thể giải thích, kiểm toán.
- Thời gian từ tín hiệu đến quyết định/thực thi trong các tình huống đã được ủy quyền.
- Khả năng tái sử dụng agent, policy và integration giữa các use case programmable money.

## 8. Các câu hỏi cần chốt để phát triển tiếp

Bản vision này được xây dựng từ mô tả hiện có; các quyết định dưới đây cần được xác nhận trước khi chuyển thành product strategy hoặc roadmap chi tiết.

- Use case mở đầu: treasury, thanh toán, yield/routing, subscription hay một dòng tiền chuyên biệt khác?
- Đối tượng đầu tiên và mô hình quyền: cá nhân, đội ngũ, DAO hay ứng dụng nhúng?
- Chuỗi/giao thức ưu tiên và mức độ đa chuỗi trong giai đoạn đầu?
- Ranh giới tự động hóa: hành động nào agent được thực thi trực tiếp, hành động nào luôn cần phê duyệt?
- Mô hình bảo mật, custody và yêu cầu compliance phù hợp với thị trường mục tiêu?

## 9. Tuyên ngôn ngắn

> **FlowAgent biến dòng tiền onchain thành một hệ thống có mục tiêu - tự chủ đủ để hành động, kỷ luật đủ để an toàn, và minh bạch đủ để được tin cậy.**
