# FlowAgent — Tech stack đề xuất

> Đây là baseline MVP, cần được Architecture Decision Record (ADR) xác nhận trước khi lock-in.

| Tầng | Đề xuất | Lý do |
| --- | --- | --- |
| Monorepo | pnpm workspaces + Turborepo | Chia sẻ type, config và build cache. |
| Web app | Next.js, React, TypeScript strict | UI dashboard, server rendering và hệ sinh thái mạnh. |
| UI | Tailwind CSS + Radix primitives + Storybook | Nhất quán, accessible và có thể kiểm thử component. |
| API | NestJS hoặc Fastify + TypeScript | API có module, validation và observability tốt. Chốt một lựa chọn trong ADR-001. |
| Agent worker | Node.js/TypeScript + BullMQ | Job theo lịch/event, retry và idempotency. |
| Database | PostgreSQL + Prisma/Drizzle | Dữ liệu giao dịch, audit và quan hệ tổ chức tin cậy. |
| Queue/cache | Redis | Job queue, lock phân tán, rate limit và cache ngắn hạn. |
| Onchain | viem + wagmi; Arc Testnet cho MVP | Type-safe EVM client và UX kết nối ví. |
| Policy | Module TypeScript thuần, deterministic | Dễ test, version và tái lập quyết định. |
| Auth | OIDC (Auth.js/Keycloak) + SIWE/wallet signature | Phù hợp cả tài khoản đội ngũ lẫn ví. |
| API contract | OpenAPI 3.1 + Zod | Validate runtime, generate client và tài liệu. |
| Observability | OpenTelemetry + Sentry + Grafana/Prometheus | Trace xuyên API/worker/chain; cảnh báo lỗi. |
| Testing | Vitest, Playwright, Testcontainers, Anvil | Unit, E2E, integration và fork/local chain. |
| CI/CD | GitHub Actions, Docker, IaC Terraform | Build tái lập, scan và triển khai có kiểm soát. |

## Nguyên tắc kiến trúc

- Modular monolith trước: `identity`, `mandate`, `policy`, `agent`, `approval`, `execution`, `audit`, `integration`; tách service chỉ khi số liệu vận hành chứng minh cần thiết.
- API, worker và UI dùng shared domain types nhưng domain logic không phụ thuộc framework/UI.
- Event/outbox pattern cho các side effect; consumer phải idempotent.
- PostgreSQL là nguồn dữ liệu nghiệp vụ; blockchain/explorer là nguồn xác nhận giao dịch; không cache nào là source of truth.

## Bảo mật hạ tầng tối thiểu

- Secret chỉ từ secret manager; không có private key trong database, log hoặc client bundle.
- Mã hóa dữ liệu nhạy cảm khi lưu và TLS khi truyền; least privilege cho database, RPC và CI.
- Dependency pinning, SBOM, SAST/secret scan và cập nhật bảo mật định kỳ.
- Môi trường `dev`, `staging`, `production` tách khóa, dữ liệu và quyền; production cần approval triển khai.
