import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useGoogleLogin } from "@react-oauth/google";
import { loginWithGoogle, sendOtp, verifyOtp } from "@/features/auth/api/authApi";
import { registerUser } from "@/features/user/api/userApi";
import { useAuth } from "@/features/auth/state/AuthContext";

const BASE_URL = import.meta.env.VITE_SERVER_URL;

export function useRegister() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpError, setOtpError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, loading, loadUser } = useAuth();

  useEffect(() => {
    const errorParam = searchParams.get("error");
    if (errorParam) {
      toast.error(errorParam);
      searchParams.delete("error");
      setSearchParams(searchParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    if (!loading) {
      if (user) {
        navigate("/directory", { replace: true });
      } else {
        setIsCheckingAuth(false);
      }
    }
  }, [loading, user, navigate]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const googleLogin = useGoogleLogin({
    onSuccess: async (res) => {
      try {
        await loginWithGoogle(res.code);
        await loadUser();
        navigate("/directory");
      } catch (err) {
        const errorMsg = err.response?.data?.message || err.response?.data?.error || "Google login failed";
        toast.error(errorMsg);
      }
    },
    flow: "auth-code",
    ux_mode: "popup",
    onError: (error) => {
      const errorMsg = error?.response?.data?.message || error?.response?.data?.error || "Google auth failed";
      toast.error(errorMsg);
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "email") {
      setServerError("");
      setOtpError("");
      setOtpSent(false);
      setOtpVerified(false);
      setCountdown(0);
      setStep(1);
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSendOtp = async () => {
    if (!formData.email) return setOtpError("Please enter your email first.");
    try {
      setIsSending(true);
      await sendOtp(formData.email);
      setOtpSent(true);
      setCountdown(60);
      setOtpError("");
      setStep(2);
    } catch (err) {
      setOtpError(err.response?.data?.message || err.response?.data?.error || "Failed to send OTP.");
    } finally {
      setIsSending(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp) return setOtpError("Please enter OTP.");
    try {
      setIsVerifying(true);
      await verifyOtp(formData.email, otp);
      setOtpVerified(true);
      setOtpError("");
      setStep(3);
    } catch (err) {
      setOtpError(err.response?.data?.message || err.response?.data?.error || "Invalid or expired OTP.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!otpVerified) return setOtpError("Please verify your email with OTP.");
    try {
      setIsSubmitting(true);
      const response = await registerUser({ ...formData, otp });
      if (response.error) {
        const errorMessages = typeof response.error === "object" ? Object.values(response.error).flat().join(" ") : response.error;
        setServerError(errorMessages);
      } else {
        await loadUser();
        setIsSuccess(true);
        setTimeout(() => navigate("/directory"), 2000);
      }
    } catch (err) {
      const errorData = err.response?.data?.errors || err.response?.data?.error;
      let errorMessage = err.response?.data?.message || "Something went wrong. Please try again.";
      if (errorData && typeof errorData === "object" && Object.keys(errorData).length > 0) {
        errorMessage = Object.values(errorData).flat().join(" ");
      }
      setServerError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const loginWithGithub = () => {
    window.location.href = `${BASE_URL}/user/github`;
  };

  return {
    formData, step, showPassword, setShowPassword, serverError,
    isSuccess, otp, setOtp, otpSent, otpVerified, otpError,
    isSending, isVerifying, isSubmitting, countdown, isCheckingAuth,
    handleChange, handleSendOtp, handleVerifyOtp, handleSubmit,
    googleLogin, loginWithGithub
  };
}
