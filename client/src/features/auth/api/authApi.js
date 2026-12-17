import { axiosWithCreds, axiosWithoutCreds } from "@/api/axiosInstances";

export const sendOtp = async (email) => {
  const { data } = await axiosWithoutCreds.post("/user/send-otp", { email });
  return data;
};

export const verifyOtp = async (email, otp) => {
  const { data } = await axiosWithoutCreds.post("/user/verify-otp", {
    email,
    otp,
  });
  return data;
};

export const loginWithGoogle = async (code) => {
  const { data } = await axiosWithCreds.post("/user/google", { code });
  return data;
};
