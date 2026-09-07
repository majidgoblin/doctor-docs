"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ChatInput from "@/components/chat/chatInput";
import { ChatMessageData } from "@/components/chat/chatMassage";
import ChatMessages from "@/components/chat/chatMassages";

const messages: ChatMessageData[] = [
  {
    id: "1",
    type: "text",
    text: "سلام، وقت بخیر",
    sender: "user",
    createdAt: "14:30",
  },
  {
    id: "2",
    type: "text",
    text: "سلام، وقت شما هم بخیر 🌹",
    sender: "support",
    createdAt: "14:31",
  },
  {
    id: "3",
    type: "text",
    text: "برای نوبت فردا مزاحم شدم.",
    sender: "user",
    createdAt: "14:32",
  },
];

const ChatPage = () => {
  const handleSendMessage = async ({
    text,
    file,
  }: {
    text: string;
    file?: File;
  }) => {
    console.log("text:", text);
    console.log("file:", file);

    // بعداً API اینجا قرار می‌گیرد
  };

  return (
    <main
      dir="rtl"
      className="
        flex
        h-[calc(100vh-4rem)]
        flex-col
        overflow-hidden
        bg-gray-50
      "
    >
      {/* Header */}

      <header
        className="
          flex
          h-16
          min-h-16
          shrink-0
          items-center
          border-b
          border-gray-200
          bg-white
          px-4
        "
      >
        <Link
          href="/massages"
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            transition
            hover:bg-gray-100
          "
        >
          <ArrowRight
            size={23}
            className="text-secondary"
          />
        </Link>

        <div
          className="
            mr-3
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-primary
            font-bold
            text-white
          "
        >
          ع
        </div>

        <div className="mr-3">
          <h1 className="font-bold text-[var(--color-secondary)]">
            علی رضایی
          </h1>

          <span className="text-xs text-[var(--color-dark)]">
            آنلاین
          </span>
        </div>
      </header>

      {/* Messages */}

      <div
        className="
          flex
          min-h-0
          flex-1
          flex-col
          bg-cover
          bg-center
        "
        style={{
          backgroundImage:
            "url('/images/background-img.jpg')",
        }}
      >
        <ChatMessages messages={messages} />
      </div>

      {/* Input */}

      <ChatInput
        onSendMessage={handleSendMessage}
      />
    </main>
  );
};

export default ChatPage;