/** @type {import('next').NextConfig} */

// Backend origin untuk rewrite proxy /api/* (dipakai request dari browser
// agar same-origin dan tidak terblokir CORS). NEXT_PUBLIC_API_URL berisi
// ".../api", jadi suffix "/api" dibuang lalu ditambahkan lagi oleh rewrite.
const backendOrigin = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/api"
)
  .replace(/\/api\/?$/, "")
  .replace(/\/$/, "");

const nextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // Matikan redirect trailing-slash bawaan Next: request browser ke
  // "/api/berita/" harus diteruskan apa adanya ke Django (APPEND_SLASH
  // akan mengembalikan redirect berlawanan dan membuat loop).
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        // Trailing slash wajib di destination: Django memakai APPEND_SLASH,
        // parameter ":path*" di Next membuang slash terakhir dari path.
        destination: `${backendOrigin}/api/:path*/`,
      },
    ];
  },
};

export default nextConfig;
