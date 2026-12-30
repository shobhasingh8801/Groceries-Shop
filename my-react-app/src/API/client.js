import axios from "axios";

export const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8080"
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
