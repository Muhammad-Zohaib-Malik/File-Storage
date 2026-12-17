import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import AuthLoader from "@/features/auth/components/AuthLoader";
import { useRegister } from "@/features/auth/hooks/useRegister";
import ServerWakeupModal from "@/components/ServerWakeupModal";

const Register = () => {
  const {
    formData, step, showPassword, setShowPassword, serverError,
    isSuccess, otp, setOtp, otpSent, otpVerified, otpError,
    isSending, isVerifying, isSubmitting, countdown, isCheckingAuth,
    handleChange, handleSendOtp, handleVerifyOtp, handleSubmit,
    googleLogin, loginWithGithub
  } = useRegister();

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
              Create a Drive Account
            </h1>
            <p className="text-base text-gray-700 mt-2">
              Enter your details to continue
            </p>
          </div>

          {serverError && (
            <div className="mb-6 p-4 bg-red-50 text-red-700 text-sm rounded-xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{serverError}</span>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="First and last name"
                value={formData.name}
                onChange={handleChange}
                className="block w-full px-4 py-3.5 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 text-base focus:outline-none focus:ring-2 focus:ring-[#0b57d0] focus:border-[#0b57d0] transition-all"
              />
            </div>

            <div>
              <div className="flex gap-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={otpSent}
                  className="block flex-1 px-4 py-3.5 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 text-base focus:outline-none focus:ring-2 focus:ring-[#0b57d0] focus:border-[#0b57d0] transition-all disabled:bg-gray-50 disabled:text-gray-500"
                />
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={isSending || countdown > 0 || otpSent || !formData.email}
                  className={`px-4 py-3.5 text-sm font-medium rounded-lg shrink-0 transition-all duration-150 border ${
                    isSending || countdown > 0 || otpSent
                      ? "bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-white border-gray-300 text-[#0b57d0] hover:bg-blue-50 hover:border-blue-200"
                  }`}
                >
                  {isSending
                    ? "Sending..."
                    : countdown > 0
                      ? `Wait ${countdown}s`
                      : otpSent
                        ? "Sent!"
                        : "Send code"}
                </button>
              </div>
            </div>

            {otpSent && (
              <div>
                <div className="flex gap-2">
                  <input
                    id="otp"
                    type="text"
                    maxLength={4}
                    placeholder="Enter code"
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))
                    }
                    className="block flex-1 px-4 py-3.5 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 text-base focus:outline-none focus:ring-2 focus:ring-[#0b57d0] focus:border-[#0b57d0] transition-all tracking-[0.2em]"
                  />
                  <button
                    type="button"
                    onClick={handleVerifyOtp}
                    disabled={isVerifying || otpVerified || otp.length !== 4}
                    className={`px-4 py-3.5 text-sm font-medium rounded-lg shrink-0 transition-all duration-150 border ${
                      otpVerified
                        ? "bg-green-50 border-green-200 text-green-700"
                        : isVerifying || otp.length !== 4
                          ? "bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed"
                          : "bg-[#0b57d0] border-[#0b57d0] text-white hover:bg-[#0842a0]"
                    }`}
                  >
                    {isVerifying ? "Verifying..." : otpVerified ? "Verified" : "Verify"}
                  </button>
                </div>
                {otpError && (
                  <p className="mt-2 text-sm text-red-600">{otpError}</p>
                )}
              </div>
            )}

            {step >= 3 && otpVerified && (
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full px-4 py-3.5 pr-12 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 text-base focus:outline-none focus:ring-2 focus:ring-[#0b57d0] focus:border-[#0b57d0] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {showPassword ? <FaEyeSlash className="h-5 w-5" /> : <FaEye className="h-5 w-5" />}
                </button>
              </div>
            )}

            <div className="pt-4 flex justify-between items-center">
              <Link
                to="/login"
                className="text-sm font-medium text-[#0b57d0] hover:text-[#0842a0] hover:bg-blue-50 px-3 py-2 rounded-md transition-colors -ml-3"
              >
                Sign in instead
              </Link>
              
              {step >= 3 ? (
                <button
                  type="submit"
                  disabled={!otpVerified || isSuccess || isSubmitting}
                  className={`flex justify-center items-center gap-2 py-2.5 px-6 bg-[#0b57d0] text-white text-sm font-medium rounded-full hover:bg-[#0842a0] hover:shadow-sm transition-all duration-150 ${
                    !otpVerified || isSuccess || isSubmitting
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                >
                  {isSubmitting ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : isSuccess ? (
                    <span className="flex items-center gap-2">
                      <CheckCircle2 size={16} /> Created
                    </span>
                  ) : (
                    "Next"
                  )}
                </button>
              ) : null}
            </div>
          </form>

          {step < 3 && (
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => googleLogin()}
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
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Register;
