import type { FastifyInstance, FastifyRequest } from 'fastify';

export const ROLES = ['owner', 'admin', 'operator', 'approver', 'viewer'] as const;
export type Role = (typeof ROLES)[number];

interface AccessTokenClaims {
  readonly sub: string;
  readonly organizationId: string;
  readonly roles: readonly Role[];
}

declare module 'fastify' {
  interface FastifyRequest { actor: AccessTokenClaims; }
  interface FastifyJWT { user: AccessTokenClaims; }
}

export async function registerAuth(app: FastifyInstance): Promise<void> {
  app.decorateRequest('actor', {} as AccessTokenClaims);
  app.addHook('onRequest', async (request) => {
    if (request.url === '/health') return;
    await request.jwtVerify({ onlyCookie: false });
    const claims = request.user;
    if (!claims.sub || !claims.organizationId || !Array.isArray(claims.roles)) {
      throw app.httpErrors.unauthorized('Token does not contain required FlowAgent claims.');
    }
    request.actor = claims;
  });
}

export function requireRole(...allowedRoles: readonly Role[]) {
  return async function authorize(request: FastifyRequest): Promise<void> {
    if (!request.actor.roles.some((role) => allowedRoles.includes(role))) {
      throw request.server.httpErrors.forbidden('You do not have permission for this action.');
    }
  };
}
