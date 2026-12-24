
import { getEkstrakurikuler } from "@/services/akademikService";
import EkstrakurikulerPagination from "@/components/EkstrakurikulerPagination";

export default async function EkstrakurikulerPage() {
  const ekstrakurikuler = await getEkstrakurikuler();

  return (
    <>
      <section className="profile-hero">
        <div className="container">
          <span className="profile-label">PENGEMBANGAN POTENSI SISWA</span>
          <h1>Ekstrakurikuler</h1>
          <p>
            Berbagai kegiatan untuk mengembangkan bakat, minat,
            kreativitas, dan karakter peserta didik.
          </p>
        </div>
      </section>

      <section className="extracurricular-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">KEGIATAN SEKOLAH</span>
              <h2>Daftar Ekstrakurikuler</h2>
              <p>
                Temukan kegiatan yang dapat mendukung potensi dan
                kemampuan siswa.
              </p>
            </div>
          </div>

          {ekstrakurikuler.length > 0 ? (
            <EkstrakurikulerPagination ekstrakurikuler={ekstrakurikuler} />
          ) : (
            <p className="empty-news">
              Belum ada kegiatan ekstrakurikuler yang tersedia.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
