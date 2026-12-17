import { axiosWithCreds } from "@/api/axiosInstances";

export const createSubscription = async (priceId) => {
  const { data } = await axiosWithCreds.post("/subscriptions", { priceId });
  return data?.data ?? data;
};

export const getCurrentSubscription = async () => {
  const { data } = await axiosWithCreds.get("/subscriptions");
  return data?.data ?? data;
};

export const getAllSubscriptions = async () => {
  const { data } = await axiosWithCreds.get("/subscriptions/all");
  return data?.data ?? data;
};

export const pauseSubscription = async () => {
  const { data } = await axiosWithCreds.post("/subscriptions/pause");
  return data?.data ?? data;
};

export const resumeSubscription = async () => {
  const { data } = await axiosWithCreds.post("/subscriptions/resume");
  return data?.data ?? data;
};

export const cancelSubscription = async () => {
  const { data } = await axiosWithCreds.post("/subscriptions/cancel");
  return data?.data ?? data;
};
