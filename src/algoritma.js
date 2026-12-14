// ===== Tubes AKA: Jumlah & Maksimum Nilai Kuis =====
// Ganti MODE jadi "jumlah" atau "maksimum", simpan, lalu jalankan pengukuran.
const MODE = "jumlah";

// ---------- JUMLAH ----------
function jumlahIteratif(data) {
  let total = 0;
  for (let i = 0; i < data.length; i++) {
    total += data[i];
  }
  return total;
}

function jumlahRekursif(data, kiri = 0, kanan = data.length - 1) {
  if (kiri > kanan) return 0;
  if (kiri === kanan) return data[kiri];
  const tengah = Math.floor((kiri + kanan) / 2);
  return (
    jumlahRekursif(data, kiri, tengah) + jumlahRekursif(data, tengah + 1, kanan)
  );
}

// ---------- MAKSIMUM ----------
function maksIteratif(data) {
  let maks = data[0];
  for (let i = 1; i < data.length; i++) {
    if (data[i] > maks) {
      maks = data[i];
    }
  }
  return maks;
}

function maksRekursif(data, kiri = 0, kanan = data.length - 1) {
  if (kiri === kanan) return data[kiri]; // base case: satu elemen
  const tengah = Math.floor((kiri + kanan) / 2);
  const mKiri = maksRekursif(data, kiri, tengah);
  const mKanan = maksRekursif(data, tengah + 1, kanan);
  return mKiri > mKanan ? mKiri : mKanan;
}

// ---------- Penghubung ke index.html (jangan diubah) ----------
function versiIteratif(data) {
  return MODE === "jumlah" ? jumlahIteratif(data) : maksIteratif(data);
}
function versiRekursif(data) {
  return MODE === "jumlah" ? jumlahRekursif(data) : maksRekursif(data);
}

function buatData(n) {
  const data = new Array(n);
  for (let i = 0; i < n; i++) data[i] = Math.floor(Math.random() * 101);
  return data;
}

const UKURAN_N = [1000, 5000, 10000, 50000, 100000, 500000, 1000000];
const ULANG = 5;

// ---------- Pembantu Skenario & Pengukuran untuk UI ----------
function buatDataSkenario(n, skenario = "acak") {
  const arr = buatData(n);
  if (skenario === "best") {
    arr.sort((a, b) => b - a);
  } else if (skenario === "worst") {
    arr.sort((a, b) => a - b);
  }
  return arr;
}

function ukurFungsi(fn, data) {
  const mulai = performance.now();
  const hasil = fn(data);
  const selesai = performance.now();
  return { hasil, waktuMs: selesai - mulai };
}
