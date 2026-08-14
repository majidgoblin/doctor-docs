import { IoCloseOutline, IoDocumentOutline } from "react-icons/io5";

interface AttachmentPreviewProps {
  file: File;
  onRemove: () => void;
}

const AttachmentPreview = ({
  file,
  onRemove,
}: AttachmentPreviewProps) => {
  const previewUrl = URL.createObjectURL(file);

  const isImage = file.type.startsWith("image/");
  const isVideo = file.type.startsWith("video/");

  return (
    <div className="relative mb-2 flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 p-2">
      <button
        type="button"
        onClick={onRemove}
        className="absolute -right-2 -top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-gray-800 text-white"
      >
        <IoCloseOutline size={16} />
      </button>

      {isImage && (
        <img
          src={previewUrl}
          alt={file.name}
          className="h-14 w-14 rounded-lg object-cover"
        />
      )}

      {isVideo && (
        <video
          src={previewUrl}
          className="h-14 w-14 rounded-lg object-cover"
        />
      )}

      {!isImage && !isVideo && (
        <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-white">
          <IoDocumentOutline size={24} />
        </div>
      )}

      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-gray-700">
          {file.name}
        </p>

        <p className="text-xs text-gray-400">
          {(file.size / 1024 / 1024).toFixed(2)} MB
        </p>
      </div>
    </div>
  );
};

export default AttachmentPreview;