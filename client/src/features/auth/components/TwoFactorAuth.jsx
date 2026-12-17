import { useState } from "react";
import { toast } from "react-hot-toast";
import { setup2fa, verify2fa, reset2fa } from "@/features/auth/api/totpApi";
import {
  Shield,
  ShieldCheck,
  ShieldOff,
  Copy,
  CheckCircle,
  Loader2,
} from "lucide-react";

const TwoFactorAuth = ({ user, onUpdate }) => {
  const [step, setStep] = useState("idle"); // idle | loading | qr | verify | done
  const [qrData, setQrData] = useState(null);
  const [token, setToken] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [copied, setCopied] = useState(false);

  const isMfaEnabled = user?.isMfaEnabled;

  const handleSetup = async () => {
    setStep("loading");
    try {
      const data = await setup2fa();
      setQrData(data);
      setStep("qr");
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to setup 2FA");
      setStep("idle");
    }
  };

  const handleVerify = async () => {
    if (!token || token.length !== 6) {
      toast.error("Please enter a valid 6-digit code");
      return;
    }
    setVerifying(true);
    try {
      await verify2fa(token);
      toast.success("2FA enabled successfully!");
      setStep("done");
      setToken("");
      setQrData(null);
      if (onUpdate) onUpdate();
    } catch (err) {
      toast.error(err.response?.data?.error || "Invalid code. Try again.");
    } finally {
      setVerifying(false);
    }
  };

  const handleReset = () => {
    toast(
      (t) => (
        <div className="flex flex-col gap-3">
          <p className="font-medium text-gray-900 text-sm">
            Are you sure you want to disable 2FA?
          </p>
          <p className="text-xs text-gray-500">
            This will remove the extra security layer from your account.
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => {
                toast.dismiss(t.id);
                confirmReset();
              }}
              className="flex-1 px-3 py-1.5 bg-red-600 text-white text-xs font-medium rounded-full hover:bg-red-700 transition-colors"
            >
              Disable
            </button>
            <button
              onClick={() => toast.dismiss(t.id)}
              className="flex-1 px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-full hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ),
      { duration: 10000 },
    );
  };

  const confirmReset = async () => {
    setResetting(true);
    try {
      await reset2fa();
      toast.success("2FA has been disabled");
      setStep("idle");
      setQrData(null);
      setToken("");
      if (onUpdate) onUpdate();
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to disable 2FA");
    } finally {
      setResetting(false);
    }
  };

  const handleCopySecret = () => {
    if (qrData?.secret) {
      navigator.clipboard.writeText(qrData.secret);
      setCopied(true);
      toast.success("Secret copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCancel = () => {
    setStep("idle");
    setQrData(null);
    setToken("");
  };

  return (
    <div className="bg-white border border-gray-200 rounded-3xl shadow-sm p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
        <div className="p-2 bg-green-50 rounded-lg flex items-center justify-center shrink-0">
          <Shield size={20} className="text-green-600" strokeWidth={2} />
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-medium text-gray-900">
            Two-Step Verification
          </h2>
        </div>
        {isMfaEnabled && step !== "done" && (
          <span className="px-2.5 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs font-medium">
            On
          </span>
        )}
      </div>

      {/* Idle state — MFA not enabled */}
      {!isMfaEnabled && step === "idle" && (
        <div className="space-y-5">
          <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-white rounded-full border border-gray-200 shrink-0 mt-0.5">
                <ShieldOff size={20} className="text-gray-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 mb-1">
                  Verification is currently off
                </p>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Add an extra layer of security to your account. You'll need an
                  authenticator app like Google Authenticator or Authy to scan
                  the QR code.
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={handleSetup}
            className="py-2.5 px-5 bg-white text-[#0b57d0] border border-gray-300 hover:bg-blue-50 text-sm font-medium rounded-full transition-colors"
          >
            Turn on 2-Step Verification
          </button>
        </div>
      )}

      {/* Loading state */}
      {step === "loading" && (
        <div className="flex items-center justify-center py-12">
          <Loader2 size={32} className="text-green-600 animate-spin" />
        </div>
      )}

      {/* QR Code Display */}
      {step === "qr" && qrData && (
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-sm font-medium text-green-700">
            <span className="w-6 h-6 flex items-center justify-center bg-green-100 text-green-800 rounded-full text-xs">
              1
            </span>
            Scan QR Code
          </div>

          <div className="p-6 bg-white border border-gray-200 rounded-2xl flex items-center justify-center">
            <img src={qrData.qrCode} alt="2FA QR Code" className="w-48 h-48" />
          </div>

          <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
            <p className="text-xs font-medium text-gray-500 mb-2">
              Manual Entry Key
            </p>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-sm font-mono text-gray-800 bg-white px-3 py-2 border border-gray-200 rounded-lg break-all">
                {qrData.secret}
              </code>
              <button
                onClick={handleCopySecret}
                className="p-2.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors shrink-0"
                title="Copy secret"
              >
                {copied ? (
                  <CheckCircle size={16} className="text-green-600" />
                ) : (
                  <Copy size={16} className="text-gray-500" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-green-700 pt-2 border-t border-gray-100">
            <span className="w-6 h-6 flex items-center justify-center bg-green-100 text-green-800 rounded-full text-xs">
              2
            </span>
            Enter Verification Code
          </div>

          <div>
            <input
              type="text"
              value={token}
              onChange={(e) =>
                setToken(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="Enter 6-digit code"
              maxLength={6}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 text-center text-xl tracking-[0.3em] focus:outline-none focus:ring-2 focus:ring-[#0b57d0] focus:border-[#0b57d0] transition-all placeholder:text-sm placeholder:tracking-normal placeholder:font-sans"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleCancel}
              className="flex-1 py-2.5 px-4 bg-white text-gray-700 text-sm font-medium border border-gray-300 hover:bg-gray-50 rounded-full transition-all"
            >
              Cancel
            </button>
            <button
              onClick={handleVerify}
              disabled={verifying || token.length !== 6}
              className="flex-1 py-2.5 px-4 bg-green-600 text-white text-sm font-medium rounded-full hover:bg-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {verifying ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 size={16} className="animate-spin" /> Verifying
                </span>
              ) : (
                "Verify & Turn on"
              )}
            </button>
          </div>
        </div>
      )}

      {/* Success state */}
      {step === "done" && (
        <div className="space-y-4">
          <div className="p-6 bg-green-50 border border-green-100 rounded-2xl text-center">
            <ShieldCheck size={48} className="text-green-600 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-green-800 mb-1">
              Verification is turned on
            </h3>
            <p className="text-sm text-green-700/80">
              Your account is now protected with two-step verification.
            </p>
          </div>
        </div>
      )}

      {/* MFA already enabled — show disable option */}
      {isMfaEnabled && step === "idle" && (
        <div className="space-y-5">
          <div className="p-4 bg-green-50 border border-green-100 rounded-xl">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-white rounded-full border border-green-200 shrink-0 mt-0.5">
                <ShieldCheck size={20} className="text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 mb-1">
                  Verification is active on your account
                </p>
                <p className="text-sm text-gray-500 leading-relaxed">
                  You'll be asked for a verification code from your
                  authenticator app every time you sign in.
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={handleReset}
            disabled={resetting}
            className="py-2.5 px-5 bg-white text-red-600 border border-gray-300 hover:bg-red-50 text-sm font-medium rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {resetting ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 size={16} className="animate-spin" /> Turning off...
              </span>
            ) : (
              "Turn off"
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default TwoFactorAuth;
