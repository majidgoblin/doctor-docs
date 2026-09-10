"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { patients } from "@/data/patients";

export default function PatientListPage() {
  const locale = useLocale() as "fa" | "en" | "ar";
  const t = useTranslations("patients");
  const [search, setSearch] = useState("");
  const filteredPatients = patients.filter((patient) =>
    patient.name[locale].toLocaleLowerCase().includes(search.toLocaleLowerCase()),
  );
  const isRtl = locale !== "en";

  return (
    <main dir={isRtl ? "rtl" : "ltr"} className="min-h-screen bg-gray-50 px-4 pb-8 pt-5">
      <div className="mx-auto w-full max-w-2xl">
        <header className="mb-5 flex items-center gap-3">
          <Link href={`/${locale}/dashboard`} className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-secondary shadow-sm hover:bg-gray-100" aria-label={t("back") }>
            <ArrowRight size={21} className={isRtl ? "" : "rotate-180"} />
          </Link>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{t("eyebrow")}</p>
            <h1 className="mt-1 text-2xl font-bold text-secondary">{t("title")}</h1>
          </div>
        </header>

        <div className="relative mb-4">
          <Search size={19} className={`absolute top-1/2 -translate-y-1/2 text-dark ${isRtl ? "right-4" : "left-4"}`} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("search")} className={`h-12 w-full rounded-2xl border border-gray-200 bg-white text-sm outline-none focus:border-primary ${isRtl ? "pr-11 pl-4" : "pl-11 pr-4"}`} />
        </div>

        <section className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          {filteredPatients.map((patient, index) => (
            <Link key={patient.id} href={`/${locale}/dashboard/patient/${patient.id}`} className={`flex items-center gap-3 p-4 hover:bg-slate-50 ${index < filteredPatients.length - 1 ? "border-b border-gray-100" : ""}`}>
              <Image src="/images/background-img.jpg" alt="" width={20} height={20} className="h-5 w-5 shrink-0 rounded-full object-cover" />
              <span className="flex-1 font-semibold text-secondary">{patient.name[locale]}</span>
              <ChevronLeft size={18} className={isRtl ? "rotate-180 text-dark" : "text-dark"} />
            </Link>
          ))}
          {filteredPatients.length === 0 && <p className="p-8 text-center text-sm text-dark">{t("empty")}</p>}
        </section>
      </div>
    </main>
  );
}