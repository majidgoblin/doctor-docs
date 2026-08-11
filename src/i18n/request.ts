import { getRequestConfig } from "next-intl/server";
import { routing } from "@/i18n/routing";

const messageLoaders = {
  en: () => import("@/messages/en.json").then((module) => module.default),
  ar: () => import("@/messages/ar.json").then((module) => module.default),
  fa: () => import("@/messages/fa.json").then((module) => module.default),
};

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await requestLocale;
  const safeLocale =
    locale && routing.locales.includes(locale as (typeof routing.locales)[number])
      ? (locale as (typeof routing.locales)[number])
      : routing.defaultLocale;

  return {
    locale: safeLocale,
    messages: await messageLoaders[safeLocale](),
  };
});
