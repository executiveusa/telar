# TELAR — Teje ideas. Crea universos.

Creado por Kupuri Media · México, 2026. Product wrapper for Mexico and Latin America. Replaces the previous Jaaz prototype as the intended product; legacy history is not deleted.

## Pinned engines
- Open Design 0.27.3, 10f3f96e7d3cadcadd25b2b2f3a188c96877be0e, Apache-2.0
- OpenMotion 0.2.1 guide revision 34df9b1aeae201c127ce2f7a1db3f42deed486aa, Apache-2.0
- Both are unchanged Git submodules. Preserve copyright, licenses, notices and asset-specific terms. TELAR branding is the wrapper, not authorship of the upstream engines. No mass string replacement.

## Run locally
1. git submodule update --init vendor/open-design vendor/openmotion
2. node telar/prepare-engine.mjs (applies title, bilingual onboarding/brand labels, icon assets and first-run Spanish defaults; preserves manual choice; upstream dictionary is es-ES, not a completed es-MX translation)
3. cd vendor/open-design; corepack pnpm install --frozen-lockfile; corepack pnpm tools-dev run web
4. Open exact URL printed by upstream launcher; use supported local agent or BYOK settings.
5. OpenMotion is a separate native application; follow https://releases.open-design.ai/motion in the chosen local agent. It is not a Vercel function. Use supported Windows 11 x64 / macOS arm64 runtime. Use official setup and verify actual MCP get_project before claiming connection.

## Deploy
Vercel serves only telar/public. The underlying daemon requires persistent native/process/filesystem resources. It must run locally or on an authenticated isolated host with durable project storage. No shared publicly accessible daemon; upstream Docker binds to loopback. Do not expose privileged daemon tokens to browsers. No real user signup or public paid generation until per-user isolation, cost controls, and authentication are verified.

## Supabase boundary
Use the existing self-hosted instance only after URL, ownership and connection are verified. Do not migrate Open Design SQLite or project files in place. Supabase can own accounts/entitlements/intake and job metadata; storage and render workflows remain upstream. No secret or service role key in frontend. RLS owner policies for user data. No DB changes applied.

## MCP / WhatsApp
Awwwards source: https://github.com/INSANE0777/Awwwards-mcp (MIT), pinned version target 1.22.1 (stdio search verified; live capture not verified). Design research only, not a runtime dependency. Use official OpenMotion setup on supported local agents. For a ChatGPT remote app, expose scoped user-authenticated MCP tools via a persistent backend and OAuth; marketplace submission is distinct. WhatsApp Cloud API must validate Meta webhook signatures, deduplicate message IDs, enforce per-user scopes and budgets and return signed artifact URLs; no sending or paid generation until configured and tested. No credentials or claims of marketplace availability.

## Acceptance
- source pins match; upstream checks/build and actual creative run pass; Spanish locale default and manual preference test; OpenMotion get_project + real render; screenshot mobile and desktop; public live URL checked; two-user auth/RLS isolation; verified webhook and real user message; plugin install and real tool invocation.
- Rollback: revert wrapper merge, retain legacy branches, redeploy previous known-good Vercel deployment; discard only reviewed local overlay modifications in clean engine checkout. Do not delete projects/data.

## Brand policy
Paper #EAE4D8, charcoal #282520, clay #A54832; no neon or purple, gradients or glow. Approved loom/wordmark paths under public/brand. Keep upstream cloud/provider names, protocols, licenses, and storage keys unchanged; these refer to real external services and must not be impersonated. OpenMotion remains a separate upstream application. The public hero uses a browser montage and the SVG intro, not a rendered 30-second HyperFrames film. Only advertise verified functionality.
