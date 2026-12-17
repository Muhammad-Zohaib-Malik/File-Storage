import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { PLAN_CATALOG, PlanCard } from "@/features/plans/pages/Plans";
import { useAuth } from "@/features/auth/state/AuthContext";
import ServerWakeupModal from "@/components/ServerWakeupModal";

import {
  Shield,
  Zap,
  ArrowRight,
  Lock,
  HardDrive,
  Settings,
  Cloud
} from "lucide-react";

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get("payment_success") === "true") {
      toast.success("Payment completed successfully!");
      searchParams.delete("payment_success");
      setSearchParams(searchParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-hidden font-sans">
      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-4 sm:px-10 max-w-[1400px] mx-auto border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center shrink-0">
            {/* Google Drive like logo */}
            <svg width="40" height="40" viewBox="0 0 40 40">
              <path fill="#FFC107" d="M12.5 35L2 17h10.5l10.5 18z"/>
              <path fill="#1976D2" d="M27.5 35H6.5l10.5-18h21z"/>
              <path fill="#4CAF50" d="M27.5 35L38 17H17l10.5 18z"/>
            </svg>
          </div>
            <span className="text-2xl font-medium tracking-tight text-gray-800">
              StoreMyFiles
            </span>
        </div>
        <div className="flex items-center gap-4">
          <ServerWakeupModal />
          {!user ? (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-[#0b57d0] hover:bg-blue-50 transition-colors px-5 py-2.5 rounded-full"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="text-sm font-medium bg-[#0b57d0] text-white px-6 py-2.5 rounded-full shadow-sm hover:bg-[#0842a0] hover:shadow-md transition-all duration-150"
              >
                Get started
              </Link>
            </>
          ) : (
            <Link
              to="/directory"
              className="text-sm font-medium bg-[#0b57d0] text-white px-6 py-2.5 rounded-full shadow-sm hover:bg-[#0842a0] hover:shadow-md transition-all duration-150"
            >
              Go to Drive
            </Link>
          )}
        </div>
      </nav>

      {/* Hero */}
      <main className="relative z-10 px-6 sm:px-10 pt-20 sm:pt-32 pb-24 max-w-[1200px] mx-auto text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <h1 className="text-5xl sm:text-[64px] font-normal tracking-tight leading-[1.1] mb-8 text-gray-900">
            Easy and secure access to your content
          </h1>

          <p className="text-gray-500 text-xl sm:text-2xl leading-relaxed mb-12 max-w-3xl font-normal">
            Store, share, and collaborate on files and folders from any mobile device, tablet, or computer
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Link
              to="/directory"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#0b57d0] text-white font-medium rounded-full shadow-md hover:bg-[#0842a0] hover:shadow-lg transition-all duration-200 text-base"
            >
              Go to Drive
            </Link>
            {!user && (
              <Link
                to="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-[#0b57d0] font-medium border border-gray-300 rounded-full hover:bg-gray-50 hover:text-blue-700 transition-all duration-200 text-base"
              >
                Try Drive for work
              </Link>
            )}
          </div>
        </div>

        {/* Feature cards */}
        <div className="mt-32 pt-16 border-t border-gray-100">
          <h2 className="text-3xl font-normal text-gray-900 mb-16">Experience the best of cloud storage</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {[
              {
                icon: Shield,
                label: "Enterprise-grade security",
                desc: "Secure access with robust authentication and encrypted storage. Your data is protected by industry-leading security standards.",
              },
              {
                icon: Cloud,
                label: "Intelligent file management",
                desc: "Upload any file type with drag-and-drop ease. Organize with list views, powerful search, and instant access to your documents.",
              },
              {
                icon: Lock,
                label: "Advanced sharing controls",
                desc: "Share securely with granular permissions. Control who views or edits your files with role-based access.",
              },
              {
                icon: Settings,
                label: "Comprehensive admin tools",
                desc: "Manage users, monitor storage usage, and control system-wide settings from a powerful, centralized dashboard.",
              },
              {
                icon: Zap,
                label: "Lightning fast performance",
                desc: "Experience zero latency with optimized content delivery, ensuring your files are always available when you need them.",
              },
              {
                icon: HardDrive,
                label: "Access anywhere",
                desc: "Your files are synced across all your devices, allowing you to pick up exactly where you left off, no matter where you are.",
              }
            ].map(({ icon: Icon, label, desc }, i) => (
              <div
                key={label}
                className="flex flex-col gap-4 p-6 bg-white rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow duration-200"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-[#0b57d0]" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    {label}
                  </h3>
                  <p className="text-base text-gray-600 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Section */}
        <div className="mt-32 pt-24 border-t border-gray-100">
          <div className="max-w-3xl mx-auto mb-16 text-center">
            <h2 className="text-4xl sm:text-5xl font-normal tracking-tight mb-6 text-gray-900">
              Find the right plan for you
            </h2>
            <p className="text-gray-600 text-lg sm:text-xl font-normal max-w-2xl mx-auto leading-relaxed">
              Every account starts with 15 GB of free storage. Upgrade for more space and premium features.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch text-left max-w-5xl mx-auto">
            {PLAN_CATALOG.monthly.map((plan, index) => (
              <PlanCard
                key={`home-monthly-${plan.name}-${index}`}
                plan={plan}
                onSelect={() => navigate("/plans")}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/plans"
              className="inline-flex items-center gap-3 px-6 py-3 text-[#0b57d0] font-medium hover:bg-blue-50 rounded-full transition-all duration-150 text-base"
            >
              View all plans & billing options <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 sm:px-10 max-w-[1400px] mx-auto border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white text-gray-600 text-sm">
        <span>
          © 2026 Drive Clone
        </span>
        <div className="flex items-center gap-6">
          {!user ? (
            <>
              <Link to="/login" className="hover:text-gray-900 transition-colors">Sign in</Link>
              <Link to="/register" className="hover:text-gray-900 transition-colors">Create account</Link>
            </>
          ) : (
            <Link to="/directory" className="text-[#0b57d0] hover:text-[#0842a0] font-medium transition-colors">
              Go to Drive
            </Link>
          )}
        </div>
      </footer>
    </div>
  );
};

export default Home;
