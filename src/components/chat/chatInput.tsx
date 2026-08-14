import { ChangeEvent, KeyboardEvent, useRef, useState } from "react";
import { IoAttachOutline, IoSend } from "react-icons/io5";
import AttachmentPreview from "./attachmentPreview";
import { useTranslations } from "next-intl";

interface ChatInputProps {
  onSendMessage?: (data: { text: string; file?: File }) => Promise<void> | void;

  disabled?: boolean;
}

const ChatInput = ({ onSendMessage, disabled = false }: ChatInputProps) => {
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | undefined>();
  const t = useTranslations();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    if (
      !selectedFile.type.startsWith("image/") &&
      !selectedFile.type.startsWith("video/")
    ) {
      return;
    }

    setFile(selectedFile);
  };

  const handleSend = async () => {
    if (!text.trim() && !file) return;

    await onSendMessage?.({
      text: text.trim(),
      file,
    });

    setText("");
    setFile(undefined);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-gray-200 bg-white p-3">
      {file && (
        <AttachmentPreview
          file={file}
          onRemove={() => {
            setFile(undefined);

            if (fileInputRef.current) {
              fileInputRef.current.value = "";
            }
          }}
        />
      )}

      <div className="flex items-end gap-2 rounded-2xl border border-gray-200 bg-gray-50 p-2">
        <div className="flex items-center gap-1">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            hidden
            onChange={handleFileChange}
          />

          <button
            type="button"
            disabled={disabled}
            onClick={() => fileInputRef.current?.click()}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-500 transition hover:bg-gray-200 disabled:opacity-50"
          >
            <IoAttachOutline size={22} />
          </button>
        </div>

        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          rows={1}
          placeholder={t("chat.placeholder")}
          className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400"
        />

        <button
          type="button"
          disabled={disabled || (!text.trim() && !file)}
          onClick={handleSend}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white transition disabled:cursor-not-allowed disabled:opacity-40"
        >
          <IoSend className="rotate-180" size={18} />
        </button>
      </div>
    </div>
  );
};

export default ChatInput;
