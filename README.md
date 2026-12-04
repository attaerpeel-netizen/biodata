# Laporan Website Biodata dan Portofolio

## Tentang Website

Website ini dibuat untuk menampilkan biodata, hobi, dan beberapa proyek yang pernah saya buat. Website dibuat menggunakan React dan TypeScript.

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

## Bagian Kode Utama

- `src/App.tsx` berisi data biodata, daftar proyek, serta tampilan halaman.
- `src/styles/global.css` berisi aturan untuk mengatur tampilan website.
- `src/assets/images/` berisi foto profil dan foto proyek.

Pada `App.tsx`, `interface DataBiodata` menentukan bentuk data biodata. Data biodata dan proyek disimpan dalam variabel agar mudah diperbarui. Fungsi `App` menampilkan isi halaman. Fungsi `map` digunakan untuk menampilkan setiap proyek dan fotonya dari daftar.

1. **Clone Repository**  
   Buka terminal atau Command Prompt, lalu salin proyek dari GitHub ke komputer:
   ```bash
   git clone [https://github.com/attaerpeel-netizen/biodata.git](https://github.com/attaerpeel-netizen/biodata.git)
[<img width="677" height="357" alt="image" src="https://github.com/user-attachments/assets/4e2ad209-32a0-4793-95a0-3c04ac29cbf3" />
]

Masuk ke Folder Proyek

Arahkan terminal ke direktori proyek yang baru diunduh:

Bash
cd biodata
Install Dependensi

Unduh dan pasang seluruh paket yang dibutuhkan:

Bash
npm install
[<img width="681" height="222" alt="image" src="https://github.com/user-attachments/assets/7e001bb4-18c2-483a-b717-66b14c2e2e42" />
]

Jalankan Server Pengembangan

Jalankan perintah berikut untuk memulai aplikasi:

Bash
npm run dev
[<img width="581" height="211" alt="image" src="https://github.com/user-attachments/assets/953dfaea-7523-4d53-a4be-5040394b3d05" />
]

Buka di Browser

Buka browser dan kunjungi alamat http://localhost:5173 untuk melihat tampilan website.

[<img width="1340" height="727" alt="image" src="https://github.com/user-attachments/assets/f15b9c8c-8fbc-49d9-bf14-169f04f765f3" />
]
#### link demo
<a href="https://biodata-atta.netlify.app/">https://biodata-atta.netlify.app/</a>
