import axios from "axios";

export const API_URL = (
  import.meta.env.VITE_API_URL || "https://groceries-shop-1.onrender.com"
).replace(/\/+$/, "");

export const api = axios.create({
  baseURL: API_URL,
});

export const getImageUrl = (image) => {
  if (!image) return "";

  const imagePath = String(image)
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");

  return `${API_URL}/images/${imagePath}`;
};
