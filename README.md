# Tugas AUM — Website Sekolah (Django REST Framework & Next.js)

Website profil sekolah dengan arsitektur terpisah:

- **`backend/`** — API memakai **Django 6.1 + Django REST Framework**, data disimpan di **PostgreSQL 17**, dependensi dikelola dengan **[uv](https://docs.astral.sh/uv/)** (`pyproject.toml` + `uv.lock`).
- **`frontend/`** — UI memakai **Next.js 16.5 + React 19**, mengambil data dari API backend.
- **`docker-compose.yml`** — hanya menjalankan service database PostgreSQL (`db`). Backend dan frontend dijalankan langsung di host (bukan di container).

## Demo

**Link Demo:** [https://smk6muhkra.glyhwiquu.my.id/](https://smk6muhkra.glyhwiquu.my.id/)

## Struktur Proyek

```
tugas-aum-djangorestframework/
├── backend/                 # Django REST API (apps: profil_sekolah, berita, akademik, kontak)
│   ├── config/              # settings.py, urls.py, wsgi.py, asgi.py
│   ├── .env.example         # contoh environment variable backend
│   ├── pyproject.toml       # dependensi Python (uv)
│   ├── uv.lock
│   └── data_dummy.json      # fixture opsional (data contoh)
├── frontend/                # Next.js (App Router, src/app)
│   ├── .env.example         # contoh NEXT_PUBLIC_API_URL
│   └── package.json
└── docker-compose.yml       # PostgreSQL 17 (service: db)
```

## Prasyarat

| Alat             | Versi                                                                          | Keterangan                                                                 |
| ---------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| Git              | terbaru                                                                        | untuk clone repo                                                           |
| Docker + Compose | terbaru (disarankan)                                                           | hanya untuk menjalankan PostgreSQL; alternatif: PostgreSQL lokal (lihat Langkah 3B) |
| [uv](https://docs.astral.sh/uv/getting-started/installation/) | terbaru | mengelola Python & dependensi backend; `uv sync` akan mengunduh Python sesuai `.python-version` |
| Python           | **3.14** (`>=3.14` di `pyproject.toml`)                                        | tidak perlu install manual jika memakai uv                                 |
| Node.js          | **≥ 20.9** (disarankan LTS 20/22)                                              | syarat Next.js 16                                                          |
| npm              | terpasang bersama Node.js                                                      | untuk frontend                                                             |

Periksa yang sudah terpasang:

```bash
git --version
python --version
uv --version
node --version
npm --version
docker --version
docker compose version
```

## Langkah Instalasi

### 1. Clone repository

```bash
git clone https://github.com/l200240164-galihwikuu/tugas-aum-djangorestframework.git
cd tugas-aum-djangorestframework
```

### 2. Konfigurasi environment backend

```bash
cp backend/.env.example backend/.env
```

> Di Windows PowerShell perintah `cp` di atas juga berfungsi (alias `Copy-Item`), atau gunakan:
> `Copy-Item backend/.env.example backend/.env`

Lalu edit `backend/.env`. Minimal ubah `DJANGO_SECRET_KEY` dan `POSTGRES_PASSWORD` (jangan nilai contoh `change-me` untuk penggunaan nyata):

```env
# PostgreSQL Configuration
POSTGRES_DB=website_aum
POSTGRES_USER=django
POSTGRES_PASSWORD=ganti-dengan-password-kuat
POSTGRES_HOST=localhost
POSTGRES_PORT=5435

# Django Configuration
DJANGO_SECRET_KEY=ganti-dengan-secret-key-yang-aman
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1
```

Variabel opsional (sudah punya default aman untuk pengembangan di `backend/config/settings.py`):

| Variabel               | Fungsi                                                                 |
| ---------------------- | ---------------------------------------------------------------------- |
| `DATABASE_URL`         | Jika diisi, meng-override seluruh `POSTGRES_*` (mis. untuk deployment) |
| `CORS_ALLOWED_ORIGINS` | default `http://localhost:3000,http://127.0.0.1:3000`                  |
| `CSRF_TRUSTED_ORIGINS` | default `http://localhost:3000`                                        |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Jika `CLOUDINARY_CLOUD_NAME` diisi, upload media disimpan ke Cloudinary; jika kosong, media disimpan lokal di `backend/media/` |

Catatan: `docker-compose.yml` membaca variabel dari file env yang diberikan lewat `--env-file` (Langkah 3), jadi pastikan nilai `POSTGRES_*` di `backend/.env` sama dengan yang dipakai Django.

### 3. Jalankan database PostgreSQL

#### 3A. Dengan Docker (direkomendasikan)

Dari **root proyek**:

```bash
docker compose --env-file backend/.env up -d db
docker compose --env-file backend/.env ps      # pastikan status "healthy"/running
```

Database dapat diakses di `localhost:5435` (port host dari `POSTGRES_PORT`).

#### 3B. Tanpa Docker (PostgreSQL lokal)

Install PostgreSQL 17, lalu buat database & user sesuai `backend/.env` (nama db `website_aum`, user `django`, port `5435`), mis. via `psql`:

```sql
CREATE USER django WITH PASSWORD 'ganti-dengan-password-kuat';
CREATE DATABASE website_aum OWNER django;
```

### 4. Install & jalankan backend

```bash
cd backend

# Install Python 3.14 + semua dependensi dari uv.lock (membuat folder .venv)
uv sync

# Terapkan migrasi (file migrasi sudah tersedia di tiap app)
uv run python manage.py migrate

# Buat akun admin (interaktif: username, email, password)
uv run python manage.py createsuperuser

# Jalankan development server
uv run python manage.py runserver 127.0.0.1:8000
```

> Alternatif tanpa `uv run`: aktifkan virtual environment dulu —
> Windows PowerShell: `.venv\Scripts\Activate.ps1`, macOS/Linux: `source .venv/bin/activate` —
> lalu jalankan `python manage.py migrate`, dst. secara biasa.

**Opsional — memuat data contoh:** file `backend/data_dummy.json` berisi fixture (termasuk user `admin` dengan password ter-hash yang tidak diketahui plaintext-nya). Setelah `migrate`, kamu dapat memuatnya:

```bash
uv run python manage.py loaddata data_dummy.json
```

Perhatian: gambar pada fixture merujuk ke file lokal/Cloudinary, jadi sebagian gambar mungkin tidak tampil bila file-nya tidak ada. Untuk awal, biasanya lebih aman melewati langkah ini dan mengisi data lewat panel admin.

### 5. Install & jalankan frontend

Buka terminal **baru** (terminal backend tetap berjalan), dari root proyek:

```bash
cd frontend

# Salin contoh env (variabel ini dibaca Next.js saat build/run)
cp .env.example .env.local

npm install
npm run dev
```

Isi default `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

## Mengakses Aplikasi

Pastikan database, backend, dan frontend berjalan bersamaan.

| Layanan       | URL                              | Keterangan                          |
| ------------- | -------------------------------- | ----------------------------------- |
| Frontend      | http://localhost:3000            | halaman utama website sekolah       |
| Admin Django  | http://127.0.0.1:8000/admin/     | login dengan akun `createsuperuser` |
| API base URL  | http://127.0.0.1:8000/api        | dipakai frontend via `NEXT_PUBLIC_API_URL` |

Endpoint utama (prefix sesuai `backend/config/urls.py`):

- `GET /api/sekolah/profil/` — profil sekolah (hero, visi-misi, sambutan, dsb.)
- `GET /api/berita/` dan `GET /api/berita/<slug>/` — daftar & detail berita
- `GET /api/akademik/guru/`, `/api/akademik/jurusan/`, `/api/akademik/ekstrakurikuler/` — data akademik
- `POST /api/kontak/` — form kontak

## Perintah Sehari-hari

```bash
# Database (dari root proyek)
docker compose --env-file backend/.env up -d db     # nyalakan
docker compose --env-file backend/.env down         # matikan (data tetap tersimpan di volume)
docker compose --env-file backend/.env down -v      # matikan + HAPUS data database (hati-hati!)

# Backend (dari folder backend/)
uv run python manage.py runserver 127.0.0.1:8000
uv run python manage.py makemigrations   # setelah mengubah models.py
uv run python manage.py migrate
uv run python manage.py createsuperuser

# Frontend (dari folder frontend/)
npm run dev      # development di http://localhost:3000
npm run lint     # cek ESLint
npm run build    # build production
npm run start    # jalankan hasil build production
```

## Troubleshooting

| Gejala                                             | Penyebab & solusi                                                                                              |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `django.core.exceptions.ImproperlyConfigured` / secret key kosong | `DJANGO_SECRET_KEY` belum diisi → isi di `backend/.env`, lalu restart backend                               |
| `connection refused` ke PostgreSQL saat `migrate`  | Container `db` belum jalan/sehat → `docker compose --env-file backend/.env up -d db`, cek `docker compose ps` dan `docker compose logs db` |
| Port `5435` / `8000` / `3000` sudah dipakai        | Ubah `POSTGRES_PORT` di `backend/.env` (lalu restart db), atau jalankan backend/frontend di port lain (`runserver 127.0.0.1:8001`, `npm run dev -- -p 3001`) |
| Frontend tidak menampilkan data                    | Pastikan backend jalan di `:8000`, `NEXT_PUBLIC_API_URL` di `frontend/.env.local` benar, lalu restart `npm run dev` (perubahan env hanya terbaca saat restart) |
| Error CORS dari browser                            | Origin frontend harus `http://localhost:3000`/`http://127.0.0.1:3000`, atau tambahkan origin-mu ke `CORS_ALLOWED_ORIGINS` di `backend/.env` |
| `uv sync` gagal mengunduh Python 3.14              | Periksa koneksi internet (uv akan mengunduh interpreter sesuai `.python-version`), atau install Python 3.14 secara manual |
| PowerShell menolak `Activate.ps1`                  | Jalankan `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` sekali, atau tetap gunakan `uv run python ...` (tidak perlu aktivasi) |

## Catatan Keamanan

- File `.env` (backend) dan `.env.local` (frontend) sudah tercantum di `.gitignore` — **jangan pernah commit** file tersebut dan jangan bagikan secret key/password.
- Untuk deployment production: set `DJANGO_DEBUG=False`, gunakan `DJANGO_SECRET_KEY` yang kuat dan acak, serta password database yang kuat.
