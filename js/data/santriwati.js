// Data Santriwati (Putri / Akhwat) Angkatan GENERATION X8
// Format sama untuk semua santri. Kosongkan ('') bila belum ada data.
// Field: nama, kelas (9), alamat, hobi, lanjut (sekolah tujuan), citaCita, quote (motivasi), foto
// Foto santri akhwat disimpan di folder 'foto/santri-akhwat/'. Contoh: 'foto/santri-akhwat/nama.jpg'.
const SANTRIWATI = [
  { nama: 'Alfira Shafathania', kelas: '9', alamat: 'Bekasi', hobi: 'Menulis', lanjut: 'SMA Negeri 4 Bekasi', citaCita: 'Karier sukses', quote: 'Keep growing n keep going', foto: 'foto/santri-akhwat/Alfira Shafathania.jpg' },
  { nama: 'Aisyah Irmaliya Putri', kelas: '9', alamat: 'Bogor', hobi: 'Dengerin lagu & nonton film', lanjut: 'MAN 6 Filial MAN 1 Bogor', citaCita: 'Ahli gizi', quote: 'Guru terbaik adalah kegagalan', foto: 'foto/santri-akhwat/Aisyah Irmaliya Putri.jpg' },
  { nama: 'Azzahra Putrianing', kelas: '9', alamat: 'Bekasi', hobi: 'Baca buku', lanjut: "PTQ IQRO' Putri", citaCita: 'Guru', quote: 'A negative mind will never give you a positive life', foto: 'foto/santri-akhwat/Azzahra Putrianing.jpg' },
  { nama: 'Chalisa Ayu', kelas: '9', alamat: 'Bogor', hobi: 'Nonton', lanjut: '', citaCita: 'Psikolog', quote: 'You don’t have to control everything. Focus on your attitude and your efforts.', foto: 'foto/santri-akhwat/Chalisa Ayu.jpg' },
  { nama: 'Farah Fakhira', kelas: '9', alamat: 'Bogor', hobi: 'Cooking', lanjut: 'SMAN 3 Cibinong', citaCita: 'Atlet Timnas', quote: 'Success is the sum of small efforts, repeated day in and day out.', foto: 'foto/santri-akhwat/Farah Fakhira.jpg' },
  { nama: 'Fathiyyah', kelas: '9', alamat: 'Bogor', hobi: 'Nonton film', lanjut: 'SMK Kesehatan Amaliah Cibinong', citaCita: 'Jadi orang sukses', quote: 'Jangan takut bermimpi besar', foto: 'foto/santri-akhwat/Fathiyyah.jpg' },
  { nama: 'Fira Syahmah A', kelas: '9', alamat: 'Bogor', hobi: 'Traveling', lanjut: 'SMAN 1 Cibinong', citaCita: 'Psikolog', quote: 'Mimpi adalah langkah pertama untuk meraih sesuatu', foto: 'foto/santri-akhwat/Fira Syahmah A.jpg' },
  { nama: 'Gelsy Ezza Fahira', kelas: '9', alamat: 'Bogor', hobi: 'Makeup lover', lanjut: 'SMK Generasi Madani', citaCita: 'MUA', quote: 'Semangat', foto: 'foto/santri-akhwat/Gelsy Ezza Fahira.jpg' },
  { nama: 'Luthfiya Marwa', kelas: '9', alamat: 'Bogor', hobi: 'Desain grafis', lanjut: 'SMK Pariwisata Metland Cileungsi', citaCita: 'Akuntan', quote: 'Pelan tapi pasti', foto: 'foto/santri-akhwat/Luthfiya Marwa.jpg' },
  { nama: 'Luthfiana Tyas Mardani', kelas: '9', alamat: 'Bogor', hobi: 'Dengerin musik & baca buku', lanjut: 'SMK Annisa', citaCita: 'Dokter spesialis penyakit dalam', quote: 'If you try, you can', foto: 'foto/santri-akhwat/Luthfiana Tyas.jpg' },
  { nama: 'Nada Fitri Fajriyah', kelas: '9', alamat: '', hobi: '', lanjut: 'SMK Skill Village Islamic School', citaCita: '', quote: '', foto: 'foto/santri-akhwat/Nada Fitri Fajriyah.jpg' },
  { nama: 'Nuril Shabrina', kelas: '9', alamat: 'Bogor', hobi: 'Nyanyi & masak', lanjut: 'MAN 6 Filial MAN 1 Bogor', citaCita: 'Owner', quote: 'Fokus pada progres, bukan validasi', foto: 'foto/santri-akhwat/Nuril Shabrina.jpg' },
  { nama: 'Raisha Aliyya', kelas: '9', alamat: 'Bogor', hobi: 'Olahraga', lanjut: 'SMK PGRI 1 Cibinong', citaCita: 'Atlet', quote: 'Semangat', foto: 'foto/santri-akhwat/Raisya Aliyya.jpg' },
  { nama: 'Raisya Nur F', kelas: '9', alamat: 'Depok', hobi: 'Nonton film', lanjut: 'SMK Kesehatan Bhakti Insani', citaCita: 'Dokter spesialis penyakit dalam', quote: 'Berani mencoba, berani berkembang.', foto: 'foto/santri-akhwat/Raisya Nur F.jpg' },
  { nama: 'Salsabila Izzatussalam', kelas: '9', alamat: 'Depok', hobi: 'Baca & nonton', lanjut: 'SMK Al-Muhajirin Depok', citaCita: 'Pengusaha sukses', quote: 'Âme libre', foto: 'foto/santri-akhwat/Salsabila Izzatussalam.jpg' },
  { nama: 'Shafa Husnaini', kelas: '9', alamat: 'Bogor', hobi: 'Baca buku', lanjut: 'SMA Muhammadiyah Cileungsi', citaCita: 'Wanita karier', quote: 'Belajar dari kesalahan', foto: 'foto/santri-akhwat/Shafa Husnaini.jpg' },
  { nama: 'Siti Annisa Rahmania', kelas: '9', alamat: 'Bogor', hobi: 'Mendengarkan musik', lanjut: 'SMK Annisa', citaCita: 'Dokter', quote: 'Bloom at your own peace', foto: 'foto/santri-akhwat/Siti Annisa Rahmania.jpg' }, 
  { nama: 'Siti Annisa ', kelas: '9', alamat: 'Bogor', hobi: 'Travelling', lanjut: 'SMKN 1 Bojonggede', citaCita: 'Pengusaha', quote: 'Gagal bukan berarti selesai', foto: 'foto/santri-akhwat/Siti Annisa.jpg' },
  { nama: 'Syahidah Putri C', kelas: '9', alamat: 'Depok', hobi: 'Masak', lanjut: 'SMK Yappa Depok', citaCita: 'Jadi mahasiswa UPI', quote: 'Bertahan juga termasuk sebuah keberanian', foto: 'foto/santri-akhwat/Syahidah Putri C.jpg' },
];