# FlowAgent — UI/UX Guideline

## Luật trải nghiệm cốt lõi

1. **Nói rõ agent được phép làm gì.** Trang mandate luôn hiển thị asset, ví, limit, policy, người duyệt và trạng thái pause.
2. **Giải thích trước khi hành động.** Action/proposal phải có rationale, nguồn dữ liệu, thời điểm, policy result và tác động ước tính.
3. **Phân biệt đề xuất, mô phỏng và thực thi.** Dùng nhãn trạng thái bền vững; không gọi là “hoàn tất” trước finality.
4. **Con người luôn có đường can thiệp.** Pause/revoke phải dễ tìm; destructive action nêu rõ hậu quả và có xác nhận tương xứng.
5. **Không ngụ ý lợi nhuận.** Dùng ngôn ngữ xác suất/trung tính; nêu rủi ro, phí và giới hạn dữ liệu.

## Luồng chính

### Tạo mandate

Wizard: chọn ví/tài sản → mục tiêu/strategy → limit và allowlist → chế độ approval → review policy → kích hoạt. Mỗi bước validate ngay; trang review tóm tắt bằng ngôn ngữ người dùng, đồng thời cho xem cấu hình kỹ thuật.

### Duyệt proposal

Mặc định hiển thị “Bạn sắp phê duyệt điều gì”: amount, token, chain, recipient/protocol, phí/slippage, lý do, rule đã đánh giá, mô phỏng và deadline. Nếu payload đổi hoặc dữ liệu stale, buộc re-review; không giữ nguyên nút Approve.

### Sự cố và ngoại lệ

Khi policy deny, mô tả rule nào chặn và cách xử lý hợp lệ (ví dụ tăng limit qua mandate version mới), không hướng người dùng lách kiểm soát. Khi tx lỗi, hiển thị tx hash, trạng thái chain, bước tiếp theo và không cho retry mù quáng.

## Nội dung và vi mô (microcopy)

- Dùng động từ cụ thể: “Tạm dừng mandate”, “Từ chối đề xuất”, “Gửi yêu cầu ký”; tránh “Xác nhận” khi hậu quả chưa rõ.
- Timestamps nêu múi giờ và độ mới dữ liệu. Số tiền có token/decimals; không làm tròn che mất giá trị quan trọng.
- Không dùng “AI đã quyết định”; dùng “Agent đề xuất… dựa trên…” và link evidence.
- Error message: điều gì xảy ra + điều người dùng có thể làm + mã/trace ID khi cần hỗ trợ.

## Cảnh báo và xác nhận

- Inline warning cho điều kiện có thể sửa trước khi submit.
- Modal confirmation cho pause, revoke, reject hoặc broadcast khi không có cách hoàn tác.
- Re-authentication/wallet re-sign cho thay đổi quyền hạn, limit cao hoặc thao tác theo risk policy.

## UX research và đo lường

Kiểm thử theo tác vụ với ít nhất các tình huống: tạo mandate, hiểu một policy deny, duyệt/reject proposal, kiểm tra tx thất bại và pause khẩn. Đo tỷ lệ hoàn thành, lỗi thao tác, thời gian hiểu quyết định và tỷ lệ action có người dùng mở evidence trước khi duyệt.
