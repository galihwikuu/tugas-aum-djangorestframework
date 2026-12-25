import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollAnimator from "@/components/ScrollAnimator";
import { getProfilSekolah } from "@/services/sekolahService";
import "bootstrap-icons/font/bootstrap-icons.css";

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }) {
  const sekolah = await getProfilSekolah();

  return (
    <html lang="id">
      <body>
        <ScrollAnimator />
        <Navbar sekolah={sekolah} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}