export type Locale = "zh" | "en";

export const LOCALE_COOKIE = "pg_locale";

export const LOCALE_LABELS: Record<Locale, string> = {
  zh: "\u4e2d",
  en: "EN",
};

export interface Dictionary {
  metaTitle: string;
  nav: {
    subtitle: string;
    deploy: string;
    signOut: string;
    signedInFallback: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    lead: string;
    facts: [string, string, string];
    deployCta: string;
    githubCta: string;
  };
  auth: {
    kicker: string;
    title: string;
    desc: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordHint: string;
    passwordPlaceholder: string;
    showPassword: string;
    hidePassword: string;
    submit: string;
    submitting: string;
    footPrefix: string;
    footMid: string;
    footSuffix: string;
    bannerRegister: string;
    bannerLogin: string;
    bannerRestored: string;
    badgeRegister: string;
    badgeLogin: string;
    badgeRestored: string;
    flowLabel: string;
    flowRegister: string;
    flowLogin: string;
    flowRestored: string;
    userIdLabel: string;
    copy: string;
    copied: string;
    copyFailed: string;
    roleLabel: string;
    expiresLabel: string;
    expiresFallback: string;
    dbLabel: string;
    dbVerifying: string;
    dbVerified: string;
    dbIssued: string;
    sessionNotePrefix: string;
    sessionNoteSuffix: string;
    signOut: string;
    errors: {
      invalidEmail: string;
      shortPassword: string;
      invalidInput: string;
      invalidCredentials: string;
      tryLater: string;
      dbNotBound: string;
      dbNotMigrated: string;
      unauthorized: string;
      emailTaken: string;
      invalidJson: string;
      fallback: string;
    };
  };
  how: {
    eyebrow: string;
    title: string;
    lead: string;
    cards: Array<{ tag: string; title: string; desc: string }>;
  };
  code: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    lead: string;
    tabs: {
      sql: string;
      config: string;
      routes: string;
    };
  };
  footer: {
    left: string;
    right: string;
  };
}

export const DICT: Record<Locale, Dictionary> = {
  zh: {
    metaTitle: "Makers PostgreSQL · 示例",
    nav: {
      subtitle: "nextjs-starter",
      deploy: "一键部署",
      signOut: "退出登录",
      signedInFallback: "已登录",
    },
    hero: {
      badge: "EdgeOne Makers · 示例",
      titleLine1: "Makers PostgreSQL",
      titleLine2: "Next.js 示例",
      lead: "这是一个使用 EdgeOne Makers 托管 PostgreSQL 的 Next.js 示例，内置自动建表迁移、用户认证与行级权限（RLS）。在右侧输入任意邮箱，即可实时体验数据库读写。",
      facts: [
        "部署时通过 edgeone.json 自动执行 SQL 迁移，零配置建表并开启 RLS",
        "开箱体验注册 / 登录与 JWT 会话，账号数据实时写入托管 PostgreSQL",
        "标准 Next.js App Router 全栈代码，内置受 RLS 保护的数据接口便于二开",
      ],
      deployCta: "一键部署到 EdgeOne",
      githubCta: "GitHub 源码",
    },
    auth: {
      kicker: "在线体验 · 实时写入 PostgreSQL",
      title: "登录或注册",
      desc: "输入任意邮箱和密码即可试用：新邮箱自动注册并登录，已有邮箱直接登录。",
      emailLabel: "邮箱",
      emailPlaceholder: "you@example.com",
      passwordLabel: "密码",
      passwordHint: "至少 6 位",
      passwordPlaceholder: "输入密码（新邮箱将以此注册）",
      showPassword: "显示密码",
      hidePassword: "隐藏密码",
      submit: "登录 / 注册",
      submitting: "正在验证…",
      footPrefix: "密码经 ",
      footMid: " 加盐哈希存储，认证后签发 1 小时 ",
      footSuffix: " 角色 JWT。",
      bannerRegister: "注册并登录成功",
      bannerLogin: "登录成功",
      bannerRestored: "已保持登录状态",
      badgeRegister: "NEW",
      badgeLogin: "SIGNED IN",
      badgeRestored: "ACTIVE",
      flowLabel: "方式",
      flowRegister: "自动注册并登录",
      flowLogin: "密码校验登录",
      flowRestored: "本地会话恢复",
      userIdLabel: "用户 ID",
      copy: "复制",
      copied: "已复制",
      copyFailed: "失败",
      roleLabel: "角色",
      expiresLabel: "有效期",
      expiresFallback: "1 小时有效",
      dbLabel: "数据库",
      dbVerifying: "正在核验 RLS 会话…",
      dbVerified: "public.users (RLS) 已验证",
      dbIssued: "JWT 已签发",
      sessionNotePrefix: "数据已实时写入托管 PostgreSQL，示例同时内置 ",
      sessionNoteSuffix: " 等 RLS 接口供二次开发。",
      signOut: "退出登录",
      errors: {
        invalidEmail: "请输入有效的邮箱地址",
        shortPassword: "密码长度至少为 6 位",
        invalidInput: "请输入有效的邮箱和至少 6 位密码",
        invalidCredentials: "该邮箱已注册，密码不正确，请重新输入",
        tryLater: "尝试次数过多，请稍后再试",
        dbNotBound: "数据库尚未绑定，请在控制台绑定 PostgreSQL 数据库后重新部署",
        dbNotMigrated: "数据表尚未初始化，请确认已绑定数据库并完成迁移",
        unauthorized: "登录状态已过期，请重新登录",
        emailTaken: "该邮箱已注册，请直接输入密码登录",
        invalidJson: "请求格式无效，请刷新页面后重试",
        fallback: "请求失败，请稍后重试",
      },
    },
    how: {
      eyebrow: "示例内容",
      title: "一个示例跑通 Makers PostgreSQL 的核心能力",
      lead: "基于 Next.js App Router 构建，涵盖部署迁移、用户认证与行级安全，开箱即用、方便二开。",
      cards: [
        {
          tag: "01 · edgeone.json",
          title: "部署自动迁移",
          desc: "CI 构建后幂等执行 db/migrations/*.sql，自动初始化数据表并开启行级安全（RLS）。",
        },
        {
          tag: "02 · /api/auth",
          title: "开箱即用的认证示例",
          desc: "服务端路由使用私钥（sk_）读写 Makers PostgreSQL，以 scrypt 存密并签发认证 JWT。",
        },
        {
          tag: "03 · /api/messages",
          title: "内置 RLS 数据接口",
          desc: "内置 /api/register、/api/login 与 /api/messages，凭 pk_ + JWT 访问，越权由数据库层拦截。",
        },
      ],
    },
    code: {
      eyebrow: "源码一览",
      titleLine1: "声明即迁移，",
      titleLine2: "权限写进数据库",
      lead: "在仓库维护 edgeone.json 与幂等 SQL，重复部署安全无副作用，可直接基于这个示例扩展业务。",
      tabs: {
        sql: "db/migrations/0001_init.sql",
        config: "edgeone.json",
        routes: "src/app/api",
      },
    },
    footer: {
      left: "EdgeOne Makers · Next.js + @edgeone/makers-pg",
      right: "edgeone.json · db/migrations/0001_init.sql · src/app/api",
    },
  },
  en: {
    metaTitle: "Makers PostgreSQL · Next.js Example",
    nav: {
      subtitle: "nextjs-starter",
      deploy: "Deploy",
      signOut: "Sign out",
      signedInFallback: "Signed in",
    },
    hero: {
      badge: "EdgeOne Makers · Example",
      titleLine1: "Makers PostgreSQL",
      titleLine2: "A Next.js example",
      lead: "A Next.js example for EdgeOne Makers managed PostgreSQL, with auto-migrations, auth, and Row Level Security. Enter any email on the right to test live database writes.",
      facts: [
        "Auto-runs SQL migrations via edgeone.json on deploy with zero manual setup",
        "Try live sign-up, sign-in, and JWT sessions backed by managed PostgreSQL",
        "Standard Next.js App Router codebase with RLS-protected APIs ready to extend",
      ],
      deployCta: "Deploy with EdgeOne",
      githubCta: "View on GitHub",
    },
    auth: {
      kicker: "Live demo · Writes to PostgreSQL",
      title: "Sign in or sign up",
      desc: "Try any email and password: new emails register automatically, existing ones sign in.",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      passwordLabel: "Password",
      passwordHint: "Min. 6 chars",
      passwordPlaceholder: "Enter password (registers new email)",
      showPassword: "Show password",
      hidePassword: "Hide password",
      submit: "Continue",
      submitting: "Verifying…",
      footPrefix: "Passwords hashed with ",
      footMid: "; issues a 1-hour ",
      footSuffix: " JWT.",
      bannerRegister: "Account created & signed in",
      bannerLogin: "Signed in successfully",
      bannerRestored: "Session active",
      badgeRegister: "NEW",
      badgeLogin: "SIGNED IN",
      badgeRestored: "ACTIVE",
      flowLabel: "Flow",
      flowRegister: "Auto sign-up",
      flowLogin: "Password sign-in",
      flowRestored: "Restored session",
      userIdLabel: "User ID",
      copy: "Copy",
      copied: "Copied",
      copyFailed: "Failed",
      roleLabel: "Role",
      expiresLabel: "Expires",
      expiresFallback: "Valid for 1 hour",
      dbLabel: "Database",
      dbVerifying: "Verifying RLS session…",
      dbVerified: "public.users (RLS) verified",
      dbIssued: "JWT issued",
      sessionNotePrefix: "Verified against managed PostgreSQL. Built-in ",
      sessionNoteSuffix: " RLS routes are ready to extend.",
      signOut: "Sign out",
      errors: {
        invalidEmail: "Please enter a valid email address",
        shortPassword: "Password must be at least 6 characters",
        invalidInput: "Valid email and password (6+ chars) are required",
        invalidCredentials: "Account exists, but password is incorrect",
        tryLater: "Too many attempts. Please try again later",
        dbNotBound: "Database not bound. Bind a PostgreSQL instance and redeploy",
        dbNotMigrated: "Tables not initialized. Bind a database and run migrations",
        unauthorized: "Session expired. Please sign in again",
        emailTaken: "Email already registered. Enter your password to sign in",
        invalidJson: "Invalid request payload. Please try again",
        fallback: "Request failed. Please try again",
      },
    },
    how: {
      eyebrow: "What's included",
      title: "Everything wired for Makers PostgreSQL",
      lead: "Built on Next.js App Router—from deploy-time migrations to auth and row-level security, ready to inspect and extend.",
      cards: [
        {
          tag: "01 · edgeone.json",
          title: "Auto-migrate on deploy",
          desc: "CI runs idempotent db/migrations/*.sql after build to initialize tables and enable Row Level Security.",
        },
        {
          tag: "02 · /api/auth",
          title: "Ready-to-use auth flow",
          desc: "Route handler connects to Makers PostgreSQL via sk_, stores scrypt-hashed credentials, and mints a JWT.",
        },
        {
          tag: "03 · /api/messages",
          title: "Built-in RLS APIs",
          desc: "Includes /api/register, /api/login, and /api/messages using pk_ + JWT, with per-row access enforced by Postgres.",
        },
      ],
    },
    code: {
      eyebrow: "Under the hood",
      titleLine1: "Declare migrations,",
      titleLine2: "enforce in Postgres.",
      lead: "Version your edgeone.json and idempotent SQL in Git—safe to redeploy, easy to build on top of.",
      tabs: {
        sql: "db/migrations/0001_init.sql",
        config: "edgeone.json",
        routes: "src/app/api",
      },
    },
    footer: {
      left: "EdgeOne Makers · Next.js + @edgeone/makers-pg",
      right: "edgeone.json · db/migrations/0001_init.sql · src/app/api",
    },
  },
};

export function formatExpiry(exp: number | undefined, locale: Locale): string {
  if (!exp) return DICT[locale].auth.expiresFallback;
  const d = new Date(exp * 1000);
  if (Number.isNaN(d.getTime())) return DICT[locale].auth.expiresFallback;
  const mins = Math.max(1, Math.round((d.getTime() - Date.now()) / 60000));
  const hhmm = d.toLocaleTimeString(locale === "zh" ? "zh-CN" : "en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return locale === "zh" ? `至 ${hhmm}（约 ${mins} 分钟）` : `Until ${hhmm} (~${mins}m)`;
}

export function resolveAuthError(
  err: { message?: string; code?: string } | null,
  locale: Locale,
): string | null {
  if (!err) return null;
  const t = DICT[locale].auth.errors;
  const msg = err.message || "";
  const code = err.code || "";
  if (
    code === "PGRST205" ||
    code === "42P01" ||
    /relation .* does not exist|could not find the table/i.test(msg)
  ) {
    return t.dbNotMigrated;
  }
  const map: Record<string, string> = {
    "invalid email": t.invalidEmail,
    "short password": t.shortPassword,
    "invalid input": t.invalidInput,
    "invalid credentials": t.invalidCredentials,
    "try later": t.tryLater,
    "database not bound": t.dbNotBound,
    unauthorized: t.unauthorized,
    "email taken": t.emailTaken,
    "invalid json": t.invalidJson,
  };
  return map[msg] || msg || t.fallback;
}
