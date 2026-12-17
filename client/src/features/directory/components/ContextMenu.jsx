import { useDirectoryContext } from "@/features/directory/state/DirectoryContext";
import { Download, Edit2, Info, Share2, Trash2, XCircle } from "lucide-react";

function ContextMenu({ item, isUploadingItem }) {
  const {
    handleCancelUpload,
    setDeleteItem,
    openRenameModal,
    openDetailsPopup,
    handleOpenShareModal,
  } = useDirectoryContext();

  const BASE_URL = import.meta.env.VITE_SERVER_URL;

  const menuCls =
    "absolute right-2 top-[calc(100%+4px)] z-50 min-w-[200px] bg-white border border-gray-200 shadow-xl rounded-xl overflow-hidden py-1.5";
  
  const itemCls =
    "w-full flex items-center gap-3 px-4 py-2.5 text-sm font-normal text-gray-700 hover:bg-gray-100 transition-colors duration-100 cursor-pointer";
    
  const dangerCls =
    "w-full flex items-center gap-3 px-4 py-2.5 text-sm font-normal text-red-600 hover:bg-red-50 transition-colors duration-100 cursor-pointer";

  const divider = <div className="h-px bg-gray-100 my-1.5" />;

  if (isUploadingItem && item.isUploading) {
    return (
      <div className={menuCls}>
        <button
          className={dangerCls}
          onClick={(e) => { e.stopPropagation(); handleCancelUpload(item.id); }}
        >
          <XCircle className="w-4 h-4" />
          Cancel upload
        </button>
      </div>
    );
  }

  if (item.isDirectory) {
    return (
      <div className={menuCls}>
        <button
          className={itemCls}
          onClick={(e) => { e.stopPropagation(); openRenameModal("directory", item.id, item.name); }}
        >
          <Edit2 className="w-4 h-4 text-gray-400" />
          Rename
        </button>
        <button
          className={itemCls}
          onClick={(e) => { e.stopPropagation(); openDetailsPopup(item); }}
        >
          <Info className="w-4 h-4 text-gray-400" />
          File information
        </button>
        {divider}
        <button
          className={dangerCls}
          onClick={(e) => { e.stopPropagation(); setDeleteItem(item); }}
        >
          <Trash2 className="w-4 h-4" />
          Move to trash
        </button>
      </div>
    );
  }

  return (
    <div className={menuCls}>
      <button
        className={itemCls}
        onClick={(e) => {
          e.stopPropagation();
          window.location.href = `${BASE_URL}/file/${item.id}?action=download`;
        }}
      >
        <Download className="w-4 h-4 text-gray-400" />
        Download
      </button>
      <button
        className={itemCls}
        onClick={(e) => { e.stopPropagation(); openRenameModal("file", item.id, item.name); }}
      >
        <Edit2 className="w-4 h-4 text-gray-400" />
        Rename
      </button>
      <button
        className={itemCls}
        onClick={(e) => { e.stopPropagation(); openDetailsPopup(item); }}
      >
        <Info className="w-4 h-4 text-gray-400" />
        File information
      </button>
      {divider}
      <button
        className={itemCls}
        onClick={(e) => { e.stopPropagation(); handleOpenShareModal(item.id); }}
      >
        <Share2 className="w-4 h-4 text-gray-400" />
        Share
      </button>
      {divider}
      <button
        className={dangerCls}
        onClick={(e) => { e.stopPropagation(); setDeleteItem(item); }}
      >
        <Trash2 className="w-4 h-4" />
        Move to trash
      </button>
    </div>
  );
}

export default ContextMenu;
