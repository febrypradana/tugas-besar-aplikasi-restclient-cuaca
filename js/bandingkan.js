const KOTA_AWAL = ["Kediri", "Jakarta", "Surabaya", "Yogyakarta"];
let daftarKotaAktif = [...KOTA_AWAL];

const formTambahKota = document.getElementById("form-tambah-kota");
const inputTambahKota = document.getElementById("input-tambah-kota");
const btnResetKota = document.getElementById("btn-reset-kota");
const pesanBandingkan = document.getElementById("pesan-bandingkan");
const kontenBandingkan = document.getElementById("konten-bandingkan");

function escapeHTML(nilai) {
  return String(nilai ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatAngkaBulat(nilai, fallback = "-") {
  const angka = Number(nilai);
  return Number.isFinite(angka) ? String(Math.round(angka)) : fallback;
}

function formatNilai(nilai, fallback = "-") {
  if (nilai === null || nilai === undefined || nilai === "") {
    return fallback;
  }
  return String(nilai);
}

async function renderPerbandinganKota() {
  if (!pesanBandingkan || !kontenBandingkan) return;

  const daftarTampil = escapeHTML(daftarKotaAktif.join(", "));
  pesanBandingkan.innerHTML = `<p class="muted">Memuat data cuaca untuk ${daftarTampil}...</p>`;
  kontenBandingkan.innerHTML = "";

  try {
    const hasil = await Promise.all(
      daftarKotaAktif.map(async (kota) => {
        const lokasi = await cariKoordinatKota(kota);
        const dataCuaca = await ambilCuacaOpenMeteo(lokasi.latitude, lokasi.longitude);
        return {
          kotaDiminta: kota,
          lokasi,
          current: dataCuaca?.current ?? {},
          units: dataCuaca?.current_units ?? {}
        };
      })
    );

    pesanBandingkan.innerHTML = "";
    kontenBandingkan.innerHTML = hasil
      .map(({ kotaDiminta, lokasi, current, units }) => {
        const namaKotaTampil = escapeHTML(lokasi?.nama || kotaDiminta);
        const kodeCuaca = current?.weather_code;
        const ikonAman = escapeHTML(ikonCuacaWMO(kodeCuaca));
        const deskripsiAman = escapeHTML(deskripsiWMO(kodeCuaca));
        const suhuBulat = formatAngkaBulat(current?.temperature_2m);
        const suhuUnit = escapeHTML(units?.temperature_2m || "°C");
        const lembap = escapeHTML(formatNilai(current?.relative_humidity_2m));
        const lembapUnit = escapeHTML(units?.relative_humidity_2m || "%");
        const angin = escapeHTML(formatNilai(current?.wind_speed_10m));
        const anginUnit = escapeHTML(units?.wind_speed_10m || "km/h");

        return `
          <div class="item-card">
            <div class="compare-city">${namaKotaTampil}</div>
            <div class="compare-icon">${ikonAman}</div>
            <div class="stat-value">${suhuBulat} ${suhuUnit}</div>
            <div class="compare-detail"><strong>${deskripsiAman}</strong></div>
            <div class="compare-detail">Kelembapan: ${lembap}${lembapUnit}</div>
            <div class="compare-detail">Angin: ${angin} ${anginUnit}</div>
          </div>
        `;
      })
      .join("");
  } catch (error) {
    const pesanError = escapeHTML(error?.message || "Gagal memuat data perbandingan cuaca.");
    pesanBandingkan.innerHTML = `<div class="error-box">${pesanError}</div>`;
  }
}

if (formTambahKota && inputTambahKota) {
  formTambahKota.addEventListener("submit", async (event) => {
    event.preventDefault();
    const kotaBaru = inputTambahKota.value.trim();
    if (!kotaBaru) return;

    const sudahAda = daftarKotaAktif.some(
      (k) => k.toLowerCase() === kotaBaru.toLowerCase()
    );
    if (sudahAda) {
      pesanBandingkan.innerHTML = `<div class="error-box">Kota "${escapeHTML(kotaBaru)}" sudah ada dalam daftar perbandingan.</div>`;
      return;
    }

    daftarKotaAktif.push(kotaBaru);
    inputTambahKota.value = "";
    await renderPerbandinganKota();
  });
}

if (btnResetKota) {
  btnResetKota.addEventListener("click", () => {
    daftarKotaAktif = [...KOTA_AWAL];
    renderPerbandinganKota();
  });
}

renderPerbandinganKota();