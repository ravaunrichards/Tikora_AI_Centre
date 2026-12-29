# TIKORA integration contract

- Reuse the authenticated TIKORA Supabase session and canonical profile; do not create another sign-in flow.
- Verify JWTs on the server and derive identity from verified claims.
- Reuse existing Admin Centre navigation and authorization policy; expose only capability-checked admin views.
- Use existing approved hosting and database infrastructure. Do not create another Render service.
- Add migrations only after reviewing hosted migration history and reconciling known repository/production history drift. Do not apply migrations automatically.
- Keep model/provider secrets in server-side environment configuration. Example files contain placeholders only.
- Integrate through a reviewed submodule or equivalent repository reference; preserve the existing .gitmodules entry for MixWave.
- Feature-flag the module until backend, provider, security, and end-to-end checks pass.
