import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { StarterPage } from "@/components/starter-page";
import { isCnHost } from "@/lib/deploy";
import { DICT, LOCALE_COOKIE, type Locale } from "@/lib/i18n";

export const dynamic = "force-dynamic";

async function resolveRequestContext(): Promise<{
  locale: Locale;
  fromCookie: boolean;
  cnHost: boolean;
}> {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") || headerList.get("host") || "";
  const cnHost = isCnHost(host);

  const cookieStore = await cookies();
  const saved = cookieStore.get(LOCALE_COOKIE)?.value;
  if (saved === "zh" || saved === "en") {
    return { locale: saved, fromCookie: true, cnHost };
  }

  return { locale: cnHost ? "zh" : "en", fromCookie: false, cnHost };
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await resolveRequestContext();
  return {
    title: DICT[locale].metaTitle,
  };
}

export default async function HomePage() {
  const { locale, fromCookie, cnHost } = await resolveRequestContext();
  return (
    <StarterPage
      initialLocale={locale}
      localeFromCookie={fromCookie}
      initialIsCnHost={cnHost}
    />
  );
}
