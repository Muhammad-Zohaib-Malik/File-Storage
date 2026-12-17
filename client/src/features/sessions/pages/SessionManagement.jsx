import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, ArrowLeft } from "lucide-react";

export default function SessionManagement() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8fafd] text-gray-900 overflow-hidden font-sans flex flex-col">
      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-4 sm:px-10 max-w-[1400px] mx-auto w-full border-b border-gray-100 bg-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center shrink-0">
            {/* Google Drive like logo */}
            <svg width="40" height="40" viewBox="0 0 40 40">
              <path fill="#FFC107" d="M12.5 35L2 17h10.5l10.5 18z"/>
              <path fill="#1976D2" d="M27.5 35H6.5l10.5-18h21z"/>
              <path fill="#4CAF50" d="M27.5 35L38 17H17l10.5 18z"/>
            </svg>
          </div>
          <span className="text-xl font-medium tracking-tight text-gray-700">
            StoreMyFiles
          </span>
        </div>
        <div className="flex items-center gap-3">
           <button
             onClick={() => navigate("/")}
             className="text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors px-4 py-2 rounded-full flex items-center gap-2"
           >
             <ArrowLeft className="w-4 h-4" /> Back to Drive
           </button>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 relative z-10 px-6 sm:px-10 pt-20 pb-24 max-w-4xl mx-auto w-full flex flex-col items-center justify-center text-center">
        <div className="mb-8 w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center">
           <Clock className="w-10 h-10 text-[#0b57d0]" strokeWidth={2} />
        </div>

        <h1 className="text-4xl sm:text-5xl font-normal tracking-tight mb-6 text-gray-900">
          Active Sessions <br />
          <span className="text-gray-500 text-3xl">
            Coming soon
          </span>
        </h1>

        <p className="text-gray-600 text-lg sm:text-xl leading-relaxed mb-12 max-w-2xl font-normal">
          We're building advanced session insights and security management tools. Soon you'll be able to monitor and manage all your active devices from here.
        </p>

        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0b57d0] text-white font-medium rounded-full shadow-sm hover:bg-[#0842a0] hover:shadow-md transition-all duration-200 text-base"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Dashboard
        </button>
      </main>
    </div>
  );
}
