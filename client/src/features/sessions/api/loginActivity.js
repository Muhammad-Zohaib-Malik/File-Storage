import { axiosWithCreds } from "@/api/axiosInstances";

export const LatestLoginActivity = async () => {
  const res = await axiosWithCreds.get("/latest-login") 
    return res.data;
};