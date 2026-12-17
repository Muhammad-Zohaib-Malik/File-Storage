import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutGrid,
  List,
  UploadCloud,
  Plus,
  Search
} from "lucide-react";

import DirectoryHeader from "@/features/directory/components/DirectoryHeader";
import CreateDirectoryModal from "@/features/directory/components/CreateDirectoryModal";
import RenameModal from "@/features/directory/components/RenameModal";
import DirectoryList from "@/features/directory/components/DirectoryList";
import { DirectoryContext } from "@/features/directory/state/DirectoryContext";
import ConfirmDeleteModal from "@/features/directory/components/ConfirmDeleteModel";
import ShareFileModal from "@/features/directory/components/shareFileModal";
import DetailsPopup from "@/features/directory/components/DetailsPopup";

import { useDirectory } from "@/features/directory/hooks/useDirectory";
import { useUpload } from "@/features/directory/hooks/useUpload";

function DirectoryView() {
  const { dirId } = useParams();
  
  const {
    directoryName,
    directoriesList,
    filesList, setFilesList,
    errorMessage, setErrorMessage,
    isLoadingFiles,
    showCreateDirModal, setShowCreateDirModal,
    newDirname, setNewDirname,
    showRenameModal, setShowRenameModal,
    renameType,
    renameValue, setRenameValue,
    showShareModal, setShowShareModal,
    activeContextMenu, setActiveContextMenu,
    detailsItem,
    deleteItem, setDeleteItem,
    viewMode, setViewMode,
    searchQuery, setSearchQuery,
    loadDirectory,
    handleOpenShareModal,
    handleShareFile,
    openDetailsPopup,
    closeDetailsPopup,
    getFileIcon,
    handleRowClick,
    confirmDelete,
    handleCreateDirectory,
    openRenameModal,
    handleRenameSubmit
  } = useDirectory(dirId);

  const {
    uploadItem,
    handleFileSelect,
    handleCancelUpload
  } = useUpload(dirId, setFilesList, setErrorMessage, loadDirectory);

  const fileInputRef = useRef(null);
  const [isDragActive, setIsDragActive] = useState(false);

  useEffect(() => {
    const onDragEnter = (e) => { e.preventDefault(); setIsDragActive(true); };
    const onDragOver = (e) => { e.preventDefault(); setIsDragActive(true); };
    const onDragLeave = (e) => { e.preventDefault(); if (e.target === document.body) setIsDragActive(false); };
    const onDrop = (e) => {
      e.preventDefault();
      setIsDragActive(false);
      const file = e.dataTransfer.files?.[0];
      if (file) {
        const fakeEvent = { target: { files: [file], value: "" } };
        handleFileSelect(fakeEvent);
      }
    };

    window.addEventListener("dragenter", onDragEnter);
    window.addEventListener("dragover", onDragOver);
    window.addEventListener("dragleave", onDragLeave);
    window.addEventListener("drop", onDrop);
    return () => {
      window.removeEventListener("dragenter", onDragEnter);
      window.removeEventListener("dragover", onDragOver);
      window.removeEventListener("dragleave", onDragLeave);
      window.removeEventListener("drop", onDrop);
    };
  }, [handleFileSelect]);

  const combinedItems = [
    ...directoriesList.map((d) => ({ ...d, isDirectory: true })),
    ...filesList.map((f) => ({ ...f, isDirectory: false })),
  ];

  const filteredItems = combinedItems.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isUploading = !!uploadItem?.isUploading;
  const progressMap = uploadItem ? { [uploadItem.id]: uploadItem.progress || 0 } : {};
  const totalItems = combinedItems.length;

  return (
    <DirectoryContext.Provider
      value={{
        handleRowClick,
        activeContextMenu,
        handleContextMenu: (e, id) => {
          e.preventDefault();
          e.stopPropagation();
          setActiveContextMenu(id);
        },
        getFileIcon,
        isUploading,
        progressMap,
        handleCancelUpload,
        setDeleteItem,
        openRenameModal,
        openDetailsPopup,
        handleOpenShareModal,
      }}
    >
      <div className="min-h-screen bg-[#f8fafd] text-gray-900 relative overflow-hidden flex flex-col">
        <DirectoryHeader
          directoryName={directoryName}
          onCreateFolderClick={() => setShowCreateDirModal(true)}
          onUploadFilesClick={() => fileInputRef.current.click()}
          fileInputRef={fileInputRef}
          handleFileSelect={handleFileSelect}
          disabled={
            errorMessage === "Directory not found or you do not have access to it!"
          }
        />

        <div className="relative z-10 flex flex-1 overflow-hidden px-4 py-4 md:px-6">
          <main className="flex-1 flex flex-col min-w-0 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 relative">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
                
                {/* Search Bar - Google Drive Style */}
                <div className="relative w-full max-w-xl group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-500" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search in Drive"
                    className="w-full pl-11 pr-4 py-3 bg-[#edf2fc] hover:bg-[#e1e5ea] focus:bg-white rounded-full text-gray-900 placeholder:text-gray-600 focus:outline-none focus:shadow-md transition-all text-[15px]"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-sm font-medium text-gray-500">
                    {totalItems} items
                  </div>
                  
                  {/* View Toggle */}
                  <div className="flex items-center bg-gray-100 rounded-full p-1">
                    <button
                      type="button"
                      onClick={() => setViewMode("list")}
                      className={`p-2 rounded-full transition-colors ${
                        viewMode === "list"
                          ? "bg-white text-gray-900 shadow-sm"
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                      title="List layout"
                    >
                      <List className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("grid")}
                      className={`p-2 rounded-full transition-colors ${
                        viewMode === "grid"
                          ? "bg-white text-gray-900 shadow-sm"
                          : "text-gray-500 hover:text-gray-700"
                      }`}
                      title="Grid layout"
                    >
                      <LayoutGrid className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {errorMessage && (
                <div className="mb-6 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 font-medium flex items-center gap-3">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center shrink-0">✕</div>
                  {errorMessage}
                </div>
              )}

              <AnimatePresence mode="wait">
                <motion.div
                  key={dirId || "root"}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                >
                  {filteredItems.length === 0 && !isLoadingFiles ? (
                    errorMessage === "Directory not found or you do not have access to it!" ? (
                      <div className="flex flex-col items-center justify-center text-center mt-20">
                        <p className="text-gray-500 text-base font-medium">
                          Directory not found or you do not have access to it.
                        </p>
                      </div>
                    ) : (
                      <div className="mt-24 flex flex-col items-center justify-center text-center">
                        <div className="w-32 h-32 mb-6">
                          {/* Simplified illustration style */}
                          <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="20" y="30" width="80" height="60" rx="8" fill="#e8eaed" />
                            <path d="M40 30V24C40 19.5817 43.5817 16 48 16H72C76.4183 16 80 19.5817 80 24V30" fill="#dadce0" />
                            <circle cx="60" cy="60" r="16" fill="#f8fafd" />
                            <path d="M60 52V68M52 60H68" stroke="#0b57d0" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <p className="text-xl font-normal text-gray-800 mb-2">
                          A place for all your files
                        </p>
                        <p className="text-sm text-gray-500 max-w-sm">
                          Use the "New" button or drag and drop files here to upload them to your Drive.
                        </p>
                      </div>
                    )
                  ) : isLoadingFiles ? (
                    <div className="mt-24 flex flex-col items-center justify-center gap-4">
                      <svg
                        className="animate-spin w-10 h-10 text-[#0b57d0]"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12" cy="12" r="10"
                          stroke="currentColor" strokeWidth="3"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      <p className="text-sm font-medium text-gray-500">
                        Loading...
                      </p>
                    </div>
                  ) : (
                    <DirectoryList items={filteredItems} viewMode={viewMode} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>

        {/* Floating Action Button (FAB) */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="fixed bottom-8 right-8 z-30 w-16 h-16 bg-white text-gray-700 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.15)] flex items-center justify-center hover:bg-gray-50 hover:shadow-[0_6px_16px_rgba(0,0,0,0.2)] transition-all duration-200"
          title="Upload file"
        >
          {/* Multi-colored Plus SVG typical of Google */}
          <svg width="36" height="36" viewBox="0 0 36 36">
            <path fill="#34A853" d="M16 16v14h4V20z"></path>
            <path fill="#4285F4" d="M30 16H20l-4 4h14z"></path>
            <path fill="#FBBC05" d="M6 16v4h10l4-4z"></path>
            <path fill="#EA4335" d="M20 16V2h-4v14z"></path>
            <path fill="none" d="M0 0h36v36H0z"></path>
          </svg>
        </button>

        <AnimatePresence>
          {isDragActive && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-white/90 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="border-2 border-dashed border-[#0b57d0] rounded-3xl p-16 bg-[#edf2fc] text-center max-w-lg mx-4 flex flex-col items-center shadow-xl">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                  <UploadCloud className="w-10 h-10 text-[#0b57d0]" strokeWidth={2} />
                </div>
                <p className="text-2xl font-normal text-gray-800">
                  Drop files to upload them to
                </p>
                <p className="mt-2 text-xl font-medium text-[#0b57d0]">
                  {directoryName}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {showCreateDirModal && (
          <CreateDirectoryModal
            newDirname={newDirname}
            setNewDirname={setNewDirname}
            onClose={() => setShowCreateDirModal(false)}
            onCreateDirectory={handleCreateDirectory}
          />
        )}
        {showRenameModal && (
          <RenameModal
            renameType={renameType}
            renameValue={renameValue}
            setRenameValue={setRenameValue}
            onClose={() => setShowRenameModal(false)}
            onRenameSubmit={handleRenameSubmit}
          />
        )}
        {detailsItem && (
          <DetailsPopup item={detailsItem} onClose={closeDetailsPopup} />
        )}
        {deleteItem && (
          <ConfirmDeleteModal
            item={deleteItem}
            onConfirm={confirmDelete}
            onCancel={() => setDeleteItem(null)}
            type={deleteItem.isDirectory ? "directory" : "file"}
          />
        )}
        {showShareModal && (
          <ShareFileModal
            isOpen={showShareModal}
            onClose={() => setShowShareModal(false)}
            onSend={handleShareFile}
          />
        )}
      </div>
    </DirectoryContext.Provider>
  );
}

export default DirectoryView;
