# GENERATION X8 · Web Angkatan 8

Website buku kenangan **Angkatan ke-8 (GENERATION X8)** Pesantren Tahfidz Ar-Rasyid, angkatan 2022 – 2025.
Dibuat dengan HTML, CSS, dan JavaScript biasa (tanpa framework, tanpa build step), jadi bisa langsung dibuka atau
di-hosting di GitHub Pages / Netlify / hosting statis lainnya.

## Halaman

| File | Isi |
|---|---|
| `index.html` | Beranda: hero slider, tentang angkatan, perjalanan 2022 – 2025, wali kelas, cuplikan santri, cuplikan galeri |
| `santri.html` | Daftar lengkap santri (putra) dan santriwati (putri) dengan pencarian, tab, dan filter kelas |
| `organisasi.html` | Struktur organisasi OSIS Ikhwan & Akhwat |
| `prestasi.html` | Jejak prestasi angkatan |
| `galeri.html` | Galeri dokumentasi dengan filter kategori dan lightbox |

## Struktur Folder

```
web-angkatan8/
├── index.html · santri.html · organisasi.html · prestasi.html · galeri.html
├── css/
│   ├── style.css            # styling dasar (termasuk tampilan HP)
│   ├── redesign.css         # lapisan gaya editorial
│   ├── layout.css           # lapisan TATA LETAK terbaru
│   └── musik.css            # gaya pemutar musik latar (dimuat paling akhir)
├── js/
│   ├── common.js            # navbar, footer, modal profil santri, lightbox
│   ├── home.js              # logika beranda
│   ├── santri.js            # logika halaman santri
│   ├── musik.js             # pemutar musik latar (kontrol, playlist, lanjut antarhalaman)
│   ├── organisasi.js · prestasi.js · galeri.js
│   └── data/                # semua isi konten ada di sini
│       ├── angkatan.js      # nama, tagline, cerita, perjalanan
│       ├── santri.js        # data santri putra
│       ├── santriwati.js    # data santriwati putri
│       ├── waliKelas.js · osis.js · prestasi.js · galeri.js
│       ├── musik.js         # daftar lagu musik latar
│       └── img.js           # helper foto placeholder
├── audio/                   # file MP3 musik latar (lihat audio/README.md)
└── foto/
    ├── header/              # foto slider beranda
    ├── santri-ikhwan/       # foto santri putra
    └── santri-akhwat/       # foto santriwati putri
```


## Menjalankan Lokal

Cukup buka `index.html` di browser. Atau pakai server lokal supaya lebih mirip hosting asli:

```bash
# Python
python -m http.server 8000

# atau Node
npx serve .
```

Lalu buka `http://localhost:8000`.

Catatan: `python -m http.server` tidak mendukung HTTP Range, jadi geser progress bar musik tidak berfungsi saat uji lokal. Pakai `npx serve .` atau Live Server (VS Code) jika ingin menguji pemutar musik; di hosting sungguhan tidak ada masalah.

## Menambah / Mengganti Foto Santri

1. Simpan foto di folder yang sesuai:
   - Putra: `foto/santri-ikhwan/`
   - Putri: `foto/santri-akhwat/`
2. Buka file datanya (`js/data/santri.js` untuk putra, `js/data/santriwati.js` untuk putri), lalu isi field `foto` dengan path-nya.

```js
{ nama: 'Raisya Aliyya', kelas: '9.2', alamat: 'Depok', hobi: 'Bernyanyi',
  lanjut: 'SMK Pelita Nusantara', citaCita: 'CEO', quote: '',
  foto: 'foto/santri-akhwat/Raisya Aliyya.jpg' },
```

Catatan penting:

- **Tulis path langsung sebagai teks**, jangan dibungkus `img(...)`. `img('...')` hanya untuk foto placeholder (picsum.photos).
- Nama file **harus sama persis** dengan yang ditulis di data, termasuk huruf besar/kecil dan spasi. GitHub Pages membedakan huruf besar dan kecil.
- Pakai **JPG** dan perkecil ukurannya (sisi terpanjang sekitar 1200 – 1400 px, ukuran file di bawah 300 KB). Foto langsung dari kamera HP bisa belasan MB dan membuat halaman lambat atau gagal termuat di HP.
- Foto yang belum ada tetap memakai placeholder, jadi bisa diganti satu per satu.

## Tampilan Foto Santri

**Kartu di daftar santri.** Foto ditampilkan dengan rasio 3:4 dan fokus ke bagian atas (wajah).

**Detail santri di HP.** Saat kartu diklik muncul profil, lalu klik foto bulat untuk membuka foto besar:

- **Foto portrait** tampil besar dan full-lebar layar, dengan nama dan kelas di bawahnya.
- **Foto landscape** tampil biasa, di tengah layar dengan ukuran proporsional.

Orientasi foto dideteksi otomatis dari ukuran aslinya, jadi tidak ada yang perlu diatur manual.

### Kalau wajah kecil atau kepotong

Untuk foto seluruh badan atau wajahnya kecil, tambahkan field opsional di data santri:

```js
{ nama: 'Raisya Aliyya', /* ... */
  zoom: 2.6, zoomY: -90,                      // foto bulat di halaman detail
  fokus: { x: 50, y: 52, zoom: 2.2 },         // kartu di daftar santri
  foto: 'foto/santri-akhwat/Raisya Aliyya.jpg' }
```

| Field | Fungsi |
|---|---|
| `zoom` | Perbesaran foto bulat di detail (1 = normal) |
| `zoomY` | Geser foto bulat naik/turun dalam px (negatif = naik) |
| `fokus.x`, `fokus.y` | Posisi wajah di foto dalam persen (50, 50 = tengah) |
| `fokus.zoom` | Perbesaran foto di kartu |
| `fokus.geser` | Geser foto di kartu naik/turun dalam persen (negatif = naik), berguna kalau wajah tertutup nama |

Semua field ini boleh dikosongkan. Coba ubah angkanya sedikit demi sedikit sambil refresh browser.

## Mengubah Konten Lain

Semua teks ada di `js/data/`, jadi tidak perlu menyentuh HTML:

| Mau ubah | Edit file |
|---|---|
| Nama angkatan, tagline, cerita, linimasa, sosmed | `js/data/angkatan.js` |
| Data santri putra | `js/data/santri.js` |
| Data santriwati putri | `js/data/santriwati.js` |
| Wali kelas | `js/data/waliKelas.js` |
| Struktur OSIS | `js/data/osis.js` |
| Prestasi | `js/data/prestasi.js` |
| Galeri dan kategori | `js/data/galeri.js` |
| Daftar lagu musik latar | `js/data/musik.js` (file MP3 di folder `audio/`) |
| Foto slider beranda | folder `foto/header/` (dipakai di `angkatan.js`) |

Field data santri: `nama`, `kelas` (`9.1` / `9.2`), `alamat`, `hobi`, `lanjut`, `citaCita`, `quote`, `foto`.
Field yang dikosongkan akan tampil sebagai "Belum diisi" di profil.

## Musik Latar

Pemutar musik mengambang ada di pojok kanan bawah semua halaman.

- **Intro animasi + putar otomatis.** Saat website pertama kali dibuka, tampil intro animasi (logo dan nama angkatan). Jika browser mengizinkan, web langsung terbuka dan lagu berbunyi. Jika browser memblokir suara otomatis (umum di HP), di akhir intro muncul "Ketuk untuk masuk"; ketukan itu membuka web dan langsung memutar lagu. Ubah `putarOtomatis: false` di `js/data/musik.js` untuk mematikan intro dan putar otomatis.
- Kontrol: Play/Pause, Next, Previous, progress bar (bisa diklik/digeser, juga dengan panah keyboard), durasi, volume, dan visualizer.
- Pemutar bisa dikecilkan (mode mini). Di HP, pemutar langsung tampil mini setelah dimulai supaya tidak menutupi konten.
- Setelah pengunjung menekan play, musik **dilanjutkan di halaman berikutnya** (lagu dan posisinya diingat selama tab terbuka). Karena situs ini multi-halaman, ada jeda singkat saat berpindah halaman. Jika browser (terutama iPhone) menahan putar otomatis, sentuhan pertama di halaman baru melanjutkan musik.
- Lagu yang filenya tidak ada dilewati otomatis. Jika semuanya gagal, tampil pesan singkat dan website tetap normal.
- Di iPhone, slider volume disembunyikan karena iOS mengatur volume lewat tombol fisik.

Cara memasukkan MP3: lihat **`audio/README.md`**. Daftar lagu diatur di `js/data/musik.js`.

> Lagu-lagu yang direncanakan adalah rekaman berhak cipta. Folder `audio/` sengaja dikosongkan; baca bagian hak cipta di `audio/README.md` sebelum mempublikasikan file audio.

## Deploy ke GitHub Pages

```bash
git add .
git commit -m "Update foto santri"
git push
```

Pastikan folder `foto/` ikut di-commit (cek dengan `git status`, tidak boleh ada yang berstatus `??` / *untracked*).
Lalu aktifkan di **Settings → Pages → Deploy from a branch → `main` / root**.

Kalau setelah mengubah `style.css` atau file JS hasilnya belum berubah di HP, biasanya itu cache browser. Naikkan angka `?v=` pada
tag `<link>` / `<script>` di file HTML (misalnya `style.css?v=4` jadi `?v=5`).

## Teknologi

- HTML5, CSS3, JavaScript (vanilla)
- Font: Hanken Grotesk, Outfit, dan Playfair Display (Google Fonts)
- Foto placeholder: [picsum.photos](https://picsum.photos)

## Catatan Penting

- **Nama file foto harus sama persis (huruf besar/kecil) dengan yang ditulis di `js/data/*.js`.**
  Windows tidak membedakan, tetapi hosting (GitHub Pages / Netlify) membedakan, sehingga foto bisa rusak.
- Setelah mengubah file `.js` / `.css`, naikkan angka `?v=` di semua file `.html` (sekarang `?v=30`)
  supaya browser tidak memakai versi lama dari cache.
- Halaman Organisasi hanya menampilkan bagan struktur (tanpa popup). Foto & nama OSIS di `js/data/osis.js` masih placeholder, ganti sesuai pengurus asli.
