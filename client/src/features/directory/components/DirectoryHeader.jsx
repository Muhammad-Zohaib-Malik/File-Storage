import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/features/auth/state/AuthContext";
import { FaFolderPlus, FaUpload, FaSignOutAlt, FaSignInAlt } from "react-icons/fa";
import {
  HardDrive,
  ChevronRight,
  User,
  Settings,
  Shield,
  LogOut,
  Monitor,
  CreditCard,
} from "lucide-react";

// Deterministic colour from name initial
function getAvatarColor(name = "") {
  const colours = [
    "#4285F4", // Google Blue
    "#EA4335", // Google Red
    "#FBBC05", // Google Yellow
    "#34A853", // Google Green
    "#8E24AA", // Purple
    "#00897B", // Teal
    "#F4511E", // Deep Orange
  ];
  const idx = (name.charCodeAt(0) || 0) % colours.length;
  return colours[idx];
}

function Avatar({ picture, name, size = "md" }) {
  const initials = name
    ? name
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase()
    : "?";

  const bgColor = getAvatarColor(name);

  const sizeMap = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-16 h-16 text-xl",
  };

  if (picture) {
    return (
      <img
        src={picture}
        alt={name}
        className={`${sizeMap[size]} object-cover rounded-full shrink-0`}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <div
      className={`${sizeMap[size]} flex items-center justify-center font-medium rounded-full shrink-0`}
      style={{ backgroundColor: bgColor, color: "#fff" }}
    >
      {initials}
    </div>
  );
}

function DirectoryHeader({
  directoryName,
  onCreateFolderClick,
  onUploadFilesClick,
  fileInputRef,
  handleFileSelect,
  disabled = false,
}) {
  const { user, loading: isUserLoading, logout, logoutAll } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const loggedIn = !!user;
  const userName = user?.name || "";
  const userEmail = user?.email || "";
  const userPicture = user?.picture || "";
  const maxStorageInBytes = Number(user?.maxStorageInBytes) || 0;
  const usedStorageInBytes = Number(user?.usedStorageInBytes) || 0;

  const userMenuRef = useRef(null);
  const navigate = useNavigate();

  const formatStorage = (bytes) => {
    if (bytes >= 1024 ** 4) return (bytes / 1024 ** 4).toFixed(2) + " TB";
    if (bytes >= 1024 ** 3) return (bytes / 1024 ** 3).toFixed(2) + " GB";
    if (bytes >= 1024 ** 2) return (bytes / 1024 ** 2).toFixed(2) + " MB";
    if (bytes >= 1024) return (bytes / 1024).toFixed(2) + " KB";
    return bytes + " B";
  };

  const usedPercent =
    maxStorageInBytes > 0
      ? Math.min(100, (usedStorageInBytes / maxStorageInBytes) * 100)
      : 0;

  const storageColor =
    usedPercent >= 90
      ? "#EA4335" // Red
      : usedPercent >= 70
        ? "#FBBC05" // Yellow
        : "#4285F4"; // Blue

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      setShowUserMenu(false);
    }
  };

  const handleLogoutAll = async () => {
    try {
      await logoutAll();
    } finally {
      setShowUserMenu(false);
    }
  };

  useEffect(() => {
    function onOutsideClick(e) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setShowUserMenu(false);
      }
    }
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, []);

  // Menu link/button shared styles
  const menuItem =
    "group flex items-center gap-3 w-full px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors duration-100 text-left rounded-lg mx-2 w-[calc(100%-1rem)]";
  const menuItemIcon = "w-4 h-4 text-gray-500 group-hover:text-gray-900 shrink-0 transition-colors";

  return (
    <header className="flex items-center justify-between px-4 md:px-6 py-3 bg-white border-b border-gray-200 gap-4">
      {/* Logo & Breadcrumb */}
      <div className="flex items-center gap-2 min-w-0">
        <Link to="/" className="flex items-center gap-2 mr-2">
          <svg width="32" height="32" viewBox="0 0 40 40">
            <path fill="#FFC107" d="M12.5 35L2 17h10.5l10.5 18z"/>
            <path fill="#1976D2" d="M27.5 35H6.5l10.5-18h21z"/>
            <path fill="#4CAF50" d="M27.5 35L38 17H17l10.5 18z"/>
          </svg>
          <span className="text-xl font-medium text-gray-700 tracking-tight hidden sm:inline">StoreMyFiles</span>
        </Link>
        <ChevronRight className="w-4 h-4 text-gray-400 shrink-0 hidden sm:block" />
        <h1 className="text-lg font-medium text-gray-800 truncate">
          {directoryName}
        </h1>
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-3 shrink-0">
        {/* New Folder */}
        <button
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full border transition-all duration-150 ${
            disabled
              ? "border-gray-200 text-gray-400 cursor-not-allowed bg-gray-50"
              : "border-gray-300 text-gray-700 bg-white hover:bg-gray-50 hover:shadow-sm"
          }`}
          title="Create Folder"
          onClick={onCreateFolderClick}
          disabled={disabled}
        >
          <FaFolderPlus className="text-gray-600" />
          <span className="hidden sm:inline">New Folder</span>
        </button>

        {/* Upload */}
        <button
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full transition-all duration-150 ${
            disabled
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-[#0b57d0] text-white hover:bg-[#0842a0] hover:shadow-sm"
          }`}
          title="Upload Files"
          onClick={onUploadFilesClick}
          disabled={disabled}
        >
          <FaUpload />
          <span className="hidden sm:inline">Upload</span>
        </button>

        <input
          ref={fileInputRef}
          id="file-upload"
          type="file"
          className="hidden"
          onChange={handleFileSelect}
        />

        {/* ── Avatar / User Menu ── */}
        <div className="relative" ref={userMenuRef}>
          {/* Trigger button */}
          <button
            id="user-menu-trigger"
            title="Account menu"
            onClick={() => setShowUserMenu((prev) => !prev)}
            className={`flex items-center gap-2 p-1 rounded-full border transition-all duration-150 ${
              showUserMenu
                ? "border-gray-300 bg-gray-100"
                : "border-transparent hover:bg-gray-100"
            }`}
          >
            {isUserLoading ? (
              /* Spinner while loading user */
              <div className="w-8 h-8 flex items-center justify-center shrink-0">
                <svg
                  className="animate-spin w-5 h-5 text-gray-400"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-20"
                    cx="12" cy="12" r="10"
                    stroke="currentColor" strokeWidth="3"
                  />
                  <path
                    className="opacity-90"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
              </div>
            ) : (
              <Avatar picture={userPicture} name={userName} size="sm" />
            )}
          </button>

          {/* ── Dropdown panel ── */}
          {showUserMenu && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-gray-200 shadow-xl rounded-2xl z-50 overflow-hidden py-3">
              {loggedIn ? (
                <>
                  {/* Profile hero */}
                  <div className="px-6 py-4 flex flex-col items-center gap-3">
                    <Avatar picture={userPicture} name={userName} size="lg" />
                    <div className="text-center w-full min-w-0">
                      <p className="text-base font-medium text-gray-900 truncate">
                        {userName || "User"}
                      </p>
                      <p className="text-sm text-gray-500 truncate mt-0.5">
                        {userEmail}
                      </p>
                    </div>
                    {/* Storage bar */}
                    {maxStorageInBytes > 0 && (
                      <div className="w-full mt-3">
                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${usedPercent}%`,
                              backgroundColor: storageColor,
                            }}
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-2 text-center">
                          {formatStorage(usedStorageInBytes)} of{" "}
                          {formatStorage(maxStorageInBytes)} used
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="h-px bg-gray-100 my-2 mx-4" />

                  {/* Nav links */}
                  <div className="py-1">
                    <Link
                      to="/profile"
                      className={menuItem}
                      onClick={() => setShowUserMenu(false)}
                    >
                      <User className={menuItemIcon} />
                      <span>View Profile</span>
                    </Link>

                    <Link
                      to="/sessions"
                      className={menuItem}
                      onClick={() => setShowUserMenu(false)}
                    >
                      <Monitor className={menuItemIcon} />
                      <span>Active Sessions</span>
                    </Link>

                    <Link
                      to="/plans"
                      className={menuItem}
                      onClick={() => setShowUserMenu(false)}
                    >
                      <CreditCard className={menuItemIcon} />
                      <span>Plans &amp; Billing</span>
                    </Link>
                  </div>

                  <div className="h-px bg-gray-100 my-2 mx-4" />

                  {/* Danger zone */}
                  <div className="py-1">
                    <button onClick={handleLogout} className={menuItem}>
                      <LogOut className={menuItemIcon} />
                      <span>Sign out</span>
                    </button>
                    <button
                      onClick={handleLogoutAll}
                      className="group flex items-center gap-3 w-[calc(100%-1rem)] mx-2 px-5 py-3 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors duration-100 rounded-lg text-left"
                    >
                      <Shield className="w-4 h-4 shrink-0 text-red-500 group-hover:text-red-700" />
                      <span>Sign out all devices</span>
                    </button>
                  </div>
                </>
              ) : (
                /* Guest state */
                <div className="px-6 py-6 flex flex-col items-center gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-sm font-medium text-gray-500">
                    Not signed in
                  </p>
                  <button
                    onClick={() => { navigate("/login"); setShowUserMenu(false); }}
                    className="w-full py-2.5 bg-[#0b57d0] text-white text-sm font-medium rounded-full hover:bg-[#0842a0] transition-colors flex items-center justify-center gap-2"
                  >
                    <FaSignInAlt />
                    Sign in
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default DirectoryHeader;
