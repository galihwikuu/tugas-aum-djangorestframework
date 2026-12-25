import { getJurusan } from "@/services/akademikService";
import JurusanPagination from "@/components/JurusanPagination";

export default async function JurusanPage() {
  const jurusanData = await getJurusan();
  const jurusan = Array.isArray(jurusanData) ? jurusanData : [];

  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">PROGRAM KEAHLIAN</span>
          <h1>Jurusan & Kompetensi</h1>
          <p>
            Pilihan program keahlian unggulan untuk mempersiapkan peserta didik
            menjadi profesional siap kerja dan berwirausaha.
          </p>
        </div>
      </section>

      <section className="extracurricular-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">DAFTAR JURUSAN</span>
              <h2>Semua Program Keahlian</h2>
              <p>
                Pilih jurusan yang sesuai dengan minat dan bakat masa depan Anda.
              </p>
            </div>
          </div>

          {jurusan.length > 0 ? (
            <JurusanPagination jurusan={jurusan} />
          ) : (
            <p className="empty-news">
              Belum ada data jurusan yang tersedia.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
