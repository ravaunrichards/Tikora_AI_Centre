# Architecture

## Runtime boundaries

1. Web client: presentation only. It never holds provider API keys, service-role keys, privileged tool credentials, or unrestricted agent capabilities.
2. API/BFF: validates the existing TIKORA Supabase JWT, derives user identity from verified claims, applies ownership and capability checks, and rate-limits requests.
3. Orchestrator: durable task state machine with queued, running, awaiting-approval, succeeded, failed, and cancelled states; bounded retries, deadlines, idempotency keys, and cancellation.
4. Model gateway: provider-neutral interface for remote APIs or self-hosted inference. Provider selection is explicit configuration. Each adapter declares modalities, context limits, data handling, and availability.
5. Tool broker: allowlisted tools with schema-validated inputs, per-tool scopes, ownership checks, timeouts, output limits, and audit events. Agents cannot grant themselves tools.
6. Knowledge service: user-scoped documents and embeddings. Authorization is enforced before retrieval; deletion and retention apply to source files and derived vectors.
7. Admin Intelligence: separate API namespace and capability set. Every privileged action is checked server-side and recorded with actor, scope, target, reason, outcome, and correlation ID.

## TIKORA ONE and specialist workspaces

TIKORA ONE is the common conversation surface. Coding, research, creative, productivity, and support assistants are task profiles over the same orchestration contract, not separate identity systems. Each profile receives only declared tools and data scopes.

## Autonomy levels

- Manual: model proposes; user performs actions.
- Per-action approval: every external side effect requires confirmation.
- Sensitive-action approval: sensitive or irreversible actions pause.
- Scoped autonomy: only pre-authorized tools, resources, limits, and time windows.
- Scheduled: scoped autonomy plus schedule, expiry, and notification.
- Emergency stop: cancels queued work and revokes active execution leases.

## Model operations

Self-hosted inference requires suitable compute, model-license review, capacity planning, observability, patching, and abuse controls. Open models still require infrastructure. No silent routing of private prompts to an unapproved provider.

## Deployment

Use already approved TIKORA infrastructure. No additional Render service is part of this baseline. Hosting, compute, model serving, and secrets must be approved against the actual environment before activation.
