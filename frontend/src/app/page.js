import { getProfilSekolah } from "@/services/sekolahService";
import { getBerita } from "@/services/beritaService";
import { getFasilitas } from "@/services/akademikService";
import HomeContent from "@/components/HomeContent";

export default async function Home() {
  const [sekolah, beritaData, fasilitasData] = await Promise.all([
    getProfilSekolah().catch(() => null),
    getBerita().catch(() => []),
    getFasilitas().catch(() => []),
  ]);

  const berita = Array.isArray(beritaData) ? beritaData : [];
  const fasilitas = Array.isArray(fasilitasData) ? fasilitasData : [];

  const beritaTampil = berita.slice(0, 7);
  const beritaUtama = beritaTampil[0];
  const beritaSamping = beritaTampil.slice(1, 7);

  const fasilitasTampil = fasilitas;

  return (
    <HomeContent
      sekolah={sekolah}
      beritaTampil={beritaTampil}
      beritaUtama={beritaUtama}
      beritaSamping={beritaSamping}
      fasilitasTampil={fasilitasTampil}
    />
  );
}
