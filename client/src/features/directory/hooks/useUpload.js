import { useState, useRef } from "react";
import { uploadInitiate, uploadComplete } from "@/features/directory/api/fileApi";
import { toast } from "react-hot-toast";

export function useUpload(dirId, setFilesList, setErrorMessage, loadDirectory) {
  const [uploadItem, setUploadItem] = useState(null);
  const xhrRef = useRef(null);

  async function handleFileSelect(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (uploadItem?.isUploading) {
      setErrorMessage("An upload is already in progress. Please wait.");
      setTimeout(() => setErrorMessage(""), 3000);
      e.target.value = "";
      return;
    }

    const tempItem = {
      file, name: file.name, size: file.size, type: file.type,
      id: `temp-${Date.now()}`, isUploading: true, progress: 0,
    };
    try {
      const data = await uploadInitiate({
        name: file.name, size: file.size, ContentType: file.type, parentDirId: dirId,
      });
      const { uploadSignedUrl, fileId } = data;
      setFilesList((prev) => [tempItem, ...prev]);
      setUploadItem(tempItem);
      e.target.value = "";
      startUpload({ item: tempItem, uploadUrl: uploadSignedUrl, fileId });
    } catch (error) {
      if (error.response?.status === 507) {
        toast.error("Not enough storage space. Please upgrade your plan.");
      } else {
        setErrorMessage(error.response?.data?.error || error.message);
        setTimeout(() => setErrorMessage(""), 3000);
      }
    }
  }

  function startUpload({ item, uploadUrl, fileId }) {
    const xhr = new XMLHttpRequest();
    xhrRef.current = xhr;
    xhr.open("PUT", uploadUrl);
    xhr.withCredentials = true;

    xhr.upload.addEventListener("progress", (evt) => {
      if (evt.lengthComputable) {
        const progress = (evt.loaded / evt.total) * 100;
        setUploadItem((prev) => (prev ? { ...prev, progress } : prev));
      }
    });

    xhr.onload = async () => {
      if (xhr.status == 200) await uploadComplete(fileId);
      else {
        setErrorMessage("File not uploaded successfully!");
        setTimeout(() => setErrorMessage(""), 3000);
      }
      setUploadItem(null);
      loadDirectory();
    };

    xhr.onerror = () => {
      setErrorMessage("Something went wrong during upload!");
      setFilesList((prev) => prev.filter((f) => f.id !== item.id));
      setUploadItem(null);
      setTimeout(() => setErrorMessage(""), 3000);
    };

    xhr.send(item.file);
  }

  function handleCancelUpload(tempId) {
    if (uploadItem && uploadItem.id === tempId && xhrRef.current) {
      xhrRef.current.abort();
    }
    setFilesList((prev) => prev.filter((f) => f.id !== tempId));
    setUploadItem(null);
  }

  return {
    uploadItem,
    handleFileSelect,
    handleCancelUpload
  };
}
