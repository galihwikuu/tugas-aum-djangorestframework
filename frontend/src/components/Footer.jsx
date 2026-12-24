
import Link from "next/link";
import { getProfilSekolah } from "@/services/sekolahService";
import { getMediaUrl } from "@/services/akademikService";

export default async function Footer() {
  const sekolah = await getProfilSekolah();

  return (
    <footer className="footer">
      <div className="container footer-content">

        {/* IDENTITAS SEKOLAH */}
        <div className="footer-about">
          {sekolah?.logo && (
            <img
              src={getMediaUrl(sekolah.logo)}
              alt="Logo Sekolah"
              className="footer-logo"
            />
          )}

          <h3>{sekolah?.nama_sekolah || "Website Sekolah"}</h3>
          
        <div className="footer-contact-item">
          <span className="footer-icon">
            <i className="bi bi-telephone-fill"></i>
          </span>
          <span>{sekolah?.nomor_telepon || "-"}</span>
        </div>

        <div className="footer-contact-item">
          <span className="footer-icon">
            <i className="bi bi-envelope-fill"></i>
          </span>
          <span>{sekolah?.email || "-"}</span>
        </div>
        </div>

        {/* NAVIGASI */}
        <div className="footer-navigation">
          <h4>Tautan Cepat</h4>
          <Link href="/">Beranda</Link>
          <Link href="/profil">Profil Sekolah</Link>
          <Link href="/berita">Berita</Link>
          <Link href="/fasilitas">Fasilitas</Link>
          <Link href="/ekstrakurikuler">Ekstrakurikuler</Link>
          <Link href="/kontak">Kontak</Link>
        </div>

        {/* ALAMAT */}
        <div className="footer-contact">
          <h4>Alamat & Lokasi</h4>
          <p className="footer-address">
            {sekolah?.alamat || "-"}
          </p>
          {sekolah?.alamat && (
            <div className="footer-map-container">
              <iframe
                title={`Lokasi ${sekolah?.nama_sekolah || "Sekolah"}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  sekolah.alamat
                )}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          )}
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <div className="container">
          <p>
            © {new Date().getFullYear()}{" "}
            {sekolah?.nama_sekolah || "Website Sekolah"}.
            Seluruh hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
