import { useEffect, useState } from "react";
import { Info, X } from "lucide-react";

export const formatSize = (bytes = 0) => {
  const KB = 1024, MB = KB * 1024, GB = MB * 1024;
  if (bytes >= GB) return (bytes / GB).toFixed(2) + " GB";
  if (bytes >= MB) return (bytes / MB).toFixed(2) + " MB";
  if (bytes >= KB) return (bytes / KB).toFixed(2) + " KB";
  return bytes + " B";
};

function DetailsPopup({ item, onClose }) {
  if (!item) return null;

  const [details] = useState({
    path: "/",
    size: 0,
    createdAt: new Date().toLocaleString(),
    updatedAt: new Date().toLocaleString(),
    numberOfFiles: 0,
    numberOfFolders: 0,
  });

  const { name, isDirectory, size, createdAt, updatedAt } = item;
  const { path, numberOfFiles, numberOfFolders } = details;

  useEffect(() => {
    const handleKeyDown = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const Row = ({ label, value }) => (
    <div className="flex items-start gap-4 py-3 border-b border-gray-100 last:border-0">
      <span className="text-sm font-medium text-gray-500 w-24 shrink-0">
        {label}
      </span>
      <span className="text-sm text-gray-800 break-all">{value}</span>
    </div>
  );

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0">
              <Info className="w-4 h-4" strokeWidth={2} />
            </div>
            <h2 className="text-lg font-medium text-gray-800">
              Details
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-2">
          <Row label="Name" value={name} />
          <Row label="Path" value={path} />
          <Row label="Size" value={formatSize(size)} />
          <Row label="Created" value={new Date(createdAt).toLocaleString()} />
          <Row label="Updated" value={new Date(updatedAt).toLocaleString()} />
          {isDirectory && (
            <>
              <Row label="Files" value={numberOfFiles} />
              <Row label="Folders" value={numberOfFolders} />
            </>
          )}
        </div>

        <div className="flex justify-end p-6 pt-2">
          <button
            className="px-5 py-2 text-sm font-medium text-[#0b57d0] hover:bg-blue-50 rounded-full transition-colors"
            onClick={onClose}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

export default DetailsPopup;
