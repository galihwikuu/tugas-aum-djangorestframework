import axios from "axios";

const api = axios.create({
  // Di browser gunakan path relatif "/api" yang di-proxy oleh Next.js
  // (lihat rewrites di next.config.mjs) agar tidak terblokir CORS.
  // Di server (SSR) tetap pakai URL absolut ke backend.
  baseURL:
    typeof window !== "undefined" ? "/api" : process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;