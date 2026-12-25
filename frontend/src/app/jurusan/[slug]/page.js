import { getJurusanDetail, getJurusan, getMediaUrl } from "@/services/akademikService";
import { notFound } from "next/navigation";
import Link from "next/link";

export async function generateStaticParams() {
  const jurusan = await getJurusan();
  if (!Array.isArray(jurusan)) return [];
  return jurusan.map((item) => ({
    slug: item.slug,
  }));
}

export default async function JurusanDetailPage({ params }) {
  const { slug } = await params;
  const [item, semuaJurusan] = await Promise.all([
    getJurusanDetail(slug),
    getJurusan(),
  ]);

  if (!item) {
    notFound();
  }

  const rekomendasi = (Array.isArray(semuaJurusan) ? semuaJurusan : [])
    .filter((j) => j.id !== item.id);

  return (
    <section className="article-section">
      <div className="container article-container">

        {/* BREADCRUMB */}
        <div className="article-breadcrumb">
          <Link href="/">Beranda</Link>
          <span>›</span>
          <Link href="/jurusan">Jurusan</Link>
          <span>›</span>
          <span className="article-breadcrumb-current">
            {item.nama}
          </span>
        </div>

        {/* HEADER JURUSAN */}
        <header className="article-hero">
          <div className="article-hero-info">
            <span className="article-hero-label">
              PROGRAM KEAHLIAN
            </span>

            <h1>{item.nama}</h1>

            <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "1rem", lineHeight: "1.6", marginTop: "12px" }}>
              {item.deskripsi ? item.deskripsi.substring(0, 150) + "..." : "Informasi detail mengenai kompetensi keahlian dan prospek karir lulusan."}
            </p>
          </div>

          {item.gambar && (
            <div className="article-hero-image-wrapper">
              <img
                src={getMediaUrl(item.gambar)}
                alt={item.nama}
                className="article-hero-image"
              />
            </div>
          )}
        </header>

        {/* ISI DAN SIDEBAR */}
        <div className="article-layout">

          {/* KONTEN UTAMA */}
          <article className="article-main">
            <div style={{ background: "#fff", padding: "2.5rem", borderRadius: "12px", boxShadow: "0 2px 15px rgba(0,0,0,0.05)" }}>
              
              <h2 style={{ fontSize: "1.75rem", marginBottom: "1.25rem", color: "#173d63" }}>Deskripsi Program Keahlian</h2>
              <p style={{ lineHeight: "1.9", color: "#555", marginBottom: "2rem", whiteSpace: "pre-line", fontSize: "15px" }}>
                {item.deskripsi || "Tidak ada deskripsi."}
              </p>

              {item.kompetensi && (
                <div style={{ marginBottom: "2rem", background: "#f8f9fa", padding: "1.75rem", borderRadius: "10px", borderLeft: "4px solid #087d75" }}>
                  <h3 style={{ fontSize: "1.25rem", color: "#087d75", marginBottom: "0.75rem" }}>Kompetensi Keahlian</h3>
                  <p style={{ lineHeight: "1.8", color: "#555", whiteSpace: "pre-line", margin: 0, fontSize: "15px" }}>
                    {item.kompetensi}
                  </p>
                </div>
              )}

              {item.peluang_kerja && (
                <div style={{ background: "#f8f9fa", padding: "1.75rem", borderRadius: "10px", borderLeft: "4px solid #1565c0" }}>
                  <h3 style={{ fontSize: "1.25rem", color: "#1565c0", marginBottom: "0.75rem" }}>Peluang Kerja / Prospek Karir</h3>
                  <p style={{ lineHeight: "1.8", color: "#555", whiteSpace: "pre-line", margin: 0, fontSize: "15px" }}>
                    {item.peluang_kerja}
                  </p>
                </div>
              )}
            </div>

            <div style={{ marginTop: "2rem" }}>
              <Link href="/jurusan" style={{ color: "#0d6efd", textDecoration: "none", fontWeight: "600" }}>
                ← Kembali ke Daftar Jurusan
              </Link>
            </div>
          </article>

          {/* SIDEBAR JURUSAN LAINNYA */}
          {rekomendasi.length > 0 && (
            <aside className="article-sidebar">
              <h3 className="article-related-title">
                PROGRAM KEAHLIAN LAINNYA
              </h3>

              <div className="article-related-list">
                {rekomendasi.map((jurusanItem) => (
                  <Link
                    href={`/jurusan/${jurusanItem.slug}`}
                    className="article-related-item"
                    key={jurusanItem.id}
                  >
                    <h4>{jurusanItem.nama}</h4>
                    <span style={{ fontSize: "12px", color: "#666" }}>
                      {jurusanItem.deskripsi ? jurusanItem.deskripsi.substring(0, 60) + "..." : "Lihat detail jurusan"}
                    </span>
                  </Link>
                ))}
              </div>
            </aside>
          )}

        </div>
      </div>
    </section>
  );
}
