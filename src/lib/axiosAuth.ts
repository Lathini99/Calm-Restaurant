import axios, { AxiosInstance } from "axios";
import { setGlobalLoading } from "../utils/loaderUtils";
import { toast } from 'sonner';

const baseURL =
  import.meta.env.VITE_APP_NODE_ENV === "production"
    ? "/api/v1"
    : import.meta.env.VITE_APP_API_ENDPOINT;

const axiosInstance: AxiosInstance = axios.create({
  baseURL: baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// // Add a request interceptor
// axiosInstance.interceptors.request.use(
//   (config) => {
//     setGlobalLoading(true);
//     const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
//     if (userInfo && userInfo.data && userInfo.data.token) {
//       config.headers.Authorization = `Bearer ${userInfo.data.token}`;
//     }
//     return config;
//   },
//   (error) => {
//     setGlobalLoading(false);
//     return Promise.reject(error);
//   }
// );

// // Add a response interceptor
// axiosInstance.interceptors.response.use(
//   (response) => {
//     setGlobalLoading(false);
//     return response;
//   },
//   (error) => {
//     setGlobalLoading(false);
//     if (error.response && error.response.status === 401) {
//       window.location.href = "/login";
//     }
//     return Promise.reject(error);
//   }
// );

// Add a request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    setGlobalLoading(true);
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
    if (userInfo && userInfo.data && userInfo.data.token) {
      config.headers.Authorization = `Bearer ${userInfo.data.token}`;
    }
    return config;
  },
  (error) => {
    setGlobalLoading(false);
    return Promise.reject(error);
  }
);

// Add a response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    setGlobalLoading(false);
    if (response.config.method !== 'get') {
      if (response.data.code === 200 || response.data.code === 201) {
        toast.success(response.data.message);
      }
    }
    return response;
  },
  (error) => {
    setGlobalLoading(false);
    if (
      error.response &&
      (error.response.data.code === 400 || error.response.data.code === 500)
    ) {
      toast.error(error.response.data.message);
    }
    if (error.response && error.response.status === 401) {
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
