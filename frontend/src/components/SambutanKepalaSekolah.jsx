import { getMediaUrl } from "@/services/akademikService";

export default function SambutanKepalaSekolah({ sekolah }) {
  if (!sekolah) return null;

  const {
    nama_kepala_sekolah,
    jabatan_kepala_sekolah,
    sambutan_kepala_sekolah,
    foto_kepala_sekolah,
  } = sekolah;

  const fotoUrl = getMediaUrl(foto_kepala_sekolah);

  const hasData =
    nama_kepala_sekolah ||
    jabatan_kepala_sekolah ||
    sambutan_kepala_sekolah ||
    foto_kepala_sekolah;

  if (!hasData) return null;

  return (
    <section className="sambutan-section">
      <div className="sambutan-container">
        <div className="sambutan-grid">
          {fotoUrl && (
            <div className="sambutan-foto-wrapper">
              <img
                src={fotoUrl}
                alt={`Foto ${nama_kepala_sekolah || "Kepala Sekolah"}`}
                className="sambutan-foto"
              />
            </div>
          )}
          <div className="sambutan-text">
            {nama_kepala_sekolah && (
              <h2 className="sambutan-nama">{nama_kepala_sekolah}</h2>
            )}
            {jabatan_kepala_sekolah && (
              <p className="sambutan-jabatan">{jabatan_kepala_sekolah}</p>
            )}
            {sambutan_kepala_sekolah && (
              <div className="sambutan-content">
                <p className="sambutan-teks">{sambutan_kepala_sekolah}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
