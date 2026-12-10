# Laporan Website Biodata dan Portofolio

## Tentang Website
Website ini dibuat untuk menampilkan biodata, hobi, dan beberapa proyek yang pernah saya buat. Website dibuat menggunakan React dan TypeScript.

## preferensi website ini 
link:https://www.leandropuca.it/
tolls:gemini ai,colourpicker,pretiier untuk clean
teknik pekerjaan:
meminta code css dari gemini beserta penjelasan nya 

tsx & ts murni 

## Tujuan
Tujuan pembuatan website ini adalah untuk belajar membuat halaman web menggunakan React dan TypeScript, serta memperkenalkan diri dan menampilkan hasil proyek.

## Teknologi yang Digunakan
- React untuk membuat tampilan website.
- TypeScript untuk menulis kode dan memeriksa jenis data.
- CSS untuk mengatur warna, ukuran, dan tata letak.
- Vite untuk menjalankan dan membangun website.

## Isi Website
Website memiliki beberapa bagian:

1. **Biodata**  
   Menampilkan foto profil, nama, sekolah, tempat dan tanggal lahir, alamat, motto, serta email.

2. **Portofolio**  
   Menampilkan foto dan keterangan proyek:
   - Sistem Buku Tamu
   - Aplikasi Kasir Laundry
   - Sistem Tiket Konser
   - Website Nav Kost
   - Website Top-up Game
   - Game Construct

3. **Hobi**  
   Menampilkan foto kegiatan menonton konser dan bermain game.

4. **SKILL**
    menampilkan keahlian saya di dunia code 

5. **kontak**
   menampilkan bagaimana anda bisa menghubungi saya

## Bagian Kode Utama
- `src/App.tsx` berisi data biodata, daftar proyek, serta tampilan halaman.
- `src/styles/global.css` berisi aturan untuk mengatur tampilan website.
- `src/assets/images/` berisi foto profil dan foto proyek.

Pada `App.tsx`, `interface DataBiodata` menentukan bentuk data biodata. Data biodata dan proyek disimpan dalam variabel agar mudah diperbarui. Fungsi `App` menampilkan isi halaman. Fungsi `map` digunakan untuk menampilkan setiap proyek dan fotonya dari daftar.

## Cara Menjalankan Website
Pastikan komputer sudah terpasang Node.js dan Git. Ikuti langkah-langkah berikut untuk menjalankan website di komputer lokal:

1. **Clone Repository**  
   Buka terminal atau Command Prompt, lalu salin proyek dari GitHub ke komputer:
   ```bash
   git clone [https://github.com/attaerpeel-netizen/biodata.git](https://github.com/attaerpeel-netizen/biodata.git)
[<img width="723" height="372" alt="image" src="https://github.com/user-attachments/assets/0321b522-5424-46c3-9345-e171e7e18799" />
]

Masuk ke Folder Proyek

Arahkan terminal ke direktori proyek yang baru diunduh:

Bash
cd biodata
Install Dependensi

Unduh dan pasang seluruh paket yang dibutuhkan:

Bash
npm install
[<img width="564" height="156" alt="image" src="https://github.com/user-attachments/assets/65eeb7c6-e682-440a-95de-3a360195d217" />
]

Jalankan Server Pengembangan

Jalankan perintah berikut untuk memulai aplikasi:

Bash
npm run dev
[<img width="517" height="143" alt="image" src="https://github.com/user-attachments/assets/aaf77c7e-2bd4-47de-ad53-260a47d080c4" />
]

Buka di Browser


Buka browser dan kunjungi alamat http://localhost:5173 untuk melihat tampilan website.

[<img width="1366" height="692" alt="image" src="https://github.com/user-attachments/assets/3ab6a85d-9893-4993-b76c-37cc3938e4b8" />
]
### link demo
https://biodata-puce-alpha.vercel.app

---

# Backend CMS (Admin Panel)

Situs publik tetap memakai React + Vite dengan tampilan yang sama. Konten kini dibaca dari API
backend, dan seluruh konten dapat dikelola dari dashboard admin di `/admin`.

- Produksi: <https://biodata-puce-alpha.vercel.app>
- Admin: <https://biodata-puce-alpha.vercel.app/admin>

## Teknologi

- **Frontend**: React 19, TypeScript, Vite, React Router, TanStack Query.
- **Backend**: Express 5 + TypeScript, dijalankan sebagai Vercel Function (`api/index.mjs`).
- **Database**: PostgreSQL (Neon), diakses lewat Prisma ORM.
- **Media**: Vercel Blob di produksi; disk lokal saat pengembangan (abstraksi `storage.ts`).
  Validasi tipe (WebP/JPEG/PNG/GIF/AVIF) dan ukuran maksimum 4 MB.
- **Auth**: cookie sesi `httpOnly`, password `scrypt`, token sesi disimpan sebagai hash.
- **Validasi**: Zod di server, error per field.

## Struktur Singkat

```text
api/index.mjs          # entry Vercel Function -> bundle Express
server/
  prisma/
    schema.prisma      # model database (PostgreSQL)
    migrations/        # migrasi SQL
    seed.ts            # seed konten awal dari src/data
    ensure-schema.ts   # membuat schema PostgreSQL kustom (dev/test)
  src/
    app.ts             # wiring Express (helmet, static uploads lokal)
    vercel.ts          # entry yang dibundel esbuild untuk Vercel
    lib/storage.ts     # simpan/hapus gambar: Vercel Blob atau disk lokal
    routes/public.ts   # GET /api/public/site untuk situs publik
    routes/auth.ts     # login/logout/me/password
    routes/admin/*     # CRUD admin per resource
  test/                # tes integrasi API (Vitest + Supertest)
src/
  content/             # provider konten publik + fallback statis
  lib/api/             # API client & endpoint admin
  admin/               # dashboard admin (layout, halaman, CSS terpisah)
e2e/                   # tes end-to-end Playwright
```

## Menjalankan Lokal

Prasyarat: Node.js >= 20 (disarankan npm 11), Git, dan database PostgreSQL (Neon gratis sudah
cukup). Proyek memakai npm workspaces: satu `npm install` memasang frontend dan backend.

```bash
# 1. Dependensi frontend + backend
npm install

# 2. Siapkan environment
#    Salin server/.env.example menjadi server/.env lalu isi:
#    DATABASE_URL (pooled), DATABASE_URL_UNPOOLED, TEST_DATABASE_URL,
#    dan opsional BLOB_READ_WRITE_TOKEN.
#    Untuk data lokal terpisah, tambahkan ?schema=dev pada DATABASE_URL.

# 3. Migrasi + seed (membuat schema bila belum ada)
npm run server:setup

# 4. Jalankan backend (terminal 1)
npm run server:dev        # http://localhost:4000

# 5. Jalankan frontend (terminal 2)
npm run dev               # http://localhost:5173
```

Vite mem-proxy `/api` dan `/uploads` ke `http://localhost:4000`, sehingga frontend tidak
memerlukan konfigurasi tambahan saat pengembangan.

Akun admin diatur lewat `server/.env` (`ADMIN_USERNAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`) dan
dibuat oleh seed. Login menerima **username atau email**.

> `.env.example` sengaja memakai placeholder password. Ganti password produksi lewat halaman
> `/admin/settings` atau dengan mengubah `ADMIN_PASSWORD` lalu menjalankan
> `npm --prefix server run db:admin` (semua sesi lama dihapus).

## Halaman Admin

| Rute | Fungsi |
| --- | --- |
| `/admin/login` | Login admin |
| `/admin/dashboard` | Ringkasan statistik & pesan terbaru |
| `/admin/projects` | CRUD proyek, galeri gambar, urutan, terbit/draft |
| `/admin/profile` | Biodata hero, Tentang Saya, kontak & sosial |
| `/admin/skills` | CRUD skill bernomor |
| `/admin/hobbies` | CRUD hobi dan galeri gambar |
| `/admin/experience` | CRUD pengalaman |
| `/admin/education` | CRUD pendidikan |
| `/admin/certificates` | CRUD sertifikat + gambar |
| `/admin/messages` | Kotak masuk pesan kontak |
| `/admin/media` | Media library (unggah, alt, hapus, salin URL) |
| `/admin/settings` | Judul situs, meta, warna tema, ganti password |

Konten publik hanya berubah setelah disimpan dan (untuk proyek/skill/hobi) berstatus terbit.
Bila API gagal diakses, situs publik tetap menampilkan konten statis terakhir agar tidak kosong.

## Perintah Penting

```bash
npm run lint          # ESLint
npm run build         # Type check + build frontend
npm run server:build  # Build backend ke server/dist
npm run server:test   # Tes integrasi API (Vitest + Supertest)
npm run test:e2e      # Tes E2E Playwright (butuh Chromium terpasang)
npm run vercel:build  # Build yang dipakai Vercel (Prisma + bundle + Vite)
```

Tes backend memakai PostgreSQL pada `TEST_DATABASE_URL` dengan schema terpisah (mis.
`?schema=test`). Schema tersebut di-reset otomatis setiap kali tes berjalan, sehingga tidak
menyentuh data pengembangan maupun produksi.

Untuk memasang browser Playwright pertama kali: `npx playwright install chromium`.

## Keamanan

- Password di-hash dengan `scrypt` (Node bawaan) dan disimpan di tabel admin.
- Sesi berupa cookie `httpOnly` + `SameSite=Lax` + `Secure` di produksi; hanya hash token yang
  disimpan di database.
- Semua request tulis ke `/api` wajib menyertakan header `X-Requested-With: XMLHttpRequest`
  dan origin same-origin atau yang terdaftar di `APP_ORIGIN`.
- Rate limit untuk login dan pengiriman pesan (penyimpanan per instance function).
- Validasi input memakai Zod di server; error dikembalikan per field.
- Media yang masih dipakai konten tidak dapat dihapus.
- Kredensial database/rahasia hanya berada di environment server, tidak pernah di `VITE_*`.

## Deploy Vercel (Full-stack)

Proyek sudah berjalan sebagai satu project Vercel:

- Frontend statis (Vite) + serverless function `api/index.mjs` (Express).
- Database Neon (`DATABASE_URL`, `DATABASE_URL_UNPOOLED` dari integrasi Vercel).
- Object storage Vercel Blob (`BLOB_READ_WRITE_TOKEN`).

Variabel environment produksi yang diperlukan:

```text
DATABASE_URL            # pooled, dari integrasi Neon
DATABASE_URL_UNPOOLED   # koneksi langsung, untuk migrasi/seed
BLOB_READ_WRITE_TOKEN   # dari Blob store
APP_ORIGIN              # domain produksi (+ localhost bila perlu)
SESSION_COOKIE, SESSION_DAYS, LOGIN_RATE_LIMIT
ADMIN_USERNAME, ADMIN_EMAIL, ADMIN_PASSWORD
MAX_UPLOAD_MB=4
```

Langkah deploy ulang:

```bash
# Migrasi + seed produksi (gunakan koneksi langsung/unpooled)
DATABASE_URL="<unpooled-url>" npm --prefix server run db:deploy
DATABASE_URL="<unpooled-url>" npm --prefix server run db:seed

# Build & deploy
vercel deploy --prod
```

`vercel.json` mengatur `buildCommand` ke `npm run vercel:build`, rewrite `/api/:path*` ke
function, dan fallback SPA untuk `/admin/*`.

Catatan: repository GitHub belum terhubung ke project Vercel karena akun Vercel membutuhkan
akses admin/write ke repo. Deploy dilakukan lewat CLI (`vercel deploy --prod`). Setelah akses
repo diberikan, hubungkan dengan `vercel git connect` agar setiap push otomatis ter-deploy.

## Catatan

- Halaman Experience/Education/Certificates sudah memiliki CRUD + API, tetapi belum ditampilkan
  di halaman publik agar identitas visual situs tidak berubah.
- Endpoint `POST /api/public/messages` dan inbox admin berfungsi; form kontak publik belum
  ditambahkan ke UI dengan alasan yang sama.
- Password admin produksi sebaiknya diganti dan tidak disimpan di repository publik.
