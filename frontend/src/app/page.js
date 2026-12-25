import { getProfilSekolah } from "@/services/sekolahService";
import { getBerita } from "@/services/beritaService";
import { getJurusan } from "@/services/akademikService";
import HomeContent from "@/components/HomeContent";

export default async function Home() {
  const [sekolah, beritaData, jurusanData] = await Promise.all([
    getProfilSekolah().catch(() => null),
    getBerita().catch(() => []),
    getJurusan().catch(() => []),
  ]);

  const berita = Array.isArray(beritaData) ? beritaData : [];
  const jurusan = Array.isArray(jurusanData) ? jurusanData : [];

  const beritaTampil = berita.slice(0, 7);
  const beritaUtama = beritaTampil[0];
  const beritaSamping = beritaTampil.slice(1, 7);

  const jurusanTampil = jurusan;

  return (
    <HomeContent
      sekolah={sekolah}
      beritaTampil={beritaTampil}
      beritaUtama={beritaUtama}
      beritaSamping={beritaSamping}
      jurusanTampil={jurusanTampil}
    />
  );
}
