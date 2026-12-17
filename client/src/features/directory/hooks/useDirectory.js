import { useState, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  getDirectoryItems,
  createDirectory,
  deleteDirectory,
  renameDirectory,
} from "@/features/directory/api/directoryApi";
import {
  deleteFile,
  renameFile,
  shareFileByEmail,
} from "@/features/directory/api/fileApi";

const BASE_URL = import.meta.env.VITE_SERVER_URL;

export function useDirectory(dirId) {
  const navigate = useNavigate();
  
  const [directoryName, setDirectoryName] = useState("My Storage");
  const [directoriesList, setDirectoriesList] = useState([]);
  const [filesList, setFilesList] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoadingFiles, setIsLoadingFiles] = useState(true);

  const [showCreateDirModal, setShowCreateDirModal] = useState(false);
  const [newDirname, setNewDirname] = useState("New Folder");
  
  const [showRenameModal, setShowRenameModal] = useState(false);
  const [renameType, setRenameType] = useState(null);
  const [renameId, setRenameId] = useState(null);
  const [renameValue, setRenameValue] = useState("");

  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedFileId, setSelectedFileId] = useState(null);

  const [activeContextMenu, setActiveContextMenu] = useState(null);
  const [detailsItem, setDetailsItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const [viewMode, setViewMode] = useState("grid");
  const [searchQuery, setSearchQuery] = useState("");

  const loadDirectory = useCallback(async () => {
    try {
      const data = await getDirectoryItems(dirId);
      setDirectoryName(dirId ? data?.name : "My Storage");
      setDirectoriesList([...(data?.directories || [])].reverse());
      setFilesList([...(data?.files || [])].reverse());
    } catch (err) {
      const status = err.response?.status;
      if (status === 401 || status === 403) navigate("/login");
      else setErrorMessage(err.response?.data?.error || err.message);
    } finally {
      setIsLoadingFiles(false);
    }
  }, [dirId, navigate]);

  useEffect(() => {
    setIsLoadingFiles(true);
    loadDirectory();
    setActiveContextMenu(null);
  }, [dirId, loadDirectory]);

  useEffect(() => {
    const handleDocumentClick = () => setActiveContextMenu(null);
    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  const handleOpenShareModal = (fileId) => {
    setSelectedFileId(fileId);
    setShowShareModal(true);
  };

  const handleShareFile = async (email) => {
    try {
      await shareFileByEmail(selectedFileId, email);
      setShowShareModal(false);
      toast.success("File shared successfully!");
    } catch (error) {
      toast.error(error.response?.data?.error || "Failed to share file");
    }
  };

  const openDetailsPopup = (item) => setDetailsItem(item);
  const closeDetailsPopup = () => setDetailsItem(null);

  function getFileIcon(filename) {
    const ext = filename.split(".").pop().toLowerCase();
    switch (ext) {
      case "pdf": return "pdf";
      case "png": case "jpg": case "jpeg": case "gif": return "image";
      case "mp4": case "mov": case "avi": return "video";
      case "zip": case "rar": case "tar": case "gz": return "archive";
      case "js": case "jsx": case "ts": case "tsx": case "html": case "css": case "py": case "java": return "code";
      default: return "alt";
    }
  }

  function handleRowClick(type, id) {
    if (type === "directory") navigate(`/directory/${id}`);
    else window.location.href = `${BASE_URL}/file/${id}`;
  }

  async function confirmDelete(item) {
    try {
      if (item.isDirectory) await deleteDirectory(item.id);
      else await deleteFile(item.id);
      setDeleteItem(null);
      loadDirectory();
    } catch (err) {
      setErrorMessage(err.response?.data?.error || err.message);
    }
  }

  async function handleCreateDirectory(e) {
    e.preventDefault();
    try {
      await createDirectory(dirId, newDirname);
      setNewDirname("New Folder");
      setShowCreateDirModal(false);
      loadDirectory();
    } catch (err) {
      setErrorMessage(err.response?.data?.error || err.message);
    }
  }

  function openRenameModal(type, id, currentName) {
    setRenameType(type);
    setRenameId(id);
    setRenameValue(currentName);
    setShowRenameModal(true);
  }

  async function handleRenameSubmit(e) {
    e.preventDefault();
    try {
      if (renameType === "file") await renameFile(renameId, renameValue);
      else await renameDirectory(renameId, renameValue);
      setShowRenameModal(false);
      setRenameValue("");
      setRenameType(null);
      setRenameId(null);
      loadDirectory();
    } catch (err) {
      setErrorMessage(err.response?.data?.error || err.message);
    }
  }

  return {
    directoryName, setDirectoryName,
    directoriesList, setDirectoriesList,
    filesList, setFilesList,
    errorMessage, setErrorMessage,
    isLoadingFiles, setIsLoadingFiles,
    showCreateDirModal, setShowCreateDirModal,
    newDirname, setNewDirname,
    showRenameModal, setShowRenameModal,
    renameType, setRenameType,
    renameId, setRenameId,
    renameValue, setRenameValue,
    showShareModal, setShowShareModal,
    selectedFileId, setSelectedFileId,
    activeContextMenu, setActiveContextMenu,
    detailsItem, setDetailsItem,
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
  };
}
