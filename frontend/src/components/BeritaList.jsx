"use client";

import { useState } from "react";
import Link from "next/link";
import { getBerita } from "@/services/beritaService";
import { getMediaUrl } from "@/services/akademikService";

const ITEMS_PER_PAGE = 10;

export default function BeritaList({ beritaAwal }) {
  const [berita, setBerita] = useState(beritaAwal || []);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchError, setSearchError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Fungsi pencarian berita
  async function handleSearch(event) {
    event.preventDefault();
    setLoading(true);
    setSearchError(false);
    setCurrentPage(1);

    try {
      const hasil = await getBerita(keyword);
      setBerita(Array.isArray(hasil) ? hasil : []);
    } catch (error) {
      console.error("Gagal mencari berita:", error);
      setSearchError(true);
      setBerita([]);
    } finally {
      setLoading(false);
    }
  }

  const totalPages = Math.ceil(berita.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const beritaTampil = berita.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  function changePage(page) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Format tanggal
  function formatTanggal(tanggal) {
    if (!tanggal) return "Tanggal belum tersedia";

    return new Date(tanggal).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  return (
    <div className="news-list-container">

      {/* HEADER (scroll biasa) */}
      <div className="section-heading">
        <div>
          <span className="section-label">KABAR SEKOLAH</span>
          <h2>Semua Berita</h2>
          <p>
            Temukan informasi terbaru seputar kegiatan sekolah.
          </p>
        </div>
      </div>

      {/* PENCARIAN STICKY */}
      <form className="news-search sticky-search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Cari judul berita..."
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Mencari..." : "Cari"}
        </button>
      </form>

      {/* DAFTAR CARD BERITA */}
      {beritaTampil.length > 0 ? (
        <>
          <div className="news-list">
            {beritaTampil.map((item) => (
              <Link
                key={item.id}
                href={`/berita/${item.slug}`}
                passHref
                className="news-list-card-link"
              >
                <article className="news-list-card">

                  {/* GAMBAR BERITA */}
                  <div className="news-list-image-wrapper">
                    {item.gambar ? (
                      <img
                        src={getMediaUrl(item.gambar)}
                        alt={item.judul}
                        className="news-list-image"
                      />
                    ) : (
                      <div className="news-list-placeholder">
                        Berita Sekolah
                      </div>
                    )}
                  </div>

                  {/* INFORMASI BERITA */}
                  <div className="news-list-body">
                    <span className="news-list-date">
                      {formatTanggal(item.tanggal_publikasi)}
                    </span>

                    <h3>{item.judul}</h3>

                    <p>
                      {item.ringkasan ||
                        "Baca berita selengkapnya untuk mengetahui informasi lebih lanjut."}
                    </p>
                  </div>

                </article>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination-container">
              <button
                className="pagination-button"
                onClick={() => changePage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Sebelumnya
              </button>

              <div className="pagination-numbers">
                {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                  (page) => (
                    <button
                      key={page}
                      className={`pagination-number ${
                        currentPage === page ? "active" : ""
                      }`}
                      onClick={() => changePage(page)}
                      aria-current={currentPage === page ? "page" : undefined}
                    >
                      {page}
                    </button>
                  )
                )}
              </div>

              <button
                className="pagination-button"
                onClick={() => changePage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Selanjutnya
              </button>
            </div>
          )}

          <p className="pagination-info">
            Menampilkan {startIndex + 1}–
            {Math.min(startIndex + ITEMS_PER_PAGE, berita.length)} dari{" "}
            {berita.length} berita
          </p>
        </>
      ) : (
        <p className="empty-news">
          {loading
            ? "Sedang mencari berita..."
            : searchError
              ? "Pencarian gagal. Periksa koneksi ke server lalu coba lagi."
              : "Berita tidak ditemukan."}
        </p>
      )}

    </div>
  );
}
