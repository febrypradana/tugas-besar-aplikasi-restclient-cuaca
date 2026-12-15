const formPrakiraan = document.getElementById("form-prakiraan");
const inputKotaPrakiraan = document.getElementById("input-kota-prakiraan");
const pesanPrakiraan = document.getElementById("pesan-prakiraan");
const kontenPrakiraan = document.getElementById("konten-prakiraan");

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

async function renderPrakiraanHarian(namaKota) {
  if (!pesanPrakiraan || !kontenPrakiraan) return;

  const kotaAman = escapeHTML(namaKota);
  pesanPrakiraan.innerHTML = `<p class="muted">Memuat prakiraan 7 hari untuk "${kotaAman}"...</p>`;
  kontenPrakiraan.innerHTML = "";

  try {
    const lokasi = await cariKoordinatKota(namaKota);
    const dataCuaca = await ambilCuacaOpenMeteo(lokasi.latitude, lokasi.longitude);

    const daily = dataCuaca?.daily;
    if (!daily || !Array.isArray(daily.time) || daily.time.length === 0) {
      throw new Error("Data prakiraan harian tidak tersedia untuk lokasi ini.");
    }

    const units = dataCuaca?.daily_units ?? {};
    const suhuUnit = escapeHTML(units.temperature_2m_max || units.temperature_2m_min || "°C");
    const anginUnit = escapeHTML(units.wind_speed_10m_max || "km/h");

    const infoWilayah = [lokasi.nama, lokasi.wilayah, lokasi.negara]
      .filter(Boolean)
      .map((bagian) => escapeHTML(bagian))
      .join(", ");

    pesanPrakiraan.innerHTML = `<h2 style="margin-top:12px;">📍 ${infoWilayah || kotaAman}</h2>`;

    kontenPrakiraan.innerHTML = daily.time
      .map((tanggal, i) => {
        const kodeCuaca = daily.weather_code?.[i];
        const suhuMaks = formatAngkaBulat(daily.temperature_2m_max?.[i]);
        const suhuMin = formatAngkaBulat(daily.temperature_2m_min?.[i]);
        const anginMaks = escapeHTML(formatNilai(daily.wind_speed_10m_max?.[i]));
        const peluangHujan = escapeHTML(formatNilai(daily.precipitation_probability_max?.[i] ?? 0));
        const tanggalAman = escapeHTML(tanggal);
        const ikonAman = escapeHTML(ikonCuacaWMO(kodeCuaca));
        const deskripsiAman = escapeHTML(deskripsiWMO(kodeCuaca));

        return `
          <div class="item-card">
            <div class="forecast-date">${tanggalAman}</div>
            <div class="forecast-icon">${ikonAman}</div>
            <div class="forecast-temp">
              Maks: <strong>${suhuMaks} ${suhuUnit}</strong><br>
              Min: <strong>${suhuMin} ${suhuUnit}</strong>
            </div>
            <div class="forecast-meta">${deskripsiAman}</div>
            <div class="forecast-meta">Angin Maks: ${anginMaks} ${anginUnit}</div>
            <div class="forecast-meta">Peluang Hujan: ${peluangHujan}%</div>
          </div>
        `;
      })
      .join("");
  } catch (error) {
    const pesanError = escapeHTML(error?.message || "Terjadi kesalahan saat memuat prakiraan cuaca.");
    pesanPrakiraan.innerHTML = `<div class="error-box">${pesanError}</div>`;
  }
}

if (formPrakiraan && inputKotaPrakiraan) {
  formPrakiraan.addEventListener("submit", (event) => {
    event.preventDefault();
    const kota = inputKotaPrakiraan.value.trim();
    if (kota) {
      renderPrakiraanHarian(kota);
    }
  });
}

renderPrakiraanHarian("Bandung");