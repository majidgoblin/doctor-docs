import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Header from "@/components/Header";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "/doctor-docs";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: "Doctor Docs",
    description: "A modern care coordination platform for patients and providers.",
    manifest: `${basePath}/manifest.webmanifest`,
    applicationName: "Doctor Docs",
    icons: [
      { rel: "icon", url: `${basePath}/icon-192.png` },
      { rel: "apple-touch-icon", url: `${basePath}/icon-192.png` },
    ],
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  const isRtl = locale === "ar" || locale === "fa";

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div
        dir={isRtl ? "rtl" : "ltr"}
        lang={locale}
        className={isRtl ? "rtl-font" : "ltr-font"}
      >
        <Header />
        {children}
      </div>
    </NextIntlClientProvider>
  );
}
