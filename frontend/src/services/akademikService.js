
import api from "@/lib/api";

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api$/, "") || "";

export function getMediaUrl(path) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${API_BASE}${path}`;
}

export async function getEkstrakurikuler() {
  try {
    const response = await api.get("/akademik/ekstrakurikuler/");
    return response.data;
  } catch (error) {
    console.warn(
      "Backend tidak tersedia, menggunakan data default:",
      error.message
    );
    return [];
  }
}

export async function getGuru() {
  try {
    const response = await api.get("/akademik/guru/");
    return response.data;
  } catch (error) {
    console.warn(
      "Backend tidak tersedia, menggunakan data default:",
      error.message
    );
    return [];
  }
}

export async function getJurusan() {
  try {
    const response = await api.get("/akademik/jurusan/");
    return response.data;
  } catch (error) {
    console.warn(
      "Backend tidak tersedia, menggunakan data default:",
      error.message
    );
    return [];
  }
}

export async function getJurusanDetail(slug) {
  try {
    const response = await api.get(`/akademik/jurusan/${slug}/`);
    return response.data;
  } catch (error) {
    console.warn(
      "Backend tidak tersedia, menggunakan data default:",
      error.message
    );
    return null;
  }
}
