/**
 * Full-screen loader shown while the auth check is in-flight.
 */
const AuthLoader = () => (
  <div className="fixed inset-0 bg-white flex flex-col items-center justify-center gap-5 z-50">
    {/* Google Drive like logo */}
    <div className="flex items-center justify-center gap-3 animate-pulse">
      <svg width="48" height="48" viewBox="0 0 40 40">
        <path fill="#FFC107" d="M12.5 35L2 17h10.5l10.5 18z"/>
        <path fill="#1976D2" d="M27.5 35H6.5l10.5-18h21z"/>
        <path fill="#4CAF50" d="M27.5 35L38 17H17l10.5 18z"/>
      </svg>
      <span className="text-3xl font-medium text-gray-700 tracking-tight">StoreMyFiles</span>
    </div>

    {/* Spinner */}
    <svg
      className="animate-spin w-8 h-8 text-[#0b57d0]"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-20"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>

    <p className="text-sm font-medium text-gray-500">
      Loading...
    </p>
  </div>
);

export default AuthLoader;
