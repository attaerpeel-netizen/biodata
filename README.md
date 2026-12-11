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
   