"use client";

import { useState } from "react";
import { IoEllipsisVerticalOutline } from "react-icons/io5";
import { ChatMessageData } from "./chatMassage";
import ChatMessages from "./chatMassages";
import ChatInput from "./chatInput";



interface ChatBoxProps {
  initialMessages?: ChatMessageData[];

  onSendMessage?: (data: {
    text: string;
    file?: File;
  }) => Promise<void> | void;
}

const ChatBox = ({
  initialMessages = [],
  onSendMessage,
}: ChatBoxProps) => {
  const [messages, setMessages] =
    useState<ChatMessageData[]>(initialMessages);

  const handleSendMessage = async (data: {
    text: string;
    file?: File;
  }) => {
    /*
     * فعلاً برای تست UI پیام را local اضافه می‌کنیم.
     * بعداً این قسمت را با API جایگزین می‌کنیم.
     */

    const newMessage: ChatMessageData = {
      id: crypto.randomUUID(),
      type: data.file
        ? data.file.type.startsWith("image/")
          ? "image"
          : "video"
        : "text",

      text: data.text,

      fileUrl: data.file
        ? URL.createObjectURL(data.file)
        : undefined,

      fileName: data.file?.name,

      sender: "user",

      createdAt: new Date().toLocaleTimeString("fa-IR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newMessage]);

    /*
     * API
     */
    await onSendMessage?.(data);
  };

  return (
    <div
    style={{
    backgroundImage: "url('/images/background-img.jpg')",
    backgroundSize: "400px",
    backgroundRepeat: "repeat",
  }}
      dir="rtl"
      className="flex h-[calc(100vh-6rem)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
    >

      {/* Messages */}
      <ChatMessages messages={messages} />

      {/* Input */}
      <ChatInput
        onSendMessage={handleSendMessage}
      />
    </div>
  );
};

export default ChatBox;