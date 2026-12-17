import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useGoogleLogin } from "@react-oauth/google";
import { loginWithGoogle } from "@/features/auth/api/authApi";
import { loginUser } from "@/features/user/api/userApi";
import { verifyTotpLogin } from "@/features/auth/api/totpApi";
import { useAuth } from "@/features/auth/state/AuthContext";

const BASE_URL = import.meta.env.VITE_SERVER_URL;

export function useLogin() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [mfaStep, setMfaStep] = useState(false);
  const [mfaToken, setMfaToken] = useState("");
  const [totpCode, setTotpCode] = useState("");
  const [mfaLoading, setMfaLoading] = useState(false);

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
    if (serverError) setServerError("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setServerError("");
    try {
      const data = await loginUser(formData);
      if (data?.requires2fa) {
        setMfaToken(data.mfaToken);
        setMfaStep(true);
        setIsLoading(false);
        return;
      }
      if (data?.error) {
        const errorMessages = typeof data.error === "object" ? Object.values(data.error).flat().join(" ") : data.error;
        setServerError(errorMessages);
      } else {
        await loadUser();
        navigate("/directory");
      }
    } catch (err) {
      const errorData = err.response?.data?.errors || err.response?.data?.error;
      let errorMessage = err.response?.data?.message || "Something went wrong. Please try again.";
      if (errorData && typeof errorData === "object" && Object.keys(errorData).length > 0) {
        errorMessage = Object.values(errorData).flat().join(" ");
      }
      setServerError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMfaSubmit = async (e) => {
    e.preventDefault();
    if (!totpCode || totpCode.length !== 6) {
      toast.error("Please enter a valid 6-digit code");
      return;
    }
    setMfaLoading(true);
    try {
      await verifyTotpLogin(mfaToken, totpCode);
      await loadUser();
      navigate("/directory");
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.response?.data?.error || "Verification failed";
      toast.error(errorMessage);
      if (err.response?.status === 401) {
        setMfaStep(false);
        setMfaToken("");
        setTotpCode("");
      }
    } finally {
      setMfaLoading(false);
    }
  };

  const handleBackToLogin = () => {
    setMfaStep(false);
    setMfaToken("");
    setTotpCode("");
    setServerError("");
  };

  const loginWithGithub = () => {
    window.location.href = `${BASE_URL}/user/github`;
  };

  return {
    formData, showPassword, setShowPassword, isLoading, serverError,
    isCheckingAuth, mfaStep, totpCode, setTotpCode, mfaLoading,
    handleChange, handleSubmit, handleMfaSubmit, handleBackToLogin,
    googleLogin, loginWithGithub
  };
}
