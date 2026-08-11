import { getTranslations } from "next-intl/server";
import { IoNotificationsOutline, IoCalendarOutline, IoDocumentTextOutline, IoGridOutline } from "react-icons/io5";
import enMessages from "@/messages/en.json";
import arMessages from "@/messages/ar.json";
import faMessages from "@/messages/fa.json";

const icons = {
  notices: IoNotificationsOutline,
  book: IoCalendarOutline,
  docs: IoDocumentTextOutline,
  dashboard: IoGridOutline,
};

const localeMessages = {
  en: enMessages,
  ar: arMessages,
  fa: faMessages,
} as const;

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations("home");
  const activeMessages = localeMessages[locale as keyof typeof localeMessages] ?? enMessages;

  const doctorNameMap = {
    en: "Dr. Reza Zadeh",
    ar: "الدكتور رضا زاده",
    fa: "دکتر رضا زاده",
  } as const;

  const doctorName = doctorNameMap[locale as keyof typeof doctorNameMap] ?? doctorNameMap.en;

  const labels = {
    notices: activeMessages.home.cards.notices,
    book: activeMessages.home.cards.book,
    docs: activeMessages.home.cards.docs,
    dashboard: activeMessages.home.cards.dashboard,
  };

  const cards = [
    { key: "notices", Icon: icons.notices },
    { key: "book", Icon: icons.book },
    { key: "docs", Icon: icons.docs },
    { key: "dashboard", Icon: icons.dashboard },
  ];

  return (
    <main className="min-h-screen w-full bg-[#eef2f6] px-4 py-8 text-slate-800 md:px-6">
      <div className="mx-auto w-full text-center max-w-[360px]">
        <div className="mb-6 rounded-[28px] bg-white  px-4 py-5 shadow-[0_10px_30px_rgba(7,68,109,0.08)] ring-1 ring-dark/20">
          <p className="text-[10px] mb-3 font-semibold uppercase tracking-[0.28em] text-primary">Doctor Docs</p>
          <span className="mt-3 text-xl font-extrabold leading-tight text-secondary md:text-[2rem]">
            {t("title", { doctorName })}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {cards.map(({ key, Icon }) => (
            <div
              key={key}
              className="group flex min-h-[165px] flex-col items-center justify-center rounded-[24px] border border-dark/10 bg-white p-4 text-center shadow-[0_8px_22px_rgba(7,68,109,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(0,119,182,0.12)]"
            >
              <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-[20px] bg-primary/10 ring-1 ring-primary/20 transition-colors duration-200 group-hover:bg-primary">
                <Icon size={30} className="text-primary transition-colors duration-200 group-hover:text-white" />
              </div>
              <span className="text-sm font-bold tracking-[-0.02em] text-slate-800">{labels[key as keyof typeof labels]}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
