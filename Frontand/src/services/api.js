import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");


export const getImageUrl = (image) => {
  if (!image) return "";

  // Existing external image URLs
  if (/^https?:\/\//i.test(image)) {
    try {
      const url = new URL(image);

      if (
        url.hostname === "localhost" ||
        url.hostname === "127.0.0.1"
      ) {
        return `${API_ORIGIN}${url.pathname}${url.search}`;
      }

      return image;
    } catch {
      return image;
    }
  }

  return `${API_ORIGIN}${image.startsWith("/") ? image : `/${image}`}`;
};


const api = axios.create({
  baseURL: API_BASE_URL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});



export default api;
