import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("home");

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-slate-100">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-800 bg-slate-900/70 p-8">
        <h1 className="text-3xl font-bold">{t("title")}</h1>
        <p className="mt-4 text-slate-300">{t("subtitle")}</p>
        <Link href="/" className="mt-6 inline-block text-cyan-400">
          {locale === "ar" ? "العودة إلى الرئيسية" : locale === "fa" ? "بازگشت به خانه" : "Back home"}
        </Link>
      </div>
    </main>
  );
}
