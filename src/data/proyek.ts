import fotoAdminBukuTamu from '../assets/images/adminbukutamu.PNG'
import fotoFormBukuTamu from '../assets/images/pengisianbukutamu.PNG'
import fotoKasirLaundry from '../assets/images/adminlaundrykasir.PNG'
import fotoDashboardTiket from '../assets/images/admintiket.PNG'
import fotoStokTiket from '../assets/images/adminstoktiket.PNG'
import fotoBerandaKost from '../assets/images/website nav.PNG'
import fotoGaleriKost from '../assets/images/websitenavkost.PNG'
import fotoTopup from '../assets/images/website-topup.PNG'
import fotoGame from '../assets/images/gameconstruct.PNG'

export interface daftarProyek {
    nama: string
    deskripsi: string
    gambar: string[]
}
export const proyek: daftarProyek[] = [
    {
        nama: 'Sistem Buku Tamu',
        deskripsi: 'Website untuk mencatat kunjungan dan melihat data tamu.',
        gambar: [fotoAdminBukuTamu, fotoFormBukuTamu],
    },
    {
        nama: 'Aplikasi Kasir Laundry',
        deskripsi: 'Website untuk mengelola transaksi laundry.',
        gambar: [fotoKasirLaundry],
    },
    {
        nama: 'Sistem Tiket Konser',
        deskripsi: 'Website untuk mengelola penjualan dan stok tiket.',
        gambar: [fotoDashboardTiket, fotoStokTiket],
    },
    {
        nama: 'Website Nav Kost',
        deskripsi: 'Website informasi kamar dan fasilitas kost.',
        gambar: [fotoBerandaKost, fotoGaleriKost],
    },
    {
        nama: 'Website Top-up Game',
        deskripsi: 'Website untuk melakukan top-up game.',
        gambar: [fotoTopup],
    },
    {
        nama: 'Game Construct 3',
        deskripsi: 'Game yang dibuat menggunakan Construct 3.',
        gambar: [fotoGame],
    },
]