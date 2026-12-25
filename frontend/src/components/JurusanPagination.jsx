"use client";

import { useState } from "react";
import Link from "next/link";
import { getMediaUrl } from "@/services/akademikService";

const ITEMS_PER_PAGE = 6;

export default function JurusanPagination({ jurusan }) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(jurusan.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const jurusanTampil = jurusan.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  function changePage(page) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <div className="fasilitas-grid">
        {jurusanTampil.map((item) => (
          <article className="fasilitas-card" key={item.id}>
            {item.gambar ? (
              <Link href={`/jurusan/${item.slug}`}>
                <img
                  src={getMediaUrl(item.gambar)}
                  alt={item.nama}
                  className="fasilitas-image"
                />
              </Link>
            ) : (
              <div className="fasilitas-placeholder">
                Program Keahlian
              </div>
            )}

            <div className="fasilitas-body">
              <Link href={`/jurusan/${item.slug}`}>
                <h3>{item.nama}</h3>
              </Link>

              {item.deskripsi && (
                <p className="fasilitas-description">
                  {item.deskripsi}
                </p>
              )}

              {item.kompetensi && (
                <p style={{ fontSize: "0.85rem", color: "#666", marginTop: "8px" }}>
                  <strong>Kompetensi:</strong> {item.kompetensi}
                </p>
              )}
            </div>
          </article>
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
        {Math.min(startIndex + ITEMS_PER_PAGE, jurusan.length)} dari{" "}
        {jurusan.length} jurusan
      </p>
    </>
  );
}
