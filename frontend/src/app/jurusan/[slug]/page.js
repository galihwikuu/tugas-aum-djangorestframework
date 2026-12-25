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
  const item = await getJurusanDetail(slug);

  if (!item) {
    notFound();
  }

  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">PROGRAM KEAHLIAN</span>
          <h1>{item.nama}</h1>
          <p>Informasi detail mengenai kompetensi keahlian dan peluang kerja.</p>
        </div>
      </section>

      <section className="container" style={{ padding: "4rem 1rem", maxWidth: "900px" }}>
        <div style={{ marginBottom: "2rem" }}>
          <Link href="/jurusan" style={{ color: "#0d6efd", textDecoration: "none", fontWeight: "600" }}>
            ← Kembali ke Daftar Jurusan
          </Link>
        </div>

        {item.gambar && (
          <div style={{ marginBottom: "2.5rem", borderRadius: "12px", overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
            <img
              src={getMediaUrl(item.gambar)}
              alt={item.nama}
              style={{ width: "100%", maxHeight: "450px", objectFit: "cover", display: "block" }}
            />
          </div>
        )}

        <div style={{ background: "#fff", padding: "2.5rem", borderRadius: "12px", boxShadow: "0 2px 15px rgba(0,0,0,0.05)" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "1.5rem", color: "#1a1a1a" }}>{item.nama}</h2>
          
          <h3 style={{ fontSize: "1.25rem", color: "#333", marginTop: "1.5rem", marginBottom: "0.5rem" }}>Deskripsi Program</h3>
          <p style={{ lineHeight: "1.8", color: "#555", marginBottom: "1.5rem" }}>
            {item.deskripsi || "Tidak ada deskripsi."}
          </p>

          {item.kompetensi && (
            <>
              <h3 style={{ fontSize: "1.25rem", color: "#333", marginTop: "1.5rem", marginBottom: "0.5rem" }}>Kompetensi Keahlian</h3>
              <p style={{ lineHeight: "1.8", color: "#555", marginBottom: "1.5rem", background: "#f8f9fa", padding: "1rem", borderRadius: "8px" }}>
                {item.kompetensi}
              </p>
            </>
          )}

          {item.peluang_kerja && (
            <>
              <h3 style={{ fontSize: "1.25rem", color: "#333", marginTop: "1.5rem", marginBottom: "0.5rem" }}>Peluang Kerja / Prospek Karir</h3>
              <p style={{ lineHeight: "1.8", color: "#555", background: "#f8f9fa", padding: "1rem", borderRadius: "8px" }}>
                {item.peluang_kerja}
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
