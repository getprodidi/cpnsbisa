import { QuestionSeed } from "./skd-questions";

export const tiuBeragamPart2: QuestionSeed[] = [
  // ================= 6. PERBANDINGAN KUANTITATIF X vs Y (10 SOAL) =================
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Kuantitatif",
    content: "Diketahui X = 1/6 + 1/3 dan Y = 50%. Hubungan yang tepat antara X dan Y adalah...",
    explanation:
      "X = 1/6 + 2/6 = 3/6 = 1/2 = 0,5. Y = 50% = 0,5. Maka X = Y.",
    options: [
      { label: "A", content: "X > Y", scoreWeight: 0 },
      { label: "B", content: "X < Y", scoreWeight: 0 },
      { label: "C", content: "X = Y", scoreWeight: 5 },
      { label: "D", content: "2X = Y", scoreWeight: 0 },
      { label: "E", content: "Hubungan tidak dapat ditentukan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Kuantitatif",
    content: "Jika a > 0, X = 3a + 5, dan Y = 3a + 2, maka hubungan antara X dan Y adalah...",
    explanation:
      "Kurangkan 3a pada kedua ruas: X - Y = (3a + 5) - (3a + 2) = 3 > 0. Jadi X > Y untuk setiap nilai a.",
    options: [
      { label: "A", content: "X > Y", scoreWeight: 5 },
      { label: "B", content: "X < Y", scoreWeight: 0 },
      { label: "C", content: "X = Y", scoreWeight: 0 },
      { label: "D", content: "X = 2Y", scoreWeight: 0 },
      { label: "E", content: "Hubungan tidak dapat ditentukan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Kuantitatif",
    content: "Diketahui X = (-3)^2 dan Y = (-2)^3. Hubungan antara X dan Y adalah...",
    explanation:
      "X = (-3) x (-3) = 9. Y = (-2) x (-2) x (-2) = -8. Karena 9 > -8, maka X > Y.",
    options: [
      { label: "A", content: "X > Y", scoreWeight: 5 },
      { label: "B", content: "X < Y", scoreWeight: 0 },
      { label: "C", content: "X = Y", scoreWeight: 0 },
      { label: "D", content: "X + Y = 0", scoreWeight: 0 },
      { label: "E", content: "Hubungan tidak dapat ditentukan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Kuantitatif",
    content:
      "Jika X adalah luas persegi dengan sisi 8 cm, dan Y adalah luas persegi panjang berukuran 10 cm x 7 cm, maka...",
    explanation:
      "X = 8 x 8 = 64 cm^2. Y = 10 x 7 = 70 cm^2. Karena 64 < 70, maka X < Y.",
    options: [
      { label: "A", content: "X > Y", scoreWeight: 0 },
      { label: "B", content: "X < Y", scoreWeight: 5 },
      { label: "C", content: "X = Y", scoreWeight: 0 },
      { label: "D", content: "X = 2Y", scoreWeight: 0 },
      { label: "E", content: "Hubungan tidak dapat ditentukan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Kuantitatif",
    content:
      "Diketahui 0 < x < 1. Jika P = x^2 dan Q = x, maka hubungan antara P dan Q adalah...",
    explanation:
      "Untuk bilangan pecahan positif di antara 0 dan 1 (misal x = 1/2), kuadratnya lebih kecil: P = (1/2)^2 = 1/4 < 1/2 = Q. Maka P < Q.",
    options: [
      { label: "A", content: "P > Q", scoreWeight: 0 },
      { label: "B", content: "P < Q", scoreWeight: 5 },
      { label: "C", content: "P = Q", scoreWeight: 0 },
      { label: "D", content: "P = 2Q", scoreWeight: 0 },
      { label: "E", content: "Hubungan tidak dapat ditentukan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Kuantitatif",
    content: "Diketahui X = 12,5% dari 120 dan Y = 1/5 dari 75. Maka hubungan antara X dan Y adalah...",
    explanation:
      "X = (1/8) x 120 = 15. Y = (1/5) x 75 = 15. Jadi X = Y.",
    options: [
      { label: "A", content: "X > Y", scoreWeight: 0 },
      { label: "B", content: "X < Y", scoreWeight: 0 },
      { label: "C", content: "X = Y", scoreWeight: 5 },
      { label: "D", content: "X = 2Y", scoreWeight: 0 },
      { label: "E", content: "Hubungan tidak dapat ditentukan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Kuantitatif",
    content: "Jika X = 2/3 dan Y = 5/8, maka hubungan antara X dan Y adalah...",
    explanation:
      "Samakan penyebut menjadi 24: X = 16/24 dan Y = 15/24. Karena 16/24 > 15/24, maka X > Y.",
    options: [
      { label: "A", content: "X > Y", scoreWeight: 5 },
      { label: "B", content: "X < Y", scoreWeight: 0 },
      { label: "C", content: "X = Y", scoreWeight: 0 },
      { label: "D", content: "3X = 2Y", scoreWeight: 0 },
      { label: "E", content: "Hubungan tidak dapat ditentukan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Kuantitatif",
    content: "Jika m^2 = 16 dan n = 4, maka hubungan antara m dan n adalah...",
    explanation:
      "Dari m^2 = 16, nilai m bisa +4 (sehingga m = n) atau -4 (sehingga m < n). Karena ada dua kemungkinan hubungan, hubungan m dan n tidak dapat ditentukan secara tunggal.",
    options: [
      { label: "A", content: "m > n", scoreWeight: 0 },
      { label: "B", content: "m < n", scoreWeight: 0 },
      { label: "C", content: "m = n", scoreWeight: 0 },
      { label: "D", content: "m = 2n", scoreWeight: 0 },
      { label: "E", content: "Hubungan m dan n tidak dapat ditentukan", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Kuantitatif",
    content: "Jika X adalah rata-rata dari {10, 14, 18} dan Y adalah median dari {9, 13, 15, 20, 22}, maka...",
    explanation:
      "X = (10 + 14 + 18) / 3 = 42 / 3 = 14. Y = nilai tengah data terurut ke-3 = 15. Karena 14 < 15, maka X < Y.",
    options: [
      { label: "A", content: "X > Y", scoreWeight: 0 },
      { label: "B", content: "X < Y", scoreWeight: 5 },
      { label: "C", content: "X = Y", scoreWeight: 0 },
      { label: "D", content: "X + Y = 30", scoreWeight: 0 },
      { label: "E", content: "Hubungan tidak dapat ditentukan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Kuantitatif",
    content: "Jika X = 3 jam 20 menit dan Y = 210 menit, maka hubungan antara X dan Y adalah...",
    explanation:
      "X = (3 x 60) + 20 = 180 + 20 = 200 menit. Y = 210 menit. Karena 200 < 210, maka X < Y.",
    options: [
      { label: "A", content: "X > Y", scoreWeight: 0 },
      { label: "B", content: "X < Y", scoreWeight: 5 },
      { label: "C", content: "X = Y", scoreWeight: 0 },
      { label: "D", content: "X = 2Y", scoreWeight: 0 },
      { label: "E", content: "Hubungan tidak dapat ditentukan", scoreWeight: 0 },
    ],
  },

  // ================= 7. ARITMETIKA SOSIAL (10 SOAL) =================
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Diskon Ganda",
    content:
      "Sebuah jaket seharga Rp400.000 mendapat diskon 25% kemudian didiskon lagi 10% dari harga setelah diskon pertama. Harga akhir yang harus dibayar adalah...",
    explanation:
      "Setelah diskon 25%: 75% x 400.000 = Rp300.000. Setelah diskon tambahan 10%: 90% x 300.000 = Rp270.000.",
    options: [
      { label: "A", content: "Rp260.000", scoreWeight: 0 },
      { label: "B", content: "Rp270.000", scoreWeight: 5 },
      { label: "C", content: "Rp280.000", scoreWeight: 0 },
      { label: "D", content: "Rp290.000", scoreWeight: 0 },
      { label: "E", content: "Rp300.000", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Bunga Tunggal Bank",
    content:
      "Sinta menabung Rp6.000.000 di koperasi dengan bunga tunggal 8% per tahun. Berapa besar bunga yang diperoleh Sinta setelah 9 bulan?",
    explanation:
      "Bunga = (9/12) x 8% x 6.000.000 = (3/4) x 480.000 = Rp360.000.",
    options: [
      { label: "A", content: "Rp240.000", scoreWeight: 0 },
      { label: "B", content: "Rp320.000", scoreWeight: 0 },
      { label: "C", content: "Rp360.000", scoreWeight: 5 },
      { label: "D", content: "Rp420.000", scoreWeight: 0 },
      { label: "E", content: "Rp480.000", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Bruto, Netto, Tara",
    content:
      "Satu karung beras memiliki berat kotor (bruto) 50 kg dengan tara sebesar 2%. Berapakah berat bersih (netto) beras dalam karung tersebut?",
    explanation:
      "Tara = 2% x 50 kg = 1 kg. Netto = Bruto - Tara = 50 - 1 = 49 kg.",
    options: [
      { label: "A", content: "47 kg", scoreWeight: 0 },
      { label: "B", content: "48 kg", scoreWeight: 0 },
      { label: "C", content: "48,5 kg", scoreWeight: 0 },
      { label: "D", content: "49 kg", scoreWeight: 5 },
      { label: "E", content: "49,5 kg", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Mencari Harga Beli dari Harga Jual & Untung",
    content:
      "Seorang pedagang menjual tas seharga Rp240.000 dan memperoleh keuntungan 20% dari harga beli. Berapakah harga beli tas tersebut?",
    explanation:
      "Harga Jual = 120% x Harga Beli -> 240.000 = (120/100) x HB -> HB = 240.000 x 100 / 120 = Rp200.000.",
    options: [
      { label: "A", content: "Rp180.000", scoreWeight: 0 },
      { label: "B", content: "Rp192.000", scoreWeight: 0 },
      { label: "C", content: "Rp200.000", scoreWeight: 5 },
      { label: "D", content: "Rp210.000", scoreWeight: 0 },
      { label: "E", content: "Rp220.000", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Persentase Kerugian",
    content:
      "Sebuah ponsel dibeli seharga Rp2.500.000 kemudian dijual kembali seharga Rp2.000.000. Persentase kerugian yang dialami adalah...",
    explanation:
      "Rugi = 2.500.000 - 2.000.000 = 500.000. Persentase rugi = (500.000 / 2.500.000) x 100% = (1/5) x 100% = 20%.",
    options: [
      { label: "A", content: "15%", scoreWeight: 0 },
      { label: "B", content: "20%", scoreWeight: 5 },
      { label: "C", content: "25%", scoreWeight: 0 },
      { label: "D", content: "30%", scoreWeight: 0 },
      { label: "E", content: "35%", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Pajak Pertambahan Nilai",
    content:
      "Sebuah printer kantor memiliki harga dasar Rp3.000.000 sebelum pajak. Jika dikenakan pajak 11%, total harga yang harus dibayar adalah...",
    explanation:
      "Pajak = 11% x 3.000.000 = Rp330.000. Total bayar = 3.000.000 + 330.000 = Rp3.330.000.",
    options: [
      { label: "A", content: "Rp3.110.000", scoreWeight: 0 },
      { label: "B", content: "Rp3.300.000", scoreWeight: 0 },
      { label: "C", content: "Rp3.330.000", scoreWeight: 5 },
      { label: "D", content: "Rp3.360.000", scoreWeight: 0 },
      { label: "E", content: "Rp3.400.000", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Harga Satuan Lusin",
    content:
      "Koperasi membeli 2 lusin buku tulis seharga Rp96.000. Jika koperasi ingin menjualnya per buah dengan keuntungan Rp1.000 per buku, berapakah harga jual per buku?",
    explanation:
      "2 lusin = 24 buku. Harga beli per buku = 96.000 / 24 = Rp4.000. Harga jual = 4.000 + 1.000 = Rp5.000.",
    options: [
      { label: "A", content: "Rp4.500", scoreWeight: 0 },
      { label: "B", content: "Rp5.000", scoreWeight: 5 },
      { label: "C", content: "Rp5.500", scoreWeight: 0 },
      { label: "D", content: "Rp6.000", scoreWeight: 0 },
      { label: "E", content: "Rp6.500", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Persentase Kenaikan Gaji/Anggaran",
    content:
      "Anggaran pelatihan pegawai naik dari Rp80.000.000 tahun lalu menjadi Rp100.000.000 tahun ini. Berapa persen kenaikan anggaran tersebut?",
    explanation:
      "Kenaikan = 100.000.000 - 80.000.000 = 20.000.000. Persentase kenaikan = (20 / 80) x 100% = 25%.",
    options: [
      { label: "A", content: "20%", scoreWeight: 0 },
      { label: "B", content: "22%", scoreWeight: 0 },
      { label: "C", content: "25%", scoreWeight: 5 },
      { label: "D", content: "30%", scoreWeight: 0 },
      { label: "E", content: "35%", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Pembagian Keuntungan Sesuai Modal",
    content:
      "Ali dan Bayu membuka usaha bersama dengan perbandingan modal 2 : 3. Pada akhir bulan usaha menghasilkan keuntungan Rp1.500.000. Berapa bagian keuntungan yang diterima Bayu?",
    explanation:
      "Total rasio = 2 + 3 = 5. Bagian Bayu = (3/5) x Rp1.500.000 = Rp900.000.",
    options: [
      { label: "A", content: "Rp600.000", scoreWeight: 0 },
      { label: "B", content: "Rp750.000", scoreWeight: 0 },
      { label: "C", content: "Rp800.000", scoreWeight: 0 },
      { label: "D", content: "Rp900.000", scoreWeight: 5 },
      { label: "E", content: "Rp1.000.000", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Tabungan Berkala",
    content:
      "Dina menyisihkan 15% dari penghasilan bulanannya sebesar Rp4.000.000 untuk dana darurat. Berapa total dana darurat yang terkumpul dalam 6 bulan?",
    explanation:
      "Tabungan per bulan = 15% x 4.000.000 = Rp600.000. Dalam 6 bulan = 6 x 600.000 = Rp3.600.000.",
    options: [
      { label: "A", content: "Rp2.400.000", scoreWeight: 0 },
      { label: "B", content: "Rp3.000.000", scoreWeight: 0 },
      { label: "C", content: "Rp3.600.000", scoreWeight: 5 },
      { label: "D", content: "Rp4.000.000", scoreWeight: 0 },
      { label: "E", content: "Rp4.200.000", scoreWeight: 0 },
    ],
  },

  // ================= 8. HIMPUNAN, SKALA, DEBIT & GEOMETRI (10 SOAL) =================
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Diagram Venn / Himpunan",
    content:
      "Dari 40 pegawai di suatu kantor, 24 orang gemar minum kopi, 20 orang gemar minum teh, dan 5 orang tidak gemar keduanya. Berapa orang pegawai yang gemar minum kopi DAN teh sekaligus?",
    explanation:
      "Gunakan rumus himpunan: Total = A + B - Irisan + Tidak keduanya -> 40 = 24 + 20 - x + 5 -> 40 = 49 - x -> x = 9 orang.",
    options: [
      { label: "A", content: "5 orang", scoreWeight: 0 },
      { label: "B", content: "7 orang", scoreWeight: 0 },
      { label: "C", content: "9 orang", scoreWeight: 5 },
      { label: "D", content: "11 orang", scoreWeight: 0 },
      { label: "E", content: "14 orang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Skala Peta",
    content:
      "Pada peta berskala 1 : 500.000, jarak antara Kota X dan Kota Y adalah 6 cm. Berapakah jarak sebenarnya antara kedua kota tersebut?",
    explanation:
      "Jarak sebenarnya = 6 cm x 500.000 = 3.000.000 cm. Karena 1 km = 100.000 cm, maka 3.000.000 / 100.000 = 30 km.",
    options: [
      { label: "A", content: "15 km", scoreWeight: 0 },
      { label: "B", content: "25 km", scoreWeight: 0 },
      { label: "C", content: "30 km", scoreWeight: 5 },
      { label: "D", content: "35 km", scoreWeight: 0 },
      { label: "E", content: "300 km", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Debit & Volume",
    content:
      "Sebuah keran mengalirkan air dengan debit 15 liter/menit untuk mengisi bak kosong berkapasitas 360 liter. Berapa menit waktu yang diperlukan hingga bak terisi penuh?",
    explanation:
      "Waktu = Volume / Debit = 360 / 15 = 24 menit.",
    options: [
      { label: "A", content: "18 menit", scoreWeight: 0 },
      { label: "B", content: "20 menit", scoreWeight: 0 },
      { label: "C", content: "22 menit", scoreWeight: 0 },
      { label: "D", content: "24 menit", scoreWeight: 5 },
      { label: "E", content: "26 menit", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Geometri Keliling & Luas",
    content:
      "Sebuah ruang rapat berbentuk persegi panjang memiliki panjang 12 meter dan lebar 8 meter. Jika sekeliling ruangan akan dipasang lis kayu, berapa panjang total lis kayu yang dibutuhkan?",
    explanation:
      "Keliling persegi panjang = 2 x (panjang + lebar) = 2 x (12 + 8) = 2 x 20 = 40 meter.",
    options: [
      { label: "A", content: "20 meter", scoreWeight: 0 },
      { label: "B", content: "32 meter", scoreWeight: 0 },
      { label: "C", content: "40 meter", scoreWeight: 5 },
      { label: "D", content: "48 meter", scoreWeight: 0 },
      { label: "E", content: "96 meter", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Geometri Volume Balok",
    content:
      "Sebuah kotak arsip berbentuk balok berukuran panjang 40 cm, lebar 30 cm, dan tinggi 25 cm. Berapakah volume kotak arsip tersebut dalam satuan liter (1 liter = 1.000 cm^3)?",
    explanation:
      "Volume = 40 x 30 x 25 = 30.000 cm^3. Dibagi 1.000 = 30 liter.",
    options: [
      { label: "A", content: "20 liter", scoreWeight: 0 },
      { label: "B", content: "25 liter", scoreWeight: 0 },
      { label: "C", content: "30 liter", scoreWeight: 5 },
      { label: "D", content: "35 liter", scoreWeight: 0 },
      { label: "E", content: "40 liter", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Geometri Luas Segitiga",
    content:
      "Sebuah taman kecil berbentuk segitiga siku-siku memiliki alas 14 meter dan tinggi 10 meter. Luas taman tersebut adalah...",
    explanation:
      "Luas segitiga = 1/2 x alas x tinggi = 1/2 x 14 x 10 = 70 m^2.",
    options: [
      { label: "A", content: "35 m^2", scoreWeight: 0 },
      { label: "B", content: "60 m^2", scoreWeight: 0 },
      { label: "C", content: "70 m^2", scoreWeight: 5 },
      { label: "D", content: "120 m^2", scoreWeight: 0 },
      { label: "E", content: "140 m^2", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Geometri Lingkaran",
    content:
      "Sebuah meja bundar memiliki jari-jari 70 cm. Dengan pi = 22/7, berapakah keliling meja bundar tersebut?",
    explanation:
      "Keliling lingkaran = 2 x pi x r = 2 x (22/7) x 70 = 2 x 22 x 10 = 440 cm.",
    options: [
      { label: "A", content: "220 cm", scoreWeight: 0 },
      { label: "B", content: "330 cm", scoreWeight: 0 },
      { label: "C", content: "440 cm", scoreWeight: 5 },
      { label: "D", content: "480 cm", scoreWeight: 0 },
      { label: "E", content: "616 cm", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: KPK Jadwal Bersama",
    content:
      "Petugas A melakukan inspeksi server setiap 4 hari sekali, sedangkan Petugas B setiap 6 hari sekali. Jika hari ini keduanya melakukan inspeksi bersama, berapa hari lagi mereka akan melakukan inspeksi bersama berikutnya?",
    explanation:
      "Cari Kelipatan Persekutuan Terkecil (KPK) dari 4 dan 6: kelipatan 4 = {4, 8, 12, ...}, kelipatan 6 = {6, 12, ...}. Maka KPK = 12 hari lagi.",
    options: [
      { label: "A", content: "8 hari", scoreWeight: 0 },
      { label: "B", content: "10 hari", scoreWeight: 0 },
      { label: "C", content: "12 hari", scoreWeight: 5 },
      { label: "D", content: "18 hari", scoreWeight: 0 },
      { label: "E", content: "24 hari", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: FPB Paket Bantuan",
    content:
      "Panitia bakti sosial memiliki 36 paket beras dan 48 paket minyak goreng yang akan dibagikan merata ke sebanyak-banyaknya keluarga dengan isi tiap keluarga sama banyak. Berapa jumlah maksimal keluarga yang menerima bantuan?",
    explanation:
      "Cari Faktor Persekutuan Terbesar (FPB) dari 36 dan 48: 36 = 2^2 x 3^2, 48 = 2^4 x 3. Maka FPB = 2^2 x 3 = 12 keluarga.",
    options: [
      { label: "A", content: "6 keluarga", scoreWeight: 0 },
      { label: "B", content: "8 keluarga", scoreWeight: 0 },
      { label: "C", content: "12 keluarga", scoreWeight: 5 },
      { label: "D", content: "16 keluarga", scoreWeight: 0 },
      { label: "E", content: "18 keluarga", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Rata-rata Gabungan Dua Kelas",
    content:
      "Kelas A berjumlah 20 siswa dengan rata-rata nilai 70, sedangkan Kelas B berjumlah 30 siswa dengan rata-rata nilai 80. Rata-rata nilai gabungan kedua kelas adalah...",
    explanation:
      "Total nilai = (20 x 70) + (30 x 80) = 1.400 + 2.400 = 3.800. Total siswa = 20 + 30 = 50. Rata-rata gabungan = 3.800 / 50 = 76.",
    options: [
      { label: "A", content: "74", scoreWeight: 0 },
      { label: "B", content: "75", scoreWeight: 0 },
      { label: "C", content: "76", scoreWeight: 5 },
      { label: "D", content: "77", scoreWeight: 0 },
      { label: "E", content: "78", scoreWeight: 0 },
    ],
  },

  // ================= 9. KECEPATAN, PEKERJA, KOMBINATORIKA & PELUANG (10 SOAL) =================
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Kecepatan Susul-Menyusul",
    content:
      "Sepeda motor berangkat pukul 07.00 dengan kecepatan 40 km/jam. Satu jam kemudian (pukul 08.00), sebuah mobil menyusul dari titik dan jalur yang sama dengan kecepatan 60 km/jam. Pada pukul berapa mobil tepat menyusul sepeda motor?",
    explanation:
      "Selisih jarak awal saat pukul 08.00 = 1 jam x 40 km/jam = 40 km. Selisih kecepatan = 60 - 40 = 20 km/jam. Waktu menyusul = 40 / 20 = 2 jam setelah pukul 08.00 = pukul 10.00.",
    options: [
      { label: "A", content: "09.00", scoreWeight: 0 },
      { label: "B", content: "09.30", scoreWeight: 0 },
      { label: "C", content: "10.00", scoreWeight: 5 },
      { label: "D", content: "10.30", scoreWeight: 0 },
      { label: "E", content: "11.00", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Proyek Terhenti di Tengah Jalan",
    content:
      "Suatu proyek ditargetkan selesai dalam 20 hari oleh 12 pekerja. Setelah berjalan 5 hari, proyek terhenti selama 3 hari karena hujan lebat. Agar selesai tepat pada jadwal semula, berapa jumlah TAMBAHAN pekerja yang dibutuhkan?",
    explanation:
      "Sisa beban kerja setelah 5 hari = (20 - 5) x 12 = 15 x 12 = 180 orang-hari. Sisa hari efektif = 20 - 5 - 3 = 12 hari. Pekerja dibutuhkan = 180 / 12 = 15 orang. Tambahan pekerja = 15 - 12 = 3 orang.",
    options: [
      { label: "A", content: "2 orang", scoreWeight: 0 },
      { label: "B", content: "3 orang", scoreWeight: 5 },
      { label: "C", content: "4 orang", scoreWeight: 0 },
      { label: "D", content: "5 orang", scoreWeight: 0 },
      { label: "E", content: "15 orang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Kombinasi Pemilihan Delegasi",
    content:
      "Dari 6 pegawai terbaik akan dipilih 2 orang secara acak untuk mewakili instansi mengikuti seminar nasional (tanpa membedakan jabatan). Berapa banyak cara pemilihan berbeda yang mungkin?",
    explanation:
      "Karena urutan tidak diperhatikan, gunakan Kombinasi C(6, 2) = (6 x 5) / (2 x 1) = 15 cara.",
    options: [
      { label: "A", content: "12 cara", scoreWeight: 0 },
      { label: "B", content: "15 cara", scoreWeight: 5 },
      { label: "C", content: "18 cara", scoreWeight: 0 },
      { label: "D", content: "30 cara", scoreWeight: 0 },
      { label: "E", content: "36 cara", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Permutasi Jabatan",
    content:
      "Dari 5 kandidat pengurus koperasi, akan dipilih 1 Ketua dan 1 Sekretaris. Berapa banyak susunan pengurus berbeda yang dapat dibentuk?",
    explanation:
      "Karena jabatan berbeda (urutan diperhatikan), gunakan Permutasi P(5, 2) = 5 x 4 = 20 susunan.",
    options: [
      { label: "A", content: "10 susunan", scoreWeight: 0 },
      { label: "B", content: "15 susunan", scoreWeight: 0 },
      { label: "C", content: "20 susunan", scoreWeight: 5 },
      { label: "D", content: "25 susunan", scoreWeight: 0 },
      { label: "E", content: "60 susunan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Peluang Dadu",
    content:
      "Sebuah dadu bersisi enam dilempar sekali. Peluang munculnya mata dadu bilangan genap (2, 4, atau 6) adalah...",
    explanation:
      "Ruang sampel = {1, 2, 3, 4, 5, 6} (6 kejadian). Kejadian genap = {2, 4, 6} (3 kejadian). Peluang = 3/6 = 1/2.",
    options: [
      { label: "A", content: "1/6", scoreWeight: 0 },
      { label: "B", content: "1/3", scoreWeight: 0 },
      { label: "C", content: "1/2", scoreWeight: 5 },
      { label: "D", content: "2/3", scoreWeight: 0 },
      { label: "E", content: "5/6", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Peluang Dua Koin",
    content:
      "Dua keping uang logam identik dilempar secara bersamaan satu kali. Peluang munculnya keduanya sisi Gambar (G, G) adalah...",
    explanation:
      "Ruang sampel 2 koin = {AA, AG, GA, GG} (4 kemungkinan). Kejadian (G, G) ada 1. Peluang = 1/4.",
    options: [
      { label: "A", content: "1/4", scoreWeight: 5 },
      { label: "B", content: "1/3", scoreWeight: 0 },
      { label: "C", content: "1/2", scoreWeight: 0 },
      { label: "D", content: "3/4", scoreWeight: 0 },
      { label: "E", content: "1", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Jabat Tangan",
    content:
      "Dalam sebuah pertemuan terdapat 8 pejabat yang seluruhnya saling berjabat tangan tepat satu kali satu sama lain. Berapa total jabat tangan yang terjadi?",
    explanation:
      "Jumlah jabat tangan = C(8, 2) = (8 x 7) / 2 = 28 kali.",
    options: [
      { label: "A", content: "16 kali", scoreWeight: 0 },
      { label: "B", content: "24 kali", scoreWeight: 0 },
      { label: "C", content: "28 kali", scoreWeight: 5 },
      { label: "D", content: "32 kali", scoreWeight: 0 },
      { label: "E", content: "56 kali", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Tiga Variabel",
    content:
      "Diketahui perbandingan A : B = 2 : 3 dan B : C = 3 : 5. Jika jumlah A + B + C = 100, berapakah nilai C?",
    explanation:
      "Karena rasio B sudah sama (3), maka A : B : C = 2 : 3 : 5. Total rasio = 2 + 3 + 5 = 10. Nilai C = (5/10) x 100 = 50.",
    options: [
      { label: "A", content: "20", scoreWeight: 0 },
      { label: "B", content: "30", scoreWeight: 0 },
      { label: "C", content: "40", scoreWeight: 0 },
      { label: "D", content: "50", scoreWeight: 5 },
      { label: "E", content: "60", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Kecepatan Berpapasan Beda Waktu Berangkat",
    content:
      "Jarak Kota M dan Kota N adalah 230 km. Bus A berangkat dari M ke N pukul 07.00 dengan kecepatan 50 km/jam. Pada pukul 08.00, Bus B berangkat dari N menuju M dengan kecepatan 40 km/jam. Pada pukul berapa kedua bus berpapasan?",
    explanation:
      "Pada pukul 08.00, Bus A sudah menempuh 1 x 50 = 50 km. Sisa jarak = 230 - 50 = 180 km. Kecepatan gabungan = 50 + 40 = 90 km/jam. Waktu berpapasan setelah 08.00 = 180 / 90 = 2 jam -> pukul 10.00.",
    options: [
      { label: "A", content: "09.30", scoreWeight: 0 },
      { label: "B", content: "10.00", scoreWeight: 5 },
      { label: "C", content: "10.30", scoreWeight: 0 },
      { label: "D", content: "11.00", scoreWeight: 0 },
      { label: "E", content: "11.30", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Frekuensi Harapan",
    content:
      "Peluang sebuah komponen elektronik lolos uji kualitas adalah 0,95. Jika diproduksi 600 komponen, berapa banyak komponen yang diperkirakan TIDAK lolos uji kualitas?",
    explanation:
      "Peluang tidak lolos = 1 - 0,95 = 0,05. Frekuensi harapan tidak lolos = 0,05 x 600 = 30 komponen.",
    options: [
      { label: "A", content: "15 komponen", scoreWeight: 0 },
      { label: "B", content: "25 komponen", scoreWeight: 0 },
      { label: "C", content: "30 komponen", scoreWeight: 5 },
      { label: "D", content: "45 komponen", scoreWeight: 0 },
      { label: "E", content: "570 komponen", scoreWeight: 0 },
    ],
  },

  // ================= 10. FIGURAL & SPASIAL (10 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Serial Rotasi 90 Derajat",
    content:
      "Perhatikan pola rotasi panah searah jarum jam sebesar 90 derajat setiap langkah berikut:\n[ ▲ ] -> [ ▶ ] -> [ ▼ ] -> [ ◀ ] -> [ ? ]\nSimbol berikutnya yang tepat adalah...",
    explanation:
      "Arah panah berputar 90 derajat searah jarum jam: Atas (▲) -> Kanan (▶) -> Bawah (▼) -> Kiri (◀) -> kembali ke Atas (▲).",
    options: [
      { label: "A", content: "▲ (Menghadap Atas)", scoreWeight: 5 },
      { label: "B", content: "▶ (Menghadap Kanan)", scoreWeight: 0 },
      { label: "C", content: "▼ (Menghadap Bawah)", scoreWeight: 0 },
      { label: "D", content: "◀ (Menghadap Kiri)", scoreWeight: 0 },
      { label: "E", content: "◆ (Belah Ketupat)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Ketidaksamaan Pola (Odd One Out)",
    content:
      "Dari lima pasangan bangun simbol berikut, empat pasangan mengikuti aturan 'bangun luar berisi bangun yang SAMA tetapi berlawanan warna (hitam vs putih)'. Manakah pasangan yang BERBEDA (tidak mengikuti pola)?",
    explanation:
      "Opsi A (■ □), B (● ○), C (▲ △), dan E (◆ ◇) masing-masing adalah pasangan bangun identik berbeda isian hitam-putih. Opsi D (■ ○) memasangkan dua bangun berbeda (persegi dengan lingkaran).",
    options: [
      { label: "A", content: "■ dan □", scoreWeight: 0 },
      { label: "B", content: "● dan ○", scoreWeight: 0 },
      { label: "C", content: "▲ dan △", scoreWeight: 0 },
      { label: "D", content: "■ dan ○", scoreWeight: 5 },
      { label: "E", content: "◆ dan ◇", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Matriks 3x3 (Sudut/Simbol)",
    content:
      "Perhatikan matriks simbol 3x3 berikut (setiap baris memuat tepat satu ●, satu ■, dan satu ▲):\nBaris 1:  ●   ■   ▲\nBaris 2:  ■   ▲   ●\nBaris 3:  ▲   ●   [ ? ]\nSimbol yang tepat mengisi tanda tanya (?) adalah...",
    explanation:
      "Pada baris 3 sudah terdapat ▲ dan ●. Agar setiap baris (dan setiap kolom) memiliki ketiga simbol tepat satu kali, posisi kosong harus diisi ■.",
    options: [
      { label: "A", content: "●", scoreWeight: 0 },
      { label: "B", content: "■", scoreWeight: 5 },
      { label: "C", content: "▲", scoreWeight: 0 },
      { label: "D", content: "◆", scoreWeight: 0 },
      { label: "E", content: "○", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Analogi Jumlah Sisi",
    content:
      "Perhatikan analogi bangun datar berdasarkan jumlah sisinya:\nSegitiga (3 sisi) : Persegi (4 sisi) = Segilima (5 sisi) : ...",
    explanation:
      "Pola bertambah +1 sisi: 3 sisi -> 4 sisi, maka 5 sisi (segilima) berpasangan dengan 6 sisi (segienam / heksagon).",
    options: [
      { label: "A", content: "Lingkaran (0 sudut)", scoreWeight: 0 },
      { label: "B", content: "Segiempat (4 sisi)", scoreWeight: 0 },
      { label: "C", content: "Segienam / Heksagon (6 sisi)", scoreWeight: 5 },
      { label: "D", content: "Segidelapan / Oktagon (8 sisi)", scoreWeight: 0 },
      { label: "E", content: "Segisepuluh (10 sisi)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Serial Pertambahan Elemen",
    content:
      "Perhatikan barisan pola simbol berikut:\n[ ● ] -> [ ● ○ ] -> [ ● ○ ● ] -> [ ● ○ ● ○ ] -> [ ? ]\nPola kelima yang tepat adalah...",
    explanation:
      "Setiap langkah bertambah 1 lingkaran di sisi kanan dengan warna selang-seling (hitam, putih, hitam, putih, hitam). Maka pola ke-5 adalah ● ○ ● ○ ●.",
    options: [
      { label: "A", content: "● ○ ● ○ ○", scoreWeight: 0 },
      { label: "B", content: "○ ● ○ ● ○", scoreWeight: 0 },
      { label: "C", content: "● ○ ● ○ ●", scoreWeight: 5 },
      { label: "D", content: "● ● ○ ○ ●", scoreWeight: 0 },
      { label: "E", content: "● ○ ● ● ●", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Jaring-jaring Kubus",
    content:
      "Sebuah jaring-jaring kubus berbentuk huruf 'T' memiliki 4 persegi berurutan vertikal bernomor 1 (paling atas), 2, 3, 4 (paling bawah), serta 2 sayap di kiri dan kanan persegi nomor 1 bernomor 5 (kiri) dan 6 (kanan). Jika dilipat menjadi kubus, sisi nomor 1 akan berhadapan tepat dengan sisi nomor...",
    explanation:
      "Pada deretan lurus 4 sisi (1-2-3-4), sisi yang dipisahkan tepat satu kotak akan saling berhadapan: 1 berhadapan dengan 3, 2 berhadapan dengan 4, dan kedua sayap (5 dan 6) saling berhadapan.",
    options: [
      { label: "A", content: "Nomor 2", scoreWeight: 0 },
      { label: "B", content: "Nomor 3", scoreWeight: 5 },
      { label: "C", content: "Nomor 4", scoreWeight: 0 },
      { label: "D", content: "Nomor 5", scoreWeight: 0 },
      { label: "E", content: "Nomor 6", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Pencerminan Horizontal",
    content:
      "Jika susunan simbol [ ◀  ■  ●  ▶ ] dicerminkan terhadap cermin datar vertikal di sebelah kanannya, urutan bayangan yang tampak dari kiri ke kanan adalah...",
    explanation:
      "Pencerminan vertikal membalik urutan kiri-kanan sekaligus membalik arah panah horizontal: ▶ paling kanan menjadi ◀ paling kiri, diikuti ●, ■, lalu ◀ paling kiri menjadi ▶ paling kanan -> [ ◀  ●  ■  ▶ ].",
    options: [
      { label: "A", content: "[ ▶  ●  ■  ◀ ]", scoreWeight: 0 },
      { label: "B", content: "[ ◀  ●  ■  ▶ ]", scoreWeight: 5 },
      { label: "C", content: "[ ◀  ■  ●  ▶ ]", scoreWeight: 0 },
      { label: "D", content: "[ ▶  ■  ●  ◀ ]", scoreWeight: 0 },
      { label: "E", content: "[ ●  ■  ◀  ▶ ]", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Pergerakan Titik Sudut",
    content:
      "Sebuah titik hitam berada di sudut Kiri-Atas sebuah persegi. Titik tersebut berpindah 1 sudut searah jarum jam pada setiap langkah:\nLangkah 1: Kiri-Atas -> Langkah 2: Kanan-Atas -> Langkah 3: Kanan-Bawah.\nDi sudut manakah titik tersebut berada pada Langkah ke-6?",
    explanation:
      "Siklus 4 sudut: 1=Kiri-Atas, 2=Kanan-Atas, 3=Kanan-Bawah, 4=Kiri-Bawah, 5=Kiri-Atas, 6=Kanan-Atas.",
    options: [
      { label: "A", content: "Kiri-Atas", scoreWeight: 0 },
      { label: "B", content: "Kanan-Atas", scoreWeight: 5 },
      { label: "C", content: "Kanan-Bawah", scoreWeight: 0 },
      { label: "D", content: "Kiri-Bawah", scoreWeight: 0 },
      { label: "E", content: "Tengah persegi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Ketidaksamaan Sifat Simetri",
    content:
      "Di antara lima huruf kapital berikut: A, H, M, T, dan F, huruf manakah yang TIDAK memiliki sumbu simetri lipat vertikal (kiri-kanan)?",
    explanation:
      "Huruf A, H, M, dan T seluruhnya simetris bila dilipat vertikal di tengah. Huruf F tidak memiliki sumbu simetri vertikal maupun horizontal.",
    options: [
      { label: "A", content: "A", scoreWeight: 0 },
      { label: "B", content: "H", scoreWeight: 0 },
      { label: "C", content: "M", scoreWeight: 0 },
      { label: "D", content: "T", scoreWeight: 0 },
      { label: "E", content: "F", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Kubus Satuan",
    content:
      "Sebuah kubus besar berukuran 3 x 3 x 3 tersusun dari 27 kubus satuan kecil, lalu seluruh permukaan luarnya dicat biru. Berapa banyak kubus satuan kecil yang memiliki tepat 3 sisi berwarna biru?",
    explanation:
      "Kubus satuan yang terkena cat pada tepat 3 sisi hanyalah kubus-kubus yang terletak di titik sudut (pojok) kubus besar. Setiap kubus selalu memiliki tepat 8 titik sudut, sehingga jawabannya 8 kubus satuan.",
    options: [
      { label: "A", content: "6 kubus satuan", scoreWeight: 0 },
      { label: "B", content: "8 kubus satuan", scoreWeight: 5 },
      { label: "C", content: "12 kubus satuan", scoreWeight: 0 },
      { label: "D", content: "18 kubus satuan", scoreWeight: 0 },
      { label: "E", content: "27 kubus satuan", scoreWeight: 0 },
    ],
  },
];
