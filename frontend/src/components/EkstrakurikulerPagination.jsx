"use client";

import { useState } from "react";
import Link from "next/link";
import { getMediaUrl } from "@/services/akademikService";

const ITEMS_PER_PAGE = 9;

export default function EkstrakurikulerPagination({ ekstrakurikuler }) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(ekstrakurikuler.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const ekstrakurikulerTampil = ekstrakurikuler.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  function changePage(page) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <div className="extracurricular-grid">
        {ekstrakurikulerTampil.map((item) => (
          <article className="extracurricular-card" key={item.id}>
            {item.gambar ? (
              <img
                src={getMediaUrl(item.gambar)}
                alt={item.nama}
                className="extracurricular-image"
              />
            ) : (
              <div className="extracurricular-placeholder">
                Kegiatan Sekolah
              </div>
            )}

            <div className="extracurricular-body">
              <h3>{item.nama}</h3>
              <p>
                {item.deskripsi ||
                  "Deskripsi kegiatan belum tersedia."}
              </p>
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
        {Math.min(startIndex + ITEMS_PER_PAGE, ekstrakurikuler.length)} dari{" "}
        {ekstrakurikuler.length} kegiatan ekstrakurikuler
      </p>
    </>
  );
}
