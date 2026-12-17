import {
  FaFolder,
  FaFilePdf,
  FaFileImage,
  FaFileVideo,
  FaFileArchive,
  FaFileCode,
  FaFileAlt,
} from "react-icons/fa";
import { BsThreeDotsVertical } from "react-icons/bs";
import ContextMenu from "@/features/directory/components/ContextMenu";
import { useDirectoryContext } from "@/features/directory/state/DirectoryContext";
import { formatSize } from "@/features/directory/components/DetailsPopup";

function DirectoryItem({ item, uploadProgress, viewMode = "list" }) {
  const {
    handleRowClick,
    activeContextMenu,
    handleContextMenu,
    getFileIcon,
    isUploading,
  } = useDirectoryContext();

  function renderFileIcon(iconString) {
    const cls = "text-xl";
    switch (iconString) {
      case "pdf": return <FaFilePdf className={`${cls} text-red-500`} />;
      case "image": return <FaFileImage className={`${cls} text-red-400`} />;
      case "video": return <FaFileVideo className={`${cls} text-red-400`} />;
      case "archive": return <FaFileArchive className={`${cls} text-gray-500`} />;
      case "code": return <FaFileCode className={`${cls} text-blue-500`} />;
      default: return <FaFileAlt className={`${cls} text-blue-500`} />;
    }
  }

  const isUploadingItem = item.id.startsWith("temp-");
  const isDirectory = item.isDirectory;
  const gridCard = viewMode === "grid";

  return (
    <div
      className={`relative cursor-pointer group transition-colors duration-150 ${
        gridCard 
          ? "bg-white rounded-xl border border-gray-200 hover:bg-gray-50 flex flex-col gap-3 p-4 min-h-[130px]" 
          : "bg-white border-b border-gray-100 hover:bg-gray-50 flex flex-row items-center gap-4 px-4 py-3"
      } ${activeContextMenu === item.id ? "z-50 ring-1 ring-blue-500 bg-blue-50/50" : "z-10"}`}
      onClick={() =>
        !(activeContextMenu || isUploading) &&
        handleRowClick(item.isDirectory ? "directory" : "file", item.id)
      }
      onContextMenu={(e) => handleContextMenu(e, item.id)}
    >
      {/* Icon */}
      <div
        className={`shrink-0 flex items-center justify-center ${
          gridCard ? "w-10 h-10 bg-gray-50 rounded-lg border border-gray-100" : ""
        }`}
      >
        {isDirectory ? (
          <FaFolder className="text-gray-600 text-xl" />
        ) : (
          renderFileIcon(getFileIcon(item.name))
        )}
      </div>

      {/* Info */}
      <div className={`min-w-0 ${gridCard ? "" : "flex-1 flex flex-row items-center"}`}>
        <p className={`text-sm font-medium text-gray-800 truncate leading-snug ${gridCard ? "" : "flex-1"}`}>
          {item.name}
        </p>
        {!isDirectory && (
          <p className={`text-xs text-gray-500 font-normal ${gridCard ? "mt-1" : "w-24 text-right pr-4"}`}>
            {formatSize(item.size)}
          </p>
        )}
      </div>

      {/* Three-dot menu button */}
      <div
        className={`shrink-0 p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-200 rounded-full transition-colors ${gridCard ? "absolute top-2 right-2" : "ml-auto"}`}
        onClick={(e) => handleContextMenu(e, item.id)}
      >
        <BsThreeDotsVertical className="text-sm" />
      </div>

      {/* Context menu */}
      {activeContextMenu === item.id && (
        <ContextMenu item={item} isUploadingItem={isUploadingItem} />
      )}

      {/* Upload progress */}
      {isUploadingItem && (
        <div className={`${gridCard ? "mt-auto pt-2" : "absolute bottom-0 left-4 right-4"} px-1 pb-1`}>
          <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all duration-300 rounded-full"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
          <span className="text-[10px] text-blue-600 font-medium mt-1 inline-block">
            Uploading {Math.floor(uploadProgress)}%
          </span>
        </div>
      )}
    </div>
  );
}

export default DirectoryItem;
