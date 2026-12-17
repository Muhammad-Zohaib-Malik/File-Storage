import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Loader2, AlertCircle } from "lucide-react";
import AuthLoader from "@/features/auth/components/AuthLoader";
import { useLogin } from "@/features/auth/hooks/useLogin";
import ServerWakeupModal from "@/components/ServerWakeupModal";

const Login = () => {
  const {
    formData, showPassword, setShowPassword, isLoading, serverError,
    isCheckingAuth, mfaStep, totpCode, setTotpCode, mfaLoading,
    handleChange, handleSubmit, handleMfaSubmit, handleBackToLogin,
    googleLogin, loginWithGithub
  } = useLogin();

  if (isCheckingAuth) return <AuthLoader />;

  return (
    <div className="min-h-screen bg-[#f8fafd] text-gray-900 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      <div className="absolute top-4 right-4 z-50">
        <ServerWakeupModal />
      </div>

      <div className="w-full max-w-[448px] bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-10 pt-12 pb-10">
          <div className="flex flex-col items-center mb-8 text-center">
            {/* Google Drive like logo */}
            <div className="flex items-center justify-center gap-2 mb-4">
              <svg width="48" height="48" viewBox="0 0 40 40">
                <path fill="#FFC107" d="M12.5 35L2 17h10.5l10.5 18z"/>
                <path fill="#1976D2" d="M27.5 35H6.5l10.5-18h21z"/>
                <path fill="#4CAF50" d="M27.5 35L38 17H17l10.5 18z"/>
              </svg>
              <span className="text-2xl font-medium text-gray-700 tracking-tight">StoreMyFiles</span>
            </div>
            <h1 className="text-2xl font-normal text-gray-900">
              {mfaStep ? "2-Step Verification" : "Sign in"}
            </h1>
            <p className="text-base text-gray-700 mt-2">
              {mfaStep ? "Enter the 6-digit code from your authenticator app" : "Use your Drive Account"}
            </p>
          </div>

          {serverError && (
            <div className="mb-6 p-4 bg-red-50 text-red-700 text-sm rounded-xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{serverError}</span>
            </div>
          )}

          {mfaStep ? (
            <form className="space-y-6" onSubmit={handleMfaSubmit}>
              <div>
                <input
                  id="totp-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  autoFocus
                  value={totpCode}
                  onChange={(e) =>
                    setTotpCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder="000 000"
                  maxLength={6}
                  className="block w-full px-4 py-4 bg-white border border-gray-300 rounded-lg text-gray-900 text-center text-2xl tracking-[0.2em] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0b57d0] focus:border-[#0b57d0] transition-all"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <button
                  type="submit"
                  disabled={mfaLoading || totpCode.length !== 6}
                  className={`w-full flex justify-center items-center gap-2 py-2.5 px-4 bg-[#0b57d0] text-white text-sm font-medium rounded-full hover:bg-[#0842a0] hover:shadow-sm transition-all duration-150 ${
                    mfaLoading || totpCode.length !== 6
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                >
                  {mfaLoading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    "Next"
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleBackToLogin}
                  className="w-full py-2.5 px-4 bg-white text-[#0b57d0] text-sm font-medium rounded-full hover:bg-blue-50 transition-all"
                >
                  Back to login
                </button>
              </div>
            </form>
          ) : (
            <>
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="Email or phone"
                    value={formData.email}
                    onChange={handleChange}
                    className="block w-full px-4 py-3.5 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 text-base focus:outline-none focus:ring-2 focus:ring-[#0b57d0] focus:border-[#0b57d0] transition-all"
                  />
                </div>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    className="block w-full px-4 py-3.5 pr-12 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 text-base focus:outline-none focus:ring-2 focus:ring-[#0b57d0] focus:border-[#0b57d0] transition-all"
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-gray-700 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <FaEyeSlash className="h-5 w-5" />
                    ) : (
                      <FaEye className="h-5 w-5" />
                    )}
                  </button>
                </div>

                <div className="pt-4 flex justify-between items-center">
                  <Link
                    to="/register"
                    className="text-sm font-medium text-[#0b57d0] hover:text-[#0842a0] hover:bg-blue-50 px-3 py-2 rounded-md transition-colors -ml-3"
                  >
                    Create account
                  </Link>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`flex justify-center items-center gap-2 py-2.5 px-6 bg-[#0b57d0] text-white text-sm font-medium rounded-full hover:bg-[#0842a0] hover:shadow-sm transition-all duration-150 ${
                      isLoading ? "opacity-70 cursor-not-allowed" : ""
                    }`}
                  >
                    {isLoading ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      "Next"
                    )}
                  </button>
                </div>
              </form>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => googleLogin()}
                    disabled={isLoading}
                    className="w-full inline-flex justify-center items-center gap-3 py-2.5 px-4 bg-white border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    Continue with Google
                  </button>

                  <button
                    type="button"
                    onClick={loginWithGithub}
                    disabled={isLoading}
                    className="w-full inline-flex justify-center items-center gap-3 py-2.5 px-4 bg-white border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M12 .297a12 12 0 00-3.794 23.394c.6.111.82-.26.82-.577v-2.234c-3.338.726-4.033-1.61-4.033-1.61-.546-1.387-1.333-1.758-1.333-1.758-1.089-.745.083-.73.083-.73 1.205.084 1.84 1.238 1.84 1.238 1.07 1.834 2.809 1.305 3.495.998.108-.776.418-1.305.76-1.605-2.665-.305-5.466-1.333-5.466-5.93 0-1.31.468-2.382 1.235-3.222-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 013.003-.403c1.019.005 2.046.138 3.003.404 2.29-1.553 3.296-1.23 3.296-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.912 1.235 3.222 0 4.61-2.803 5.624-5.475 5.921.43.37.815 1.102.815 2.222v3.293c0 .32.218.694.825.576A12.003 12.003 0 0012 .297z" />
                    </svg>
                    Continue with GitHub
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
