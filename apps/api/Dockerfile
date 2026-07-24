FROM node:22-alpine AS base
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-workspace.yaml turbo.json tsconfig.base.json ./
COPY apps/api/package.json apps/api/package.json
COPY packages/domain/package.json packages/domain/package.json
RUN pnpm install --no-frozen-lockfile
COPY apps/api apps/api
COPY packages/domain packages/domain
RUN pnpm --filter @flowagent/api build
USER node
CMD ["node", "apps/api/dist/server.js"]
