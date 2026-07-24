# FlowAgent — Coding style

## Chung

- Ngôn ngữ chính: TypeScript; bật `strict`, `noUncheckedIndexedAccess` và `exactOptionalPropertyTypes` khi khả thi.
- Format bằng Prettier, lint bằng ESLint; CI là chuẩn cuối cùng. Không format thủ công trái cấu hình dự án.
- Viết code rõ ý định, hàm nhỏ, dữ liệu bất biến mặc định. Tối ưu sau khi đo đạc.
- Mọi public API, rule policy, state transition và logic liên quan tiền phải có chú thích về bất biến/rủi ro, không chỉ mô tả lại cú pháp.

## TypeScript

- Không dùng `any`; dùng `unknown` ở boundary và parse/validate trước khi sử dụng.
- Ưu tiên `type` cho union/composition, `interface` cho public object contract có thể mở rộng; giữ nhất quán trong module.
- Không dùng enum TypeScript cho domain/public API; dùng literal union và `as const`.
- Dùng `async/await`; luôn xử lý error có ngữ cảnh. Không bỏ qua promise bằng `void` trừ khi có comment nêu rõ lý do.
- Tách DTO (input/output), domain entity và persistence model. Không để ORM object đi thẳng ra API.

## React/UI

- Component là hàm; props type rõ ràng và đặt cạnh component.
- Ưu tiên server component; chỉ dùng client component khi cần state, browser API hoặc tương tác.
- Không fetch dữ liệu trực tiếp tùy tiện ở component; dùng lớp API/query thống nhất.
- Hiển thị mọi trạng thái `loading`, `empty`, `error`, `permission denied` và dữ liệu stale khi có.

## Backend/worker

- Validate mọi input ở rìa hệ thống bằng schema; authorize trước khi truy cập tài nguyên.
- Transaction database ngắn và không chứa network call. Side effect đi qua outbox/job.
- Log có cấu trúc, gồm `requestId`, `organizationId`, `mandateId`, `decisionId`/`executionId` khi có; tuyệt đối không log secret, signature hay payload nhạy cảm đầy đủ.
- Error hướng người dùng phải an toàn; lỗi nội bộ có error code và trace ID.

## Công thức/giá trị tiền

- Không dùng `number` cho token amount, giá, tỷ lệ hoặc thời gian chính sách nhạy cảm. Dùng `bigint` theo đơn vị nhỏ nhất; format ở UI boundary.
- Nêu rõ decimals, rounding mode, currency/token và timestamp nguồn dữ liệu.
- Không dựa vào floating point, timezone local hay giá trị mặc định ngầm trong policy/execution.
