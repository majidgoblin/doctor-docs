'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';

const localeOptions = [
  { value: 'fa', label: 'فارسی' },
  { value: 'ar', label: 'العربية' },
  { value: 'en', label: 'English' },
];

export default function Header() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === '/dashboard' || pathname.startsWith('/dashboard/')) {
    return null;
  }

  const handleLocaleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = event.target.value;

    if (!nextLocale || nextLocale === locale) return;

    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <header className="sticky top-0 z-50 w-full rounded-b-[22px] bg-primary text-white shadow-[0_8px_24px_rgba(7,68,109,0.2)]">
      <div className="mx-auto flex w-full max-w-[340px] items-center justify-between gap-3 px-3 py-3">
        <div className="text-right">
          <p className="text-sm font-semibold text-white">مجید حاجبی</p>
        </div>
        <div className="min-w-[110px]">
          <label htmlFor="locale-select" className="sr-only">
            Select language
          </label>

          <select
            id="locale-select"
            value={locale}
            onChange={handleLocaleChange}
            className="w-full appearance-none rounded-full border border-white/20 bg-white/10 px-2.5 py-1.5 text-xs font-medium text-white outline-none backdrop-blur-sm"
          >
            {localeOptions.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="text-slate-800"
              >
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
