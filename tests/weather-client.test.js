import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT_DIR = path.resolve(import.meta.dirname, "..");

async function fetchDenganRetry(url, percobaan = 2) {
  let errorTerakhir;
  for (let i = 0; i <= percobaan; i++) {
    try {
      const res = await fetch(url);
      if (res.status === 429 || res.status >= 500) {
        errorTerakhir = new Error(`HTTP ${res.status} dari ${url}`);
        await new Promise((r) => setTimeout(r, 500 * (i + 1)));
        continue;
      }
      return res;
    } catch (err) {
      errorTerakhir = err;
      await new Promise((r) => setTimeout(r, 500 * (i + 1)));
    }
  }
  throw errorTerakhir;
}

test("TC-01: File utama proyek tersedia di repository", () => {
  const wajibAda = [
    "index.html",
    "css/style.css",
    "js/api.js",
    "js/beranda.js",
    ".gitignore"
  ];

  for (const fileRelatif of wajibAda) {
    const targetPath = path.join(ROOT_DIR, fileRelatif);
    assert.equal(fs.existsSync(targetPath), true, `File ${fileRelatif} harus ada`);
  }
});

test("TC-02: Struktur dasar index.html valid dan memuat script utama", () => {
  const htmlContent = fs.readFileSync(path.join(ROOT_DIR, "index.html"), "utf8");

  assert.match(htmlContent, /<!DOCTYPE html>/i);
  assert.match(htmlContent, /<form[^>]*id=["']form-beranda["']/i);
  assert.match(htmlContent, /<input[^>]*id=["']input-kota-beranda["']/i);
  assert.match(htmlContent, /<script[^>]*src=["']js\/api\.js["']/i);
  assert.match(htmlContent, /<script[^>]*src=["']js\/beranda\.js["']/i);
});

test("TC-03: Sintaks JavaScript pada js/api.js dan js/beranda.js valid", () => {
  const jsFiles = ["js/api.js", "js/beranda.js"];

  for (const fileRelatif of jsFiles) {
    const targetPath = path.join(ROOT_DIR, fileRelatif);
    assert.doesNotThrow(() => {
      execFileSync(process.execPath, ["--check", targetPath], { stdio: "pipe" });
    }, `Sintaks ${fileRelatif} tidak valid`);
  }
});

test("TC-04: Konfigurasi endpoint Open-Meteo tidak kosong dan berformat HTTPS", () => {
  const apiSource = fs.readFileSync(path.join(ROOT_DIR, "js/api.js"), "utf8");

  const geocodingMatch = apiSource.match(/OPEN_METEO_GEOCODING_API\s*=\s*["']([^"']+)["']/);
  const forecastMatch = apiSource.match(/OPEN_METEO_FORECAST_API\s*=\s*["']([^"']+)["']/);

  assert.ok(geocodingMatch && geocodingMatch[1].trim().length > 0, "OPEN_METEO_GEOCODING_API tidak boleh kosong");
  assert.ok(forecastMatch && forecastMatch[1].trim().length > 0, "OPEN_METEO_FORECAST_API tidak boleh kosong");
  assert.match(geocodingMatch[1], /^https:\/\//);
  assert.match(forecastMatch[1], /^https:\/\//);
});

test("TC-05: Endpoint Open-Meteo mengembalikan status HTTP 200", async () => {
  const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=Kediri&count=1&language=id&format=json";
  const forecastUrl = "https://api.open-meteo.com/v1/forecast?latitude=-7.8166&longitude=112.0113&current=temperature_2m&timezone=auto";

  const geoRes = await fetchDenganRetry(geoUrl);
  const forecastRes = await fetchDenganRetry(forecastUrl);

  assert.equal(geoRes.status, 200, `Geocoding API harus mengembalikan status 200 (dapat ${geoRes.status})`);
  assert.equal(forecastRes.status, 200, `Forecast API harus mengembalikan status 200 (dapat ${forecastRes.status})`);
});

test("TC-06: Respons JSON Open-Meteo memiliki struktur data lokasi dan cuaca yang valid", async () => {
  const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=Kediri&count=1&language=id&format=json";
  const geoRes = await fetchDenganRetry(geoUrl);
  assert.equal(geoRes.status, 200, `Geocoding API harus mengembalikan status 200 (dapat ${geoRes.status})`);
  const geoData = await geoRes.json();

  assert.ok(Array.isArray(geoData.results) && geoData.results.length > 0, "results pada geocoding harus berupa array berisi data");
  const lokasi = geoData.results[0];
  assert.equal(typeof lokasi.latitude, "number");
  assert.equal(typeof lokasi.longitude, "number");

  const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lokasi.latitude)}&longitude=${encodeURIComponent(lokasi.longitude)}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
  const forecastRes = await fetchDenganRetry(forecastUrl);
  assert.equal(forecastRes.status, 200, `Forecast API harus mengembalikan status 200 (dapat ${forecastRes.status})`);
  const forecastData = await forecastRes.json();

  assert.ok(forecastData && typeof forecastData === "object", "forecastData harus berupa objek");
  assert.ok(forecastData.current && typeof forecastData.current === "object", "forecastData.current harus berupa objek");
  assert.equal(typeof forecastData.current.temperature_2m, "number");
  assert.ok(forecastData.daily && typeof forecastData.daily === "object", "forecastData.daily harus berupa objek");
  assert.ok(Array.isArray(forecastData.daily.time) && forecastData.daily.time.length > 0);
});