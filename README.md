# Menghitung Jumlah dan Nilai Maksimum Kuis Mahasiswa dengan Algoritma Iteratif vs Rekursif

> Tugas Besar Analisis Kompleksitas Algoritma · Kelas SS1SE-08-REG-01 · Gasal 2025/2026
> Nomor studi kasus (Bank Referensi Tubes): 5

## 1. Judul
Menghitung Jumlah dan Nilai Maksimum Kuis Mahasiswa dengan Algoritma Iteratif vs Rekursif

## 2. Anggota Kelompok
Kelompok: **King Frydan Kompa Kompa**

| NIM | Nama Lengkap | Kontribusi |
|---|---|---|
| 108082500003 | Muhammad Farras Ramadhan | (isi) |
| 108082500004 | Haikal Ammar Waluya | (isi) |
| 108082500012 | Frydan Yodha Pratama | Ketua kelompok, repositori, README, kode algoritma |
| 108082530003 | Fatih Abdurrahman Didar | (isi) |

## 3. Deskripsi Studi Kasus
Program ini menerima sekumpulan nilai kuis dari satu mata kuliah dalam bentuk array, lalu menghitung **total seluruh nilai** dan **nilai tertinggi** yang diperoleh mahasiswa.

**Dataset:** data simulasi berupa bilangan bulat 0 sampai 100 yang dibangkitkan secara acak, disimpan dalam array satu kolom (nilai kuis).
- Untuk demo program: 20 nilai kuis.
- Untuk pengukuran running time: n = 1.000; 5.000; 10.000; 50.000; 100.000; 500.000; 1.000.000.

**Fitur aplikasi:**
- Membangkitkan data nilai kuis sebanyak n.
- Menghitung total nilai dan nilai maksimum dengan versi iteratif dan rekursif.
- Mengukur running time kedua versi untuk berbagai n, lalu menampilkan tabel dan grafik.

## 4. Deskripsi Dua Algoritma

### 4.1 Versi Iteratif
Membaca array dari indeks pertama sampai terakhir dengan perulangan `for`.

```javascript
function jumlahIteratif(data) {
  let total = 0;
  for (let i = 0; i < data.length; i++) {
    total += data[i];
  }
  return total;
}

function maksIteratif(data) {
  let maks = data[0];
  for (let i = 1; i < data.length; i++) {
    if (data[i] > maks) {
      maks = data[i];
    }
  }
  return maks;
}
```

### 4.2 Versi Rekursif
Array dibagi dua bagian (kiri dan kanan) memakai **indeks**, bukan memotong array, supaya tidak ada salinan array. Kedalaman rekursi hanya sekitar log n sehingga aman untuk n besar.

- **Base case:** bagian hanya berisi satu elemen (`kiri === kanan`), kembalikan elemen itu.
- **Recursive case:** hitung bagian kiri dan bagian kanan, lalu gabungkan (jumlahkan, atau ambil yang lebih besar).

```javascript
function jumlahRekursif(data, kiri = 0, kanan = data.length - 1) {
  if (kiri > kanan) return 0;
  if (kiri === kanan) return data[kiri];
  const tengah = Math.floor((kiri + kanan) / 2);
  return jumlahRekursif(data, kiri, tengah) + jumlahRekursif(data, tengah + 1, kanan);
}

function maksRekursif(data, kiri = 0, kanan = data.length - 1) {
  if (kiri === kanan) return data[kiri];
  const tengah = Math.floor((kiri + kanan) / 2);
  const mKiri = maksRekursif(data, kiri, tengah);
  const mKanan = maksRekursif(data, tengah + 1, kanan);
  return mKiri > mKanan ? mKiri : mKanan;
}
```

### 4.3 Alasan Pemilihan
Menjumlahkan dan mencari nilai maksimum adalah masalah dasar yang harus melihat seluruh elemen, sehingga cocok untuk membandingkan dua pendekatan dengan kelas kompleksitas yang sama (O(n)). Dengan begitu, perbedaan yang terlihat di grafik berasal dari cara kerjanya (perulangan vs pemanggilan fungsi), bukan dari kelas yang berbeda. Pada maksimum, ada pernyataan `if` yang membuat best case dan worst case dapat dianalisis.

## 5. Cara Menjalankan Aplikasi
```bash
git clone https://github.com/jezettx/tubes-aka-jumlah-maksimum-array.git
cd tubes-aka-jumlah-maksimum-array/src
# buka index.html di browser (atau pakai ekstensi Live Server di VS Code)
```
Tidak perlu instalasi tambahan, cukup browser. Untuk mengukur topik tertentu, ubah `MODE` di `src/algoritma.js` menjadi `"jumlah"` atau `"maksimum"`, simpan, lalu klik **Jalankan pengukuran**.

## 6. Screenshot Aplikasi
Tampilan aplikasi (mode jumlah):

![Tampilan aplikasi mode jumlah](screenshots/grafik-jumlah.png)

## 7. Grafik Perbandingan Running Time

### 7.1 Jumlah
![Grafik running time jumlah](screenshots/grafik-jumlah.png)

| n (ukuran masukan) | Iteratif (ms) | Rekursif (ms) |
|---|---|---|
| 1000 | 0.0400 | 0.0600 |
| 5000 | 0.0200 | 0.0600 |
| 10000 | 0.0000 | 0.1200 |
| 50000 | 0.0200 | 0.4600 |
| 100000 | 0.0400 | 0.9800 |
| 500000 | 0.2000 | 4.8800 |
| 1000000 | 0.5400 | 9.7800 |

### 7.2 Maksimum
![Grafik running time maksimum](screenshots/grafik-maksimum.png)

| n (ukuran masukan) | Iteratif (ms) | Rekursif (ms) |
|---|---|---|
| 1000 | 0.0200 | 0.0400 |
| 5000 | 0.0000 | 0.0800 |
| 10000 | 0.0000 | 0.1200 |
| 50000 | 0.0000 | 0.4800 |
| 100000 | 0.0400 | 1.1000 |
| 500000 | 0.1800 | 4.8200 |
| 1000000 | 0.3800 | 9.5800 |

**Cara mengukur:** waktu diukur dengan `performance.now()`. Setiap n diukur 5 kali lalu diambil rata-ratanya. Yang diukur hanya proses algoritma, bukan proses menampilkan tabel atau grafik. Data dibuat sekali untuk setiap n dan dipakai sama oleh kedua versi. Nilai 0.0000 ms pada n kecil muncul karena waktunya lebih kecil dari ketelitian pengukur, jadi pembacaan difokuskan pada n besar.

## 8. Tabel Kelas Kompleksitas

| Masalah | Versi | Relasi / Hitungan | Best case | Worst case | Average case | Kelas |
|---|---|---|---|---|---|---|
| Jumlah | Iteratif | T(n) = c1 + c2(n+1) + c3·n | sama dengan worst | (c2+c3)n + (c1+c2) | sama dengan worst | O(n) |
| Jumlah | Rekursif | T(n) = 2T(n/2) + c, T(1) = c0 | sama dengan worst | linear | sama dengan worst | O(n) |
| Maksimum | Iteratif | T(n) = c1 + c2·n + c3(n-1) + c4·k | data menurun (k = 0) | data menaik (k = n-1) | (isi) | O(n) |
| Maksimum | Rekursif | T(n) = 2T(n/2) + c, T(1) = c0 | sama dengan worst | linear | sama dengan worst | O(n) |

Keterangan: k adalah berapa kali baris `maks = data[i]` dijalankan.

**Jumlah iteratif.** Inisialisasi `total = 0` dilakukan sekali (c1). Pengecekan kondisi `for` dilakukan n + 1 kali (c2), termasuk pengecekan terakhir saat loop berhenti. Penjumlahan dilakukan n kali (c3).
T(n) = c1 + c2(n+1) + c3·n = (c2 + c3)n + (c1 + c2), maka T(n) = O(n). Tidak ada perbedaan best dan worst case karena setiap iterasi selalu melakukan hal yang sama.

**Maksimum iteratif.** Baris `maks = data[i]` hanya jalan kalau ada elemen yang lebih besar dari maksimum sementara.
- Best case: data **menurun**, elemen pertama sudah yang terbesar, baris itu tidak pernah dijalankan (k = 0).
- Worst case: data **menaik**, setiap elemen lebih besar dari sebelumnya, baris itu dijalankan n-1 kali.
Perbandingan `data[i] > maks` tetap dilakukan n-1 kali di semua kasus, jadi keduanya O(n).

**Jumlah dan maksimum rekursif (metode substitusi).** Array dibagi dua, lalu hasil kedua bagian digabung dengan biaya tetap c:
T(n) = 2T(n/2) + c
= 4T(n/4) + 2c + c
= 8T(n/8) + 4c + 2c + c
= ...
= 2^k · T(n/2^k) + (2^k - 1)c

Berhenti saat n/2^k = 1, yaitu k = log2 n, sehingga 2^k = n:
T(n) = n·T(1) + (n - 1)c = n·c0 + (n - 1)c, maka T(n) = O(n).

Pada versi rekursif, jumlah perbandingan atau penjumlahan tidak bergantung pada urutan data, jadi best, worst, dan average case sama.

## 9. Analisis Perbandingan

**Sesuai teori?** Untuk jumlah, grafik kedua versi berbentuk garis lurus naik. Saat n naik 10 kali lipat (100.000 ke 1.000.000), waktu iteratif naik dari 0,04 ms ke 0,54 ms dan rekursif dari 0,98 ms ke 9,78 ms, yaitu sekitar 10 kali lipat. Ini sesuai hitungan T(n) = O(n) untuk kedua versi. (Analisis maksimum: Untuk maksimum, hasilnya serupa: kedua versi berbentuk garis lurus naik. Saat n naik dari 500.000 ke 1.000.000 (2 kali lipat), waktu rekursif naik dari 4,82 ms ke 9,58 ms (sekitar 2 kali lipat), sesuai O(n). Versi iteratif juga naik sekitar 2 kali lipat (0,18 ms ke 0,38 ms), tetapi angkanya sangat kecil sehingga pembacaannya kurang stabil. Versi iteratif tetap jauh lebih cepat karena versi rekursif membuat sekitar 2n pemanggilan fungsi.)

**Mana yang lebih cepat?** Versi iteratif lebih cepat, sekitar 18 kali pada n = 1.000.000, walaupun kelasnya sama. Penyebabnya adalah overhead pemanggilan fungsi: versi rekursif melakukan sekitar 2n pemanggilan fungsi, dan tiap pemanggilan menyimpan data di call stack, sedangkan versi iteratif hanya mengulang di dalam satu fungsi.

**Kapan memakai yang mana?** Untuk masalah sederhana seperti ini, versi iteratif lebih tepat karena lebih cepat dan hemat memori. Versi rekursif bagi dua tetap berguna sebagai latihan dan aman dari stack overflow karena kedalamannya hanya sekitar log n. Versi rekursif satu per satu (`hitung(A, i)`) akan gagal pada n besar karena kedalaman rekursinya n.

## 10. Referensi
1. Levitin, A. *Introduction to the Design and Analysis of Algorithms*, 3rd ed.
2. Neapolitan, R. *Foundations of Algorithms*, 5th ed.
3. Dataset: data simulasi nilai kuis, dibangkitkan secara acak dengan `Math.random()`.