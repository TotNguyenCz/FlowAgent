# ADR-001: Fastify modular monolith

## Decision

Use Fastify with TypeScript for the API. Business rules live in framework-independent packages; Fastify only owns HTTP validation, authentication, authorization, request context, and transport errors.

## Consequences

Fastify gives a small, observable API process while keeping policy and execution logic portable to workers. PostgreSQL is the system of record. Side effects are emitted through the transactional outbox and consumers are idempotent.
