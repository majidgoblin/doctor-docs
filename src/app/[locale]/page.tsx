import { getTranslations } from "next-intl/server";
import {
  IoNotificationsOutline,
  IoCalendarOutline,
  IoDocumentTextOutline,
  IoGridOutline,
  IoLocationOutline,
  IoCallOutline,
  IoTimeOutline,
} from "react-icons/io5";
import enMessages from "@/messages/en.json";
import arMessages from "@/messages/ar.json";
import faMessages from "@/messages/fa.json";
import Link from "next/link";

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
  const activeMessages =
    localeMessages[locale as keyof typeof localeMessages] ?? enMessages;

  const doctorNameMap = {
    en: "Dr. Reza Zadeh",
    ar: "الدكتور رضا زاده",
    fa: "دکتر رضا زاده",
  } as const;

  const doctorName =
    doctorNameMap[locale as keyof typeof doctorNameMap] ?? doctorNameMap.en;

  const labels = {
    notices: activeMessages.home.cards.notices,
    book: activeMessages.home.cards.book,
    docs: activeMessages.home.cards.docs,
    dashboard: activeMessages.home.cards.dashboard,
  };

  const info = {
    addressLabel: activeMessages.home.information?.address ?? "Address",
    phoneLabel: activeMessages.home.information?.phone ?? "Phone",
    availabilityLabel:
      activeMessages.home.information?.availability ?? "Working hours",
  };

  const cards = [
    { key: "notices", Icon: icons.notices,link:"" },
    { key: "book", Icon: icons.book, link: "booking" },
    { key: "docs", Icon: icons.docs,link:"docs" },
    { key: "dashboard", Icon: icons.dashboard,link:"dashboard" },
  ];

  return (
    <main className=" w-full bg-[#eef2f6] px-2 py-6 text-slate-800">
      <div className="mx-auto w-full max-w-[340px] text-center">
        <div className="mb-5 rounded-[24px] bg-white px-3 py-4 shadow-[0_10px_30px_rgba(7,68,109,0.08)] ring-1 ring-dark/20">
          <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-primary">
            Doctor Docs
          </p>
          <span className="mt-2 text-lg font-extrabold leading-tight text-secondary">
            {t("title", { doctorName })}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {cards.map(({ key,link, Icon }) => (
            <Link
            href={link}
              key={key}
              className="group flex min-h-[128px] flex-col items-center justify-center rounded-[18px] border border-dark/10 bg-white p-2.5 text-center shadow-[0_8px_22px_rgba(7,68,109,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(0,119,182,0.12)]"
            >
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-[12px] bg-primary/10 ring-1 ring-primary/20 transition-colors duration-200 group-hover:bg-primary">
                <Icon
                  size={24}
                  className="text-primary transition-colors duration-200 group-hover:text-white"
                />
              </div>
              <span className="text-[14px] font-bold tracking-[-0.02em] text-slate-800">
                {labels[key as keyof typeof labels]}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-5 rounded-[18px] bg-white p-2.5 shadow-sm ring-1 ring-slate-200">
          <div className="mb-2 flex items-center gap-1 text-xs font-semibold text-slate-600">
            <IoLocationOutline size={12} className="text-primary" />
            <span className="font-semibold text-sm">{info.addressLabel}:</span>
            <span>مشهد، احمداباد</span>
          </div>
          <div className="mb-2 flex items-center gap-1 text-xs font-semibold text-slate-600">
            <IoCallOutline size={12} className="text-primary" />
            <span className="font-semibold text-sm">{info.phoneLabel}:</span>
            <span>51561</span>
          </div>
          <div className="flex items-center gap-1 text-xs font-semibold text-slate-600">
            <IoTimeOutline size={12} className="text-primary" />
            <span className="font-semibold text-sm">
              {info.availabilityLabel}:
            </span>
            <span>شنبه تا چهارشنبه | 09:00 - 18:00</span>
          </div>
        </div>
      </div>
    </main>
  );
}
