"use client"
import ChatMessage, { ChatMessageData } from "./chatMassage";
import { useTranslations } from "next-intl";

interface ChatMessagesProps {
  messages: ChatMessageData[];
}

const ChatMessages = ({ messages }: ChatMessagesProps) => {
   const t = useTranslations();
  return (
    <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
      {messages.length === 0 ? (
        <div className="flex flex-1 items-center justify-center">
          <div className="text-center text-sm text-gray-400">
            <p className="mb-1 text-base font-medium text-gray-600">
             <p>{t("chat.noMassage")}</p>
            </p>
          </div>
        </div>
      ) : (
        messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message}
          />
        ))
      )}
    </div>
  );
};

export default ChatMessages;