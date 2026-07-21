import axios from "axios";

// json-server manzili. Deploy qilinganda .env orqali almashtiring:
// VITE_API_URL=https://your-mockapi.io
const baseURL = import.meta.env.VITE_API_URL || "http://localhost:3002";

const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

export default api;
