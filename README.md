# Portofolio Atta Alfarizi

Website portofolio pribadi yang menampilkan profil, keahlian, sertifikat, proyek, dan informasi kontak Atta Alfarizi.

**Demo:** [Lihat situs langsung](https://biodata-atta.netlify.app/)

## Tentang proyek

Portofolio ini dibangun sebagai aplikasi web satu halaman menggunakan React dan TypeScript. Konten utama dipisahkan ke dalam data dan komponen agar mudah diperbarui.

### Fitur

- Tema gelap dan terang dengan preferensi tersimpan di browser
- Navigasi responsif untuk desktop dan perangkat mobile
- Bagian profil, tentang saya, teknologi, portofolio, sertifikat, dan kontak
- Kartu proyek yang dilengkapi teknologi, tantangan, pendekatan, gambar, serta tautan demo atau GitHub
- Tata letak responsif dan panduan suara untuk membantu navigasi

### Teknologi

| Kategori | Teknologi |
| --- | --- |
| Front-end | React, TypeScript, HTML, CSS, JavaScript |
| Build tool | Vite |
| Ikon | Font Awesome |

## Menjalankan secara lokal

### Prasyarat

- Node.js
- npm

### Langkah

1. Kloning repositori ini.

   ```bash
   git clone https://github.com/attaerpeel-netizen/biodata.git
   cd biodata
   ```

2. Pasang semua dependensi.

   ```bash
   npm install
   ```

3. Jalankan server pengembangan.

   ```bash
   npm run dev
   ```

4. Buka alamat yang ditampilkan Vite di terminal, biasanya `http://localhost:5173`.

## Perintah npm

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan situs dalam mode pengembangan |
| `npm run build` | Memeriksa TypeScript dan membuat build produksi |
| `npm run lint` | Memeriksa kode dengan ESLint |
| `npm run preview` | Meninjau hasil build produksi secara lokal |

## Proyek pilihan

| Proyek | Ringkasan | Teknologi |
| --- | --- | --- |
| [Sistem Buku Tamu](https://github.com/attaerpeel-netizen/bukutamu) | Formulir kunjungan dan dashboard ringkasan kunjungan | Laravel, MySQL |
| [Aplikasi Kasir Laundry](https://github.com/attaerpeel-netizen/laundry) | Dashboard operasional, pelanggan, karyawan, layanan, dan laporan | Laravel, MySQL |
| [Sistem Tiket Konser](https://github.com/attaerpeel-netizen/tiket-konser) | Dashboard penjualan dan pengelolaan stok tiket | Laravel, MySQL |
| [Website Nav Kost](https://github.com/attaerpeel-netizen/nav-kost) | Informasi kamar, fasilitas, galeri, lokasi, dan kontak | Laravel |
| [Website Top-up Game](https://github.com/attaerpeel-netizen/topupgame) | Katalog layanan, promo, panduan, dan pelacakan pesanan | Laravel, MySQL |

Tautan demo tambahan tersedia pada halaman portofolio untuk proyek yang telah dipublikasikan.

## Struktur folder

```text
biodata/
├── public/                 # Aset publik, favicon, robots.txt, dan sitemap
├── src/
│   ├── assets/images/      # Gambar profil, sertifikat, dan proyek
│   ├── components/         # Komponen halaman dan bagian portofolio
│   ├── data/               # Data profil, teknologi, proyek, dan kontak
│   ├── styles/global.css   # Gaya global dan tata letak responsif
│   ├── App.tsx             # Navigasi, komponen utama, dan pengaturan tema
│   └── main.tsx            # Titik masuk aplikasi React
├── package.json
└── vite.config.ts
```

## Mengubah konten

- **Profil dan biodata:** `src/data/biodata.ts`
- **Tentang saya:** `src/data/aboutme.ts`
- **Daftar teknologi:** `src/data/skill.ts`
- **Daftar proyek:** `src/data/proyek.ts`
- **Sertifikat:** `src/data/sertifikat.ts`
- **Informasi kontak:** `src/data/kontak.ts`
- **Gaya dan tema:** `src/styles/global.css`

Setelah mengubah data, jalankan `npm run dev` untuk melihat hasilnya.
