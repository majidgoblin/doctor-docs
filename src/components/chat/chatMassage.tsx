"use client";

import { useState } from "react";
import {
  IoCheckmarkDoneOutline,
  IoCloseOutline,
} from "react-icons/io5";

export type MessageType = "text" | "image" | "video";

export interface ChatMessageData {
  id: string;
  type: MessageType;
  text?: string;
  fileUrl?: string;
  fileName?: string;
  sender: "user" | "support";
  createdAt: string;
}

interface ChatMessageProps {
  message: ChatMessageData;
}

const ChatMessage = ({ message }: ChatMessageProps) => {
  const [isImageOpen, setIsImageOpen] = useState(false);

  const isUser = message.sender === "user";

  return (
    <>
      <div
        className={`flex w-full ${
          isUser ? "justify-start" : "justify-end"
        }`}
      >
        <div
          className={`max-w-[75%] rounded-2xl px-4 py-3 ${
            isUser
              ? "rounded-br-md bg-secondary text-white"
              : "rounded-bl-md bg-gray-100 text-gray-800"
          }`}
        >
          {message.type === "text" && (
            <p className="whitespace-pre-wrap break-words text-sm leading-6">
              {message.text}
            </p>
          )}

          {message.type === "image" && message.fileUrl && (
            <button
              type="button"
              onClick={() => setIsImageOpen(true)}
              className="block cursor-zoom-in overflow-hidden rounded-xl"
            >
              <img
                src={message.fileUrl}
                alt={message.fileName || "image"}
                className="max-h-72 w-full rounded-xl object-cover transition-transform duration-200 hover:scale-[1.02]"
              />
            </button>
          )}

          {message.type === "video" && message.fileUrl && (
            <video
              src={message.fileUrl}
              controls
              className="max-h-72 w-full rounded-xl"
            />
          )}

          <div
            className={`mt-1 flex items-center gap-1 text-[10px] ${
              isUser
                ? "justify-start text-blue-100"
                : "justify-end text-gray-400"
            }`}
          >
            <span>{message.createdAt}</span>

            {isUser && (
              <IoCheckmarkDoneOutline size={14} />
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Image */}
      {isImageOpen && message.fileUrl && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setIsImageOpen(false)}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setIsImageOpen(false)}
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            <IoCloseOutline size={28} />
          </button>

          {/* Image */}
          <img
            src={message.fileUrl}
            alt={message.fileName || "image"}
            className="max-h-full max-w-full rounded-lg object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};

export default ChatMessage;