"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, ChevronLeft, FileText, MessageCircle, Phone, UserRound } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { getPatient } from "@/data/patients";

export default function PatientProfilePage() {
  const locale = useLocale() as "fa" | "en" | "ar";
  const t = useTranslations("patients");
  const { id } = useParams<{ id: string }>();
  const patient = getPatient(id);
  const isRtl = locale !== "en";

  if (!patient) {
    return <main dir={isRtl ? "rtl" : "ltr"} className="min-h-screen bg-gray-50 p-6 text-center text-dark">{t("notFound")}</main>;
  }

  return (
    <main dir={isRtl ? "rtl" : "ltr"} className="min-h-screen bg-gray-50 px-4 pb-8 pt-5">
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-5 flex items-center gap-3">
          <Link href={`/${locale}/dashboard/patient`} className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-secondary shadow-sm hover:bg-gray-100" aria-label={t("back")}><ArrowRight size={21} className={isRtl ? "" : "rotate-180"} /></Link>
          <div className="flex items-center gap-3">
            <Image src="/images/background-img.jpg" alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
            <h1 className="text-xl font-bold text-secondary">{patient.name[locale]}</h1>
          </div>
        </header>

        <div className="space-y-4">
          <section className="grid gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:grid-cols-2">
            <div className="flex items-center gap-3"><UserRound size={19} className="text-primary" /><div><p className="text-xs text-dark">{t("nationalId")}</p><p className="mt-1 font-semibold text-secondary">{patient.nationalId}</p></div></div>
            <div className="flex items-center gap-3"><Phone size={19} className="text-primary" /><div><p className="text-xs text-dark">{t("phone")}</p><p className="mt-1 font-semibold text-secondary">{patient.phone}</p></div></div>
          </section>

          <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200"><h2 className="font-bold text-secondary">{t("surgeryHistory")}</h2><p className="mt-2 text-sm leading-7 text-dark">{patient.surgeryHistory[locale]}</p></section>

          <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200"><h2 className="mb-3 flex items-center gap-2 font-bold text-secondary"><CalendarDays size={19} className="text-primary" />{t("bookings")}</h2><div className="space-y-2">{patient.bookings.map((booking) => <div key={booking.date} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-3 text-sm"><span className="font-medium text-secondary">{booking.service[locale]}</span><span className="text-dark">{new Intl.DateTimeFormat(locale).format(new Date(`${booking.date}T12:00:00`))}</span><span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">{booking.status[locale]}</span></div>)}</div></section>

          <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200"><h2 className="font-bold text-secondary">{t("medicalSummary")}</h2><p className="mt-2 text-sm leading-7 text-dark">{patient.medicalSummary[locale]}</p><h3 className="mt-4 text-sm font-bold text-secondary">{t("illness")}</h3><p className="mt-2 text-sm leading-7 text-dark">{patient.illnessDescription[locale]}</p><h3 className="mt-4 text-sm font-bold text-secondary">{t("medications")}</h3><ul className="mt-2 list-disc space-y-1 pr-5 text-sm text-dark">{patient.medications[locale].map((medication) => <li key={medication}>{medication}</li>)}</ul></section>

          <div className="grid gap-3 sm:grid-cols-2"><Link href={`/${locale}/dashboard/massages/${patient.id}`} className="flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white hover:bg-secondary"><MessageCircle size={18} />{t("openChat")}</Link><section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200"><h2 className="mb-3 flex items-center gap-2 font-bold text-secondary"><FileText size={19} className="text-primary" />{t("documents")}</h2><div className="space-y-2">{patient.documents.map((document) => <a key={document.name} href={`/documents/${document.name}`} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm text-primary hover:bg-primary/10"><span>{document.name}</span><ChevronLeft size={16} /></a>)}</div></section></div>
        </div>
      </div>
    </main>
  );
}