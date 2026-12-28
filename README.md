# Tugas AUM — Website Sekolah

Backend: Django + DRF (PostgreSQL via Docker) · Frontend: Next.js

Demo: https://smk6muhkra.glyhwiquu.my.id/

## Prasyarat

- [Docker](https://docs.docker.com/get-docker/) (+ Compose) — untuk PostgreSQL
- [uv](https://docs.astral.sh/uv/getting-started/installation/) — Python 3.14 & dependensi backend diunduh otomatis oleh `uv sync`
- Node.js ≥ 20.9 + npm — untuk frontend

## Instalasi & Menjalankan (Lokal)

### 1. Clone & salin env

```bash
git clone https://github.com/l200240164-galihwikuu/tugas-aum-djangorestframework.git
cd tugas-aum-djangorestframework

cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

> Windows (PowerShell): `Copy-Item backend/.env.example backend/.env` dan `Copy-Item frontend/.env.example frontend/.env.local`.
> Nilai default di `.env.example` langsung bisa dipakai untuk lokal — ubah `DJANGO_SECRET_KEY` & `POSTGRES_PASSWORD` hanya untuk production.

### 2. Jalankan PostgreSQL

```bash
docker compose --env-file backend/.env up -d db
```

### 3. Backend (terminal 1)

```bash
cd backend
uv sync
uv run python manage.py migrate
uv run python manage.py createsuperuser   # akun admin (interaktif)
uv run python manage.py runserver 127.0.0.1:8000
```

Opsional, muat data contoh setelah `migrate`:

```bash
uv run python manage.py loaddata data_dummy.json
```

### 4. Frontend (terminal baru)

```bash
cd frontend
npm install
npm run dev
```

### 5. Akses

| Layanan  | URL                          |
| -------- | ---------------------------- |
| Website  | http://localhost:3000        |
| Admin    | http://127.0.0.1:8000/admin/ |
| API      | http://127.0.0.1:8000/api    |

Pastikan Docker (db), backend `:8000`, dan frontend `:3000` berjalan bersamaan.

## Troubleshooting Singkat

- **`migrate` gagal / connection refused** — container db belum jalan: `docker compose --env-file backend/.env up -d db`, cek `docker compose --env-file backend/.env ps`.
- **Port 3000/8000/5435 sudah dipakai** — ubah `POSTGRES_PORT` di `backend/.env` (restart db), atau jalankan `runserver 127.0.0.1:8001` / `npm run dev -- -p 3001`.
- **Frontend tidak ada data** — backend harus jalan di `:8000`, lalu restart `npm run dev` setelah mengubah `frontend/.env.local`.

Berhenti: `Ctrl+C` di terminal backend/frontend, lalu `docker compose --env-file backend/.env down` untuk mematikan database.
