import './styles/global.css'
import fotoProfil from './assets/images/IMG-20261019-WA0055.jpg'
import fotoAdminBukuTamu from './assets/images/adminbukutamu.PNG'
import fotoFormBukuTamu from './assets/images/pengisianbukutamu.PNG'
import fotoKasirLaundry from './assets/images/adminlaundrykasir.PNG'
import fotoDashboardTiket from './assets/images/admintiket.PNG'
import fotoStokTiket from './assets/images/adminstoktiket.PNG'
import fotoBerandaKost from './assets/images/website nav.PNG'
import fotoGaleriKost from './assets/images/websitenavkost.PNG'
import fotoWebsitetopup from './assets/images/website-topup.PNG'
import fotoGame from './assets/images/gameconstruct.PNG'
import fotoKonser1 from './assets/images/konser1.png'
import fotoKonser2 from './assets/images/konser2.jpg'
import fotoMainGame from './assets/images/maingame.jpeg'

interface DataBiodata {
  nama: string
  sekolah: string
  alamat: string
  tempatLahir: string
  tanggalLahir: string
  email: string
  deskripsi: string
  motto: string
}

const biodata: DataBiodata = {
  nama: 'Atta Alfarizi',
  sekolah: 'SMK PGRI Wlingi',
  alamat: 'Tulungrejo, Gandusari, Blitar',
  tempatLahir: 'Blitar',
  tanggalLahir: '09 April 2010',
  email: 'attaerpel@gmail.com',
  deskripsi:
    'Saya pelajar SMK jurusan Rekayasa Perangkat Lunak yang sedang belajar membuat website dan aplikasi menggunakan react dan typescript.',
  motto:
    'hiduplah seperti ini hari terakhirmu live your life like it is your last everyday bersyukurlah bercinta dan bertarung',
}

const daftarProyek = [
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
    gambar: [fotoWebsitetopup],
  },
  {
    nama: 'Game Construct',
    deskripsi: 'Game Construct dari tugas sekolah.',
    gambar: [fotoGame],
  },
]

function App() {
  return (
    <main className="page">
      <div className="card">
        <img
          className="profile-photo"
          src={fotoProfil}
          alt={`Foto ${biodata.nama}`}
        />

        <h1>{biodata.nama}</h1>
        <p className="role">Pelajar SMK PGRI WLINGI</p>
        <p className="description">{biodata.deskripsi}</p>

        <section className="biodata">
          <h2>Biodata</h2>
          <dl>
            <dt>Sekolah</dt>
            <dd>{biodata.sekolah}</dd>

            <dt>Tempat, tanggal lahir</dt>
            <dd>
              {biodata.tempatLahir}, {biodata.tanggalLahir}
            </dd>

            <dt>Alamat</dt>
            <dd>{biodata.alamat}</dd>

            <dt>Motto</dt>
            <dd>{biodata.motto}</dd>

            <dt>Email</dt>
            <dd>
              <a href={`mailto:${biodata.email}`}>{biodata.email}</a>
            </dd>
          </dl>
        </section>
      </div>

      <section className="projects">
        <h2>Portofolio Website</h2>
        <p>Beberapa website yang pernah saya buat.</p>

        <div className="project-list">
          {daftarProyek.map((proyek) => (
            <article className="project-card" key={proyek.nama}>
              <h3>{proyek.nama}</h3>
              <p>{proyek.deskripsi}</p>

              <div className="project-images">
                {proyek.gambar.map((gambar, indeks) => (
                  <img
                    src={gambar}
                    alt={`Tampilan ${proyek.nama} ${indeks + 1}`}
                    key={gambar}
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="hobby-card">
        <h2>Hobi</h2>

        <div className="hobby-list">
          <article className="hobby-item">
            <h3>Nonton Konser</h3>
            <div className="concert-images">
              <img src={fotoKonser1} alt="Foto konser musik pertama" />
              <img src={fotoKonser2} alt="Foto konser musik kedua" />
            </div>
          </article>

          <article className="hobby-item">
            <h3>Main Game</h3>
            <img src={fotoMainGame} alt="Bermain game" />
          </article>
        </div>
      </section>
    </main>
  )
}

export default App
