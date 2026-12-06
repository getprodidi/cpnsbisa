import type { MaterialSeedInput } from "./twk";

export const TIU_MATERIALS: MaterialSeedInput[] = [
  {
    topicSlug: "tiu-silogisme",
    slug: "tiu-verbal-silogisme-dan-analogi",
    title: "TIU Verbal 2026: Silogisme 3 Premis, Premis Narasi, Ekuivalensi & Kuantor",
    summary:
      "Rangkuman lengkap penalaran logis TIU 2026 (KepmenPANRB 674/2026): Silogisme 3 Premis, 2-3 Premis Narasi, Modus Ponens/Tollens, Kontraposisi, Hukum De Morgan, serta penarikan simpulan berkuantor (Semua/Sebagian).",
    estimatedReadMin: 13,
    orderNumber: 8,
    contentMarkdown: `## 1. Posisi Silogisme dalam Ujian TIU 2026
Berdasarkan **KepmenPANRB No. 674/2026**, nilai ambang batas TIU adalah **80** (35 soal, maksimal 175). Pada edisi 2026, Silogisme ditingkatkan dari pola 2 premis pendek menjadi **Silogisme 3 Premis, 2 Premis Narasi, dan 3 Premis Narasi**. Subtes ini tetap menjadi ladang poin tercepat jika Anda memetakan teks menjadi simbol logika dan **tidak menggunakan perasaan atau asumsi luar teks**.

> **Aturan Emas Silogisme:** Anggap semua premis di soal **100% BENAR**, meskipun terdengar aneh di dunia nyata. Jangan pernah menambahkan asumsi baru yang tidak tertulis di premis.

## 2. Tiga Hukum Penarikan Simpulan Implikasi (Jika p, maka q)

| Kaidah Logika | Premis 1 | Premis 2 | Simpulan Sah |
| :--- | :--- | :--- | :--- |
| **Modus Ponens** | p -> q | p | **q** |
| **Modus Tollens** | p -> q | ~q (tidak q) | **~p (tidak p)** |
| **Silogisme Hipotetis** | p -> q | q -> r | **p -> r** |

### Kesalahan Logika (Fallacy) yang Sering Jadi Jebakan!
- Premis: \`p -> q\` dan \`~p\` -> **TIDAK DAPAT DISIMPULKAN \`~q\`**!
  - Contoh: *"Jika hujan, jalan basah."* Fakta: *"Tidak hujan."* Simpulan *"Jalan tidak basah"* adalah **SALAH**, karena jalan bisa saja basah karena disiram.
- Premis: \`p -> q\` dan \`q\` -> **TIDAK DAPAT DISIMPULKAN \`p\`**!
  - Contoh: *"Jika lulus SKD, ikut SKB."* Fakta: *"Andi ikut SKB."* Tidak otomatis pasti jalur reguler jika soal tidak menyatakan syarat satu-satunya.

## 3. Ekuivalensi Implikasi & Hukum De Morgan (Wajib Hafal!)
Sering kali simpulan sah (\`p -> q\`) tidak ditulis apa adanya di pilihan ganda, melainkan diubah ke bentuk **ekuivalennya**:

| Pernyataan Awal | Bentuk Ekuivalen (Nilai Kebenaran Sama) | Negasi / Ingkarannya |
| :--- | :--- | :--- |
| \`p -> q\` | **Kontraposisi**: \`~q -> ~p\` | \`p ∧ ~q\` (p **dan** tidak q) |
| \`p -> q\` | **Disjungsi**: \`~p ∨ q\` (tidak p **atau** q) | \`p ∧ ~q\` |
| \`p ∧ q\` (p dan q) | \`q ∧ p\` | **De Morgan**: \`~p ∨ ~q\` (tidak p **atau** tidak q) |
| \`p ∨ q\` (p atau q) | \`q ∨ p\` | **De Morgan**: \`~p ∧ ~q\` (tidak p **dan** tidak q) |

### Contoh Kontraposisi
- Premis 1: *"Jika rajin berlatih CAT, maka skor TIU meningkat."* (\`p -> q\`)
- Premis 2: *"Jika skor TIU meningkat, maka peluang lolos besar."* (\`q -> r\`)
- Simpulan langsung: \`p -> r\` (*Jika rajin berlatih CAT, maka peluang lolos besar*).
- Bentuk Kontraposisi yang **100% SAH**: \`~r -> ~p\` (*Jika peluang lolos tidak besar, maka tidak rajin berlatih CAT*).

## 4. Kaidah Silogisme Berkuantor (Semua / Sebagian)
Perhatikan 4 hukum cepat untuk premis yang memakai kata **Semua/Setiap** (kuantor universal) dan **Sebagian/Beberapa/Ada** (kuantor eksistensial):

1. **Semua + Semua = Semua** (jika ada syarat penghubung yang persis sama).
2. **Semua + Sebagian = Sebagian** (jika salah satu premis memuat *sebagian/beberapa/ada*, maka simpulan **WAJIB** memuat *sebagian/beberapa/ada*, bukan *semua*).
3. **Sebagian + Sebagian = Tidak dapat ditarik simpulan pasti** (kecuali sangat jelas merujuk irisan individu yang sama).
4. **Positif + Negatif = Negatif** (jika salah satu premis memuat *tidak/bukan*, simpulan bersifat negatif).

### Arti Kata "Sebagian / Beberapa" dalam Logika
- Dalam logika formal, *"Sebagian A adalah B"* artinya **minimal ada 1 anggota A yang merupakan B** (tidak otomatis berarti "sebagian lainnya bukan B").
- Ingkaran dari **"Semua A adalah B"** adalah **"Ada/Sebagian A yang bukan B"** (bukan *"Semua A bukan B"*!).
- Ingkaran dari **"Ada A yang B"** adalah **"Semua A bukan B"**.

## 5. Contoh Soal Mini & Langkah Cepat
**Premis 1:** Semua peserta yang membawa kartu ujian diperbolehkan masuk ruang CAT.
**Premis 2:** Sebagian peserta sesi pagi tidak diperbolehkan masuk ruang CAT.
- **Langkah Cepat**:
  - Premis 1: \`Kartu -> Masuk\` (\`p -> q\`).
  - Premis 2: Sebagian sesi pagi \`~Masuk\` (\`~q\`).
  - Gabungkan Modus Tollens (\`~q -> ~p\`) + aturan Kuantor (\`Semua + Sebagian = Sebagian\`):
  - **Simpulan Sah**: *Sebagian peserta sesi pagi tidak membawa kartu ujian.*

## 6. Upgrade Kisi-Kisi 2026: Silogisme 3 Premis & Premis Narasi
Pada SKD 2026, premis sering dibungkus menjadi paragraf cerita atau disusun dalam 3 rantai syarat sekaligus:
1. **Rantai 3 Premis (Silogisme Hipotetis Berjenjang)**:
   - \`P1: A -> B\`, \`P2: B -> C\`, \`P3: C -> D\` => Simpulan sah: **\`A -> D\`** atau kontraposisinya **\`~D -> ~A\`**.
   - Jika \`P3\` berupa fakta negasi \`~C\`, mundurkan satu per satu dengan Modus Tollens: \`~C -> ~B -> ~A\`.
2. **Membongkar Premis Narasi (2 atau 3 Premis dalam Paragraf)**:
   - Abaikan kalimat latar belakang atau keterangan tambahan (nama kota, jabatan, tahun).
   - Garis bawahi kata kunci penanda logika: *apabila/jika/setiap/seluruh* (implikasi/universal), *sebagian/beberapa/ada* (eksistensial), *hanya jika* (perhatikan arah: *"A hanya jika B"* berarti \`A -> B\`!), dan *kecuali* (\`~syarat -> akibat\`).
3. **Contoh 3 Premis Narasi**:
   - *"Setiap pegawai yang menguasai audit digital mendapat penugasan proyek nasional. Semua peserta proyek nasional wajib mengikuti diklat di Jakarta. Ternyata Rina tidak mengikuti diklat di Jakarta."*
   - Pemetaan: \`Audit -> Proyek\`, \`Proyek -> Diklat\`, fakta \`~Diklat\`. Rantai: \`Audit -> Diklat\`, maka dengan Modus Tollens: **Rina tidak menguasai audit digital** (dan tidak mendapat penugasan proyek nasional).`,
  },
  {
    topicSlug: "tiu-analogi",
    slug: "tiu-verbal-analogi-hubungan-kata-padanan",
    title: "TIU Verbal Analogi (Arsip 2024): 12 Pola Hubungan Kata & Jembatan Kalimat",
    summary:
      "Catatan arsip kurikulum SKD 2024: materi Analogi 2 kata/kalimat telah digantikan oleh Penalaran Induktif pada KepmenPANRB 674/2026. Tetap tersedia sebagai referensi latihan logika bahasa tambahan.",
    estimatedReadMin: 9,
    orderNumber: 22,
    contentMarkdown: `## 1. Format Soal Analogi di CAT BKN Terbaru
Soal TIU Analogi kini hadir dalam dua format:
1. **Analogi Pasangan Kata**: \`DOKTER : STETOSKOP = ... : ...\`
2. **Analogi Kalimat (Format Terbaru BKN)**: *"Hubungan objek pada kalimat 'Petani menggunakan cangkul untuk mengolah sawah' setara dengan kalimat..."*

## 2. Teknik Jembatan Kalimat (3 Langkah Anti-Salah)
1. **Buat kalimat penghubung yang spesifik** antara kata kiri dan kata kanan pada soal.
   - Jangan terlalu umum (misal: *"Dokter berhubungan dengan stetoskop"*).
   - Buat spesifik: *"Dokter menggunakan alat utama berupa stetoskop untuk bekerja."*
2. **Pertahankan ARAH hubungan (Kiri -> Kanan)**.
   - Jika soal adalah \`Profesi : Alat\`, jawaban \`Gergaji : Tukang Kayu\` adalah **SALAH** karena arahnya terbalik!
3. **Samakan kelas kata** (Kata Benda : Kata Kerja, Kata Sifat : Kata Benda, dst.).

## 3. Dua Belas Pola Hubungan Kata Paling Sering Keluar

| No | Jenis Hubungan | Contoh Pasangan | Jembatan Kalimat |
| :--- | :--- | :--- | :--- |
| 1 | **Sinonim (Persamaan)** | \`DELIK : PELANGGARAN\` | Delik memiliki arti yang sama dengan pelanggaran |
| 2 | **Antonim (Lawan Kata)** | \`STATIS : DINAMIS\` | Statis berlawanan makna dengan dinamis |
| 3 | **Sebab - Akibat** | \`KEMARAU : KEKERINGAN\` | Kemarau menyebabkan terjadinya kekeringan |
| 4 | **Alat - Profesi** | \`KOMPAS : NAKHODA\` | Kompas digunakan oleh nakhoda |
| 5 | **Bahan Baku - Produk** | \`KEDELAI : TEMPE\` | Kedelai diolah menjadi tempe |
| 6 | **Bagian - Keseluruhan** | \`BAIT : PUISI\` | Kumpulan bait membentuk puisi |
| 7 | **Tingkatan / Intensitas** | \`HANGAT : PANAS\` | Tingkat lebih tinggi dari hangat adalah panas |
| 8 | **Fungsi / Kegunaan** | \`REM : MENGHENTIKAN\` | Rem berfungsi untuk menghentikan |
| 9 | **Tempat Aktivitas** | \`HAKIM : PENGADILAN\` | Hakim bertugas di pengadilan |
| 10 | **Sifat Khas / Karakteristik** | \`ES : DINGIN\` | Es memiliki sifat khas dingin |
| 11 | **Ilmu - Objek Kajian** | \`ORNITOLOGI : BURUNG\` | Ornitologi adalah ilmu yang mempelajari burung |
| 12 | **Satuan - Besaran** | \`AMPERE : ARUS LISTRIK\` | Ampere adalah satuan untuk mengukur arus listrik |

## 4. Trik Khusus Analogi Kalimat (Format Baru)
Jika soal berupa kalimat utuh seperti: *"Penulis menyusun naskah sebelum diterbitkan oleh penerbit"*, pecah polanya menjadi rumus peran:
\`[Pelaku 1] + [aksi membuat] + [karya] + sebelum + [aksi publikasi] + [Pelaku 2]\`
Cocokkan satu per satu struktur peran pada pilihan A sampai E. Biasanya ada 2 opsi yang mirip, bedakan lewat **urutan kronologis (sebelum/sesudah)** atau **pasif/aktifnya**.

> **Jebakan Sering Muncul:** Pilihan pengecoh sering memakai **topik yang sama dengan soal** (misal soal tentang rumah sakit, pengecohnya juga tentang obat/pasien) padahal pola hubungannya salah! Abaikan kemiripan tema, fokus 100% pada **kesamaan pola hubungan**.`,
  },
  {
    topicSlug: "tiu-analitis",
    slug: "tiu-verbal-penalaran-analitis-urutan-meja",
    title: "TIU Penalaran Analitis 2026: Memperkuat/Memperlemah Argumen, Urutan & Jadwal",
    summary:
      "Strategi sistematis TIU Analitis 2026 (KepmenPANRB 674/2026): membedah soal baru Memperkuat & Memperlemah Argumen, ditambah notasi cepat urutan peringkat, meja bundar, distribusi kategori, jadwal, dan rute.",
    estimatedReadMin: 12,
    orderNumber: 10,
    contentMarkdown: `## 1. Empat Tipe Utama Soal Penalaran Analitis
Penalaran analitis menguji kemampuan menyusun informasi bersyarat secara runtut. Ada 4 tipe klasik yang selalu muncul di TIU CPNS:
1. **Urutan / Peringkat (Ranking)**: Lebih tinggi, lebih cepat, lebih tua, skor lebih besar.
2. **Posisi Duduk Berjajar (Linear)**: Kursi nomor 1 sampai 6, kiri-kanan, bersebelahan, di ujung.
3. **Posisi Meja Bundar (Sirkular)**: Berhadapan, searah jarum jam, di antara dua orang.
4. **Penjadwalan & Pengelompokan (Kombinasi)**: Memilih tim 3 dari 6 orang, jadwal piket Senin-Jumat dengan syarat "jika A ikut maka B tidak ikut".

## 2. Aturan Notasi Cepat di Kertas Coretan
Jangan pernah membaca ulang paragraf berkali-kali! Ubah kalimat syarat langsung menjadi simbol:
- **"A lebih tinggi dari B"** -> \`A > B\`
- **"C tidak lebih cepat dari D"** -> \`C <= D\` (atau \`D >= C\`)
- **"E selalu di sebelah F"** -> \`[EF]\` atau \`[FE]\` (ikat dalam satu blok)
- **"G tidak mau bersebelahan dengan H"** -> \`G x H\`
- **"Jika K dipilih, maka L juga dipilih"** -> \`K -> L\` (ingat kontraposisinya: jika \`~L\` maka \`~K\`!)

## 3. Strategi Khusus Tiap Tipe

### A. Tipe Urutan / Peringkat
- Cari **syarat paling pasti (jangkar)** terlebih dahulu, misal *"D berada di urutan ketiga"* atau *"A selalu lebih besar dari semua kecuali E"*.
- Susun garis horizontal dari kiri (terbesar/tercepat) ke kanan (terkecil/terlambat).
- Jika ada elemen yang tidak terhubung pasti (misal \`B\` dan \`C\` sama-sama di bawah \`A\` tapi tidak diketahui mana yang lebih tinggi), biarkan dalam cabang agar tidak salah menyimpulkan.

### B. Tipe Meja Bundar (Sirkular)
- Gambar lingkaran dengan titik kursi **simetris** (untuk 6 kursi, buat 3 pasang titik yang saling berhadapan).
- **Kunci Meja Bundar**: Mulailah dari petunjuk **"X duduk berhadapan dengan Y"**, lalu masukkan orang yang duduk di kanan/kiri X (ingat posisi kanan-kiri dilihat dari sudut pandang orang yang duduk menghadap pusat meja!).
- Pada meja bundar genap (6 orang), dua orang berhadapan dipisahkan tepat oleh **2 orang** di kiri dan **2 orang** di kanan.

### C. Tipe Kombinasi / Pemilihan Tim
- Sering kali cara tercepat BUKAN mencari semua kemungkinan, melainkan **mengeliminasi pilihan A-E** menggunakan syarat terketat satu per satu!
  - Cek syarat 1 (misal \`A\` dan \`B\` tidak boleh bersama) -> coret opsi yang memuat A dan B sekaligus.
  - Cek syarat 2 (misal jika ada \`C\` wajib ada \`D\`) -> coret opsi yang ada C tanpa D.
  - Biasanya tersisa tepat **1 jawaban benar dalam 20 detik**.

## 4. Contoh Soal Mini & Sketsa Penyelesaian
**Soal:** Enam pegawai (A, B, C, D, E, F) duduk melingkar menghadap meja bundar.
- A berhadapan dengan D.
- B duduk tepat di sebelah kanan A.
- C berhadapan dengan B.
- E duduk di antara D dan B.
Siapakah yang duduk tepat di sebelah kiri A?

**Sketsa Cepat (6 posisi searah jarum jam: 1-2-3-4-5-6)**:
1. Taruh \`A\` di posisi 1 (bawah, menghadap atas/tengah). Maka \`D\` berhadapan di posisi 4 (atas).
2. Sebelah kanan \`A\` (karena A menghadap ke dalam) adalah posisi 2 -> taruh \`B\` di posisi 2.
3. \`C\` berhadapan dengan \`B\` (posisi 2) -> taruh \`C\` di posisi 5.
4. \`E\` di antara \`D\` (4) dan \`B\` (2) -> taruh \`E\` di posisi 3.
5. Tersisa posisi 6 untuk \`F\`. Posisi 6 berada tepat di sebelah kiri \`A\`.
- **Jawaban**: **F**.

## 5. Materi Baru SKD 2026: Memperkuat & Memperlemah Argumen
Pada KepmenPANRB 674/2026, subtopik Analitis menambahkan uji evaluasi kualitas argumen berbasis teks singkat:
1. **Anatomi Argumen**: \`Bukti / Premis\` + \`[Asumsi Tersembunyi]\` -> \`Klaim / Simpulan\`.
2. **Cara Cepat MEMPERLEMAH Argumen**:
   - Temukan **faktor penyebab alternatif** (hasil naik bukan karena X, melainkan karena Y).
   - Temukan **bias sampel / kelemahan data** (sampel terlalu kecil, tidak mewakili populasi).
   - Temukan **contoh penyangkal langsung** (X terjadi, tetapi akibatnya justru sebaliknya).
3. **Cara Cepat MEMPERKUAT Argumen**:
   - Singkirkan penyebab alternatif (buktikan faktor lain tetap sama).
   - Berikan data kelompok pembanding (kontrol) yang konsisten dengan klaim.
   - Buktikan mekanisme sebab-akibat antara premis dan klaim benar terjadi.
4. **Jebakan Opsi**: Opsi yang hanya **mengulang kalimat soal**, membahas topik di luar cakupan klaim, atau berisi opini emosional tanpa kaitan kausal **selalu salah**.`,
  },
  {
    topicSlug: "tiu-deret-berhitung",
    slug: "tiu-numerik-deret-angka-pola-berhitung-cepat",
    title: "TIU Numerik 2026: Berhitung Setara, Deret Angka, Matriks Deret & Pola Tabel",
    summary:
      "Panduan lengkap Berhitung & Deret SKD 2026: operasi pecahan, materi baru Perkalian Setara & Pembagian Setara, 10 pola deret angka/huruf, serta pola baru Matriks Deret dan Pola Bilangan Tabel.",
    estimatedReadMin: 14,
    orderNumber: 11,
    contentMarkdown: `## 1. Sepuluh Pola Deret Angka & Huruf yang Wajib Dikenali
Jika dalam 10 detik Anda belum melihat pola selisih antar suku berdekatan, **segera cek pola lompat (larik)**!

| No | Jenis Pola Deret | Contoh Soal | Cara Cepat Mengenali |
| :--- | :--- | :--- | :--- |
| 1 | **Aritmetika (Beda Tetap)** | \`4, 9, 14, 19, 24, ...\` (+5) | Selisih suku berdekatan konstan |
| 2 | **Geometri (Rasio Tetap)** | \`3, 6, 12, 24, 48, ...\` (x2) | Angka membesar/mengecil sangat cepat |
| 3 | **Bertingkat (2 Lapis)** | \`2, 5, 10, 17, 26, ...\` (+3, +5, +7, +9) | Beda lapis pertama membentuk deret aritmetika (+2) |
| 4 | **Fibonacci** | \`2, 3, 5, 8, 13, 21, ...\` | Setiap suku = jumlah 2 suku sebelumnya |
| 5 | **Lompat 1 (2 Larik)** | \`5, 20, 8, 18, 11, 16, ...\` | Angka naik-turun bergantian; pisahkan indeks ganjil & genap |
| 6 | **Lompat 2 (3 Larik)** | \`1, 10, 100, 2, 20, 200, ...\` | Panjang deret >= 7 suku, cek suku ke-1, ke-4, ke-7 |
| 7 | **Kombinasi Operasi** | \`3, 6, 8, 16, 18, 36, ...\` (x2, +2) | Pola bergantian dua operasi (x2 lalu +2, dst.) |
| 8 | **Kuadrat / Kubik (+/- k)** | \`0, 3, 8, 15, 24, ...\` (n^2 - 1) | Dekat dengan \`1, 4, 9, 16, 25, 36\` atau \`1, 8, 27, 64, 125\` |
| 9 | **Bilangan Prima** | \`2, 3, 5, 7, 11, 13, 17, ...\` | Tidak ada pola selisih tetap, semua bilangan prima |
| 10 | **Deret Huruf (A-Z)** | \`A, C, F, J, O, ...\` (+2, +3, +4, +5) | Konversi huruf ke angka (1-26) dengan patokan **EJOTY** |

### Trik Hafalan Indeks Huruf: Patokan **E - J - O - T - Y**
Tidak perlu menghitung dari A setiap kali! Hafalkan 5 huruf kelipatan 5:
- **E = 5**, **J = 10**, **O = 15**, **T = 20**, **Y = 25** (dan A = 1, Z = 26).
- Contoh: Butuh indeks huruf **M**? Dekat **O = 15**, mundur 2 -> **M = 13**!

## 2. Teknik Berhitung Cepat Tanpa Kalkulator

### A. Rumus Aljabar Penyelamat Waktu (Sering Keluar!)
Jangan pernah mengalikan bilangan ribuan secara manual jika bentuknya cocok dengan identitas aljabar berikut:
1. **Selisih Kuadrat**: \`a^2 - b^2 = (a + b)(a - b)\`
   - Contoh: \`2025^2 - 2024^2 = (2025 + 2024)(2025 - 2024) = 4049 x 1 = 4049\` (selesai dalam 3 detik!).
2. **Kuadrat Jumlah & Selisih**:
   - \`(a + b)^2 = a^2 + 2ab + b^2\`
   - \`(a - b)^2 = a^2 - 2ab + b^2\`
3. **Faktorisasi Distributif**: \`a*b + a*c = a(b + c)\`
   - Contoh: \`37 x 64 + 37 x 36 = 37 x (64 + 36) = 37 x 100 = 3700\`.

### B. Trik Kuadrat Bilangan Berakhiran 5
Untuk bilangan \`N5^2\`: kalikan \`N x (N + 1)\`, lalu tempel **\`25\`** di belakangnya!
- \`35^2\` -> \`3 x 4 = 12\` -> **\`1225\`**
- \`75^2\` -> \`7 x 8 = 56\` -> **\`5625\`**
- \`115^2\` -> \`11 x 12 = 132\` -> **\`13225\`**

### C. Trik Digit Terakhir (Satuan) & Aproksimasi
- Saat pilihan jawaban memiliki **angka satuan yang berbeda-beda**, cukup hitung operasi **digit terakhirnya saja**.
  - Contoh: \`487 x 236\` -> digit terakhir \`7 x 6 = 42\` -> cari opsi yang berakhiran **2**.
- Saat menghitung perkalian persentase: **\`A% dari B = B% dari A\`**.
  - Contoh: \`16% dari 25\` = \`25% dari 16\` = \`1/4 x 16\` = **4**!

### D. Bilangan Kuadrat & Pangkat Wajib Hafal
- Kuadrat 11-25: \`121, 144, 169, 196, 225, 256, 289, 324, 361, 400, 441, 484, 529, 576, 625\`.
- Pangkat tiga 1-10: \`1, 8, 27, 64, 125, 216, 343, 512, 729, 1000\`.
- Nilai akar populer: \`sqrt(2) ≈ 1,414\`, \`sqrt(3) ≈ 1,732\`, \`sqrt(5) ≈ 2,236\`.

## 3. Materi Baru SKD 2026: Perkalian Setara & Pembagian Setara
1. **Perkalian Setara (Kompensasi Berlawanan Arah)**:
   - Prinsip: \`a x b = (a x k) x (b / k)\`. Jika satu faktor dikali \`k\`, faktor pasangannya wajib dibagi \`k\`.
   - Contoh: \`125 x 32 = (125 x 8) x (32 / 8) = 1000 x 4 = 4000\`.
   - Contoh pecahan/desimal: \`0,25 x 84 = 25 x 0,84 = (1/4) x 84 = 21\`.
2. **Pembagian Setara (Skala Searah)**:
   - Prinsip: \`a : b = (a x k) : (b x k) = (a / k) : (b / k)\`. Pembilang dan penyebut dikali atau dibagi bilangan yang **sama persis**.
   - Contoh: \`315 : 45 = (315 x 2) : (45 x 2) = 630 : 90 = 7\`.
   - Contoh desimal: \`7,2 : 0,15 = 720 : 15 = 1440 : 30 = 48\`.

## 4. Materi Baru SKD 2026: Matriks Deret & Pola Bilangan Tabel
Pada SKD 2026, deret tidak hanya memanjang 1 baris, melainkan disajikan dalam **grid 3x3 / 3x4 atau tabel angka**:
- **Cek 1 (Pola Horizontal per Baris)**: Uji apakah \`Kolom 3 = f(Kolom 1, Kolom 2)\`, misal \`(A x B) + A\`, \`2A + B\`, atau \`(A + B)^2\`.
- **Cek 2 (Pola Vertikal per Kolom)**: Jika baris tidak konsisten, uji dari atas ke bawah (\`Baris 1 & Baris 2 -> Baris 3\`).
- **Cek 3 (Jumlah/Rasio Konstan)**: Terkadang jumlah angka tiap baris/kolom sama atau membentuk deret aritmetika (misal total baris = 30, 35, 40).
- **Wajib Validasi 2 Baris/Kolom**: Jangan langsung menyimpulkan rumus sebelum cocok pada minimal 2 baris atau 2 kolom penuh!`,
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    slug: "tiu-verbal-penalaran-induktif-2026",
    title: "TIU Verbal 2026: Penalaran Induktif (Generalisasi, Pola & Prediksi Tren)",
    summary:
      "Modul resmi materi baru SKD 2026 (pengganti Analogi Kata/Kalimat): membedakan penalaran induktif vs deduktif, menarik generalisasi yang aman dari fakta khusus, mendeteksi kausalitas vs korelasi, dan memprediksi tren logis.",
    estimatedReadMin: 11,
    orderNumber: 9,
    contentMarkdown: `## 1. Mengapa Penalaran Induktif Menggantikan Analogi pada SKD 2026?
Dalam **KepmenPANRB No. 674/2026**, submateri *Analogi 2 Kata & Kalimat* dihapus dan digantikan oleh **Penalaran Induktif**. Tujuannya mengukur kemampuan calon ASN membaca sekumpulan fakta lapangan, laporan, atau data terpisah, lalu menarik **pola umum (generalisasi)** atau **prediksi rasional** secara cermat tanpa gegabah.

## 2. Perbedaan Penalaran Deduktif vs Penalaran Induktif

| Aspek | Penalaran Deduktif (Silogisme) | Penalaran Induktif (Baru 2026) |
| :--- | :--- | :--- |
| **Arah Logika** | Umum -> Khusus | Khusus (fakta/kasus) -> Umum (pola/kesimpulan) |
| **Sifat Simpulan** | Pasti 100% jika premis benar | Paling mungkin / paling didukung bukti (*probable*) |
| **Kunci Menjawab** | Hukum logika formal (Modus Ponens/Tollens) | Kecukupan pola bukti & hindari lompatan ekstrem |

## 3. Empat Jenis Soal Penalaran Induktif yang Sering Keluar
1. **Generalisasi Induktif**: Disajikan 3-5 contoh kasus nyata di beberapa instansi/daerah, lalu peserta memilih simpulan umum yang paling tepat mencakup seluruh fakta tersebut.
2. **Analogi Induktif (Berbasis Kasus)**: Dua sistem/daerah memiliki banyak kesamaan fitur; jika daerah A berhasil dengan kebijakan X, kemungkinan besar daerah B dengan kondisi serupa akan mengalami kecenderungan yang sama (bukan jaminan mutlak).
3. **Hubungan Sebab-Akibat (Kausalitas Induktif)**: Mengidentifikasi faktor pemicu bersama dari beberapa peristiwa (Metode Kesesuaian & Perbedaan Mill).
4. **Prediksi Tren**: Melanjutkan pola perubahan perilaku/data berdasarkan 3-4 periode berturut-turut.

## 4. Tiga Jebakan Fatal pada Opsi Penalaran Induktif
- **Overgeneralisasi (Kata Ekstrem)**: Hati-hati dengan kata *"selalu"*, *"pasti seluruhnya"*, *"satu-satunya penyebab"*, atau *"tidak pernah"* jika teks hanya memberi beberapa sampel. Opsi induktif yang tepat biasanya memakai penanda terukur seperti *"cenderung"*, *"berpotensi"*, *"sebagian besar"*, atau *"berkorelasi dengan"*.
- **Melompat di Luar Data**: Opsi terdengar bijak atau benar di dunia nyata, tetapi **tidak didukung satu pun fakta di paragraf**.
- **Salah Arah Kausalitas**: Dua hal terjadi bersamaan belum tentu hal A menyebabkan hal B (bisa jadi keduanya dipicu faktor C).`,
  },
  {
    topicSlug: "tiu-kecukupan-data",
    slug: "tiu-numerik-kecukupan-data-2026",
    title: "TIU Numerik 2026: Perbandingan Kuantitatif (2-3 Data) & Kecukupan Data HOTS",
    summary:
      "Modul pendalaman Perbandingan Kuantitatif SKD 2026 (KepmenPANRB 674/2026: menarik kesimpulan dari dua atau tiga data kuantitatif) dilengkapi latihan HOTS Kecukupan Data, teknik uji pernyataan terpisah tanpa hitung tuntas, dan 6 jebakan solusi ganda.",
    estimatedReadMin: 12,
    orderNumber: 12,
    contentMarkdown: `## 1. Perluasan Perbandingan Kuantitatif 2026 & Format Kecukupan Data
Pada **KepmenPANRB No. 674/2026 (Bagian F)**, cakupan resmi **Perbandingan Kuantitatif** diperluas menjadi menarik kesimpulan berdasarkan **dua atau tiga data kuantitatif** (bukan hanya dua data seperti sebelumnya). Untuk melatih ketajaman analisis multi-data secara maksimal, CPNSbisa! menggabungkan latihan relasi 2-3 variabel sekaligus format HOTS **Kecukupan Data** (Aljabar, Bilangan, dan Soal Cerita) dengan 5 pilihan baku:

| Opsi | Makna Baku |
| :--- | :--- |
| **A** | Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup. |
| **B** | Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup. |
| **C** | DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan saja tidak cukup. |
| **D** | Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup. |
| **E** | Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan. |

## 2. Dua Jenis Pertanyaan & Syarat "Cukup"
1. **Pertanyaan Nilai** (*"Berapakah nilai x?"*, *"Berapa rupiah harga 1 buku?"*):
   - Dianggap **CUKUP** hanya jika menghasilkan **TEPAT SATU nilai tunggal**. Jika ada 2 kemungkinan nilai (misal \`x = 4\` atau \`x = -4\`), maka **TIDAK CUKUP**!
2. **Pertanyaan Ya/Tidak** (*"Apakah x > 0?"*, *"Apakah n bilangan genap?"*):
   - Dianggap **CUKUP** jika jawabannya **pasti YA** atau **pasti TIDAK** untuk semua kasus yang memenuhi syarat.
   - **INGAT!** Jawaban *"Pasti TIDAK"* itu **TETAP CUKUP**! Yang dianggap tidak cukup adalah jika kadang Ya dan kadang Tidak.

## 3. Algoritma 3 Langkah Anti-Tertipu (Metode 1-2-B-M-T)
1. **Uji (1) Saja**: Tutup pernyataan (2).
   - Jika (1) CUKUP -> jawaban hanya mungkin **A** atau **D** (coret B, C, E!).
   - Jika (1) TIDAK CUKUP -> jawaban hanya mungkin **B, C, atau E** (coret A dan D!).
2. **Reset Otak, Uji (2) Saja**: Lupakan informasi dari (1)!
   - Jika tadi (1) cukup dan (2) juga cukup -> **D**; jika (2) tidak cukup -> **A**.
   - Jika tadi (1) tidak cukup dan (2) cukup -> **B**.
3. **Gabungkan (1) + (2)** (hanya bila keduanya gagal secara terpisah):
   - Jika gabungan mengunci 1 jawaban pasti -> **C**; jika masih ambigu -> **E**.

## 4. Enam Jebakan Klasik Kecukupan Data HOTS
1. **Persamaan Kuadrat / Nilai Mutlak**: \`x^2 = 16\` atau \`|x| = 4\` punya 2 akar (\`+4\` dan \`-4\`) -> **tidak cukup** kecuali ada syarat tanda (\`x > 0\`).
2. **Dua Persamaan Kelipatan Sama**: \`2x + 3y = 10\` dan \`4x + 6y = 20\` sejatinya **hanya 1 persamaan** -> tidak bisa menentukan \`x\` dan \`y\` tunggal (jawaban E)!
3. **Bilangan Bulat vs Bilangan Real**: Cek apakah soal menyebut *"bilangan bulat positif"* atau tidak! Untuk \`1 < x < 3\`, jika \`x\` bilangan bulat maka tunggal (\`x = 2\`, CUKUP); jika bilangan real maka tak hingga nilai (TIDAK CUKUP).
4. **Target Ekspresi Utuh**: Pertanyaan *"Berapakah nilai \`2x + 2y\`?"* tidak selalu butuh nilai \`x\` dan \`y\` masing-masing; jika pernyataan memberi \`x + y = 7\`, itu **langsung CUKUP** (\`2x + 2y = 14\`).
5. **Pembagian dengan Nol / Bilangan Negatif**: Pada pertidaksamaan \`ax > ay\`, membagi dengan \`a\` bisa membalik tanda jika \`a < 0\`!
6. **Terbawa Info (1) Saat Menguji (2)**: Kesalahan paling sering peserta yang terburu-buru; selalu anggap pernyataan (2) berdiri sendiri di ruang hampa.`,
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    slug: "tiu-numerik-tabel-pernyataan-optimal-2026",
    title: "TIU Numerik 2026: Soal Cerita HOTS & Tabel Pernyataan (Kombinasi Optimal)",
    summary:
      "Modul pendalaman Soal Cerita SKD 2026 (KepmenPANRB 674/2026: analisis kuantitatif dari informasi yang diberikan): strategi membaca tabel multi-variabel, memvalidasi kombinasi pernyataan benar/salah, dan mencari kombinasi paling optimal di bawah syarat batas.",
    estimatedReadMin: 11,
    orderNumber: 13,
    contentMarkdown: `## 1. Analisis Kuantitatif Soal Cerita 2026 & Format Tabel Pernyataan
Pada **KepmenPANRB No. 674/2026 (Bagian F)**, **Soal Cerita** tetap resmi diujikan untuk mengukur kemampuan **analisis kuantitatif dari informasi yang diberikan**. Selain variasi klasik (kecepatan, perbandingan, aritmetika sosial, statistika), tipe HOTS modern juga banyak menguji **Tabel Pernyataan** dalam dua format utama:
1. **Kombinasi Pernyataan**: Disajikan sebuah tabel data (jadwal, biaya, kapasitas, produksi, atau kinerja) diikuti 4 pernyataan (1), (2), (3), (4). Peserta harus menentukan kombinasi pernyataan mana saja yang **benar** (mis. 1 dan 3 saja, atau 1, 2, dan 4).
2. **Kombinasi Optimal**: Disajikan tabel beberapa pilihan paket/produk/rute/tim beserta biaya, waktu, kapasitas, dan manfaat/skor. Peserta harus menentukan kombinasi terbaik (**maksimal manfaat** atau **minimal biaya**) yang memenuhi semua batasan (*constraints*).

## 2. Trik Cepat Tipe 1: Kombinasi Pernyataan (Eliminasi Opsi!)
Jangan cek semua 4 pernyataan dari nomor 1 sampai 4 secara buta!
1. **Lihat pola kemunculan di opsi A-E**: Pilih pernyataan yang muncul di sekitar setengah opsi (misal pernyataan (2)).
2. **Cek pernyataan termudah/tercepat dihitung lebih dulu**:
   - Jika pernyataan (2) terbukti **SALAH**, langsung coret semua opsi yang memuat angka 2!
   - Sering kali cukup mengecek **2 pernyataan** saja untuk langsung mengunci 1 jawaban benar dalam 25 detik.
3. **Perhatikan kata kunci presisi**: *"paling sedikit"*, *"lebih dari 2 kali"*, *"selisih terbesar"*, *"rata-rata melebihi"*.

## 3. Trik Cepat Tipe 2: Kombinasi Optimal (Constraint-First!)
Pada soal optimasi (anggaran, kuota waktu, bobot maksimum, target minimal peserta):
1. **Filter Batas Keras Dulu**: Coret kombinasi yang melebihi batas anggaran/waktu/kapasitas atau kurang dari syarat minimal.
2. **Gunakan Rasio Efisiensi (Skor per Satuan Biaya/Waktu)** sebagai pemandu awal, lalu **uji kombinasi 'pas batas'**:
   - Ingat jebakan klasik *knapsack*: item dengan rasio tertinggi belum tentu menang jika menyisakan sisa anggaran yang tidak terpakai! Bandingkan dengan kombinasi lain yang memanfaatkan 100% plafon anggaran.
3. **Uji Opsi A-E Langsung**: Pada soal CAT pilihan ganda, menguji 5 kandidat opsi dari A ke E hampir selalu lebih cepat daripada mencoba semua kombinasi matematis dari nol.`,
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    slug: "tiu-figural-penalaran-matriks-3x3-2026",
    title: "TIU Figural 2026: Penalaran Matriks 3x3 (Distribusi, Progresi & Superposisi XOR)",
    summary:
      "Modul resmi materi baru TIU Figural SKD 2026 (pengganti Ketidaksamaan Gambar): bedah 5 pola utama Penalaran Matriks 3x3 mulai dari Latin Square, rotasi bertingkat, penjumlahan elemen, hingga superposisi XOR HOTS.",
    estimatedReadMin: 10,
    orderNumber: 14,
    contentMarkdown: `## 1. Mengapa Penalaran Matriks 3x3 Penting di TIU 2026?
Dalam **KepmenPANRB No. 674/2026**, submateri *Figural Ketidaksamaan* dihapus dan digantikan oleh **Penalaran Matriks**. Peserta diberikan grid gambar (umumnya **3x3** dengan 8 kotak terisi dan 1 kotak tanda tanya \`?\` di kanan bawah) lalu diminta menemukan aturan baris/kolom untuk mengisi kotak kosong.

## 2. Lima Pola Utama Penalaran Matriks 3x3 (Dari Mudah hingga HOTS Ekstrem)

| Level | Nama Pola | Ciri Utama di Grid 3x3 |
| :--- | :--- | :--- |
| **Mudah** | **1. Distribusi Latin Square** | Setiap baris & kolom memuat tepat 1 variasi bentuk (mis. Lingkaran, Persegi, Segitiga) dan/atau 1 variasi warna (Hitam, Putih, Abu) tanpa pengulangan. |
| **Sedang** | **2. Progresi Arah / Rotasi** | Simbol berputar tetap (mis. \`+90° CW\` per kolom ke kanan dan \`+90°\` per baris ke bawah). |
| **Sedang** | **3. Aritmetika Elemen** | Jumlah titik/garis/sisi pada \`Kolom 1 + Kolom 2 = Kolom 3\` (atau selisih \`Kolom 1 - Kolom 2 = Kolom 3\`). |
| **Sulit** | **4. Superposisi (Gabung & XOR)** | Kotak Kolom 1 dan Kolom 2 ditumpuk menjadi Kolom 3: pada **Gabung (OR)** semua elemen muncul; pada **XOR**, elemen yang sama saling menghilangkan dan hanya elemen berbeda yang tersisa! |
| **HOTS** | **5. Multi-Atribut Silang (Baris x Kolom)** | 2 sampai 3 atribut berjalan independen sekaligus: misal **bentuk** ikut aturan Latin Square baris, **warna** ikut kolom, dan **titik/panah** berputar \`90°\`! |

## 3. Strategi 15 Detik Menaklukkan Matriks 3x3 HOTS
1. **Pisahkan Atribut**: Jangan pandang kotak sebagai satu gambar utuh. Pecah menjadi: *(a) Bentuk luar*, *(b) Isi/warna*, *(c) Jumlah/posisi elemen kecil*, *(d) Orientasi rotasi*.
2. **Selesaikan 1 Atribut -> Langsung Eliminasi Opsi**: Begitu Anda tahu bentuk kotak \`?\` pasti *Segitiga*, coret semua opsi selain Segitiga! Biasanya cukup 2 atribut untuk menyisakan tepat 1 jawaban benar.
3. **Selalu Cek Baris Dulu, Lalu Verifikasi Lewat Kolom**: Pada matriks 3x3 yang baik, jawaban yang benar akan konsisten bila dibaca secara horizontal (Baris 3) maupun vertikal (Kolom 3).`,
  },
  {
    topicSlug: "tiu-soal-cerita",
    slug: "tiu-numerik-pecahan-deret-perbandingan",
    title: "TIU Numerik: Pecahan Istimewa, Perbandingan Kuantitatif (2-3 Data) & Senilai/Berbalik Nilai",
    summary:
      "Tabel wajib hafal pecahan istimewa ke desimal/persen, strategi cepat perbandingan kuantitatif dua atau tiga data (X/Y/Z sesuai KepmenPANRB 674/2026), serta pembedaan perbandingan senilai, berbalik nilai, dan perbandingan 3 variabel (O-S-W).",
    estimatedReadMin: 11,
    orderNumber: 23,
    contentMarkdown: `## 1. Tabel Pecahan Istimewa (Wajib Hafal di Luar Kepala)
Mengubah persen/desimal ke pecahan biasa memangkas waktu hitung hingga 70%:

| Pecahan | Desimal | Persen | Pecahan | Desimal | Persen |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1/2** | 0,5 | 50% | **1/8** | 0,125 | 12,5% |
| **1/3** | 0,333... | 33,33% | **3/8** | 0,375 | 37,5% |
| **2/3** | 0,667... | 66,67% | **5/8** | 0,625 | 62,5% |
| **1/4** | 0,25 | 25% | **7/8** | 0,875 | 87,5% |
| **3/4** | 0,75 | 75% | **1/9** | 0,111... | 11,11% |
| **1/5** | 0,2 | 20% | **1/11** | 0,0909... | 9,09% |
| **1/6** | 0,167... | 16,67% | **1/12** | 0,0833... | 8,33% |
| **1/7** | 0,1428... | 14,28% | **1/16** | 0,0625 | 6,25% |

> **Pola Desimal Berulang (Sangat Sering Keluar!):**
> - \`0,aaaa... = a/9\` (contoh: \`0,777... = 7/9\`)
> - \`0,ababab... = ab/99\` (contoh: \`0,363636... = 36/99 = 4/11\`)

## 2. Perbandingan Senilai vs Berbalik Nilai

### A. Perbandingan Senilai (A naik -> B naik)
- **Contoh**: Jumlah bensin vs jarak tempuh; jumlah barang vs total harga; jumlah halaman vs waktu ketik (1 orang).
- **Rumus**: \`A1 / B1 = A2 / B2\` (kali silang).

### B. Perbandingan Berbalik Nilai (A naik -> B turun)
- **Contoh**: Jumlah pekerja vs waktu selesai; kecepatan vs waktu tempuh; jumlah ternak vs lama habis pakan.
- **Rumus**: \`A1 x B1 = A2 x B2\` (kali lurus sejajar!).

### C. Kasus Proyek Berhenti di Tengah Jalan (Langganan CAT!)
Rumus kilat **Tambahan Pekerja** jika proyek terhenti:
- Misal target awal \`T\` hari oleh \`P\` pekerja. Sudah dikerjakan \`D\` hari, lalu berhenti \`H\` hari.
- Sisa pekerjaan normal: \`(T - D) x P\`.
- Sisa hari tersedia: \`T - D - H\`.
- Total pekerja baru yang dibutuhkan: \`P_baru = [(T - D) x P] / (T - D - H)\`.
- **Tambahan pekerja** = \`P_baru - P\` (atau rumus kilat: **\`Tambahan = (P x H) / (T - D - H)\`**).

> **Contoh Kilat:** Proyek 30 hari oleh 15 pekerja. Setelah 6 hari kerja, berhenti 4 hari. Agar selesai tepat waktu, berapa tambahan pekerja?
> \`Tambahan = (15 x 4) / (30 - 6 - 4) = 60 / 20 = 3 pekerja\`. (Hanya 5 detik!).

## 3. Perbandingan 3 Variabel (Rumus O-S-W)
Jika soal melibatkan **Objek (hasil)**, **Subjek (pekerja/mesin)**, dan **Waktu**, gunakan rasio tetap:
\`O1 / (S1 x W1) = O2 / (S2 x W2)\`
- Contoh: 4 mesin mencetak 200 buku dalam 5 jam. Berapa buku dicetak 6 mesin dalam 8 jam?
  - \`200 / (4 x 5) = O2 / (6 x 8)\` -> \`10 = O2 / 48\` -> **\`O2 = 480 buku\`**.

## 4. Strategi Perbandingan Kuantitatif (X vs Y)
Pada soal *"Manakah hubungan yang benar antara X dan Y?"*:
1. **Jangan hitung nilai eksak** jika bentuknya bisa dibandingkan langsung!
   - Contoh: \`X = 1/17 - 1/19\` vs \`Y = 1/19 - 1/21\`. Karena \`1/17 - 1/19 = 2/(17x19)\` dan \`1/19 - 1/21 = 2/(19x21)\`, penyebut X lebih kecil sehingga **\`X > Y\`**.
2. **Hati-hati dengan tanda bilangan (positif/negatif/pecahan 0-1)**:
   - Jika hanya diketahui \`x^2 = 9\`, maka \`x\` bisa \`+3\` atau \`-3\`! Jika dibandingkan dengan \`y = 2\`, maka hubungan X dan Y **tidak dapat ditentukan**.`,
  },
  {
    topicSlug: "tiu-soal-cerita",
    slug: "tiu-numerik-statistika-peluang-kecepatan-untung-rugi",
    title: "TIU Soal Cerita: Kecepatan, Aritmetika Sosial, Pekerjaan & Statistika",
    summary:
      "Kumpulan rumus praktis dan contoh pembahasan soal cerita TIU: jarak-kecepatan (papasan & menyusul), kerja bersama, diskon ganda/untung-rugi/bunga bank, rata-rata gabungan, serta permutasi-kombinasi dasar.",
    estimatedReadMin: 12,
    orderNumber: 24,
    contentMarkdown: `## 1. Jarak, Kecepatan, dan Waktu (Segitiga J-K-W)
Rumus dasar: **\`J = K x W\`** (\`1 km/jam = 1000 m / 3600 detik\`).

### A. Waktu Berpapasan (Bergerak Saling Mendekat)
1. **Berangkat pada waktu yang sama**:
   \`W_papasan = Jarak Total / (K1 + K2)\`
2. **Berangkat pada waktu berbeda** (selisih waktu \`dt\`, A berangkat duluan):
   - Hitung dulu jarak yang sudah ditempuh A: \`J_duluan = K1 x dt\`.
   - \`W_papasan (dihitung dari jam berangkat B) = (Jarak Total - J_duluan) / (K1 + K2)\`.

### B. Waktu Menyusul (Bergerak Searah)
- Syarat: Kecepatan penyusul (\`K2\`) harus lebih besar dari yang disusul (\`K1\`).
- \`J_selisih = K1 x selisih_waktu_berangkat\`
- **\`W_susul = J_selisih / (K2 - K1)\`**

### C. Kecepatan Rata-rata Pulang-Pergi (Jarak Sama)
> **Jebakan Klasik:** Jika berangkat \`40 km/jam\` dan pulang \`60 km/jam\`, kecepatan rata-ratanya **BUKAN 50 km/jam**!
> Gunakan rumus rata-rata harmonik: **\`K_rata = (2 x K1 x K2) / (K1 + K2)\`** = \`(2 x 40 x 60) / (40 + 60) = 48 km/jam\`.

## 2. Soal Kerja Bersama (2 Orang atau Lebih)
- Jika A selesai sendiri dalam \`a\` jam dan B selesai sendiri dalam \`b\` jam, maka waktu selesai bersama:
  - **\`1 / W_gab = 1/a + 1/b\`** atau rumus kilat 2 orang: **\`W_gab = (a x b) / (a + b)\`**.
- Jika ada keran pengisi (\`a\`) dan keran pembuang (\`b\`): **\`1 / W = 1/a - 1/b\`**.

## 3. Aritmetika Sosial (Untung, Rugi, Diskon Ganda, Bunga)
- **Persentase Untung/Rugi selalu dibagi Harga Beli (Modal)**:
  - \`%Untung = [(HJ - HB) / HB] x 100%\`
  - Mencari HB jika diketahui HJ dan %Untung: **\`HB = HJ / (100% + %U)\`**
- **Diskon Ganda \`d1% + d2%\`** (TIDAK dijumlahkan langsung!):
  - Rumus Diskon Efektif: **\`D_total = d1 + d2 - (d1 x d2 / 100)\`**
  - Contoh: Diskon \`50% + 20%\` = \`50 + 20 - (1000/100)\` = **60%**, sehingga harga bayar = **40%**.
- **Bunga Tunggal Bank**:
  - \`Bunga = Modal x (%Bunga/tahun) x (bulan / 12)\`.
- **Bruto, Tara, Neto**: \`Bruto = Neto + Tara\`.

## 4. Statistika & Rata-rata Gabungan
- **Mean (Rata-rata)** = \`Jumlah seluruh data / Banyak data\`.
- **Median**: Nilai tengah setelah data **diurutkan**.
- **Modus**: Nilai yang paling sering muncul.
- **Rata-rata Gabungan**: \`X_gab = (n1*X1 + n2*X2) / (n1 + n2)\`.
- **Trik Timbangan (Perbandingan Banyak Anggota \`n1 : n2\`)**:
  - **\`n1 : n2 = |X_gab - X2| : |X1 - X_gab|\`**
  - Contoh: Rata-rata nilai pria \`70\`, wanita \`80\`, gabungan \`76\`. Maka \`n_pria : n_wanita = (80 - 76) : (76 - 70) = 4 : 6 = 2 : 3\`!

## 5. Kaidah Pencacahan, Permutasi & Kombinasi
- **Permutasi (Urutan DIPERHATIKAN)**: memilih Ketua-Sekretaris-Bendahara, menyusun kode PIN, urutan juara 1-2-3.
  - \`P(n, r) = n! / (n - r)!\`
  - **Permutasi Siklis (Meja Bundar)**: \`(n - 1)!\`
- **Kombinasi (Urutan TIDAK diperhatikan)**: memilih tim delegasi, jabat tangan (\`C(n,2) = n(n-1)/2\`), mengambil bola acak.
  - \`C(n, r) = n! / [r! (n - r)!]\`
- **Peluang**: \`P(A) = n(A) / n(S)\` (nilai selalu antara 0 sampai 1; peluang komplemen \`P(A') = 1 - P(A)\`).`,
  },
  {
    topicSlug: "tiu-figural",
    slug: "tiu-figural-rotasi-pencerminan-serial-spasial",
    title: "TIU Figural 2026: Analogi, Serial, Rotasi, Pencerminan & Kubus Spasial",
    summary:
      "Panduan visual-logis menaklukkan subtopik TIU Figural Analogi dan Serial (KepmenPANRB 674/2026): rotasi searah/berlawanan jarum jam, refleksi, deret gambar bertingkat, serta trik spasial kubus (plus catatan Ketidaksamaan 2024).",
    estimatedReadMin: 10,
    orderNumber: 25,
    contentMarkdown: `## 1. Mengapa TIU Figural Bisa Jadi Pendongkrak Skor Tercepat?
Soal TIU Figural biasanya berjumlah **6 hingga 10 soal** dari 35 soal TIU. Tidak membutuhkan hitung-hitungan rumit, cukup ketelitian visual dan metode cek sistematis agar tidak tertipu detail kecil.

## 2. Lima Pola Transformasi Dasar dalam Figural

| Transformasi | Cara Cek Cepat | Contoh Perubahan |
| :--- | :--- | :--- |
| **1. Rotasi (Perputaran)** | Fokus pada **1 elemen ujung** (misal panah atau titik hitam), ukur sudut putarnya: \`45°\`, \`90°\`, \`135°\`, \`180°\` searah (CW) atau berlawanan jarum jam (CCW) | Panah dari arah jam 12 -> jam 3 (\`90° CW\`) -> jam 6 -> jam 9 |
| **2. Refleksi (Pencerminan)** | **Horizontal (kiri-kanan)**: kiri jadi kanan, atas-bawah tetap. **Vertikal (atas-bawah)**: atas jadi bawah, kiri-kanan tetap | Huruf \`b\` dicerminkan horizontal menjadi \`d\`, dicerminkan vertikal menjadi \`p\` |
| **3. Perubahan Jumlah / Aritmetika** | Hitung jumlah sisi bangun, titik, garis, atau lengkungan | Segitiga (3) -> Persegi (4) -> Segilima (5) -> Segienam (6) |
| **4. Perubahan Warna / Arsiran** | Perhatikan pola selang-seling (hitam-putih-hitam) atau perpindahan blok hitam | Bagian dalam & luar bertukar warna (inversi) |
| **5. Pergeseran Posisi (Translasi)** | Amati pergeseran elemen di dalam bingkai persegi (sudut ke sudut atau sisi ke sisi) | Titik berpindah 1 langkah sudut CW, bintang berpindah 2 langkah CCW |

## 3. Strategi Jitu untuk 4 Jenis Soal Figural

### A. Figural Analogi (Gambar 1 -> Gambar 2 = Gambar 3 -> ?)
- Identifikasi **daftar perubahan** dari Gambar 1 ke Gambar 2 (misal: bangun luar jadi bangun dalam + berubah warna + diputar \`90° CW\`).
- Terapkan **aturan yang sama persis** pada Gambar 3.
- Coret opsi yang melanggar aturan paling mencolok dulu (misal warna atau jumlah sisi) untuk menghemat waktu.

### B. Figural Ketidaksamaan (Cari 1 Gambar yang Berbeda)
Gunakan **Urutan Cek 4-K** jika sekilas semua gambar terlihat sama:
1. **Keutuhan Rotasi vs Pencerminan**: 4 gambar adalah hasil **rotasi** dari objek yang sama, sedangkan 1 gambar adalah hasil **pencerminan** (terbalik seperti cermin)! Ini jebakan paling favorit BKN!
   - *Trik*: Amati arah dari titik A ke titik B (searah jarum jam atau berlawanan). Rotasi **tidak pernah mengubah arah putaran**, sedangkan pencerminan **membalik arah putaran**.
2. **Komposisi / Jumlah Elemen**: Cek apakah jumlah sisi, titik, atau garis berpotongan sama.
3. **Kesejajaran / Simetri**: Cek sumbu simetri atau sudut lancip/tumpul.
4. **Klasifikasi Warna / Arsiran**: Cek rasio bidang hitam vs putih.

### C. Figural Serial (Melanjutkan Pola Gambar)
- **Jangan amati seluruh gambar sekaligus!** Pecah menjadi elemen-elemen kecil:
  - Langkah 1: Lacak hanya **elemen besar/luar** -> eliminasi 2-3 opsi salah.
  - Langkah 2: Lacak **elemen kecil/titik/panah** -> langsung temukan 1 opsi benar!
- Perhatikan juga pola **lompat 1** (Gambar 1 -> 3 -> 5, dan Gambar 2 -> 4 -> 6) jika perubahan berurutan terlihat acak.

### D. Figural Spasial: Jaring-Jaring Kubus (3D)
Hafalkan **Aturan Sisi Berhadapan (Lompat 1 Kotak)**:
- Pada deretan 3 kotak lurus (\`[1][2][3]\`), sisi \`[1]\` **pasti berhadapan** dengan sisi \`[3]\`.
- Pada pola huruf **Z**, ujung awal Z dan ujung akhir Z **pasti berhadapan**.
- **Aturan Eliminasi Instan**: Dua sisi yang **berhadapan TIDAK MUNGKIN terlihat bersamaan** pada gambar kubus 3D! Langsung coret semua pilihan yang memperlihatkan pasangan sisi berhadapan sekaligus.

> **Tips Cepat CAT:** Pada soal Figural Serial yang rumit, melacak **1 elemen paling mencolok** (misal posisi titik hitam) sering kali sudah cukup mengeliminasi 3 dari 5 pilihan jawaban dalam 8 detik.`,
  },
];
