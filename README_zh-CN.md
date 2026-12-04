# Makers PostgreSQL · Next.js 示例

[English](./README.md) | 简体中文

一个基于 **Next.js App Router** 与 **EdgeOne Makers PostgreSQL** 的全栈示例，演示部署自动建表迁移、用户认证与行级安全策略（RLS）。

## 部署

[![使用 EdgeOne Pages 部署](https://cdnstatic.tencentcs.com/edgeone/pages/deploy.svg)](https://console.cloud.tencent.com/edgeone/pages/new?from=github&template=https://github.com/TencentEdgeOne/makers-pg-example&integrations=postgres)

点击上方按钮一键部署，按引导创建并绑定 PostgreSQL 数据库即可。绑定后平台会自动注入 `MY_PG_*` 环境变量，并由 CI 按 `edgeone.json` 自动执行 `db/migrations/*.sql` 完成建表与 RLS 初始化，无需手动配置 `.env`，部署完成即可直接跑通。

- 开源仓库：<https://github.com/TencentEdgeOne/makers-pg-example>
- 客户端 SDK：[`@edgeone/makers-pg`](https://www.npmjs.com/package/@edgeone/makers-pg)
- 更多模板：[EdgeOne Pages](https://makers.edgeone.link/templates)

## 示例内容

- **部署自动建表**：通过 `edgeone.json` 声明 `db/migrations`，绑定数据库后由 CI 自动执行幂等建表与行级安全策略（RLS）。
- **统一注册与登录**：`POST /api/auth` 自动识别邮箱——未注册则创建账号并登录，已注册则校验密码登录；成功后在本页展示登录态并通过 `GET /api/auth` 做 RLS 会话核验。
- **中英文切换**：顶栏支持一键切换中文 / English，无刷新实时生效。
- **内置扩展接口**：后端完整内置 `/api/register`、`/api/login` 与受 RLS 约束的 `/api/messages` CRUD 路由。

## 架构概览

```text
Browser ──(email + password)──▶ POST /api/auth ──(sk_)──▶ Data API ──▶ users / credentials
   │                                  │  (auto sign-up if new, verify password if existing)
   │◀──────────── User JWT ───────────┘  (minted via accessToken(), sub = user.id)
   │
   ├──(Bearer JWT)──▶ GET /api/auth     ──(pk_ + JWT)──▶ users    (in-place RLS verification)
   └──(Bearer JWT)──▶ /api/messages     ──(pk_ + JWT)──▶ messages (retained RLS-protected API)
```

| 凭证 | 数据库角色 | 用途 | 存放位置 |
| --- | --- | --- | --- |
| 私钥 `sk_` (`MY_PG_SECRET_KEY`) | `service_role`，绕过 RLS | 查询邮箱、写入密码哈希、核验登录、签发 JWT | 仅限服务端环境变量，绝不下发浏览器 |
| 公钥 `pk_` (`MY_PG_PUBLISHABLE_KEY`) + JWT | `authenticated`，受 RLS 约束 | `GET /api/auth` 会话核验与 `/api/messages` 读写 | `pk_` 可公开；JWT 随请求头携带 |

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `edgeone.json` | 声明 PostgreSQL 迁移目录 `db/migrations`，部署时由 CI 自动执行 |
| `db/migrations/0001_init.sql` | 幂等表结构（`users` / `credentials` / `messages`）、GRANT 与 RLS 策略 |
| `src/app/api/auth/route.ts` | 统一认证（`POST` 注册/登录）与会话核验（`GET` RLS） |
| `src/app/api/register/route.ts` | 兼容保留：独立注册接口 |
| `src/app/api/login/route.ts` | 兼容保留：独立登录接口 |
| `src/app/api/messages/route.ts` | 兼容保留：受 RLS 约束的留言 CRUD 接口 |
| `src/lib/pg.ts` `src/lib/i18n.ts` | Makers PG 客户端封装、scrypt 哈希与中英文词典 |
| `src/components/` | 页面壳层、统一认证卡片与代码预览组件 |
| `public/fonts/` | 自托管 Geist 字体（SIL OFL 1.1，见 `public/fonts/OFL.txt`） |
| `scripts/e2e.mjs` | 端到端回归测试脚本 |

## 开源协议

源码采用 [MIT License](./LICENSE)；`public/fonts/` 下的 Geist 字体遵循 [SIL Open Font License 1.1](./public/fonts/OFL.txt)。
