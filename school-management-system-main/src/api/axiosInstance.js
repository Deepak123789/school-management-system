import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://localhost:64750/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach Access Token automatically
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
