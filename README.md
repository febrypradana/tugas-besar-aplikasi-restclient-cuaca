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
