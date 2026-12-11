// Idempotent seed runner for SKB Pranata Laboratorium Pendidikan Ahli Pertama (Kemdiktisaintek)
// Fulfills open upvoted user SkbRequest ("Pranata Laboratorium pendidikan").
// Usage: node prisma/seed-skb-pranata-lab-pendidikan.mjs

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const ITEM = {
  formasi: {
    name: "Pranata Laboratorium Pendidikan Ahli Pertama",
    slug: "pranata-laboratorium-pendidikan",
    description:
      "Kompetensi teknis Jabatan Fungsional Pranata Laboratorium Pendidikan (PermenPANRB No. 7 Tahun 2019): klasifikasi laboratorium Tipe I-IV, peralatan Kategori 1-3, bahan khusus vs umum, K3 laboratorium & GHS/SDS, Biosafety Level (BSL), ISO/IEC 17025:2017, kalibrasi-verifikasi instrumen, dan pengelolaan limbah B3 (PP 22/2021).",
    iconKey: "briefcase",
  },
  topic: {
    name: "SKB Pranata Laboratorium Pendidikan (Kemdiktisaintek)",
    slug: "skb-pranata-laboratorium-pendidikan",
  },
  pkg: {
    title: "Latihan SKB Pranata Laboratorium Pendidikan Ahli Pertama (Kemdiktisaintek)",
    slug: "skb-pranata-lab-pendidikan-paket-1",
    description:
      "15 soal HOTS kompetensi teknis JF Pranata Laboratorium Pendidikan (PLP): PermenPANRB 7/2019, kategori peralatan 1-3 & bahan khusus, K3 & lemari asam, SDS 16 seksi GHS, BSL 1-4, kalibrasi vs verifikasi, ISO/IEC 17025:2017, SOP/IK, dan penanganan limbah B3 laboratorium perguruan tinggi.",
    durationMinutes: 20,
  },
  material: {
    title: "Kisi-kisi & Rangkuman SKB Pranata Laboratorium Pendidikan (Kemdiktisaintek)",
    slug: "skb-pranata-lab-pendidikan-kisi-kisi",
    summary:
      "Rangkuman kompetensi teknis Pranata Laboratorium Pendidikan Ahli Pertama: PermenPANRB No. 7 Tahun 2019, kategori alat 1-3 & bahan khusus/umum, K3 & SDS GHS, Biosafety Level, ISO/IEC 17025:2017, kalibrasi instrumen, dan tata kelola limbah B3 laboratorium.",
    estimatedReadMin: 8,
    orderNumber: 49,
    contentMarkdown: `Jabatan Fungsional **Pranata Laboratorium Pendidikan (PLP)** diatur dalam **PermenPANRB Nomor 7 Tahun 2019** sebagai pengelola laboratorium pendidikan di lingkungan perguruan tinggi (Kemdiktisaintek) maupun satuan pendidikan lainnya guna mendukung pendidikan/praktikum, penelitian, dan pengabdian kepada masyarakat.

## 1. Kerangka Jabatan Fungsional PLP (PermenPANRB No. 7 Tahun 2019)
- **Dua Kategori Jenjang:**
  - **Kategori Keterampilan:** PLP Terampil, PLP Mahir, dan PLP Penyelia.
  - **Kategori Keahlian:** **PLP Ahli Pertama**, PLP Ahli Muda, dan PLP Ahli Madya.
- **Ruang Lingkup Pengelolaan Laboratorium:** Perancangan kegiatan laboratorium, pengoperasian peralatan dan penggunaan bahan, pemeliharaan/perawatan peralatan dan bahan, pengevaluasian sistem kerja laboratorium, serta pengembangan kegiatan laboratorium.
- **4 Tipe Laboratorium Pendidikan:**
  - **Tipe I:** laboratorium ilmu dasar di sekolah/tahap persiapan (peralatan kategori 1, bahan umum).
  - **Tipe II:** laboratorium ilmu dasar di perguruan tinggi (peralatan kategori 1 dan 2, bahan umum/khusus terbatas).
  - **Tipe III:** laboratorium bidang keilmuan di jurusan/fakultas (peralatan kategori 1, 2, dan 3, bahan umum dan khusus).
  - **Tipe IV:** laboratorium terpadu/pusat studi/fakultas untuk penelitian lintas disiplin & layanan pengujian (peralatan kategori 3 kompleks dan bahan khusus).

## 2. Klasifikasi Peralatan & Bahan Laboratorium
- **Peralatan Kategori 1:** pengoperasian dan perawatannya mudah, risiko penggunaan rendah, akurasi rendah, sistem kerja sederhana (contoh: gelas ukur, tabung reaksi, pembakar Bunsen, mikroskop dasar).
- **Peralatan Kategori 2:** pengoperasian dan perawatannya sedang, risiko sedang, akurasi sedang (contoh: neraca analitik dasar, pH meter digital, sentrifus meja, oven, autoklaf manual, spektrofotometer UV-Vis standar).
- **Peralatan Kategori 3:** pengoperasian dan perawatannya sulit, risiko tinggi, akurasi tinggi, sistem kerja rumit serta membutuhkan pelatihan khusus (contoh: HPLC, GC-MS, AAS, SEM, PCR *real-time*, NMR).
- **Bahan Umum:** penanganan tidak memerlukan perlakuan khusus, tidak berbahaya secara ekstrem, mudah disimpan (contoh: akuades, NaCl teknis, sukrosa).
- **Bahan Khusus:** memerlukan perlakuan khusus karena sifat beracun (*toxic*), korosif, mudah terbakar (*flammable*), oksidator, reaktif, radioaktif, atau agen biologis patogen (contoh: asam sulfat pekat, sianida, pelarut organik volatil, kultur mikroba patogen).

## 3. Keselamatan & Kesehatan Kerja Laboratorium (K3 Lab & GHS)
- **SDS / MSDS (Safety Data Sheet):** standar internasional **GHS (Globally Harmonized System)** terdiri dari **16 seksi baku** (identifikasi bahan, identifikasi bahaya, komposisi, P3K, pemadaman kebakaran, penanganan tumpahan, penyimpanan, APD/kontrol paparan, sifat fisika-kimia, stabilitas, toksikologi, ekologi, pembuangan limbah, transportasi, regulasi, info lain).
- **Aturan Pengenceran Asam Pekat:** selalu tuangkan **asam pekat perlahan ke dalam air** (*Acid into Water* / A-W), jangan pernah menuang air ke asam pekat karena reaksi eksotermis dapat memicu percikan panas berbahaya.
- **Lemari Asam (*Fume Hood*):** wajib digunakan untuk menimbang/menuang bahan kimia volatil, korosif, atau beracun yang menghasilkan uap/gas berbahaya, dengan posisi *sash* (kaca pelindung) pada ketinggian kerja aman.
- **Biosafety Level (BSL-1 s.d. BSL-4):**
  - **BSL-1:** agen mikroba yang tidak diketahui menyebabkan penyakit pada manusia dewasa sehat (contoh: *E. coli* K-12).
  - **BSL-2:** patogen risiko sedang yang dapat menular lewat kontak/ingesti/perkutan; menggunakan *Biosafety Cabinet* (BSC) untuk prosedur berpotensi aerosol.
  - **BSL-3:** patogen serius yang dapat menular lewat inhalasi aerosol (contoh: *Mycobacterium tuberculosis*); wajib tekanan udara negatif dan filtrasi HEPA.
  - **BSL-4:** patogen eksotik berisiko fatal tinggi tanpa terapi/vaksin baku (contoh: virus Ebola).

## 4. Sistem Mutu ISO/IEC 17025:2017, Kalibrasi & Verifikasi
- **ISO/IEC 17025:2017:** standar internasional persyaratan umum kompetensi laboratorium pengujian dan laboratorium kalibrasi (mencakup ketidakberpihakan, kerahasiaan, persyaratan struktural, sumber daya, proses, dan sistem manajemen).
- **Kalibrasi vs Verifikasi:**
  - **Kalibrasi:** kegiatan menetapkan hubungan antara nilai yang ditunjukkan instrumen ukur dengan nilai standar acuan yang tertelusur ke satuan SI (menghasilkan sertifikat kalibrasi berisi nilai koreksi dan ketidakpastian pengukuran).
  - **Verifikasi (Cek Antara):** pemeriksaan berkala di internal laboratorium untuk memastikan kinerja alat masih berada dalam batas toleransi yang dipersyaratkan di antara dua jadwal kalibrasi eksternal.
- **Dokumen Operasional Lab:** **SOP** (*Standard Operating Procedure*) mengatur alur prosedur kerja lintas aktivitas/layanan, **IK** (*Instruksi Kerja*) merinci langkah teknis pengoperasian satu alat/metode spesifik, dan **Logbook** mencatat setiap penggunaan, pengguna, kondisi sebelum/sesudah, serta perawatan alat.

## 5. Pengelolaan Limbah B3 Laboratorium (PP No. 22 Tahun 2021)
- Limbah kimia berbahaya, pelarut organik, logam berat, dan limbah medis/infeksius **dilarang keras** dibuang langsung ke saluran air umum atau sampah domestik.
- **Prinsip Segregasi:** pisahkan wadah limbah berdasarkan kompatibilitas kimia (misalnya pelarut terhalogenasi vs non-halogenasi, asam vs basa, limbah logam berat, limbah tajam/infeksius) agar tidak terjadi reaksi eksotermis atau pelepasan gas beracun.
- Setiap wadah limbah B3 wajib diberi label identitas (jenis limbah, simbol bahaya, tanggal mulai pengisian, penanggung jawab) dan disimpan di TPS Limbah B3 sebelum diserahkan kepada pengolah/pemanfaat berizin resmi.`,
  },
  questions: [
    {
      orderNumber: 1,
      content:
        "Berdasarkan PermenPANRB Nomor 7 Tahun 2019 tentang Jabatan Fungsional Pranata Laboratorium Pendidikan (PLP), sebuah instrumen HPLC (High Performance Liquid Chromatography) dan GC-MS yang memiliki akurasi sangat tinggi, sistem kerja rumit, risiko operasional tinggi, serta memerlukan pelatihan khusus sebelum dioperasikan termasuk dalam...",
      options: [
        { label: "A", content: "Peralatan Kategori 3", scoreWeight: 5 },
        { label: "B", content: "Peralatan Kategori 1", scoreWeight: 0 },
        { label: "C", content: "Peralatan Kategori 2", scoreWeight: 0 },
        { label: "D", content: "Peralatan Habis Pakai Khusus", scoreWeight: 0 },
        { label: "E", content: "Peralatan Penunjang Tipe I", scoreWeight: 0 },
      ],
      explanation:
        "PermenPANRB No. 7 Tahun 2019 mengelompokkan peralatan laboratorium menjadi Kategori 1 (sederhana, risiko rendah), Kategori 2 (sedang), dan Kategori 3 (pengoperasian dan perawatan sulit, akurasi tinggi, risiko tinggi, membutuhkan pelatihan khusus seperti HPLC, GC-MS, AAS, dan SEM).",
      sourceNote: "PermenPANRB No. 7 Tahun 2019 tentang JF Pranata Laboratorium Pendidikan",
    },
    {
      orderNumber: 2,
      content:
        "Sebuah laboratorium terpadu di universitas negeri melayani penelitian lintas fakultas, riset dosen dan mahasiswa pascasarjana, serta jasa analisis memakai instrumen Kategori 3 dan bahan kimia khusus. Menurut klasifikasi tipe laboratorium pendidikan pada PermenPANRB No. 7 Tahun 2019, laboratorium tersebut termasuk...",
      options: [
        { label: "A", content: "Laboratorium Tipe I", scoreWeight: 0 },
        { label: "B", content: "Laboratorium Tipe IV", scoreWeight: 5 },
        { label: "C", content: "Laboratorium Tipe II", scoreWeight: 0 },
        { label: "D", content: "Laboratorium Praktikum Dasar", scoreWeight: 0 },
        { label: "E", content: "Laboratorium Non-Klasifikasi", scoreWeight: 0 },
      ],
      explanation:
        "Laboratorium Tipe IV adalah laboratorium terpadu/pusat studi di perguruan tinggi atau fakultas yang menyelenggarakan kegiatan pendidikan, penelitian lintas disiplin, dan layanan dengan peralatan Kategori 3 serta bahan khusus.",
      sourceNote: "PermenPANRB No. 7 Tahun 2019, Klasifikasi Tipe Laboratorium Pendidikan",
    },
    {
      orderNumber: 3,
      content:
        "Dalam standar internasional GHS (Globally Harmonized System) yang menjadi rujukan K3 laboratorium kimia di perguruan tinggi, sebuah Lembar Data Keselamatan Bahan atau Safety Data Sheet (SDS) yang lengkap harus memuat...",
      options: [
        { label: "A", content: "8 seksi utama tanpa bagian pembuangan limbah", scoreWeight: 0 },
        { label: "B", content: "10 seksi yang hanya berlaku untuk bahan radioaktif", scoreWeight: 0 },
        { label: "C", content: "16 seksi baku mulai dari identifikasi bahan, bahaya, P3K, penyimpanan, hingga pembuangan limbah", scoreWeight: 5 },
        { label: "D", content: "5 seksi ringkas yang cukup mencantumkan nama dagang dan harga beli", scoreWeight: 0 },
        { label: "E", content: "12 seksi yang hanya disimpan di bagian pengadaan keuangan kampus", scoreWeight: 0 },
      ],
      explanation:
        "Standar GHS menetapkan Safety Data Sheet (SDS) terdiri dari 16 seksi baku yang wajib tersedia dan mudah diakses di area kerja laboratorium tempat bahan kimia disimpan atau digunakan.",
      sourceNote: "UN GHS Standard & Pedoman K3 Laboratorium Kimia",
    },
    {
      orderNumber: 4,
      content:
        "Seorang PLP Ahli Pertama menyiapkan larutan asam sulfat (H2SO4) encer dari stok H2SO4 pekat 98% untuk praktikum kimia analitik. Prosedur K3 yang WAJIB dilakukan untuk mencegah reaksi eksotermis hebat dan percikan asam panas adalah...",
      options: [
        { label: "A", content: "Menuangkan air dingin sekaligus ke dalam labu berisi asam sulfat pekat di meja terbuka", scoreWeight: 0 },
        { label: "B", content: "Memanaskan asam sulfat pekat terlebih dahulu sebelum mencampurkannya dengan akuades", scoreWeight: 0 },
        { label: "C", content: "Mencampur asam sulfat pekat dan air di dalam botol tertutup rapat lalu mengocoknya kuat", scoreWeight: 0 },
        { label: "D", content: "Menuangkan asam sulfat pekat secara perlahan melalui dinding wadah ke dalam akuades di dalam lemari asam (fume hood) dengan APD lengkap", scoreWeight: 5 },
        { label: "E", content: "Mengencerkan asam sulfat pekat menggunakan etanol agar tidak timbul panas", scoreWeight: 0 },
      ],
      explanation:
        "Prinsip baku pengenceran asam kuat pekat adalah 'Acid into Water' (tuangkan asam perlahan ke dalam air, bukan sebaliknya) di dalam lemari asam sambil memakai jas lab, sarung tangan tahan kimia, dan kacamata pengaman agar panas pelarutan terserap merata oleh air.",
      sourceNote: "Pedoman Keselamatan Kerja Laboratorium Kimia",
    },
    {
      orderNumber: 5,
      content:
        "Di laboratorium mikrobiologi, dosen dan mahasiswa akan melakukan isolasi patogen yang berpotensi menular lewat inhalasi aerosol dan dapat menimbulkan infeksi saluran pernapasan serius. Fasilitas tingkat keamanan hayati (Biosafety Level) minimal yang mempersyaratkan aliran udara bertekanan negatif (negative air pressure), filtrasi HEPA, dan akses terkendali ketat adalah...",
      options: [
        { label: "A", content: "BSL-1", scoreWeight: 0 },
        { label: "B", content: "BSL-2 dasar tanpa kabinet", scoreWeight: 0 },
        { label: "C", content: "Ruang praktikum umum berventilasi alami", scoreWeight: 0 },
        { label: "D", content: "Gudang penyimpanan bahan umum", scoreWeight: 0 },
        { label: "E", content: "BSL-3", scoreWeight: 5 },
      ],
      explanation:
        "BSL-3 diperuntukkan bagi agen infeksius yang berpotensi menular melalui inhalasi aerosol dan menyebabkan penyakit serius atau mematikan; fasilitasnya mewajibkan tekanan udara negatif terarah ke dalam ruang, filtrasi HEPA pada udara buang, serta pengerjaan di dalam Biosafety Cabinet.",
      sourceNote: "WHO Laboratory Biosafety Manual (BSL-1 s.d. BSL-4)",
    },
    {
      orderNumber: 6,
      content:
        "Seorang PLP memeriksa kinerja neraca analitik setiap pagi menggunakan anak timbangan standar bersertifikat guna memastikan penyimpangannya masih di bawah batas toleransi 0,2 mg di antara jadwal kalibrasi tahunan oleh lembaga eksternal terakreditasi KAN. Kegiatan rutin yang dilakukan PLP tersebut disebut...",
      options: [
        { label: "A", content: "Verifikasi atau pengecekan antara (intermediate check)", scoreWeight: 5 },
        { label: "B", content: "Akreditasi laboratorium baru", scoreWeight: 0 },
        { label: "C", content: "Penghapusan barang milik negara", scoreWeight: 0 },
        { label: "D", content: "Kalibrasi eksternal tertelusur primer", scoreWeight: 0 },
        { label: "E", content: "Validasi metode uji klinis", scoreWeight: 0 },
      ],
      explanation:
        "Dalam ISO/IEC 17025:2017, pengecekan berkala internal untuk menjaga keyakinan bahwa status kalibrasi alat tetap terpelihara di antara dua jadwal kalibrasi resmi disebut pengecekan antara (intermediate check) atau verifikasi kinerja.",
      sourceNote: "SNI ISO/IEC 17025:2017 Klausul 6.4 (Peralatan)",
    },
    {
      orderNumber: 7,
      content:
        "Standar internasional yang menjadi acuan resmi persyaratan umum kompetensi laboratorium pengujian dan laboratorium kalibrasi di Indonesia (termasuk laboratorium terpadu perguruan tinggi yang diakreditasi KAN) adalah...",
      options: [
        { label: "A", content: "ISO 27001:2022", scoreWeight: 0 },
        { label: "B", content: "ISO/IEC 17025:2017", scoreWeight: 5 },
        { label: "C", content: "ISO 14001:2015", scoreWeight: 0 },
        { label: "D", content: "ISO 22000:2018", scoreWeight: 0 },
        { label: "E", content: "ISO 31000:2018", scoreWeight: 0 },
      ],
      explanation:
        "SNI ISO/IEC 17025:2017 adalah standar internasional khusus kompetensi laboratorium pengujian dan kalibrasi. ISO 27001 untuk keamanan informasi, ISO 14001 untuk manajemen lingkungan, ISO 22000 untuk keamanan pangan, dan ISO 31000 untuk manajemen risiko.",
      sourceNote: "SNI ISO/IEC 17025:2017 & Komite Akreditasi Nasional (KAN)",
    },
    {
      orderNumber: 8,
      content:
        "Dalam sertifikat kalibrasi sebuah pH meter digital tercatat nilai koreksi +0,04 pH dengan ketidakpastian diperluas sebesar ±0,02 pH (k=2, tingkat kepercayaan 95%). Jika alat menampilkan pembacaan 6,96 saat mengukur sampel air, interpretasi yang benar bagi PLP dan peneliti adalah...",
      options: [
        { label: "A", content: "Alat tidak boleh dipakai lagi karena memiliki nilai ketidakpastian bukan nol", scoreWeight: 0 },
        { label: "B", content: "Nilai pembacaan dikurangi 0,04 sehingga pH sampel pasti 6,92 tanpa rentang ketidakpastian", scoreWeight: 0 },
        { label: "C", content: "Nilai pH terkoreksi adalah 7,00 dengan rentang ketidakpastian ±0,02 pH (6,98 sampai 7,02)", scoreWeight: 5 },
        { label: "D", content: "Nilai koreksi diabaikan karena hanya berlaku untuk kalibrasi suhu ruangan", scoreWeight: 0 },
        { label: "E", content: "Pembacaan sampel dikalikan faktor cakupan k=2 menjadi 13,92", scoreWeight: 0 },
      ],
      explanation:
        "Nilai sebenarnya (terkoreksi) = Nilai penunjukan + Koreksi = 6,96 + 0,04 = 7,00, disertai ketidakpastian pengukuran ±0,02 pH pada tingkat kepercayaan 95% (k=2). Tidak ada pengukuran fisik yang bebas dari ketidakpastian.",
      sourceNote: "Metrologi & Evaluasi Ketidakpastian Pengukuran ISO/IEC 17025",
    },
    {
      orderNumber: 9,
      content:
        "Saat merapikan lemari penyimpanan bahan kimia laboratorium jurusan, PLP menemukan botol asam nitrat pekat (oksidator kuat & korosif) disimpan berdampingan dalam satu rak dengan pelarut organik aseton (mudah terbakar) dan natrium hidroksida pekat (basa kuat). Tindakan tata kelola penyimpanan bahan yang paling tepat adalah...",
      options: [
        { label: "A", content: "Mengurutkan seluruh botol secara alfabetis A sampai Z pada satu lemari agar mudah dicari", scoreWeight: 0 },
        { label: "B", content: "Menempatkan semua bahan cair di rak paling atas di atas tinggi mata agar aman dari banjir", scoreWeight: 0 },
        { label: "C", content: "Menyimpan asam nitrat dan aseton bersama di dalam lemari pendingin rumah tangga biasa", scoreWeight: 0 },
        { label: "D", content: "Memisahkan penyimpanan berdasarkan kelompok kompatibilitas bahaya (lemari tahan api khusus pelarut mudah terbakar, lemari asam/oksidator terpisah dari basa kuat dan organik)", scoreWeight: 5 },
        { label: "E", content: "Melepas label pabrik agar seragam lalu cukup menulis nomor kode rak dengan spidol", scoreWeight: 0 },
      ],
      explanation:
        "Penyimpanan bahan kimia wajib mengikuti matriks kompatibilitas bahaya, BUKAN urutan alfabet. Oksidator/asam kuat (HNO3) tidak boleh didekatkan dengan bahan mudah terbakar (aseton) maupun basa kuat (NaOH) karena risiko reaksi hebat atau kebakaran, dan cairan korosif disimpan di rak rendah dengan secondary containment.",
      sourceNote: "Pedoman Penyimpanan Bahan Kimia Berbahaya & Kompatibilitas K3 Lab",
    },
    {
      orderNumber: 10,
      content:
        "Setelah praktikum kimia organik selesai, tersisa limbah pelarut organik terhalogenasi (kloroform), limbah pelarut non-halogenasi (etanol/heksana), dan sisa larutan logam berat timbal (Pb). Sesuai PP No. 22 Tahun 2021 tentang Penyelenggaraan Perlindungan dan Pengelolaan Lingkungan Hidup, langkah pengelolaan limbah B3 laboratorium yang tepat adalah...",
      options: [
        { label: "A", content: "Mengencerkan seluruh limbah dengan air keran 10 kali lipat lalu membuangnya ke wastafel laboratorium", scoreWeight: 0 },
        { label: "B", content: "Mencampur semua limbah cair ke dalam satu jeriken besar agar menghemat biaya pengangkutan", scoreWeight: 0 },
        { label: "C", content: "Menguapkan pelarut organik di halaman terbuka kampus hingga wadah mengering", scoreWeight: 0 },
        { label: "D", content: "Menyimpan limbah tanpa batas waktu di bawah meja praktikum mahasiswa", scoreWeight: 0 },
        { label: "E", content: "Melakukan segregasi ke wadah kompatibel terpisah (terhalogenasi, non-halogenasi, logam berat), melabeli sesuai ketentuan B3, menyimpan di TPS B3, dan menyerahkan ke pengolah berizin", scoreWeight: 5 },
      ],
      explanation:
        "Pelarut terhalogenasi, non-halogenasi, dan logam berat wajib dipisahkan (segregasi) dalam wadah berlabel simbol B3 yang jelas, disimpan sementara di TPS Limbah B3 kampus, lalu diserahkan kepada pihak ketiga pengolah/pemanfaat limbah B3 berizin resmi.",
      sourceNote: "PP No. 22 Tahun 2021 tentang Pengelolaan Limbah B3",
    },
    {
      orderNumber: 11,
      content:
        "Dalam tata kelola dokumentasi mutu laboratorium pendidikan tinggi, perbedaan mendasar antara Standar Operasional Prosedur (SOP) dan Instruksi Kerja (IK) yang disusun oleh PLP Ahli Pertama adalah...",
      options: [
        { label: "A", content: "SOP menjelaskan alur proses layanan/kegiatan lintas tahap beserta penanggung jawabnya, sedangkan IK merinci langkah teknis operasional spesifik pada satu alat atau metode uji", scoreWeight: 5 },
        { label: "B", content: "SOP hanya berlaku untuk mahasiswa, sedangkan IK hanya berlaku untuk pimpinan rektorat", scoreWeight: 0 },
        { label: "C", content: "IK bersifat opsional dan tidak boleh diletakkan dekat alat, sedangkan SOP tidak perlu diperbarui", scoreWeight: 0 },
        { label: "D", content: "SOP disusun dalam bentuk grafik saja, sedangkan IK berisi daftar harga pengadaan alat", scoreWeight: 0 },
        { label: "E", content: "Keduanya memiliki fungsi identik sehingga laboratorium cukup menyimpan nota pembelian alat", scoreWeight: 0 },
      ],
      explanation:
        "Dalam hierarki dokumen mutu, SOP (Level 2) mengatur alur prosedur layanan/aktivitas lengkap dengan pihak terkait (misal SOP Peminjaman Lab), sedangkan IK (Level 3) merinci langkah teknis rinci pengoperasian/kalibrasi satu instrumen (misal IK Pengoperasian Spektrofotometer UV-Vis) yang dipasang di dekat alat.",
      sourceNote: "Hierarki Dokumentasi Mutu Laboratorium (ISO/IEC 17025 & PermenPANRB 7/2019)",
    },
    {
      orderNumber: 12,
      content:
        "Seorang PLP melakukan sterilisasi media biakan cair dan alat gelas tahan panas menggunakan autoklaf uap basah (steam sterilizer). Parameter standar baku yang paling umum digunakan untuk mematikan mikroorganisme termasuk endospora bakteri secara efektif adalah...",
      options: [
        { label: "A", content: "Suhu 80°C selama 5 menit pada tekanan atmosfer biasa", scoreWeight: 0 },
        { label: "B", content: "Suhu 121°C, tekanan sekitar 15 psi (1 atm di atas tekanan atmosfer), selama 15-20 menit", scoreWeight: 5 },
        { label: "C", content: "Suhu 100°C selama 10 menit dengan tutup botol tertutup rapat kedap udara", scoreWeight: 0 },
        { label: "D", content: "Suhu 60°C selama 60 menit tanpa penambahan air di dasar ruang autoklaf", scoreWeight: 0 },
        { label: "E", content: "Suhu 180°C uap basah selama 2 menit lalu langsung membuka paksa katup pengaman", scoreWeight: 0 },
      ],
      explanation:
        "Sterilisasi uap basah standar dengan autoklaf menggunakan suhu 121°C pada tekanan 15 psi (~103 kPa di atas tekanan atmosfer) selama minimal 15-20 menit (menyesuaikan volume muatan). Tutup wadah cairan harus sedikit dilonggarkan dan pintu hanya dibuka setelah tekanan kembali ke nol.",
      sourceNote: "Standar Operasional Sterilisasi Autoklaf Laboratorium Mikrobiologi",
    },
    {
      orderNumber: 13,
      content:
        "Ketika menyusun rencana kebutuhan bahan habis pakai dan pemeliharaan peralatan laboratorium untuk tahun anggaran berikutnya di lingkungan Kemdiktisaintek, data utama yang PALING objektif untuk dijadikan dasar perhitungan oleh PLP Ahli Pertama adalah...",
      options: [
        { label: "A", content: "Perkiraan kasar tanpa melihat jadwal kuliah agar seluruh anggaran terserap habis", scoreWeight: 0 },
        { label: "B", content: "Hanya daftar permintaan lisan dari satu kelompok peneliti yang paling dekat", scoreWeight: 0 },
        { label: "C", content: "RPS/modul praktikum & jumlah mahasiswa, rencana riset terprogram, kartu stok/sisa persediaan beserta masa kedaluwarsa, serta logbook dan jadwal pemeliharaan/kalibrasi alat", scoreWeight: 5 },
        { label: "D", content: "Salinan usulan anggaran lima tahun lalu tanpa memeriksa kondisi kerusakan alat terkini", scoreWeight: 0 },
        { label: "E", content: "Pembelian alat termahal terlebih dahulu meskipun belum ada daya listrik dan ruang penunjang", scoreWeight: 0 },
      ],
      explanation:
        "Perencanaan kegiatan laboratorium (butir utama JF PLP Ahli Pertama) menuntut analisis berbasis data riil: jumlah rombel/mahasiswa sesuai RPS praktikum, proyeksi penelitian, saldo kartu stok & kedaluwarsa reagen, serta catatan pemeliharaan/kalibrasi dalam logbook inventaris.",
      sourceNote: "Butir Kegiatan Perancangan Kegiatan Laboratorium, PermenPANRB No. 7 Tahun 2019",
    },
    {
      orderNumber: 14,
      content:
        "Saat seorang mahasiswa sedang memipet larutan basa kuat di laboratorium, sebagian cairan memercik mengenai kedua matanya. Tindakan pertolongan pertama (P3K) PALING CEPAT dan TEPAT yang harus segera dipandu oleh PLP adalah...",
      options: [
        { label: "A", content: "Meneteskan larutan asam lemah ke mata korban untuk menetralkan basa secara kimiawi", scoreWeight: 0 },
        { label: "B", content: "Meminta korban memejamkan mata rapat-rapat selama 30 menit sambil menunggu ambulans tanpa dibilas", scoreWeight: 0 },
        { label: "C", content: "Mengusap mata korban dengan kapas kering dan mengoleskan salep mata bebas", scoreWeight: 0 },
        { label: "D", content: "Segera membilas mata di eyewash station dengan air mengalir lembut sambil kelopak mata dibuka terus-menerus minimal 15 menit, lalu merujuk ke fasilitas medis dengan membawa SDS bahan", scoreWeight: 5 },
        { label: "E", content: "Menyemprotkan air bertekanan tinggi langsung ke kornea selama 30 detik saja", scoreWeight: 0 },
      ],
      explanation:
        "Jangan pernah mencoba menetralkan bahan kimia di mata dengan bahan kimia lain karena panas reaksi memperparah luka bakar. Prosedur wajib adalah pembilasan segera di eyewash station dengan aliran air lembut minimal 15 menit sambil membuka kelopak mata, kemudian rujuk medis membawa SDS.",
      sourceNote: "Prosedur Tanggap Darurat K3 Laboratorium (OSHA / ANSI Z358.1)",
    },
    {
      orderNumber: 15,
      content:
        "Dalam sebuah audit internal laboratorium pengujian berbasis ISO/IEC 17025:2017, ditemukan bahwa beberapa pengguna instrumen spektrofotometer UV-Vis tidak mengisi logbook pemakaian, dan ditemukan hasil uji sampel yang menyimpang tanpa catatan perawatan lampu deuterium. Dampak utama dari ketiadaan rekam jejak logbook tersebut adalah...",
      options: [
        { label: "A", content: "Tidak berpengaruh apa pun selama tampilan luar instrumen masih bersih", scoreWeight: 0 },
        { label: "B", content: "Mempercepat masa akreditasi laboratorium karena berkas administrasi menjadi lebih sedikit", scoreWeight: 0 },
        { label: "C", content: "Menghapus kewajiban kalibrasi tahunan terhadap seluruh alat optik di gedung tersebut", scoreWeight: 0 },
        { label: "D", content: "Cukup diatasi dengan menebak nama pemakai terakhir lalu mengisi logbook secara mundur", scoreWeight: 0 },
        { label: "E", content: "Menghilangkan ketertelusuran operasional dan bukti kendali mutu sehingga validitas hasil pengujian serta akar penyebab ketidaksesuaian (root cause) tidak dapat dipertanggungjawabkan", scoreWeight: 5 },
      ],
      explanation:
        "Logbook penggunaan dan perawatan alat merupakan rekaman teknis wajib dalam ISO/IEC 17025:2017. Tanpanya, ketertelusuran operasional, pemantauan umur pakai komponen (seperti jam nyala lampu deuterium), dan investigasi akar penyebab penyimpangan data uji tidak bisa dibuktikan secara sah.",
      sourceNote: "SNI ISO/IEC 17025:2017 Klausul 6.4 & 7.5 (Rekaman Teknis)",
    },
  ],
};

async function main() {
  const skbSubtest = await prisma.subtest.findUnique({ where: { code: "SKB" } });
  if (!skbSubtest) {
    throw new Error('Subtest "SKB" tidak ditemukan di database.');
  }

  const formasi = await prisma.formasi.upsert({
    where: { slug: ITEM.formasi.slug },
    update: {
      name: ITEM.formasi.name,
      description: ITEM.formasi.description,
      iconKey: ITEM.formasi.iconKey,
    },
    create: {
      name: ITEM.formasi.name,
      slug: ITEM.formasi.slug,
      description: ITEM.formasi.description,
      iconKey: ITEM.formasi.iconKey,
    },
  });

  const topic = await prisma.topic.upsert({
    where: { slug: ITEM.topic.slug },
    update: {
      name: ITEM.topic.name,
      subtestId: skbSubtest.id,
    },
    create: {
      name: ITEM.topic.name,
      slug: ITEM.topic.slug,
      subtestId: skbSubtest.id,
    },
  });

  await prisma.studyMaterial.upsert({
    where: { slug: ITEM.material.slug },
    update: {
      topicId: topic.id,
      title: ITEM.material.title,
      summary: ITEM.material.summary,
      contentMarkdown: ITEM.material.contentMarkdown,
      estimatedReadMin: ITEM.material.estimatedReadMin,
      orderNumber: ITEM.material.orderNumber,
      isPublished: true,
    },
    create: {
      topicId: topic.id,
      title: ITEM.material.title,
      slug: ITEM.material.slug,
      summary: ITEM.material.summary,
      contentMarkdown: ITEM.material.contentMarkdown,
      estimatedReadMin: ITEM.material.estimatedReadMin,
      orderNumber: ITEM.material.orderNumber,
      isPublished: true,
    },
  });

  const pkg = await prisma.examPackage.upsert({
    where: { slug: ITEM.pkg.slug },
    update: {
      title: ITEM.pkg.title,
      description: ITEM.pkg.description,
      type: "SKB",
      formasiId: formasi.id,
      durationMinutes: ITEM.pkg.durationMinutes,
      passingGradeJson: JSON.stringify({ SKB: 50 }),
      isPublished: true,
    },
    create: {
      title: ITEM.pkg.title,
      slug: ITEM.pkg.slug,
      description: ITEM.pkg.description,
      type: "SKB",
      formasiId: formasi.id,
      durationMinutes: ITEM.pkg.durationMinutes,
      passingGradeJson: JSON.stringify({ SKB: 50 }),
      isPublished: true,
    },
  });

  const existingQuestionCount = await prisma.question.count({
    where: { packageId: pkg.id },
  });

  let createdQuestions = 0;
  if (existingQuestionCount === 0) {
    for (const q of ITEM.questions) {
      await prisma.question.create({
        data: {
          packageId: pkg.id,
          topicId: topic.id,
          orderNumber: q.orderNumber,
          content: q.content,
          explanation: q.explanation,
          sourceNote: q.sourceNote,
          options: {
            create: q.options.map((opt) => ({
              label: opt.label,
              content: opt.content,
              scoreWeight: opt.scoreWeight,
            })),
          },
        },
      });
      createdQuestions += 1;
    }
  }

  // Mark matching user SkbRequest ("Pranata Laboratorium pendidikan") as DONE
  const openReqs = await prisma.skbRequest.findMany({
    where: { status: { not: "DONE" } },
  });
  let fulfilledRequests = 0;
  for (const req of openReqs) {
    if (req.title.toLowerCase().includes("pranata laboratorium")) {
      await prisma.skbRequest.update({
        where: { id: req.id },
        data: { status: "DONE" },
      });
      fulfilledRequests += 1;
    }
  }

  const [totalFormasi, totalSkbPackages, totalSkbQuestions, totalMaterials] = await Promise.all([
    prisma.formasi.count(),
    prisma.examPackage.count({ where: { type: "SKB", isPublished: true } }),
    prisma.question.count({ where: { package: { type: "SKB" } } }),
    prisma.studyMaterial.count({ where: { isPublished: true } }),
  ]);

  console.log(
    JSON.stringify(
      {
        status: "OK",
        formasi: formasi.slug,
        package: pkg.slug,
        createdQuestions,
        fulfilledRequests,
        dbTotals: { totalFormasi, totalSkbPackages, totalSkbQuestions, totalMaterials },
      },
      null,
      2
    )
  );
}

main()
  .catch((err) => {
    console.error("Seed SKB Pranata Laboratorium Pendidikan gagal:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
