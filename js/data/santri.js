// Data Santri (Putra / Ikhwan) Angkatan GENERATION X8
// Format sama untuk semua santri. Kosongkan ('') bila belum ada data.
// Field: nama, kelas (9.1 / 9.2), alamat, hobi, lanjut (sekolah tujuan), citaCita, quote (motivasi), foto
// Urutan: A-Z berdasarkan nama. Santri dengan foto asli di atas, data contoh (foto placeholder) di bawah.
// Foto santri ikhwan disimpan di folder 'foto/santri-ikhwan/'. Contoh: 'foto/santri-ikhwan/nama.jpg'.
const SANTRI = [
  { nama: 'Alief Yoga Rifai', kelas: '9.1', alamat: 'Depok', hobi: 'Biliard', lanjut: 'SMK Nasional Depok', citaCita: 'Pengusaha Sukses', quote: 'Never Stop Growing', foto: 'foto/santri-ikhwan/Alief Yoga Rivai.jpg' },
  { nama: 'Bagus Dwi Yulianto', kelas: '9.2', alamat: 'Depok', hobi: 'Futsal', lanjut: 'SMKN 1 Depok', citaCita: 'Pengusaha Sukses', quote: ':"Kaga butuh kata" yg penting motor racing kita menyalaa🔥 ~adiiooosss', foto: 'foto/santri-ikhwan/Bagus Dwi Yulianto.jpg' },
  { nama: 'Dyandra Surya Dermawan', kelas: '9.2', alamat: 'Depok', hobi: 'Ngopi', lanjut: 'SMK Plus PGRI 1 Cibinong', citaCita: 'Analis Muda', quote: 'jika hidup adalah kertas maka pulpen adalah waktu untuk menulis sebuah alur hidup seseorang', foto: 'foto/santri-ikhwan/Dyandra Surya Dermawan.jpg' },
  { nama: 'Faqih Haidar Hilmi', kelas: '9.1', alamat: 'Bogor', hobi: 'Futsal', lanjut: 'SMKN 2 Kota Bekasi', citaCita: 'Atlet', quote: 'Juara lahir dari persiapan, kerja keras, dan belajar dari kesalahan.', foto: 'foto/santri-ikhwan/Faqih Haidar Hilmi.jpg' },
  { nama: 'Fathir Al Furqon', kelas: '9.2', alamat: 'Depok', hobi: 'Balap Mobil', lanjut: 'SMK Insan Kreativ', citaCita: 'Mekanik', quote: 'Fokus Pada Proses, Maka Hasil Akan Mengikuti ', foto: 'foto/santri-ikhwan/Fathir Al Furqon.jpg' },
  { nama: 'Iqbal Dzulfaqor', kelas: '9.1', alamat: 'Depok', hobi: 'Futsal', lanjut: 'SMK Wikrama garut', citaCita: 'CEO', quote: '', foto: 'foto/santri-ikhwan/Iqbal Dzulfaqor.jpg' },
  { nama: 'Muhammad Fajar Aghnia Mahdani ', kelas: '9.2', alamat: 'Bogor', hobi: 'Drawing', lanjut: 'SMK Plus Trimtsa', citaCita: 'Perawat', quote: 'Hidupmu aturan mu', foto: 'foto/santri-ikhwan/Muhammad Fajar Aghnia Mahdani.jpg' },
  { nama: 'Muhammad Saldo Ramadhan', kelas: '9.1', alamat: 'Bogor', hobi: 'Main Gitar', lanjut: 'SMAIT Amalia', citaCita: 'Musisi', quote: '', foto: 'foto/santri-ikhwan/Muhammad Saldo Ramadhan.jpg' },
  { nama: 'Muhammad Yardan Abid', kelas: '9.2', alamat: 'Depok', hobi: 'Badminton', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: 'foto/santri-ikhwan/Muhammad Yardan Abid.jpg' },
  { nama: 'Rajwa Dhia Maajid', kelas: '9.2', alamat: 'Depok', hobi: 'Futsal', lanjut: 'SMK Skill Village Islamic School', citaCita: 'Programmer', quote: '', foto: 'foto/santri-ikhwan/Rajwa Dhia Maajid.jpg' },
  { nama: 'Thoriq Muplih Farikhin ', kelas: '9.2', alamat: 'Depok', hobi: 'Ngoding', lanjut: 'SMK Skill Village Islamic School', citaCita: 'Programmer', quote: '', foto: 'foto/santri-ikhwan/Thoriq Muplih Farikhin.jpg' },
  { nama: 'Abdurrahman Hafidz', kelas: '9.1', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra13', 400, 500) },
  { nama: 'Alif Nurrahman', kelas: '9.1', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra17', 400, 500) },
  { nama: 'Dzaky Alfarizi', kelas: '9.1', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra18', 400, 500) },
  { nama: 'Fakhri Mubarok', kelas: '9.1', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra19', 400, 500) },
  { nama: 'Farhan Robbani', kelas: '9.2', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra10', 400, 500) },
  { nama: 'Hanif Zaki Fauzan', kelas: '9.1', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra16', 400, 500) },
  { nama: 'Ilham Ramadhan', kelas: '9.1', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra14', 400, 500) },
  { nama: 'Kemal Pasha Ananda', kelas: '9.2', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra23', 400, 500) },
  { nama: 'Luthfi Habibullah', kelas: '9.2', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra24', 400, 500) },
  { nama: 'Naufal Ghazali', kelas: '9.2', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra25', 400, 500) },
  { nama: 'Raihan Syafiq', kelas: '9.2', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra26', 400, 500) },
  { nama: 'Reyhan Aditya Nugraha', kelas: '9.1', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra20', 400, 500) },
  { nama: 'Rizky Maulana Putra', kelas: '9.1', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra15', 400, 500) },
  { nama: 'Syamil Abdullah', kelas: '9.2', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra27', 400, 500) },
  { nama: 'Taufiq Hidayat', kelas: '9.1', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra21', 400, 500) },
  { nama: 'Umar Faruq Saputra', kelas: '9.2', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra28', 400, 500) },
  { nama: 'Wildan Mubin', kelas: '9.2', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra29', 400, 500) },
  { nama: 'Yusuf Al-Qadri', kelas: '9.2', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra11', 400, 500) },
  { nama: 'Zidan Al-Fatih', kelas: '9.2', alamat: 'Depok', hobi: 'Bernyanyi', lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '', foto: img('putra22', 400, 500) }
];
