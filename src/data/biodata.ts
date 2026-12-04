import fotoProfil from '../assets/images/IMG-20261019-WA0055.webp'

export interface DataBiodata {
  fotoProfil: string
  nama: string
  sekolah: string
  alamat: string
  tempatLahir: string
  tanggalLahir: string
  email: string
  deskripsi: string
  motto: string
}
export const biodata: DataBiodata = {
    fotoProfil: fotoProfil,
    nama: 'Atta Alfarizi',
    sekolah: 'SMK pgri wlingi',
    alamat: 'Tulungrejo, Gandusari, Blitar',
    tempatLahir: 'Blitar',
    tanggalLahir: '09 April 2010',
    email: 'attaerpeel@gmail.com',
    deskripsi:'ini adalah bio data dan portofolio saya yang saya buat sesuai pengalaman project saya .',
    motto:'hiduplah seperti ini hari terakhirmu live your life like it is your last everyday bersyukurlah bercinta dan bertarung',
}