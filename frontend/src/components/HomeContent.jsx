'use client';

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getMediaUrl } from "@/services/akademikService";
import HeroCarousel from "@/components/HeroCarousel";
import SambutanKepalaSekolah from "@/components/SambutanKepalaSekolah";

function formatTanggal(tanggal) {
  if (!tanggal) return "Tanggal belum tersedia";

  return new Date(tanggal).toLocaleDateString("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function NewsImage({ item, className = "" }) {
  return item.gambar ? (
    <img
      src={getMediaUrl(item.gambar)}
      alt={item.judul}
      className={className}
    />
  ) : (
    <div className={`${className} news-placeholder`}>
      Berita Sekolah
    </div>
  );
}

export default function HomeContent({ sekolah, beritaTampil, beritaUtama, beritaSamping, jurusanTampil }) {
  const fasilitasGridRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const dragRef = useRef({ isDragging: false, startX: 0, scrollLeft: 0 });
  const autoSlideRef = useRef(null);
  const slideDirRef = useRef(1);
  const animRef = useRef(null);

  const slideCard = (dir) => {
  const grid = fasilitasGridRef.current;
  if (!grid) return;
  const card = grid.querySelector(".fasilitas-card");
  if (!card) return;

  cancelAnimationFrame(animRef.current);
  grid.style.scrollBehavior = "auto";
  grid.style.scrollSnapType = "none";

  const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
  const start = grid.scrollLeft;
  const maxScroll = grid.scrollWidth - grid.clientWidth;
  const target = Math.max(0, Math.min(maxScroll, start + dir * (card.offsetWidth + gap)));
  const duration = 700;
  let startTime = null;

  const animate = (time) => {
    if (startTime === null) startTime = time;
    const t = Math.min((time - startTime) / duration, 1);
    const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    grid.scrollLeft = start + (target - start) * ease;

    if (t < 1) {
      animRef.current = requestAnimationFrame(animate);
    } else {
      animRef.current = null;
    }
  };

  animRef.current = requestAnimationFrame(animate);
};

  useEffect(() => {
    const updateScrollButtons = () => {
      if (!fasilitasGridRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = fasilitasGridRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 1);
    };

    const grid = fasilitasGridRef.current;
    if (grid) {
      grid.addEventListener("scroll", updateScrollButtons);
      updateScrollButtons();
    }

    const onMouseDown = (e) => {
      if (!grid) return;
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
      dragRef.current.isDragging = true;
      dragRef.current.startX = e.pageX - grid.offsetLeft;
      dragRef.current.scrollLeft = grid.scrollLeft;
      grid.style.cursor = "grabbing";
      e.preventDefault();
    };

    const onMouseMove = (e) => {
      if (!dragRef.current.isDragging || !grid) return;
      const x = e.pageX - grid.offsetLeft;
      const walk = (x - dragRef.current.startX) * 1.5;
      grid.scrollLeft = dragRef.current.scrollLeft - walk;
      updateScrollButtons();
    };

    const onMouseUp = () => {
      dragRef.current.isDragging = false;
      if (grid) grid.style.cursor = "grab";
    };

    const onMouseLeave = () => {
      dragRef.current.isDragging = false;
      if (grid) grid.style.cursor = "grab";
    };

    if (grid) {
      grid.addEventListener("mousedown", onMouseDown);
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
      grid.addEventListener("mouseleave", onMouseLeave);
    }

    const onTouchStart = () => {
      dragRef.current.isDragging = true;
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    };

    const onTouchEnd = () => {
      dragRef.current.isDragging = false;
    };

    if (grid) {
      grid.addEventListener("touchstart", onTouchStart, { passive: true });
      grid.addEventListener("touchend", onTouchEnd);
      grid.addEventListener("touchcancel", onTouchEnd);
    }

    const speed = 60; // px per detik
    let position = grid ? grid.scrollLeft : 0;
    let lastTime = null;

    const step = (time) => {
      const delta = lastTime === null ? 0 : Math.min(time - lastTime, 50);
      lastTime = time;

      if (grid && !dragRef.current.isDragging && !animRef.current) {
        grid.style.scrollBehavior = "auto";
        grid.style.scrollSnapType = "none";

        // sinkronkan lagi setelah digeser manual atau lewat tombol
        if (Math.abs(grid.scrollLeft - position) > 2) position = grid.scrollLeft;

        const maxScroll = grid.scrollWidth - grid.clientWidth;
        position += slideDirRef.current * speed * (delta / 1000);

        if (position >= maxScroll) {
          position = maxScroll;
          slideDirRef.current = -1;
        } else if (position <= 0) {
          position = 0;
          slideDirRef.current = 1;
        }

        grid.scrollLeft = position;
      }

      autoSlideRef.current = requestAnimationFrame(step);
    };

    autoSlideRef.current = requestAnimationFrame(step);

    return () => {
      if (grid) {
        grid.removeEventListener("scroll", updateScrollButtons);
        grid.removeEventListener("mousedown", onMouseDown);
        grid.removeEventListener("mouseleave", onMouseLeave);
        grid.removeEventListener("touchstart", onTouchStart);
        grid.removeEventListener("touchend", onTouchEnd);
        grid.removeEventListener("touchcancel", onTouchEnd);
      }
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      cancelAnimationFrame(autoSlideRef.current);
      cancelAnimationFrame(animRef.current);
    };
  }, [jurusanTampil.length]);

  const scrollLeft = () => slideCard(-1);
  const scrollRight = () => slideCard(1);
  const gambarHero = sekolah?.slides?.find((slide) => slide.image)?.image;

  return (
    <>
      <HeroCarousel
        slides={sekolah?.slides}
        nama={sekolah?.nama_sekolah}
        deskripsi={sekolah?.deskripsi}
      />

      <SambutanKepalaSekolah sekolah={sekolah} />

      {/* SECTION BERITA */}
      <section className="news-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">INFORMASI TERKINI</span>
              <h2>Berita Sekolah</h2>
              <p>Informasi dan kegiatan terbaru dari sekolah kami.</p>
            </div>
              <Link href="/berita" className="view-all">
              Lihat Semua Berita →
            </Link> 
          </div>

          {beritaTampil.length > 0 ? (
            <>
              <div className="news-featured-layout">
                {/* BERITA UTAMA */}
                {beritaUtama && (
                  <Link
                    href={`/berita/${beritaUtama.slug}`}
                    className="news-featured"
                  >
                    <NewsImage
                      item={beritaUtama}
                      className="news-featured-image"
                    />

                    <div className="news-featured-overlay">
                      <span className="news-featured-label">
                        Berita Terbaru
                      </span>

                      <div className="news-featured-info">
                        <h3>{beritaUtama.judul}</h3>
                        <p>{beritaUtama.ringkasan}</p>
                        <span className="news-featured-date">
                          ▦ {formatTanggal(beritaUtama.tanggal_publikasi)}
                        </span>
                      </div>
                    </div>
                  </Link>
                )}

                {/* ENAM BERITA DI SAMPING */}
                {beritaSamping.length > 0 && (
                  <div className="news-side-grid">
                    {beritaSamping.map((item) => (
                      <article className="news-side-item" key={item.id}>
                        <span className="news-date">
                          {formatTanggal(item.tanggal_publikasi)}
                        </span>

                        <Link href={`/berita/${item.slug}`}>
                          <h3>{item.judul}</h3>
                        </Link>

                        <p>{item.ringkasan}</p>
                      </article>
                    ))}
                  </div>
                )}
              </div>

            </>
          ) : (
            <p className="empty-news">
              Belum ada berita yang dipublikasikan.
            </p>
          )}
        </div>
      </section>

      {/* SECTION JURUSAN */}
      <section className="fasilitas-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">PROGRAM KEAHLIAN</span>
              <h2>Jurusan Pilihan</h2>
              <p>
                Pilihan program keahlian unggulan untuk mempersiapkan masa depan karier Anda.
              </p>
            </div>

            <Link href="/jurusan" className="view-all">
              Lihat Semua Jurusan →
            </Link>
          </div>

          {jurusanTampil.length > 0 ? (
            <>
              <div className="fasilitas-carousel-wrapper">
                <div
                  className="fasilitas-grid"
                  ref={fasilitasGridRef}
                >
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
                        <Link href={`/jurusan/${item.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                          <h3>{item.nama}</h3>
                        </Link>
                        {item.deskripsi && (
                          <p className="fasilitas-description">
                            {item.deskripsi}
                          </p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <p className="empty-news">
              Belum ada data jurusan yang tersedia.
            </p>
          )}
        </div>
      </section>

      {/* SECTION PENDAFTARAN */}
        <section
          className="pendaftaran-section"
          style={{
            backgroundImage: gambarHero
              ? `linear-gradient(135deg, rgba(8, 44, 107, 0.88), rgba(21, 101, 192, 0.65)), url("${getMediaUrl(gambarHero)}")`
              : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
        <div className="container">
          <div className="pendaftaran-content">
            <h2>Siap Kerja, Siap Kuliah, Siap Berkarya</h2>
            <p>
              Bergabunglah dengan SMK Muhammadiyah 6 Karanganyar. Kuasai
              keterampilan kejuruan lewat pembelajaran berbasis industri — dan
              lulus sebagai lulusan yang kompeten, mandiri, dan berakhlak mulia.
            </p>
            <Link href="/ppdb" className="btn-pendaftaran">
              Daftar PPDB Sekarang →
            </Link>
          </div>
        </div>
      </section>
    </>

    
  );
}
