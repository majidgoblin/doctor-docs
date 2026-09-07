"use client";

import Link from "next/link";
import {
  ArrowRight,
  Search,
} from "lucide-react";
import { useState } from "react";
import { useParams } from "next/navigation";


const messages = [
  {
    id: 1,
    name: "علی رضایی",
    message: {
      fa: "سلام، برای نوبت فردا مزاحم شدم.",
      en: "Hello, I’m contacting you about tomorrow’s appointment.",
    },
    time: "14:32",
    unread: 2,
  },
  {
    id: 2,
    name: "سارا محمدی",
    message: {
      fa: "ممنون از پاسخگویی شما",
      en: "Thank you for your response.",
    },
    time: "12:45",
    unread: 0,
  },
  {
    id: 3,
    name: "محمد احمدی",
    message: {
      fa: "آیا امکان تغییر زمان نوبت وجود دارد؟",
      en: "Is it possible to change the appointment time?",
    },
    time: "10:21",
    unread: 1,
  },
  {
    id: 4,
    name: "نگار کریمی",
    message: {
      fa: "سلام وقت بخیر",
      en: "Hello, have a good day.",
    },
    time: "دیروز",
    unread: 0,
  },
];

const MessagesPage = () => {
  const [search, setSearch] = useState("");
  const params = useParams();

  const locale = params.locale as string;
  const isPersian = locale === "fa";
  const t = isPersian
    ? {
        title: "پیام‌ها",
        search: "جستجوی پیام‌ها...",
        empty: "پیامی پیدا نشد",
      }
    : {
        title: "Messages",
        search: "Search messages...",
        empty: "No messages found",
      };
  const filteredMessages = messages.filter((item) =>
    item.name.includes(search) || item.message[isPersian ? "fa" : "en"].includes(search)
  );

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-gray-50"
    >
      {/* Header */}

      <header className="h-16 bg-white border-b border-gray-200 flex items-center px-4">
        <Link
         href={`/${locale}/dashboard`}
          className="w-10 h-10 flex items-center justify-center
          rounded-xl hover:bg-gray-100 transition"
        >
          <ArrowRight
            size={23}
            className="text-secondary"
          />
        </Link>

        <h1 className="mr-3 text-lg font-bold text-secondary">
          {t.title}
        </h1>
      </header>

      {/* Content */}

      <section className="max-w-2xl mx-auto p-4">
        {/* Search */}

        <div className="relative mb-4">
          <Search
            size={20}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-dark"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.search}
            className="
              w-full
              h-12
              pr-11
              pl-4
              rounded-2xl
              bg-white
              border border-gray-200
              outline-none
              text-sm
              focus:border-primary
              transition
            "
          />
        </div>

        {/* Messages */}

        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          {filteredMessages.map((item, index) => (
            <Link
              key={item.id}
               href={`/${locale}/dashboard/massages/${item.id}`}
              className={`
                flex items-center gap-3
                p-4
                hover:bg-gray-50
                transition
                ${
                  index !== filteredMessages.length - 1
                    ? "border-b border-gray-100"
                    : ""
                }
              `}
            >
              {/* Avatar */}

              <div
                className="
                  shrink-0
                  w-12
                  h-12
                  rounded-full
                  bg-primary
                  text-white
                  flex
                  items-center
                  justify-center
                  font-bold
                "
              >
                {item.name.charAt(0)}
              </div>

              {/* Message */}

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-semibold text-secondary">
                    {item.name}
                  </h2>

                  <span className="text-xs text-dark shrink-0">
                    {item.time}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 mt-1">
                  <p className="text-sm text-dark truncate">
                    {item.message[isPersian ? "fa" : "en"]}
                  </p>

                  {item.unread > 0 && (
                    <span
                      className="
                        shrink-0
                        min-w-5
                        h-5
                        pt-1
                        px-1.5
                        rounded-full
                        bg-error
                        text-white
                        text-[11px]
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <span>{item.unread}</span>
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}

          {filteredMessages.length === 0 && (
            <div className="p-10 text-center text-dark">
              {t.empty}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default MessagesPage;