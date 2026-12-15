🌦️ Portal Informasi Cuaca — REST Client

Aplikasi web RESTful Client tanpa backend perantara untuk menyajikan informasi kondisi cuaca terkini, radar cuaca interaktif, prakiraan harian hingga 7 hari ke depan, serta perbandingan cuaca antar kota secara real-time.
Proyek ini dikembangkan oleh Kelompok 4 (Kelas 3C) untuk Tugas Besar Software Testing (REST Client & CI/CD) dengan memanfaatkan Public API dari katalog public-apis/public-apis.

✨ Fitur Utama

1. Beranda (index.html)
    - Pencarian Lokasi Real-Time: Mencari kondisi cuaca berdasarkan nama kota (lokasi default: Kediri, dilengkapi tombol reset ke lokasi awal).
    - Kartu Cuaca Utama: Menampilkan suhu aktual, suhu terasa (apparent temperature), ikon & deskripsi kondisi cuaca (berdasarkan kode WMO), kecepatan angin, arah angin dalam mata angin Indonesia, kelembapan udara, serta peringatan dini cuaca.
    - Radar Cuaca Interaktif: Integrasi peta radar cuaca dari Windy.com yang otomatis menyesuaikan koordinat kota terpilih.
    - Pratinjau Prakiraan Harian: Ringkasan prakiraan cuaca harian di bagian bawah halaman.

2. Prakiraan Cuaca 7 Hari (prakiraan.html)
    - Menampilkan proyeksi cuaca harian hingga 7 hari ke depan (kota default: Bandung).
    - Informasi per hari mencakup tanggal, ikon & deskripsi cuaca, suhu maksimum & minimum, kecepatan angin maksimum, serta peluang hujan (precipitation probability).

3. Bandingkan Cuaca Antar Kota (bandingkan.html)
    - Membandingkan kondisi cuaca terkini di beberapa kota secara simultan menggunakan Promise.all (daftar awal: Kediri, Jakarta, Surabaya, Yogyakarta).
    - Mendukung penambahan kota baru secara dinamis (dengan validasi duplikasi) serta tombol Reset Kota untuk kembali ke daftar awal.

4. Tentang Aplikasi (about.html)
    - Menyajikan informasi tujuan pengembangan, spesifikasi endpoint Public API yang digunakan, serta profil tim pengembang.

🔌 Spesifikasi Public API

Aplikasi ini mengonsumsi data meteorologi berformat JSON secara langsung di sisi klien (client-side) tanpa memerlukan API key:
- Open-Meteo Geocoding API
Endpoint: https://geocoding-api.open-meteo.com/v1/search
Kegunaan: Mengubah nama kota menjadi koordinat latitude dan longitude.

- Open-Meteo Weather Forecast API
Endpoint: https://api.open-meteo.com/v1/forecast
Kegunaan: Mengambil data cuaca saat ini (current) dan prakiraan 7 hari (daily) dengan timezone=auto.

- Windy Embed Radar
Endpoint: https://embed.windy.com/embed2.html
Kegunaan: Menampilkan lapisan radar cuaca interaktif berdasarkan koordinat lokasi.
  
🛠️ Teknologi yang Digunakan

- Frontend: HTML5, CSS3, Vanilla JavaScript (ES6+ fetch, async/await, Promise.all)
- Public API: Open-Meteo (Geocoding & Forecast) dan Windy Embed
- Version Control & Kolaborasi: Git, GitHub (Branch & Pull Request workflow)
- Pengujian & CI/CD (dalam pengembangan): Node.js Test Runner & GitHub Actions


📁 Struktur Proyek

project-besar-web-cuaca/
├── css/
│   └── style.css          # Stylesheet global dan komponen UI
├── js/
│   ├── api.js             # Integrasi Open-Meteo API & helper kode WMO / arah angin
│   ├── beranda.js         # Logika halaman Beranda & embed radar Windy
│   ├── prakiraan.js       # Logika halaman Prakiraan Cuaca 7 Hari
│   └── bandingkan.js      # Logika halaman Perbandingan Cuaca Antar Kota
├── tests/
│   └── .gitkeep           # Direktori untuk skrip pengujian otomatis
├── index.html             # Halaman utama (Cuaca saat ini & radar)
├── prakiraan.html         # Halaman prakiraan cuaca 7 hari
├── bandingkan.html        # Halaman perbandingan cuaca antar kota
├── about.html             # Halaman tentang aplikasi, API, dan tim
└── .gitignore             # Daftar file/folder yang diabaikan Git


🚀 Cara Menjalankan Secara Lokal

Karena aplikasi ini berjalan sepenuhnya di sisi klien (static web), Anda tidak memerlukan instalasi dependensi atau konfigurasi API key:

Clone repositori ini:

git clone https://github.com/febrypradana/tugas-besar-aplikasi-restclient-cuaca.git
cd tugas-besar-aplikasi-restclient-cuaca


Jalankan di browser:

Cara cepat: Buka file index.html langsung di browser pilihan Anda.

Menggunakan server lokal (disarankan): Gunakan ekstensi Live Server di VS Code, atau jalankan perintah berikut di terminal:

# Menggunakan Python 3
python3 -m http.server 8080


Lalu buka http://localhost:8080 pada browser.


👥 Tim Pengembang (Kelompok 4 — Kelas 3C)

Nandana Febry Pradana (2413030117) — Maintainer (Ketua Tim)
Tanggung Jawab: Pengelolaan repositori GitHub, setup CI/CD GitHub Actions, review & merge Pull Request, serta pengembangan halaman Beranda.
File Terkait: index.html, js/api.js, js/beranda.js

Firda Dwi Agustina (2413030087) — Developer 1
Tanggung Jawab: Pengembangan fitur Prakiraan Cuaca 7 Hari serta pembuatan test case pengujian API.
File Terkait: prakiraan.html, js/prakiraan.js

Yessinta Dwi Rahayu (2413030074) — Developer 2
Tanggung Jawab: Pengembangan fitur Perbandingan Cuaca Antar Kota serta pembuatan test case pengujian file/sintaks.
File Terkait: bandingkan.html, js/bandingkan.js

Nanda Firstyanto Putra (2413030046) — Developer 3
Tanggung Jawab: Perancangan antarmuka global, pengembangan halaman Tentang Aplikasi, serta penyusunan dokumentasi & laporan praktikum.
File Terkait: css/style.css, about.html, README.md
