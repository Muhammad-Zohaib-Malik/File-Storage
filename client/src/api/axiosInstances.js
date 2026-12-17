import axios from "axios";

const BASE_URL = import.meta.env.VITE_SERVER_URL;

export const axiosWithCreds = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

// Intercept responses to unwrap the global ApiResponse format
axiosWithCreds.interceptors.response.use(
  (response) => {
    if (response.data && typeof response.data === 'object' && 'statusCode' in response.data && 'success' in response.data) {
      return { ...response, data: response.data.data };
    }
    return response;
  },
  (error) => Promise.reject(error)
);

export const axiosWithoutCreds = axios.create({
  baseURL: BASE_URL,
});

axiosWithoutCreds.interceptors.response.use(
  (response) => {
    if (response.data && typeof response.data === 'object' && 'statusCode' in response.data && 'success' in response.data) {
      return { ...response, data: response.data.data };
    }
    return response;
  },
  (error) => Promise.reject(error)
);
