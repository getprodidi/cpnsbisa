import type { MaterialSeedInput } from "./twk";

export const SKB_MATERIALS: MaterialSeedInput[] = [
  {
    topicSlug: "skb-prakom",
    slug: "kisi-kisi-skb-pranata-komputer",
    title: "Kisi-kisi SKB Pranata Komputer: Basis Data, Jaringan, RPL, Keamanan & SPBE",
    summary:
      "Rangkuman teknis lengkap SKB Pranata Komputer (PermenPANRB 32/2020): Normalisasi 1NF-BCNF, SQL & ACID, OSI 7 Layer & Subnetting CIDR, SDLC/Agile, OWASP Top 10, dan Arsitektur SPBE (Perpres 95/2018).",
    estimatedReadMin: 13,
    orderNumber: 22,
    contentMarkdown: `## 1. Ruang Lingkup SKB Pranata Komputer (PermenPANRB No. 32/2020)
Jabatan Fungsional Pranata Komputer mencakup 3 unsur utama: **Tata Kelola & Tata Laksana TI**, **Infrastruktur TI**, serta **Sistem Informasi dan Multimedia**.

## 2. Basis Data & SQL (Paling Sering Keluar)

### A. Tahapan Normalisasi Database
| Bentuk Normal | Syarat Utama | Masalah yang Dihilangkan |
| :--- | :--- | :--- |
| **1NF** | Setiap sel bernilai **atomik** (tidak ada *repeating group* / multi-nilai) | Duplikasi kolom berulang |
| **2NF** | Memenuhi 1NF + tidak ada **ketergantungan parsial** (semua atribut non-key bergantung penuh pada seluruh primary key komposit) | Anomali pada composite key |
| **3NF** | Memenuhi 2NF + tidak ada **ketergantungan transitif** (atribut non-key tidak bergantung pada atribut non-key lain) | Redundansi antar atribut non-key |
| **BCNF** | Setiap determinan adalah *candidate key* | Anomali overlapping candidate keys |

### B. Kelompok Perintah SQL & Properti Transaksi ACID
- **DDL (Data Definition)**: \`CREATE\`, \`ALTER\`, \`DROP\`, \`TRUNCATE\` (struktur tabel).
- **DML (Data Manipulation)**: \`SELECT\`, \`INSERT\`, \`UPDATE\`, \`DELETE\` (isi data).
- **DCL (Data Control)**: \`GRANT\`, \`REVOKE\` (hak akses).
- **TCL (Transaction Control)**: \`COMMIT\`, \`ROLLBACK\`, \`SAVEPOINT\`.
- **ACID**: **Atomicity** (semua sukses atau semua batal), **Consistency** (menjaga integritas aturan), **Isolation** (transaksi paralel tidak saling merusak), **Durability** (data tersimpan permanen setelah commit).

## 3. Jaringan Komputer, OSI 7 Layer & Subnetting
| Layer | Nama | PDU | Protokol / Perangkat Kunci |
| :--- | :--- | :--- | :--- |
| **7** | Application | Data | HTTP/HTTPS (80/443), DNS (53), SMTP (25), SSH (22), FTP (21) |
| **6** | Presentation | Data | Enkripsi TLS/SSL, kompresi, encoding (JPEG, UTF-8) |
| **5** | Session | Data | Pembukaan, pengelolaan, penutupan sesi komunikasi |
| **4** | Transport | Segment / Datagram | **TCP** (connection-oriented, andal), **UDP** (cepat, connectionless) |
| **3** | Network | Packet | IP (IPv4/IPv6), ICMP, **Router**, routing (OSPF, BGP) |
| **2** | Data Link | Frame | MAC Address, **Switch**, VLAN, Ethernet, ARP |
| **1** | Physical | Bit | Kabel UTP/Fiber Optik, **Hub**, Repeater, sinyal listrik/cahaya |

### Rumus Kilat Subnetting IPv4
- Prefix \`/n\` -> jumlah bit host \`h = 32 - n\`.
- Total alamat IP = \`2^h\`; **Host usable** = \`2^h - 2\` (dikurangi Network ID dan Broadcast).
- Contoh \`/26\`: \`h = 6\` -> total 64 IP -> **62 host usable**, subnet mask \`255.255.255.192\`.

## 4. Rekayasa Perangkat Lunak (RPL) & Pengujian
- **Waterfall**: Berurutan kaku (cocok jika kebutuhan sudah sangat pasti).
- **Agile / Scrum**: Iteratif per *sprint* (1-4 minggu); peran: *Product Owner*, *Scrum Master*, *Development Team*.
- **Black-Box Testing**: Menguji fungsionalitas input-output tanpa melihat kode sumber (Equivalence Partitioning, Boundary Value Analysis).
- **White-Box Testing**: Menguji struktur internal/alur logika kode (statement/branch coverage).

## 5. Keamanan Informasi & SPBE (Perpres No. 95/2018)
- **Triad CIA**: *Confidentiality* (kerahasiaan, enkripsi), *Integrity* (keutuhan data, hash SHA-256), *Availability* (ketersediaan layanan, backup & mitigasi DDoS).
- **Kerentanan OWASP**: **SQL Injection** (cegah dengan *prepared statement/parameterized query*), **XSS** (cegah dengan *output encoding* & CSP), **CSRF** (cegah dengan token CSRF & SameSite cookie), **Broken Access Control**.
- **6 Domain Arsitektur SPBE**: Proses Bisnis, Data & Informasi, Infrastruktur SPBE, Aplikasi SPBE, Keamanan SPBE, Layanan SPBE.`,
  },
  {
    topicSlug: "skb-guru",
    slug: "kisi-kisi-skb-guru-pedagogik",
    title: "Kisi-kisi SKB Guru: Kurikulum Merdeka, Taksonomi Bloom, Teori Belajar & PTK",
    summary:
      "Rangkuman lengkap SKB Guru & Pedagogik: 4 kompetensi guru (UU 14/2005), Kurikulum Merdeka (CP, TP, ATP, P5, Asesmen), Taksonomi Bloom Revisi C1-C6, Teori Belajar, Pembelajaran Berdiferensiasi, dan PTK.",
    estimatedReadMin: 12,
    orderNumber: 23,
    contentMarkdown: `## 1. Empat Kompetensi Guru (UU No. 14 Tahun 2005)
1. **Kompetensi Pedagogik**: Menguasai karakteristik peserta didik, teori belajar, pengembangan kurikulum, pembelajaran mendidik, serta asesmen evaluasi.
2. **Kompetensi Kepribadian**: Mantap, berakhlak mulia, arif, berwibawa, dan menjadi teladan bagi siswa.
3. **Kompetensi Sosial**: Berkomunikasi dan bergaul efektif dengan peserta didik, sesama pendidik, orang tua, dan masyarakat.
4. **Kompetensi Profesional**: Menguasai materi, struktur, konsep, dan pola pikir keilmuan mata pelajaran secara mendalam.

## 2. Kurikulum Merdeka (Wajib Dikuasai!)
- **Capaian Pembelajaran (CP)**: Kompetensi pembelajaran yang harus dicapai peserta didik pada setiap **Fase** (Fase A: kelas 1-2 SD; B: 3-4; C: 5-6; D: SMP; E: kelas 10 SMA; F: kelas 11-12 SMA).
- **TP & ATP**: CP diturunkan menjadi **Tujuan Pembelajaran (TP)** lalu disusun urut menjadi **Alur Tujuan Pembelajaran (ATP)** dan **Modul Ajar**.
- **P5 (Projek Penguatan Profil Pelajar Pancasila)**: 6 dimensi (Beriman/Bertakwa/Berakhlak Mulia, Berkebinekaan Global, Bergotong Royong, Mandiri, Bernalar Kritis, Kreatif).
- **Pembelajaran Berdiferensiasi**: Menyesuaikan **Konten** (materi), **Proses** (cara belajar), **Produk** (luaran tugas), atau **Lingkungan Belajar** sesuai kesiapan, minat, dan profil belajar siswa.

### Tiga Jenis Asesmen Pembelajaran
1. **Asesmen Diagnostik (Awal)**: Memetakan kesiapan belajar dan kemampuan awal sebelum materi dimulai (kognitif & non-kognitif).
2. **Asesmen Formatif (Assessment *for* & *as* Learning)**: Dilakukan **selama proses** untuk umpan balik dan perbaikan belajar (bukan penentu nilai rapor utama).
3. **Asesmen Sumatif (Assessment *of* Learning)**: Dilakukan di **akhir lingkup materi/semester** untuk mengukur ketercapaian TP dan nilai rapor.

## 3. Taksonomi Bloom Revisi (Anderson & Krathwohl)
| Level | Kategori | Kelompok | Kata Kerja Operasional (KKO) |
| :--- | :--- | :--- | :--- |
| **C1** | Mengingat (*Remembering*) | LOTS | Menyebutkan, mendefinisikan, mendaftar |
| **C2** | Memahami (*Understanding*) | LOTS | Menjelaskan, merangkum, mengklasifikasikan |
| **C3** | Menerapkan (*Applying*) | MOTS | Menghitung, mendemonstrasikan, menggunakan |
| **C4** | Menganalisis (*Analyzing*) | **HOTS** | Membandingkan, menelaah, menguraikan, mendiagnosis |
| **C5** | Mengevaluasi (*Evaluating*) | **HOTS** | Menilai, mengkritik, memvalidasi, menyimpulkan |
| **C6** | Mencipta (*Creating*) | **HOTS** | Merancang, membangun, merumuskan, memproduksi |

## 4. Teori Belajar Utama (Langganan Soal SKB Guru)
- **Behavioristik (Thorndike, Pavlov, Skinner)**: Belajar = perubahan perilaku teramati melalui **stimulus-respons** dan penguatan (*reinforcement* / latihan berulang).
- **Kognitivistik (Piaget, Bruner, Ausubel)**: Belajar = proses mental mengolah informasi.
  - **4 Tahap Piaget**: Sensorimotor (0-2 th), Praoperasional (2-7 th), Operasional Konkret (7-11 th), Operasional Formal (11+ th).
  - **Ausubel**: *Meaningful Learning* (pembelajaran bermakna mengaitkan pengetahuan baru dengan struktur kognitif lama).
- **Konstruktivistik (Vygotsky)**: Siswa membangun pengetahuan sendiri lewat interaksi sosial; konsep **ZPD (*Zone of Proximal Development*)** dan **Scaffolding** (bantuan bertahap yang dikurangi saat siswa mulai mandiri).
- **Humanistik (Maslow, Carl Rogers)**: Memanusiakan manusia, pemenuhan aktualisasi diri, dan kenyamanan emosional siswa.

## 5. Penelitian Tindakan Kelas (PTK)
Model **Kemmis & McTaggart** terdiri dari 4 langkah per siklus: **Perencanaan (*Plan*) -> Pelaksanaan (*Act*) -> Pengamatan (*Observe*) -> Refleksi (*Reflect*)**. Ciri khas PTK: dilakukan guru sendiri di kelasnya untuk memperbaiki praktik pembelajaran secara nyata.`,
  },
  {
    topicSlug: "skb-perawat",
    slug: "kisi-kisi-skb-perawat",
    title: "Kisi-kisi SKB Perawat: Asuhan SDKI-SLKI-SIKI, Triase, GCS, Etika & SKP",
    summary:
      "Rangkuman komprehensif SKB Perawat: 5 langkah proses keperawatan (SDKI/SLKI/SIKI), Triase START, penilaian GCS, 8 prinsip etika keperawatan, 6 Sasaran Keselamatan Pasien, serta rumus cairan & tetesan infus.",
    estimatedReadMin: 12,
    orderNumber: 24,
    contentMarkdown: `## 1. Lima Langkah Proses Keperawatan & Standar PPNI
1. **Pengkajian**: Mengumpulkan data subjektif (keluhan pasien) dan objektif (TTV, pemeriksaan fisik, lab).
2. **Diagnosis Keperawatan (SDKI)**: Aktual (PES: Problem-Etiology-Symptom), Risiko (Problem + Faktor Risiko), Promosi Kesehatan.
3. **Perencanaan / Luaran (SLKI) & Intervensi (SIKI)**: Menetapkan target luaran terukur (*SMART*) dan tindakan OTEK (Observasi, Terapeutik, Edukasi, Kolaborasi).
4. **Implementasi**: Melaksanakan rencana intervensi secara aman dan terdokumentasi.
5. **Evaluasi**: Formatif & Sumatif menggunakan format **SOAP** (Subjektif, Objektif, Analisis, Planning).

## 2. Triase Kegawatdaruratan (Metode START)
| Kategori Warna | Prioritas | Kondisi Klinis Pasien |
| :--- | :--- | :--- |
| **MERAH (Immediate)** | Prioritas 1 (Gawat Darurat) | Ancaman nyawa segera (jalan napas tersumbat, syok, perdarahan masif, RR > 30x/mnt, CRT > 2 dtk, tidak bisa ikut perintah) |
| **KUNING (Delayed)** | Prioritas 2 (Gawat Tidak Darurat) | Cedera serius namun tanda vital sementara stabil (fraktur terbuka tanpa syok, luka bakar sedang) |
| **HIJAU (Minor)** | Prioritas 3 (*Walking Wounded*) | Cedera ringan, pasien dapat berjalan sendiri (luka lecet, memar ringan) |
| **HITAM (Expectant)** | Prioritas 0 | Meninggal dunia atau tidak ada napas setelah reposisi jalan napas |

## 3. Penilaian Kesadaran: Glasgow Coma Scale (GCS)
Total skor **3 sampai 15**:
- **Eye (E) 1-4**: 4 = Spontan; 3 = Dengan perintah suara; 2 = Dengan rangsang nyeri; 1 = Tidak membuka mata.
- **Verbal (V) 1-5**: 5 = Orientasi baik; 4 = Bingung/disorientasi; 3 = Kata-kata tidak tepat; 2 = Mengerang; 1 = Tidak bersuara.
- **Motorik (M) 1-6**: 6 = Ikut perintah; 5 = Melokalisasi nyeri; 4 = Menarik dari nyeri (*withdrawal*); 3 = Fleksi abnormal (dekortikasi); 2 = Ekstensi abnormal (deserebrasi); 1 = Tidak ada respons.
- **Klasifikasi Cedera Kepala**: Ringan (**13-15**), Sedang (**9-12**), Berat (**<= 8**, indikasi proteksi jalan napas!).

## 4. Prinsip Etika Keperawatan (Sering Keluar Studi Kasus!)
- **Autonomy**: Menghormati hak pasien mengambil keputusan sendiri (*informed consent* / hak menolak tindakan).
- **Beneficence**: Berbuat baik demi keselamatan dan keuntungan pasien.
- **Non-Maleficence**: Tidak menimbulkan bahaya/cedera (*do no harm*).
- **Justice**: Adil tanpa diskriminasi status sosial, BPJS/umum, atau kedekatan.
- **Veracity**: Berkata jujur mengenai kondisi dan prosedur medis.
- **Fidelity**: Menepati janji dan komitmen perawatan kepada pasien.
- **Confidentiality**: Menjaga kerahasiaan rekam medis dan privasi pasien.

## 5. Enam Sasaran Keselamatan Pasien (SKP)
1. Mengidentifikasi pasien dengan benar (minimal **2 identitas**: nama lengkap & tanggal lahir/No. RM, bukan nomor kamar!).
2. Meningkatkan komunikasi efektif (teknik **SBAR** saat operan/lapor dokter dan **TBaK** saat instruksi verbal).
3. Meningkatkan keamanan obat-obatan yang perlu diwaspadai (*High-Alert Medications* & LASA).
4. Memastikan tepat lokasi, tepat prosedur, tepat pasien operasi (*Time-Out*).
5. Mengurangi risiko infeksi terkait pelayanan kesehatan (**5 Momen Cuci Tangan WHO**).
6. Mengurangi risiko cedera pasien akibat jatuh (Morse Fall Scale / Humpty Dumpty).

## 6. Rumus Hitung Cepat Keperawatan
- **Tetesan Infus per Menit (TPM)**: \`TPM = (Volume mL x Faktor Tetes) / (Waktu jam x 60)\`. (Faktor tetes makro dewasa biasanya \`20\`, mikro anak \`60\`).
- **Rumus Parkland (Resusitasi Cairan Luka Bakar 24 jam)**: \`4 mL x BB (kg) x %Luas Luka Bakar\` (Rule of Nines). **Separuh (50%)** diberikan dalam **8 jam pertama**, sisanya **50%** dalam **16 jam berikutnya**.`,
  },
  {
    topicSlug: "skb-bidan",
    slug: "kisi-kisi-skb-bidan-kebidanan",
    title: "Kisi-kisi SKB Bidan: ANC K6, 10T, Partograf, MAK III, APGAR & Kegawatdaruratan",
    summary:
      "Rangkuman lengkap SKB Bidan: standar ANC Terpadu 6x (K6), pelayanan 10T, pembagian Kala I-IV persalinan, Partograf WHO, Manajemen Aktif Kala III, APGAR Score, serta tata laksana preeklampsia & HPP.",
    estimatedReadMin: 12,
    orderNumber: 25,
    contentMarkdown: `## 1. Antenatal Care (ANC) Terpadu Minimal 6 Kali (Standar Kemenkes)
Kunjungan ANC minimal **6 kali** selama kehamilan dengan distribusi **1-2-3**:
- **Trimester I**: Minimal **1 kali** (diperiksa dokter + skrining USG).
- **Trimester II**: Minimal **2 kali**.
- **Trimester III**: Minimal **3 kali** (minimal 1 kali diperiksa dokter + skrining USG untuk rencana persalinan).

### Standar Pelayanan Kebidanan 10T
1. Timbang berat badan & ukur tinggi badan (risiko panggul sempit jika TB < 145 cm).
2. Ukur Tekanan Darah (waspada hipertensi/preeklampsia jika >= 140/90 mmHg).
3. Nilai status gizi (ukur **LILA**; KEK jika LILA **< 23,5 cm**).
4. Ukur Tinggi Fundus Uteri (TFU) & pemeriksaan **Leopold I-IV**.
5. Tentukan presentasi janin & Denyut Jantung Janin (**DJJ normal: 120-160 x/menit**).
6. Skrining status imunisasi Tetanus dan pemberian **Td** sesuai status.
7. Pemberian Tablet Tambah Darah (**TTD** minimal 90 tablet selama kehamilan).
8. Tes Laboratorium (Hb, golongan darah, protein urin, glukosa, Triple Eliminasi: **HIV, Sifilis, Hepatitis B**).
9. Tata laksana/penanganan kasus.
10. Temu wicara (konseling termasuk P4K dan KB pascapersalinan).

### Rumus Naegele (Menghitung Hari Perkiraan Lahir / HPL)
- Jika HPHT pada bulan **April-Desember**: \`(Hari + 7), (Bulan - 3), (Tahun + 1)\`.
- Jika HPHT pada bulan **Januari-Maret**: \`(Hari + 7), (Bulan + 9), (Tahun tetap)\`.

## 2. Empat Kala Persalinan & Partograf WHO
- **Kala I (Pembukaan)**:
  - *Fase Laten*: Pembukaan 0 sampai < 4 cm (kontraksi makin teratur).
  - *Fase Aktif*: Pembukaan **4 cm sampai 10 cm** (mulai dicatat di **Partograf**! Kecepatan dilatasi normal minimal 1 cm/jam; jika melewati **garis waspada**, evaluasi ketat & siapkan rujukan).
- **Kala II (Pengeluaran Bayi)**: Pembukaan lengkap (10 cm) hingga bayi lahir. Tanda pasti: *Doran, Teknokus, Perjol, Vulka*. Batas maksimal primigravida 2 jam, multigravida 1 jam.
- **Kala III (Pengeluaran Plasenta)**: Lahirnya bayi hingga lahirnya plasenta (maksimal **30 menit**). Lakukan **Manajemen Aktif Kala III (MAK III)**:
  1. Pemberian **Oksitosin 10 IU IM** dalam 1 menit pertama setelah bayi lahir.
  2. **Peregangan Tali Pusat Terkendali (PTT)** saat uterus berkontraksi.
  3. **Masase Fundus Uteri** selama 15 detik segera setelah plasenta lahir.
- **Kala IV (Observasi 2 Jam Postpartum)**: Pemantauan ketat TTV, kontraksi uterus, TFU, kandung kemih, dan perdarahan (tiap **15 menit** pada jam pertama, tiap **30 menit** pada jam kedua).

## 3. Penilaian Bayi Baru Lahir: Skor APGAR
Dinilai pada menit ke-1 dan menit ke-5 (masing-masing komponen skor 0, 1, atau 2):
- **A**ppearance (warna kulit), **P**ulse (frekuensi nadi: 0, <100, >=100), **G**rimace (refleks), **A**ctivity (tonus otot), **R**espiration (usaha napas).
- Interpretasi: **7-10** = Normal/Bugar; **4-6** = Asfiksia sedang; **0-3** = Asfiksia berat (resusitasi segera).
- Asuhan BBL esensial: **IMD** (Inisiasi Menyusu Dini >= 1 jam), Salep mata antibiotik, **Vitamin K1 1 mg IM** (paha kiri), Imunisasi **HB-0** (paha kanan, 1-2 jam setelah Vit K1).

## 4. Kegawatdaruratan Obstetri Wajib Hafal
- **Perdarahan Pascasalin (HPP)**: Perdarahan > 500 mL (pervaginam). Penyebab disingkat **4T**: **Tone** (atonia uteri, tersering!), **Trauma** (robekan jalan lahir), **Tissue** (retensio/sisa plasenta), **Thrombin** (gangguan pembekuan darah).
- **Preeklampsia Berat / Eklampsia**: TD >= 160/110 mmHg atau dengan gejala pemberat. Obat pilihan utama pencegahan kejang adalah **MgSO4** (pantau syarat pemberian: refleks patella positif, RR >= 16x/mnt, produksi urin >= 30 mL/jam, siapkan antidotum **Kalsium Glukonas 10%**).`,
  },
  {
    topicSlug: "skb-dokter-kesmas",
    slug: "kisi-kisi-skb-dokter-kesmas",
    title: "Kisi-kisi SKB Dokter & Kesehatan Masyarakat: Epidemiologi, HL Blum & UU 17/2023",
    summary:
      "Rangkuman lengkap SKB Kesehatan Umum, Dokter & Kesmas: UU Kesehatan No. 17/2023 (6 Pilar Transformasi), Teori HL Blum, 5 Level Pencegahan Leavell-Clark, rumus Epidemiologi, serta program Puskesmas & Imunisasi.",
    estimatedReadMin: 12,
    orderNumber: 26,
    contentMarkdown: `## 1. UU No. 17 Tahun 2023 tentang Kesehatan & 6 Pilar Transformasi
UU Kesehatan No. 17 Tahun 2023 menyederhanakan berbagai regulasi kesehatan dan mendukung **6 Pilar Transformasi Kesehatan Kemenkes**:
1. **Transformasi Layanan Primer** (edukasi, pencegahan primer & sekunder, revitalisasi Posyandu/Puskesmas ILP).
2. **Transformasi Layanan Rujukan** (pemerataan RS rujukan KJSU: Kanker, Jantung, Stroke, Uronefrologi).
3. **Transformasi Sistem Ketahanan Kesehatan** (kemandirian farmasi/alkes dalam negeri & kesiapsiagaan pandemi).
4. **Transformasi Sistem Pembiayaan Kesehatan** (efisiensi dan transparansi JKN/BPJS).
5. **Transformasi SDM Kesehatan** (pemerataan dokter, spesialis, dan tenaga kesehatan).
6. **Transformasi Teknologi Kesehatan** (integrasi data SATUSEHAT & bioteknologi).

## 2. Determinan Kesehatan HL Blum (Urutan Pengaruh Terbesar!)
Menurut Henrik L. Blum, derajat kesehatan masyarakat dipengaruhi 4 faktor utama dari yang **paling besar ke paling kecil**:
1. **Lingkungan** (~45%, pengaruh paling besar: sanitasi, air bersih, polusi, sosial-ekonomi).
2. **Perilaku / Gaya Hidup** (~30%: merokok, PHBS, pola makan, aktivitas fisik).
3. **Pelayanan Kesehatan** (~20%: akses faskes, kualitas tenaga medis, obat).
4. **Genetik / Keturunan** (~5%, faktor paling kecil).

## 3. Five Levels of Prevention (Leavell & Clark)
| Tahap Pencegahan | Fase Penyakit | Contoh Nyata di Soal CPNS |
| :--- | :--- | :--- |
| **1. Health Promotion** | Pre-patogenesis | Penyuluhan PHBS, perbaikan gizi, senam sehat |
| **2. Specific Protection** | Pre-patogenesis | **Imunisasi**, penggunaan APD, fogging/3M Plus, helm |
| **3. Early Diagnosis & Prompt Treatment** | Patogenesis awal | Skrining IVA/Pap Smear, deteksi dini TB/BTA, pengobatan segera |
| **4. Disability Limitation** | Patogenesis lanjut | Terapi intensif diabetes mencegah amputasi, operasi katarak |
| **5. Rehabilitation** | Pasca-penyakit | Fisioterapi pasca-stroke, pelatihan kerja penyandang disabilitas |

## 4. Rumus Dasar Epidemiologi & Desain Penelitian
- **Insidensi**: \`(Jumlah KASUS BARU periode tertentu / Populasi berisiko) x k\`.
- **Prevalensi**: \`(Jumlah KASUS LAMA + BARU pada satu waktu / Total populasi) x k\`.
- **Case Fatality Rate (CFR)**: \`(Jumlah kematian akibat penyakit X / Jumlah seluruh penderita penyakit X) x 100%\` (mengukur keganasan penyakit).
- **Attack Rate**: Insidensi khusus saat terjadi **KLB/Wabah** dalam periode singkat.
- **Sensitivitas** = \`TP / (TP + FN)\` (kemampuan tes mendeteksi orang yang benar-benar sakit -> baik untuk **skrining**).
- **Spesifisitas** = \`TN / (TN + FP)\` (kemampuan tes mendeteksi orang yang benar-benar sehat -> baik untuk **konfirmasi diagnosis**).
- **Ukuran Risiko**: Studi **Kohort** menggunakan **Relative Risk (RR)**; Studi **Kasus-Kontrol** menggunakan **Odds Ratio (OR)**.

## 5. Program Pokok Puskesmas & Imunisasi Dasar Lengkap
- **UKM Esensial Puskesmas**: Promosi Kesehatan, Kesehatan Lingkungan, KIA-KB, Gizi, serta Pencegahan dan Pengendalian Penyakit (P2P).
- **Jadwal Imunisasi Dasar Lengkap (IDL)**:
  - < 24 jam: **HB-0**
  - 1 bulan: **BCG**, Polio tetes 1 (OPV 1)
  - 2 bulan: DPT-HB-Hib 1, OPV 2, PCV 1, Rotavirus 1
  - 3 bulan: DPT-HB-Hib 2, OPV 3, PCV 2, Rotavirus 2
  - 4 bulan: DPT-HB-Hib 3, OPV 4, **IPV 1**, Rotavirus 3
  - 9 bulan: **Campak-Rubela (MR) 1**, IPV 2.`,
  },
  {
    topicSlug: "skb-auditor",
    slug: "kisi-kisi-skb-auditor-keuangan",
    title: "Kisi-kisi SKB Auditor & Keuangan: SAP Akrual, SPIP, Opini BPK & PBJ",
    summary:
      "Rangkuman lengkap SKB Auditor & Analis Keuangan Negara: 7 Laporan Keuangan Pemerintah (PP 71/2010), 5 Unsur SPIP (PP 60/2008), 4 Jenis Opini BPK, siklus APBN, dan metode Pengadaan Barang/Jasa.",
    estimatedReadMin: 12,
    orderNumber: 27,
    contentMarkdown: `## 1. Standar Akuntansi Pemerintahan (PP No. 71 Tahun 2010)
Pemerintah Indonesia menerapkan **SAP Berbasis Akrual** (pendapatan-LO dan beban diakui saat hak/kewajiban timbul, bukan hanya saat kas diterima/dikeluarkan), sementara laporan anggaran (LRA) tetap menggunakan **basis kas**.

### Tujuh Komponen Laporan Keuangan Pemerintah
| Kelompok | Jenis Laporan | Basis | Isi Utama |
| :--- | :--- | :--- | :--- |
| **Pelaporan Anggaran (2)** | **1. LRA** (Laporan Realisasi Anggaran) | Kas | Perbandingan anggaran vs realisasi pendapatan, belanja, transfer, pembiayaan |
| | **2. LPSAL** (Laporan Perubahan SAL) | Kas | Kenaikan/penurunan Saldo Anggaran Lebih |
| **Pelaporan Finansial (4)** | **3. Neraca** | Akrual | Posisi **Aset = Kewajiban + Ekuitas** pada tanggal tertentu |
| | **4. LO** (Laporan Operasional) | Akrual | Pendapatan-LO, Beban, dan Surplus/Defisit operasional |
| | **5. LAK** (Laporan Arus Kas) | Kas | Arus masuk-keluar kas aktivitas operasi, investasi, pendanaan, transitoris |
| | **6. LPE** (Laporan Perubahan Ekuitas) | Akrual | Kenaikan/penurunan ekuitas dibanding tahun sebelumnya |
| **Penjelasan (1)** | **7. CaLK** (Catatan atas Laporan Keuangan) | Gabungan | Penjelasan naratif dan rincian angka seluruh pos laporan |

## 2. Sistem Pengendalian Intern Pemerintah / SPIP (PP No. 60 Tahun 2008)
SPIP wajib diselenggarakan oleh pimpinan instansi untuk mencapai 4 tujuan: efektivitas/efisiensi, keandalan pelaporan keuangan, pengamanan aset negara, dan ketaatan peraturan.

### Lima Unsur SPIP (Wajib Hafal Urut!)
1. **Lingkungan Pengendalian**: Penegakan integritas & nilai etika, komitmen kompetensi, kepemimpinan kondusif.
2. **Penilaian Risiko**: Identifikasi risiko dan analisis risiko terhadap pencapaian tujuan instansi.
3. **Kegiatan Pengendalian**: Pemisahan fungsi (otorisasi, penyimpanan, pencatatan), pengendalian fisik aset, reviu kinerja.
4. **Informasi dan Komunikasi**: Penyediaan sarana komunikasi dan sistem informasi yang andal.
5. **Pemantauan Pengendalian Intern**: Pemantauan berkelanjutan, evaluasi terpisah, dan tindak lanjut rekomendasi audit.

## 3. Jenis Audit & Empat Opini BPK (UU No. 15 Tahun 2004)
- **3 Jenis Pemeriksaan BPK**: Pemeriksaan Keuangan (menghasilkan opini), Pemeriksaan Kinerja (3E: **Ekonomis, Efisien, Efektif**), dan Pemeriksaan Dengan Tujuan Tertentu (PDTT / investigatif).
- **4 Kriteria Pemberian Opini BPK**: Kesesuaian dengan SAP, Kecukupan Pengungkapan, Kepatuhan terhadap PUU, dan Efektivitas SPI.
- **4 Jenis Opini BPK**:
  1. **WTP (Wajar Tanpa Pengecualian / *Unqualified*)**: Laporan disajikan wajar dalam semua hal material sesuai SAP.
  2. **WDP (Wajar Dengan Pengecualian / *Qualified*)**: Wajar kecuali pada pos/hal tertentu yang dikecualikan.
  3. **TW (Tidak Wajar / *Adverse*)**: Penyimpangan sangat material dan pervasif sehingga tidak mencerminkan kondisi sebenarnya.
  4. **TMP (Tidak Menyatakan Pendapat / *Disclaimer*)**: Pembatasan lingkup pemeriksaan yang sangat material sehingga auditor tidak cukup bukti.

## 4. Pengadaan Barang/Jasa Pemerintah (Perpres 16/2018 jo. Perpres 12/2021)
- **Metode Pemilihan Penyedia Barang/Konstruksi/Jasa Lainnya**: E-Purchasing, Pengadaan Langsung (<= Rp200 juta), Penunjukan Langsung (kondisi darurat/tunggal), Tender Cepat, Tender (> Rp200 juta).
- **Jasa Konsultansi**: Pengadaan Langsung (<= Rp100 juta), Seleksi (> Rp100 juta), Penunjukan Langsung.
- **Peran Kunci**: PA (Pengguna Anggaran), KPA, **PPK** (Pejabat Pembuat Komitmen: menyusun HPS, spesifikasi, berkontrak), Pejabat Pengadaan / Pokja Pemilihan.`,
  },
  {
    topicSlug: "skb-analis-hukum",
    slug: "kisi-kisi-skb-analis-hukum",
    title: "Kisi-kisi SKB Analis Hukum: Hierarki PUU, Pidana, Perdata, PTUN & UU PDP",
    summary:
      "Rangkuman lengkap SKB Analis Hukum: Hierarki Peraturan Perundang-undangan (UU 12/2011 jo. UU 13/2022), asas hukum, syarat sah perjanjian, objek & tenggang waktu gugatan PTUN, KUHP Baru, dan UU PDP.",
    estimatedReadMin: 12,
    orderNumber: 28,
    contentMarkdown: `## 1. Hierarki Peraturan Perundang-undangan (Pasal 7 UU 12/2011 jo. UU 13/2022)
Urutan dari tertinggi ke terendah:
1. **UUD NRI Tahun 1945**
2. **Ketetapan MPR (Tap MPR)**
3. **Undang-Undang (UU) / Peraturan Pemerintah Pengganti Undang-Undang (Perppu)**
4. **Peraturan Pemerintah (PP)**
5. **Peraturan Presiden (Perpres)**
6. **Peraturan Daerah Provinsi (Perda Provinsi)**
7. **Peraturan Daerah Kabupaten/Kota (Perda Kab/Kota)**

### Tahapan Pembentukan PUU (5 Tahap)
**Perencanaan (Prolegnas) -> Penyusunan (Naskah Akademik & Harmonisasi) -> Pembahasan -> Pengesahan/Penetapan -> Pengundangan** (Lembaran Negara / Berita Negara).

## 2. Asas-Asas Preferensi Hukum (Sering Muncul di Kasus Konflik Norma!)
| Asas Hukum | Makna | Contoh Penerapan |
| :--- | :--- | :--- |
| **Lex Superior Derogat Legi Inferiori** | Peraturan yang lebih tinggi mengesampingkan peraturan yang lebih rendah | Perda yang bertentangan dengan UU batal/dapat diuji di MA |
| **Lex Specialis Derogat Legi Generali** | Peraturan khusus mengesampingkan peraturan umum pada tingkat yang sama | UU Tipikor mengesampingkan ketentuan umum KUHP |
| **Lex Posterior Derogat Legi Priori** | Peraturan baru mengesampingkan peraturan lama pada tingkat dan materi yang sama | UU ASN 20/2023 menggantikan UU ASN 5/2014 |
| **Asas Legalitas (Nullum Delictum)** | Tiada perbuatan dapat dipidana kecuali atas kekuatan aturan pidana yang sudah ada sebelum perbuatan dilakukan | Berlaku non-retroaktif (tidak berlaku surut), kecuali pelanggaran HAM berat |

## 3. Hukum Perdata (Pasal 1320 KUHPerdata)
Empat syarat sah perjanjian terbagi menjadi 2 kelompok (wajib bedakan akibat hukumnya!):
1. **Syarat Subjektif** (jika dilanggar -> **Dapat Dibatalkan** / *vernietigbaar*):
   - Kesepakatan mereka yang mengikatkan diri.
   - Kecakapan untuk membuat suatu perikatan.
2. **Syarat Objektif** (jika dilanggar -> **Batal Demi Hukum** / *nietig*, dianggap tidak pernah ada sejak awal):
   - Suatu hal tertentu (objek jelas).
   - Suatu sebab yang halal (tidak melanggar hukum/kesusilaan).

## 4. Peradilan Tata Usaha Negara / PTUN (UU 5/1986 jo. UU 51/2009 & UU 30/2014)
- **Objek Gugatan**: **Keputusan Tata Usaha Negara (KTUN)** yang bersifat **konkret, individual, dan final** serta menimbulkan akibat hukum bagi seseorang atau badan hukum perdata (diperluas oleh UU 30/2014 Administrasi Pemerintahan mencakup tindakan faktual).
- **Tenggang Waktu Gugatan**: Maksimal **90 hari** sejak KTUN diterima atau diumumkan (wajib menempuh **Upaya Administratif** berupa keberatan/banding administratif terlebih dahulu sesuai Perma 6/2018!).
- **Asas-Asas Umum Pemerintahan yang Baik (AUPB)**: Kepastian hukum, kemanfaatan, ketidakberpihakan, kecermatan, tidak menyalahgunakan kewenangan, keterbukaan, kepentingan umum, pelayanan yang baik.

## 5. Hukum Pidana (KUHP Baru UU No. 1/2023) & UU PDP (UU No. 27/2022)
- **KUHP Baru (UU 1/2023)**: Mengenal pidana pokok (penjara, tutupan, pengawasan, denda, kerja sosial), pidana mati bersifat khusus dengan masa percobaan 10 tahun, serta mengakui hukum yang hidup di masyarakat (*living law*).
- **UU Pelindungan Data Pribadi (UU 27/2022)**: Membedakan **Data Pribadi Umum** (nama, jenis kelamin, kewarganegaraan, agama) dan **Data Pribadi Spesifik** (data kesehatan, biometrik, genetika, catatan kejahatan, data anak, data keuangan pribadi). Pengendali data wajib memberi pemberitahuan kegagalan pelindungan data maksimal **3 x 24 jam**.`,
  },
  {
    topicSlug: "skb-analis-kebijakan",
    slug: "kisi-kisi-skb-analis-kebijakan",
    title: "Kisi-kisi SKB Analis Kebijakan: Siklus Kebijakan, Metode Analisis & Policy Brief",
    summary:
      "Rangkuman lengkap SKB Analis Kebijakan (PermenPANRB 45/2013): 5 tahap siklus kebijakan William Dunn, metode analisis (CBA, CEA, RIA, Pohon Masalah), struktur Policy Brief vs Policy Paper, dan Good Governance.",
    estimatedReadMin: 11,
    orderNumber: 29,
    contentMarkdown: `## 1. Siklus Kebijakan Publik (William Dunn)
Analis Kebijakan bertugas memberikan rekomendasi berbasis bukti (*evidence-based policy*) pada 5 tahapan siklus:
1. **Penyusunan Agenda (*Agenda Setting*)**: Mengidentifikasi masalah publik mana yang cukup mendesak untuk masuk agenda pemerintah (membedakan masalah privat vs masalah publik).
2. **Formulasi Kebijakan**: Merancang beberapa alternatif kebijakan, menganalisis pro-kontra, biaya, serta dampaknya.
3. **Adopsi / Legitimasi Kebijakan**: Pemilihan satu alternatif kebijakan oleh pembuat keputusan (eksekutif/legislatif) menjadi peraturan resmi.
4. **Implementasi Kebijakan**: Pelaksanaan kebijakan di lapangan (dipengaruhi 4 faktor **George C. Edward III**: **Komunikasi, Sumber Daya, Disposisi/Sikap Pelaksana, Struktur Birokrasi**).
5. **Evaluasi Kebijakan**: Menilai kesenjangan antara target dengan capaian (*output* dan *outcome*) untuk memutuskan apakah kebijakan dilanjutkan, direvisi, atau dihentikan.

## 2. Metode & Instrumen Analisis Kebijakan (Wajib Hafal!)

| Metode | Fokus Utama | Kapan Digunakan? |
| :--- | :--- | :--- |
| **CBA (Cost-Benefit Analysis)** | Membandingkan total biaya dan total manfaat dalam **satuan uang (moneter)** (\`BCR > 1\` layak) | Proyek infrastruktur, investasi ekonomi, subsidi |
| **CEA (Cost-Effectiveness Analysis)** | Membandingkan biaya (uang) terhadap **hasil non-moneter** (misal jumlah nyawa tertolong, penurunan angka stunting) | Kebijakan kesehatan, pendidikan, sosial |
| **RIA (Regulatory Impact Assessment)** | Menilai manfaat dan beban regulasi secara sistematis + konsultasi publik sebelum aturan disahkan | Pencegahan obesitas regulasi & penyusunan RUU/RPP/Perda |
| **Pohon Masalah (*Problem Tree*)** | Memetakan **Akar** (penyebab), **Batang** (masalah inti), dan **Cabang/Daun** (akibat/dampak) | Tahap perumusan masalah agar solusi tepat menyasar akar |
| **Analisis Pemangku Kepentingan** | Memetakan aktor berdasarkan matriks **Power (Kekuasaan) vs Interest (Kepentingan)** | Mengelola resistensi dan advokasi kebijakan |

## 3. Perbedaan Policy Brief vs Policy Paper (Sering Keluar!)

| Aspek | Policy Brief (Risalah Kebijakan) | Policy Paper (Kajian Kebijakan) |
| :--- | :--- | :--- |
| **Panjang** | Singkat, padat (**2-4 halaman**) | Mendalam, komprehensif (**15-40+ halaman**) |
| **Target Pembaca** | Pengambil keputusan sibuk (Menteri, Kepala Daerah, Dirjen) | Analis, akademisi, tim teknis perumus regulasi |
| **Gaya Bahasa** | Lugas, langsung ke rekomendasi, didukung infografis/poin | Akademis-teknis, metodologi & data empiris lengkap |
| **Struktur Inti** | Judul menarik -> Ringkasan Eksekutif -> Konteks Masalah -> Analisis Opsi -> **Rekomendasi Aksi** | Abstrak -> Pendahuluan -> Tinjauan Pustaka -> Metodologi -> Analisis -> Rekomendasi |

## 4. Kriteria Rekomendasi Kebijakan (William Dunn)
Enam kriteria mengevaluasi alternatif kebijakan: **Efektivitas** (mencapai hasil?), **Efisiensi** (seberapa besar usaha/biaya?), **Kecukupan** (seberapa jauh menyelesaikan masalah?), **Perataan/Ekuitas** (adil bagi seluruh kelompok?), **Responsivitas** (memenuhi kebutuhan kelompok sasaran?), dan **Ketepatan** (layak secara nilai sosial & hukum?).

## 5. Good Governance & Standar Pelayanan Minimal (SPM)
- Tiga pilar *Good Governance*: **Pemerintah (State), Swasta (Private Sector), dan Masyarakat Sipil (Civil Society)**.
- Enam urusan wajib pelayanan dasar ber-**SPM** (PP No. 2/2018): Pendidikan, Kesehatan, Pekerjaan Umum & Penataan Ruang, Perumahan Rakyat, Trantibumlinmas, dan Sosial.`,
  },
  {
    topicSlug: "skb-pranata-humas",
    slug: "kisi-kisi-skb-pranata-humas",
    title: "Kisi-kisi SKB Pranata Humas: Press Release, UU KIP/PPID, Krisis & Protokol",
    summary:
      "Rangkuman lengkap SKB Pranata Humas: 4 langkah kerja Humas (Cutlip-Center-Broom), struktur Piramida Terbalik siaran pers, klasifikasi informasi publik UU 14/2008 (KIP & PPID), manajemen krisis, dan keprotokolan.",
    estimatedReadMin: 11,
    orderNumber: 30,
    contentMarkdown: `## 1. Empat Tahap Proses Kerja Humas (Cutlip, Center & Broom)
1. **Fact Finding (Penelitian & Mendengarkan)**: Mengumpulkan data opini publik, pemantauan media (*media monitoring*), dan pemetaan isu.
2. **Planning & Programming (Perencanaan)**: Menetapkan tujuan komunikasi, audiens sasaran, pesan kunci (*key message*), kanal media, dan anggaran.
3. **Taking Action & Communicating (Pelaksanaan Komunikasi)**: Mengimplementasikan kampanye, menerbitkan siaran pers, konferensi pers, dan aktivasi media sosial.
4. **Evaluating the Program (Evaluasi)**: Mengukur dampak komunikasi (*output*, *outtake*, *outcome* / perubahan sikap publik).

## 2. Teknik Penulisan Siaran Pers (*Press Release*)
- **Struktur Piramida Terbalik**: Informasi paling penting (**Lead / Teras Berita** yang memuat unsur **5W+1H**: *What, Who, Where, When, Why, How*) diletakkan di paragraf pertama; rincian pendukung & kutipan pimpinan di tengah; informasi latar belakang (*boilerplate* instansi & kontak narahubung) di akhir.
- **Alasan Piramida Terbalik**: Memudahkan redaktur media memotong naskah dari bawah bila ruang kolom terbatas tanpa menghilangkan inti berita, serta menarik perhatian pembaca sejak kalimat pertama.

## 3. UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik (KIP)
Pelaksanaan layanan informasi publik di instansi dilakukan oleh **PPID (Pejabat Pengelola Informasi dan Dokumentasi)**.

### Empat Kategori Informasi Publik (Wajib Hafal!)
| Kategori | Pengertian | Contoh di Instansi Pemerintah |
| :--- | :--- | :--- |
| **1. Wajib Disediakan & Diumumkan Berkala** | Diumumkan rutin minimal tiap 6 bulan lewat situs/papan resmi | Profil instansi, ringkasan program/kegiatan, laporan keuangan, LHKPN ringkas |
| **2. Wajib Diumumkan Serta-Merta** | Mengancam hajat hidup orang banyak dan ketertiban umum (segera!) | Peringatan dini bencana alam, wabah penyakit, pencemaran limbah berbahaya |
| **3. Wajib Tersedia Setiap Saat** | Harus siap diberikan bila diminta pemohon informasi | Daftar Informasi Publik (DIP), SOP layanan, surat perjanjian dengan pihak ketiga |
| **4. Informasi yang Dikecualikan** | Bersifat rahasia setelah melalui **Uji Konsekuensi** (Pasal 17) | Proses penegakan hukum aktif, rahasia pertahanan negara, rahasia pribadi, hak kekayaan intelektual |

### Jangka Waktu Layanan PPID
- Tanggapan permohonan informasi: maksimal **10 hari kerja** sejak permintaan diterima, dapat diperpanjang maksimal **7 hari kerja** dengan pemberitahuan tertulis.

## 4. Manajemen Komunikasi Krisis & Keprotokolan (UU No. 9/2010)
- **Prinsip Komunikasi Krisis**: *Tell it all, tell it fast, tell the truth* (cepat, akurat, empatik, **satu pintu / satu juru bicara resmi** agar tidak simpang siur). Jangan pernah berkata *"No comment"* karena memicu spekulasi negatif!
- **Keprotokolan (UU No. 9/2010)**: Mencakup **Tata Tempat** (*preseance* / urutan kehormatan duduk/berdiri), **Tata Upacara**, dan **Tata Penghormatan**. Prinsip utama Tata Tempat: orang paling utama duduk di sebelah **kanan** tuan rumah atau di posisi paling tengah/depan.`,
  },
  {
    topicSlug: "skb-arsiparis",
    slug: "kisi-kisi-skb-arsiparis",
    title: "Kisi-kisi SKB Arsiparis: UU 43/2009, 4 Instrumen Dinamis, JRA, Penyusutan & SRIKANDI",
    summary:
      "Rangkuman lengkap SKB Arsiparis: klasifikasi arsip (Aktif, Inaktif, Vital, Statis), 4 instrumen pengelolaan arsip dinamis, Jadwal Retensi Arsip (JRA), 3 mekanisme penyusutan, asas pemberkasan, dan SRIKANDI.",
    estimatedReadMin: 11,
    orderNumber: 31,
    contentMarkdown: `## 1. Dasar Hukum & Klasifikasi Arsip (UU No. 43 Tahun 2009)
**Arsip** adalah rekaman kegiatan atau peristiwa dalam berbagai bentuk dan media sesuai perkembangan TIK yang dibuat dan diterima oleh lembaga/perorangan dalam kehidupan bermasyarakat, berbangsa, dan bernegara.

### Pembagian Jenis Arsip (Wajib Bedakan!)
| Jenis Arsip | Pengertian | Lokasi Penyimpanan |
| :--- | :--- | :--- |
| **Arsip Dinamis Aktif** | Frekuensi penggunaannya masih tinggi dan/atau terus-menerus | **Unit Pengolah** (Central File) |
| **Arsip Dinamis Inaktif** | Frekuensi penggunaannya sudah menurun | **Unit Kearsipan** (Records Center) |
| **Arsip Vital** | Keberadaannya merupakan persyaratan dasar kelangsungan operasional pencipta arsip, **tidak dapat diperbarui**, dan tidak tergantikan bila rusak/hilang (misal sertifikat aset, cetak biru vital) | Ruang/brankas khusus tahan api & bencana (Program Arsip Vital) |
| **Arsip Terjaga** | Arsip negara berkaitan dengan keberadaan dan kelangsungan hidup bangsa & negara (perjanjian batas wilayah, kontrak strategis) | Pencipta arsip + salinan autentik wajib diserahkan ke **ANRI** |
| **Arsip Statis** | Dihasilkan pencipta arsip karena memiliki **nilai guna kesejarahan**, telah habis retensinya, dan berketerangan **dipermanenkan** | **Lembaga Kearsipan** (ANRI, Dinas Perpustakaan & Kearsipan Daerah) |

## 2. Empat Instrumen Pengelolaan Arsip Dinamis (PP No. 28 Tahun 2012)
Setiap pencipta arsip wajib memiliki **4 pilar instrumen kearsipan**:
1. **Tata Naskah Dinas (TND)**: Mengatur jenis, format, penomoran, kewenangan penandatanganan, dan pengamanan naskah dinas.
2. **Klasifikasi Arsip**: Pengelompokan arsip secara sistematis berdasarkan fungsi dan tugas organisasi (kode klasifikasi untuk pemberkasan).
3. **Jadwal Retensi Arsip (JRA)**: Daftar yang berisi jangka waktu penyimpanan (retensi aktif & inaktif) serta rekomendasi nasib akhir arsip (**Musnah**, **Permanen**, atau **Dinilai Kembali**).
4. **Sistem Klasifikasi Keamanan dan Akses Arsip Dinamis (SKKAD)**: Menentukan derajat keamanan arsip (**Biasa/Terbuka, Terbatas, Rahasia, Sangat Rahasia**) dan siapa saja yang berhak mengaksesnya.

## 3. Tiga Kegiatan Penyusutan Arsip
Penyusutan arsip adalah pengurangan jumlah arsip melalui 3 cara resmi:
1. **Pemindahan** arsip inaktif dari Unit Pengolah ke Unit Kearsipan.
2. **Pemusnahan** arsip yang sudah tidak memiliki nilai guna, telah habis masa retensinya, berketerangan **musnah** di JRA, tidak ada aturan yang melarang, dan tidak berkaitan dengan penyelesaian suatu perkara. (Wajib membentuk panitia penilai, mendapat persetujuan tertulis pimpinan/ANRI untuk retensi >= 10 tahun, dibuatkan **Berita Acara Pemusnahan** + daftar arsip).
3. **Penyerahan** arsip statis dari pencipta arsip ke Lembaga Kearsipan (ANRI / LKD).

## 4. Asas Pengorganisasian & Aplikasi SRIKANDI
- **Asas Sentralisasi**: Pengelolaan arsip dipusatkan di satu unit (cocok organisasi kecil).
- **Asas Desentralisasi**: Dikelola masing-masing unit kerja (cocok organisasi besar dengan cabang tersebar).
- **Asas Gabungan**: Arsip aktif di masing-masing unit pengolah, arsip inaktif terpusat di unit kearsipan (paling umum diterapkan instansi pemerintah).
- **Prinsip Pemberkasan Statis**: **Provenance** (asal-usul: arsip dari instansi berbeda tidak boleh dicampur) dan **Original Order** (aturan asli: susunan asli dari pencipta dipertahankan).
- **SRIKANDI** (*Sistem Informasi Kearsipan Dinamis Terintegrasi*): Aplikasi umum bidang kearsipan dinamis sesuai **Perpres No. 95/2018 tentang SPBE** yang mengintegrasikan tanda tangan elektronik (BSrE), disposisi, dan pengelolaan arsip elektronik antar instansi.`,
  },
];
