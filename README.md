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
https://biodata-atta.netlify.app

---

# Backend CMS (Admin Panel)

Situs publik tetap memakai React + Vite dan tampilan yang sama. Konten kini dibaca dari API
backend, dan seluruh konten dapat dikelola dari dashboard admin di `/admin`.

## Teknologi

- **Frontend**: React 19, TypeScript, Vite, React Router, TanStack Query.
- **Backend**: Express 5, TypeScript, Prisma ORM, Zod, cookie session.
- **Database**: SQLite untuk pengembangan lokal (skema kompatibel dengan PostgreSQL).
- **Upload**: disk lokal dengan abstraksi `saveUploadedImage` / `removeUploadedFile`.
  Validasi tipe (WebP/JPEG/PNG/GIF/AVIF) dan ukuran maksimum 5 MB.

## Struktur Singkat

```text
server/
  prisma/
    schema.prisma      # model database
    migrations/        # migrasi SQL
    seed.ts            # seed konten awal dari src/data
  src/
    app.ts             # wiring Express (CORS, helmet, static uploads)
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

Prasyarat: Node.js >= 20 (disarankan npm 11) dan Git.

```bash
# 1. Dependensi frontend & backend
npm install
npm run server:install

# 2. Siapkan database + seed konten awal
#    Salin server/.env.example menjadi server/.env lebih dulu.
npm run server:setup

# 3. Jalankan backend (terminal 1)
npm run server:dev        # http://localhost:4000

# 4. Jalankan frontend (terminal 2)
npm run dev               # http://localhost:5173
```

Vite mem-proxy `/api` dan `/uploads` ke `http://localhost:4000`, sehingga frontend tidak
memerlukan konfigurasi tambahan saat pengembangan.

Akun admin diatur lewat `server/.env` (`ADMIN_USERNAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`):

- Username: `attabiodata`
- Email: `admin@biodata.local` (bisa dipakai untuk login juga)
- Password: `atta12345`

Login menerima **username atau email**. Untuk mengganti kredensial tanpa menghapus konten,
ubah `server/.env` lalu jalankan `npm --prefix server run db:admin` (semua sesi lama dihapus).

> Ganti password default sebelum deploy. Password juga dapat diubah di `/admin/settings`.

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
npm run lint          # ESLint frontend + server
npm run build         # Type check + build frontend
npm run server:build  # Build backend ke server/dist
npm run server:test   # Tes integrasi API (Vitest + Supertest)
npm run test:e2e      # Tes E2E Playwright (butuh Chromium terpasang)
```

Tes backend berjalan pada database SQLite terpisah (`server/prisma/test.db`) yang dibuat dan
dihapus otomatis, sehingga tidak menyentuh database pengembangan.

Untuk memasang browser Playwright pertama kali: `npx playwright install chromium`.

## Keamanan

- Password di-hash dengan `scrypt` (Node bawaan) dan disimpan di tabel admin.
- Sesi berupa cookie `httpOnly` + `SameSite=Lax`; hanya hash token yang disimpan di database.
- Semua request tulis ke `/api` wajib menyertakan header `X-Requested-With: XMLHttpRequest`
  dan origin yang diizinkan (`APP_ORIGIN`).
- Rate limit untuk login dan pengiriman pesan.
- Validasi input memakai Zod di server; error dikembalikan per field.
- Media yang masih dipakai konten tidak dapat dihapus.
- Kredensial database/rahasia hanya berada di `server/.env`, tidak pernah di `VITE_*`.

## Deploy

Frontend: build `npm run build` (Netlify config tersedia di `netlify.toml`). Set variabel
`VITE_API_URL` ke URL backend produksi, dan `APP_ORIGIN` di backend ke domain frontend.

Backend: jalankan `npm run server:build` lalu `npm --prefix server start`. Set
`NODE_ENV=production`, `DATABASE_URL`, `APP_ORIGIN`, dan kredensial admin. Untuk PostgreSQL,
ganti provider di `server/prisma/schema.prisma` menjadi `postgresql` dan jalankan migrasi baru.

   