import api from "@/lib/api";

export async function getBerita(search = "") {
  const keyword = (search ?? "").trim();

  // Error sengaja diteruskan ke pemanggil (handleSearch di BeritaList
  // menampilkan pesan gagal; pemanggil server-side memakai .catch(() => []))
  // agar kegagalan jaringan tidak terlihat seperti "tidak ditemukan".
  const response = await api.get("/berita/", {
    params: keyword ? { search: keyword } : {},
  });

  return response.data;
}

export async function getBeritaDetail(slug) {
  try {
    const response = await api.get(`/berita/${slug}/`);
    return response.data;
  } catch (error) {
    console.warn(
      "Backend tidak tersedia, menggunakan data default:",
      error.message
    );
    return null;
  }
}
