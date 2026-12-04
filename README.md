# Makers PostgreSQL · Next.js Example

English | [简体中文](./README_zh-CN.md)

A Next.js App Router full-stack example for **EdgeOne Makers PostgreSQL**, demonstrating deploy-time SQL migrations, user authentication, and Row Level Security (RLS).

## Deploy

[![Deploy with EdgeOne Pages](https://cdnstatic.tencentcs.com/edgeone/pages/deploy.svg)](https://edgeone.ai/pages/new?from=github&template=https://github.com/TencentEdgeOne/makers-pg-example&integrations=postgres)

Click the button above for one-click deployment. Create and bind a PostgreSQL database during setup—the platform automatically injects the `MY_PG_*` environment variables and executes `db/migrations/*.sql` as declared in `edgeone.json`. No manual `.env` setup is required; the app works out of the box once deployed.

- Repository: <https://github.com/TencentEdgeOne/makers-pg-example>
- Client SDK: [`@edgeone/makers-pg`](https://www.npmjs.com/package/@edgeone/makers-pg)
- More Templates: [EdgeOne Pages](https://edgeone.ai/pages/templates)

## Features

- **Auto-migrate on deploy**: Declares `db/migrations` in `edgeone.json` so CI automatically applies idempotent table schemas, grants, and Row Level Security (RLS) policies once a database is bound.
- **Unified sign-up & sign-in**: `POST /api/auth` checks the email automatically—creating an account for new emails or verifying the password for existing ones—then displays the active session in place and verifies RLS via `GET /api/auth`.
- **Bilingual UI**: Switch between English and Chinese in the top bar without a page reload.
- **Built-in extensible APIs**: Includes standalone `/api/register` and `/api/login` routes plus RLS-protected `/api/messages` CRUD endpoints.

## Architecture

```text
Browser ──(email + password)──▶ POST /api/auth ──(sk_)──▶ Data API ──▶ users / credentials
   │                                  │  (auto sign-up if new, verify password if existing)
   │◀──────────── User JWT ───────────┘  (minted via accessToken(), sub = user.id)
   │
   ├──(Bearer JWT)──▶ GET /api/auth     ──(pk_ + JWT)──▶ users    (in-place RLS verification)
   └──(Bearer JWT)──▶ /api/messages     ──(pk_ + JWT)──▶ messages (retained RLS-protected API)
```

| Credential | Database Role | Usage | Where It Lives |
| --- | --- | --- | --- |
| Secret key `sk_` (`MY_PG_SECRET_KEY`) | `service_role`, bypasses RLS | Look up emails, store password hashes, verify logins, mint JWTs | Server-side environment variable only; never sent to the browser |
| Publishable key `pk_` (`MY_PG_PUBLISHABLE_KEY`) + JWT | `authenticated`, enforced by RLS | `GET /api/auth` session verification and `/api/messages` reads/writes | `pk_` is safe to expose; JWT is passed in the `Authorization` header |

## Project Structure

| Path | Description |
| --- | --- |
| `edgeone.json` | Declares the PostgreSQL migrations directory (`db/migrations`) executed automatically by CI on deploy |
| `db/migrations/0001_init.sql` | Idempotent table definitions (`users` / `credentials` / `messages`), GRANTs, and RLS policies |
| `src/app/api/auth/route.ts` | Unified auth (`POST` sign-up/sign-in) and session verification (`GET` RLS check) |
| `src/app/api/register/route.ts` | Retained standalone sign-up endpoint |
| `src/app/api/login/route.ts` | Retained standalone sign-in endpoint |
| `src/app/api/messages/route.ts` | Retained RLS-protected messages CRUD endpoint |
| `src/lib/pg.ts` `src/lib/i18n.ts` | Makers PG client helpers, `scrypt` password hashing, and English/Chinese dictionary |
| `src/components/` | Page shell, unified auth card, and code preview components |
| `public/fonts/` | Self-hosted Geist fonts (SIL OFL 1.1; see `public/fonts/OFL.txt`) |
| `scripts/e2e.mjs` | End-to-end regression script |

## License

Source code is licensed under the [MIT License](./LICENSE). The bundled Geist fonts in `public/fonts/` are licensed under the [SIL Open Font License 1.1](./public/fonts/OFL.txt).
