# Security requirements

- Verify Supabase JWTs server-side; never trust a client-supplied user ID or role.
- Enforce row-level security and ownership for conversations, files, memory, embeddings, tasks, and tool results.
- Treat prompts, retrieved documents, tool output, and model output as untrusted data. Prompt injection cannot change tool permissions.
- Keep provider keys and service credentials in server-side secret storage only.
- Use explicit tool allowlists, least-privilege scopes, schema validation, output filtering, rate limits, quotas, and deadlines.
- Require approval for payments, account/security changes, external communications, deletion, privileged access, and other high-impact actions.
- Admin capabilities are separate from ordinary user capabilities; no unrestricted database, shell, or account access is granted to a model.
- Record tamper-evident audit events for privileged actions and agent side effects.
- Support revocation, user export/deletion, retention limits, and incident response.
- Redact secrets and sensitive personal data from logs and traces.
- Test cross-user denial, tool escalation, prompt injection, replay, CSRF, SSRF, and quota bypass before production.
