import type { QuestionSeed } from "./skd-questions";

/**
 * 38 Soal Baru TIU Verbal Kurikulum SKD CPNS 2026 (KepmenPANRB 674/2026):
 * - 12 Silogisme (3 Premis, 2 Premis Narasi, 3 Premis Narasi)
 * - 12 Analitis (Memperkuat & Memperlemah Argumen)
 * - 14 Penalaran Induktif (menggantikan Analogi 2 Kata/Kalimat)
 * Distribusi kesulitan progresif: Mudah -> Sedang -> Sulit -> HOTS (Sangat Sulit).
 */
export const skd2026TiuVerbalQuestions: QuestionSeed[] = [
  // ============================================================================
  // A. SILOGISME 3 PREMIS, 2 PREMIS NARASI & 3 PREMIS NARASI (12 SOAL)
  // ============================================================================
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 3 Premis • Level: Mudah",
    content:
      "Perhatikan tiga premis berikut:\nPremis 1: Semua peserta yang lulus SKD di atas ambang batas berhak mengikuti tahap SKB.\nPremis 2: Semua peserta tahap SKB wajib mengunggah ulang kartu ujian di portal SSCASN.\nPremis 3: Ardi lulus SKD di atas ambang batas.\n\nSimpulan yang paling tepat adalah...",
    explanation:
      "Pemetaan rantai silogisme: (1) Lulus SKD -> Ikut SKB; (2) Ikut SKB -> Unggah kartu SSCASN; (3) Ardi = Lulus SKD. Dengan Modus Ponens berjenjang (A -> B -> C, fakta A), maka Ardi berhak ikut SKB dan wajib mengunggah ulang kartu ujian di portal SSCASN (Opsi B).",
    options: [
      { label: "A", content: "Ardi pasti langsung dinyatakan lulus menjadi CPNS.", scoreWeight: 0 },
      { label: "B", content: "Ardi wajib mengunggah ulang kartu ujian di portal SSCASN.", scoreWeight: 5 },
      { label: "C", content: "Sebagian peserta yang mengunggah kartu ujian adalah Ardi.", scoreWeight: 0 },
      { label: "D", content: "Ardi tidak perlu mengikuti tahap SKB karena sudah melampaui ambang batas.", scoreWeight: 0 },
      { label: "E", content: "Semua pendaftar portal SSCASN lulus SKD seperti Ardi.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 3 Premis • Level: Mudah",
    content:
      "Perhatikan tiga premis berikut:\nPremis 1: Jika berkas pendaftaran lengkap, maka pelamar lolos seleksi administrasi.\nPremis 2: Jika pelamar lolos seleksi administrasi, maka ia memperoleh jadwal ujian CAT.\nPremis 3: Dimas tidak memperoleh jadwal ujian CAT.\n\nSimpulan yang sah adalah...",
    explanation:
      "Rantai implikasi: Lengkap (P) -> Lolos Administrasi (Q) -> Jadwal CAT (R), sehingga P -> R. Fakta Premis 3 adalah ~R (tidak memperoleh jadwal CAT). Dengan Modus Tollens (~R -> ~Q -> ~P), maka Dimas tidak lolos seleksi administrasi dan berkas pendaftarannya tidak lengkap (Opsi D).",
    options: [
      { label: "A", content: "Dimas lolos seleksi administrasi tetapi memilih mundur.", scoreWeight: 0 },
      { label: "B", content: "Berkas pendaftaran Dimas lengkap namun server mengalami gangguan.", scoreWeight: 0 },
      { label: "C", content: "Sebagian berkas Dimas sudah diverifikasi oleh panitia.", scoreWeight: 0 },
      { label: "D", content: "Berkas pendaftaran Dimas tidak lengkap.", scoreWeight: 5 },
      { label: "E", content: "Dimas akan memperoleh jadwal ujian CAT pada gelombang kedua.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 2 Premis Narasi • Level: Mudah",
    content:
      "Dalam rapat evaluasi pelayanan publik, Kepala Dinas menegaskan bahwa setiap petugas loket yang melayani masyarakat secara langsung wajib mengenakan tanda pengenal resmi selama jam operasional berlangsung. Pada hari Selasa pagi, diketahui bahwa sebagian pegawai baru yang ditempatkan di kantor dinas tersebut ditugaskan sebagai petugas loket yang melayani masyarakat secara langsung.\n\nSimpulan yang paling tepat berdasarkan narasi di atas adalah...",
    explanation:
      "Premis 1 (Universal): Semua petugas loket wajib mengenakan tanda pengenal resmi. Premis 2 (Eksistensial): Sebagian pegawai baru adalah petugas loket. Aturan kuantor Semua + Sebagian = Sebagian. Maka sebagian pegawai baru wajib mengenakan tanda pengenal resmi selama jam operasional (Opsi A).",
    options: [
      { label: "A", content: "Sebagian pegawai baru wajib mengenakan tanda pengenal resmi selama jam operasional.", scoreWeight: 5 },
      { label: "B", content: "Semua pegawai baru wajib mengenakan tanda pengenal resmi di ruang arsip.", scoreWeight: 0 },
      { label: "C", content: "Semua yang mengenakan tanda pengenal resmi adalah pegawai baru.", scoreWeight: 0 },
      { label: "D", content: "Sebagian pegawai baru tidak perlu mematuhi jam operasional loket.", scoreWeight: 0 },
      { label: "E", content: "Tidak ada pegawai lama yang bertugas di loket pelayanan masyarakat.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 3 Premis • Level: Sedang",
    content:
      "Perhatikan tiga premis berikut:\nPremis 1: Jika inflasi pangan terkendali, maka daya beli masyarakat meningkat.\nPremis 2: Jika daya beli masyarakat meningkat, maka omzet UMKM tumbuh positif.\nPremis 3: Jika omzet UMKM tumbuh positif, maka penyerapan tenaga kerja lokal bertambah.\n\nSimpulan yang ekuivalen dan sah adalah...",
    explanation:
      "Rantai Silogisme Hipotetis 3 premis: Inflasi terkendali (A) -> Daya beli naik (B) -> Omzet UMKM tumbuh (C) -> Tenaga kerja bertambah (D), menghasilkan A -> D. Bentuk ekuivalen 100% sah dari A -> D adalah kontraposisinya: ~D -> ~A (Jika penyerapan tenaga kerja lokal tidak bertambah, maka inflasi pangan tidak terkendali) (Opsi E).",
    options: [
      { label: "A", content: "Jika penyerapan tenaga kerja lokal bertambah, maka inflasi pangan pasti terkendali.", scoreWeight: 0 },
      { label: "B", content: "Jika inflasi pangan tidak terkendali, maka penyerapan tenaga kerja lokal pasti menurun.", scoreWeight: 0 },
      { label: "C", content: "Omzet UMKM tumbuh positif meskipun daya beli masyarakat menurun.", scoreWeight: 0 },
      { label: "D", content: "Jika daya beli masyarakat tidak meningkat, maka inflasi pangan tetap terkendali.", scoreWeight: 0 },
      { label: "E", content: "Jika penyerapan tenaga kerja lokal tidak bertambah, maka inflasi pangan tidak terkendali.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 2 Premis Narasi • Level: Sedang",
    content:
      "Sesuai pedoman keamanan informasi instansi, apabila sebuah dokumen dinas berstatus rahasia negara, maka dokumen tersebut harus dienkripsi sebelum dikirim dan disimpan pada server khusus internal. Pada pemeriksaan audit pekan lalu, auditor menemukan bahwa dokumen X tidak dienkripsi sebelum dikirim melalui jaringan kantor.\n\nSimpulan yang sah adalah...",
    explanation:
      "Premis 1: Rahasia (P) -> (Enkripsi Q dan Server Khusus R). Fakta Premis 2: ~Q. Karena salah satu syarat konjungsi (Q dan R) tidak terpenuhi (~Q mengakibatkan ~(Q dan R) menurut Hukum De Morgan), maka dengan Modus Tollens diperoleh ~P: dokumen X tidak berstatus rahasia negara (Opsi C).",
    options: [
      { label: "A", content: "Dokumen X pasti tidak disimpan pada server khusus internal.", scoreWeight: 0 },
      { label: "B", content: "Dokumen X berstatus rahasia negara tetapi luput dari pengawasan.", scoreWeight: 0 },
      { label: "C", content: "Dokumen X tidak berstatus rahasia negara.", scoreWeight: 5 },
      { label: "D", content: "Semua dokumen di server khusus internal tidak perlu dienkripsi.", scoreWeight: 0 },
      { label: "E", content: "Auditor menyita dokumen X karena melanggar pedoman keamanan.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 3 Premis • Level: Sedang",
    content:
      "Perhatikan tiga premis berikut:\nPremis 1: Semua analis kebijakan menguasai teknik evaluasi dampak regulasi.\nPremis 2: Semua pegawai yang menguasai teknik evaluasi dampak regulasi dilibatkan dalam penyusunan naskah akademik.\nPremis 3: Sebagian pegawai yang bertugas di Biro Hukum adalah analis kebijakan.\n\nSimpulan yang pasti benar adalah...",
    explanation:
      "Rantai: Analis Kebijakan -> Kuasai Evaluasi Regulasi -> Dilibatkan Naskah Akademik. Karena sebagian pegawai Biro Hukum adalah analis kebijakan (kuantor Semua + Semua + Sebagian = Sebagian), maka sebagian pegawai Biro Hukum pasti dilibatkan dalam penyusunan naskah akademik (Opsi A).",
    options: [
      { label: "A", content: "Sebagian pegawai yang bertugas di Biro Hukum dilibatkan dalam penyusunan naskah akademik.", scoreWeight: 5 },
      { label: "B", content: "Semua pegawai yang bertugas di Biro Hukum adalah analis kebijakan.", scoreWeight: 0 },
      { label: "C", content: "Semua penyusun naskah akademik berasal dari Biro Hukum.", scoreWeight: 0 },
      { label: "D", content: "Sebagian analis kebijakan tidak dilibatkan dalam penyusunan naskah akademik.", scoreWeight: 0 },
      { label: "E", content: "Tidak ada pegawai Biro Hukum yang menguasai teknik evaluasi dampak regulasi.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 3 Premis Narasi • Level: Sulit",
    content:
      "Berdasarkan ketentuan mutasi kepegawaian, seorang ASN dapat mengajukan pindah instansi hanya jika ia telah mengabdi minimal sepuluh tahun di instansi asal. Selain itu, setiap ASN yang telah mengabdi minimal sepuluh tahun di instansi asal berhak menerima piagam penghargaan Satyalancana Karya Satya X Tahun. Hingga akhir tahun ini, Sinta belum berhak menerima piagam penghargaan Satyalancana Karya Satya X Tahun.\n\nSimpulan yang sah dari narasi di atas adalah...",
    explanation:
      "Hati-hati pada frasa 'A hanya jika B', yang dalam logika formal berarti A -> B (bukan B -> A). Maka: (1) Boleh pindah (P) -> Mengabdi >= 10 tahun (Q); (2) Mengabdi >= 10 tahun (Q) -> Berhak Satyalancana (R). Gabung: P -> R. Fakta: ~R (Sinta belum berhak Satyalancana). Dengan Modus Tollens: ~R -> ~Q -> ~P. Artinya Sinta belum mengabdi 10 tahun dan belum dapat mengajukan pindah instansi (Opsi D).",
    options: [
      { label: "A", content: "Sinta sudah mengabdi sepuluh tahun tetapi belum mengurus piagam penghargaan.", scoreWeight: 0 },
      { label: "B", content: "Sinta tetap dapat mengajukan pindah instansi dengan persetujuan atasan.", scoreWeight: 0 },
      { label: "C", content: "Semua penerima Satyalancana Karya Satya X Tahun mengajukan pindah instansi.", scoreWeight: 0 },
      { label: "D", content: "Sinta tidak dapat mengajukan pindah instansi.", scoreWeight: 5 },
      { label: "E", content: "Sinta telah mengajukan pindah instansi sebelum menerima piagam.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 3 Premis Narasi • Level: Sulit",
    content:
      "Di pusat layanan terpadu kabupaten, apabila jaringan serat optik terputus atau pasokan listrik utama padam, maka loket pencetakan dokumen fisik ditutup sementara. Setiap kali loket pencetakan dokumen fisik ditutup sementara, seluruh antrean warga otomatis dialihkan ke layanan pengantaran berkas daring. Pada hari Kamis siang, tercatat bahwa antrean warga tidak dialihkan ke layanan pengantaran berkas daring.\n\nSimpulan yang paling tepat adalah...",
    explanation:
      "Pemetaan: (1) (Optik putus A v Listrik padam B) -> Loket tutup C; (2) Loket tutup C -> Dialihkan daring D; (3) Fakta: ~D. Modus Tollens: ~D -> ~C -> ~(A v B). Dengan Hukum De Morgan, ~(A v B) ekuivalen dengan (~A dan ~B), yaitu jaringan serat optik tidak terputus DAN pasokan listrik utama tidak padam (Opsi B).",
    options: [
      { label: "A", content: "Jaringan serat optik tidak terputus atau pasokan listrik utama tidak padam.", scoreWeight: 0 },
      { label: "B", content: "Jaringan serat optik tidak terputus dan pasokan listrik utama tidak padam.", scoreWeight: 5 },
      { label: "C", content: "Loket pencetakan dokumen fisik ditutup sementara karena listrik padam.", scoreWeight: 0 },
      { label: "D", content: "Pasokan listrik utama padam tetapi jaringan serat optik tetap menyala.", scoreWeight: 0 },
      { label: "E", content: "Seluruh warga memilih layanan pengantaran berkas daring secara sukarela.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 3 Premis Narasi • Level: Sulit",
    content:
      "Perhatikan narasi berikut:\nSetiap desa yang mencapai target digitalisasi arsip memperoleh dana insentif kinerja dari pemerintah provinsi. Sebagian desa penerima dana insentif kinerja berhasil meraih predikat desa teladan nasional. Pada tahun berjalan, Desa Makmur memperoleh dana insentif kinerja dari pemerintah provinsi.\n\nSimpulan yang paling tepat mengenai Desa Makmur adalah...",
    explanation:
      "Cek fallacy logika: (1) Target arsip -> Insentif (A -> B). Mengetahui Desa Makmur = B TIDAK dapat menyimpulkan A (menegaskan konsekuen adalah fallacy; bisa jadi ada jalur insentif lain). (2) Sebagian B meraih predikat teladan. Mengetahui Desa Makmur adalah salah satu anggota B TIDAK menjamin Desa Makmur termasuk sebagian yang meraih predikat teladan. Maka tidak dapat dipastikan apakah Desa Makmur mencapai target digitalisasi arsip maupun meraih predikat desa teladan nasional (Opsi E).",
    options: [
      { label: "A", content: "Desa Makmur pasti telah mencapai target digitalisasi arsip.", scoreWeight: 0 },
      { label: "B", content: "Desa Makmur pasti meraih predikat desa teladan nasional.", scoreWeight: 0 },
      { label: "C", content: "Desa Makmur tidak meraih predikat desa teladan nasional.", scoreWeight: 0 },
      { label: "D", content: "Desa Makmur mencapai target digitalisasi arsip sekaligus meraih predikat desa teladan.", scoreWeight: 0 },
      { label: "E", content: "Tidak dapat disimpulkan secara pasti bahwa Desa Makmur mencapai target digitalisasi arsip ataupun meraih predikat desa teladan nasional.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 3 Premis Narasi • Level: HOTS (Sangat Sulit)",
    content:
      "Sebuah instansi menetapkan aturan disiplin ketat: seorang pegawai tidak akan menerima tunjangan kinerja penuh, kecuali ia hadir tepat waktu dan menuntaskan seluruh target SKP bulanan. Setiap pegawai yang menuntaskan seluruh target SKP bulanan diwajibkan mengunggah laporan kinerja di aplikasi e-Kinerja. Pada evaluasi bulan November, diketahui bahwa Dito menerima tunjangan kinerja penuh atau mendapatkan catatan pembinaan atasan; padahal di sistem tercatat Dito tidak mengunggah laporan kinerja di aplikasi e-Kinerja.\n\nSimpulan yang pasti benar tentang Dito adalah...",
    explanation:
      "Langkah 1: 'Tidak terima tukin penuh kecuali hadir dan tuntas SKP' berarti T -> (H ^ S). Langkah 2: Tuntas SKP -> Unggah laporan (S -> L). Langkah 3: Fakta (T v B) dan ~L. Karena ~L, maka dari S -> L diperoleh ~S (tidak menuntaskan SKP). Karena ~S, maka (H ^ S) bernilai salah, sehingga dari T -> (H ^ S) diperoleh ~T (tidak menerima tunjangan kinerja penuh). Langkah 4: Dari (T v B) dan ~T (Silogisme Disjungtif), pasti berlaku B: Dito mendapatkan catatan pembinaan atasan (Opsi C).",
    options: [
      { label: "A", content: "Dito hadir tepat waktu tetapi menerima tunjangan kinerja penuh.", scoreWeight: 0 },
      { label: "B", content: "Dito tidak hadir tepat waktu dan tidak mendapatkan catatan pembinaan atasan.", scoreWeight: 0 },
      { label: "C", content: "Dito tidak menuntaskan seluruh target SKP bulanan dan mendapatkan catatan pembinaan atasan.", scoreWeight: 5 },
      { label: "D", content: "Dito menerima tunjangan kinerja penuh sekaligus catatan pembinaan atasan.", scoreWeight: 0 },
      { label: "E", content: "Dito menuntaskan target SKP bulanan namun lupa mengunggah laporan di e-Kinerja.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 3 Premis Narasi • Level: HOTS (Sangat Sulit)",
    content:
      "Dalam tata kelola pengadaan pemerintah, tidak ada proyek strategis yang disetujui tanpa dokumen kajian risiko. Selain itu, setiap proyek yang memiliki dokumen kajian risiko sekaligus bernilai anggaran di atas lima miliar rupiah wajib menjalani audit pendampingan BPKP. Data kementerian menunjukkan bahwa sebagian proyek infrastruktur daerah tahun ini merupakan proyek strategis yang bernilai anggaran di atas lima miliar rupiah.\n\nSimpulan yang pasti sah adalah...",
    explanation:
      "Pemetaan: (1) Tidak ada P tanpa K berarti Semua P -> K (Proyek strategis -> punya kajian risiko). (2) (K dan A) -> B (punya kajian risiko dan anggaran >5M -> wajib audit BPKP). (3) Sebagian I adalah (P dan A). Untuk sebagian I tersebut, karena termasuk P maka pasti punya K; dan karena juga A, maka memenuhi (K dan A), sehingga pasti memenuhi B. Jadi sebagian proyek infrastruktur daerah wajib menjalani audit pendampingan BPKP (Opsi A).",
    options: [
      { label: "A", content: "Sebagian proyek infrastruktur daerah tahun ini wajib menjalani audit pendampingan BPKP.", scoreWeight: 5 },
      { label: "B", content: "Semua proyek infrastruktur daerah tahun ini wajib menjalani audit pendampingan BPKP.", scoreWeight: 0 },
      { label: "C", content: "Semua proyek yang memiliki dokumen kajian risiko bernilai di atas lima miliar rupiah.", scoreWeight: 0 },
      { label: "D", content: "Tidak ada proyek infrastruktur daerah yang memiliki dokumen kajian risiko.", scoreWeight: 0 },
      { label: "E", content: "Sebagian proyek strategis disetujui tanpa dokumen kajian risiko karena anggarannya kecil.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Silogisme 3 Premis Narasi • Level: HOTS (Sangat Sulit)",
    content:
      "Perhatikan rangkaian pernyataan kebijakan ekonomi berikut:\nJika bea masuk bahan baku dinaikkan, maka biaya produksi pabrik dalam negeri melonjak. Apabila biaya produksi pabrik dalam negeri melonjak atau distribusi logistik tersendat, maka harga barang kebutuhan pokok di pasar naik tajam. Pada kuartal ketiga tahun ini, harga barang kebutuhan pokok di pasar tidak naik tajam dan pasokan pangan nasional tetap aman.\n\nSimpulan yang paling sah adalah...",
    explanation:
      "Pemetaan: (1) Bea naik (A) -> Biaya produksi melonjak (B). (2) (B v Logistik tersendat C) -> Harga naik tajam (D). (3) Fakta: ~D dan Pasokan aman. Modus Tollens pada (2): ~D -> ~(B v C) -> (~B dan ~C) oleh De Morgan. Lalu Modus Tollens pada (1): ~B -> ~A. Jadi bea masuk bahan baku tidak dinaikkan DAN distribusi logistik tidak tersendat (Opsi D).",
    options: [
      { label: "A", content: "Bea masuk bahan baku dinaikkan tetapi distribusi logistik berjalan lancar.", scoreWeight: 0 },
      { label: "B", content: "Biaya produksi pabrik dalam negeri melonjak namun harga pasar tetap stabil.", scoreWeight: 0 },
      { label: "C", content: "Bea masuk bahan baku tidak dinaikkan atau distribusi logistik tersendat.", scoreWeight: 0 },
      { label: "D", content: "Bea masuk bahan baku tidak dinaikkan dan distribusi logistik tidak tersendat.", scoreWeight: 5 },
      { label: "E", content: "Pasokan pangan nasional aman hanya karena bea masuk bahan baku diturunkan.", scoreWeight: 0 },
    ],
  },

  // ============================================================================
  // B. ANALITIS: MEMPERKUAT & MEMPERLEMAH ARGUMEN (12 SOAL)
  // ============================================================================
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Memperkuat Argumen • Level: Mudah",
    content:
      "Pemerintah Kota Z mewajibkan seluruh halte bus kota menyediakan peta rute digital berkode QR dengan argumen bahwa fitur ini akan meningkatkan jumlah penumpang transportasi umum harian.\n\nManakah pernyataan berikut yang PALING MEMPERKUAT argumen tersebut?",
    explanation:
      "Argumen menyatakan peta rute QR akan menaikkan jumlah penumpang. Opsi C langsung mengonfirmasi bahwa hambatan terbesar calon penumpang selama ini adalah kebingungan mencari rute/jadwal (yang tepat dijawab oleh peta QR), sehingga sangat memperkuat argumen.",
    options: [
      { label: "A", content: "Biaya pemasangan papan kode QR lebih murah dibandingkan pengecatan ulang halte.", scoreWeight: 0 },
      { label: "B", content: "Sebagian besar pengemudi bus kota telah memiliki pengalaman mengemudi di atas lima tahun.", scoreWeight: 0 },
      { label: "C", content: "Survei warga Kota Z menunjukkan 72% calon penumpang enggan naik bus kota semata-mata karena tidak mengetahui rute dan jadwal kedatangan secara jelas.", scoreWeight: 5 },
      { label: "D", content: "Harga bahan bakar kendaraan pribadi di Kota Z cenderung stabil sepanjang tahun.", scoreWeight: 0 },
      { label: "E", content: "Desain kode QR yang dipasang di halte menggunakan warna khas pemerintah kota.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Memperlemah Argumen • Level: Mudah",
    content:
      "Seorang pengamat menyatakan bahwa penghapusan tugas rumah (PR) di sekolah dasar akan menurunkan prestasi akademik siswa secara drastis.\n\nManakah pernyataan berikut yang PALING MEMPERLEMAH argumen pengamat tersebut?",
    explanation:
      "Untuk memperlemah klaim sebab-akibat ('hapus PR -> prestasi turun drastis'), cari bukti empiris nyata yang menunjukkan sebaliknya. Opsi A memberikan data konkret bahwa di negara/daerah yang menghapus PR SD, nilai literasi dan numerasi siswa justru meningkat.",
    options: [
      { label: "A", content: "Data evaluasi lima tahun di sejumlah daerah yang menghapus PR sekolah dasar menunjukkan skor literasi dan numerasi siswa justru naik 14% dibandingkan sebelumnya.", scoreWeight: 5 },
      { label: "B", content: "Banyak orang tua merasa senang karena memiliki lebih banyak waktu bermain bersama anak.", scoreWeight: 0 },
      { label: "C", content: "Guru sekolah dasar tetap diwajibkan menyusun rencana pembelajaran mingguan.", scoreWeight: 0 },
      { label: "D", content: "Sebagian siswa sekolah menengah atas masih mendapatkan tugas proyek kelompok.", scoreWeight: 0 },
      { label: "E", content: "Buku pelajaran cetak masih dijual bebas di toko buku sekitar sekolah.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Memperkuat Argumen • Level: Mudah",
    content:
      "Dinas Pertanian menganjurkan petani beralih ke sistem irigasi tetes karena diyakini mampu menekan pemborosan air hingga separuhnya tanpa menurunkan hasil panen cabai.\n\nManakah fakta berikut yang PALING MEMPERKUAT anjuran Dinas Pertanian?",
    explanation:
      "Opsi E menyajikan hasil uji coba terkontrol dengan lahan identik yang membuktikan kedua klaim sekaligus: pemakaian air turun 52% dan bobot panen tidak turun (justru sedikit lebih tinggi).",
    options: [
      { label: "A", content: "Harga selang irigasi tetes di pasaran bervariasi tergantung merek pabrikan.", scoreWeight: 0 },
      { label: "B", content: "Cabai merupakan salah satu komoditas pangan penyumbang inflasi musiman.", scoreWeight: 0 },
      { label: "C", content: "Sebagian besar petani sudah mengenal teknologi traktor tangan sejak lama.", scoreWeight: 0 },
      { label: "D", content: "Curah hujan di wilayah tersebut diprediksi lebih tinggi pada bulan Desember.", scoreWeight: 0 },
      { label: "E", content: "Uji coba pada dua petak lahan cabai identik menunjukkan petak beririgasi tetes menghemat 52% air dengan tonase panen 4% lebih tinggi dibanding irigasi konvensional.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Memperlemah Argumen • Level: Sedang",
    content:
      "Manajemen Rumah Sakit Daerah mengklaim bahwa peluncuran chatbot pendaftaran WhatsApp pada bulan Januari menjadi penyebab utama turunnya rata-rata waktu tunggu pasien dari 75 menit menjadi 30 menit.\n\nPernyataan manakah yang PALING MEMPERLEMAH klaim manajemen tersebut?",
    explanation:
      "Klaim menyebut chatbot adalah penyebab UTAMA. Opsi B mengungkap faktor pengganggu (confounding variable) yang jauh lebih dominan pada bulan yang sama: pembukaan 6 poli tambahan dan penambahan 12 dokter baru, sementara pengguna chatbot hanya 8% pasien.",
    options: [
      { label: "A", content: "Chatbot WhatsApp tersebut dikembangkan oleh tim teknologi informasi internal rumah sakit.", scoreWeight: 0 },
      { label: "B", content: "Pada bulan Januari yang sama, rumah sakit menambah 6 poli rawat jalan baru dan 12 dokter spesialis, sedangkan hanya 8% pasien yang mendaftar lewat chatbot.", scoreWeight: 5 },
      { label: "C", content: "Sebagian pasien lanjut usia meminta bantuan keluarga saat mendaftar melalui ponsel.", scoreWeight: 0 },
      { label: "D", content: "Rumah sakit swasta di kota lain juga sedang merancang fitur pendaftaran daring.", scoreWeight: 0 },
      { label: "E", content: "Rata-rata waktu tunggu 30 menit sudah memenuhi standar pelayanan minimal rumah sakit.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Memperkuat Argumen • Level: Sedang",
    content:
      "Kepala Badan Kepegawaian berpendapat bahwa penerapan sistem kerja fleksibel (hybrid) dua hari seminggu bagi jabatan analis data mampu meningkatkan produktivitas penyelesaian laporan bulanan secara nyata.\n\nPernyataan manakah yang PALING MEMPERKUAT pendapat tersebut?",
    explanation:
      "Opsi D menghilangkan keraguan faktor lain dengan data pembanding (kelompok kontrol): unit analis data yang menerapkan hybrid naik ketepatan waktunya 28%, sedangkan unit analis serupa yang tetap bekerja penuh di kantor tidak mengalami kenaikan.",
    options: [
      { label: "A", content: "Pegawai merasa lebih hemat ongkos transportasi saat bekerja dari rumah.", scoreWeight: 0 },
      { label: "B", content: "Banyak perusahaan teknologi internasional juga menerapkan skema kerja hybrid.", scoreWeight: 0 },
      { label: "C", content: "Ruang kerja kantor menjadi lebih lengang pada hari pelaksanaan kerja hybrid.", scoreWeight: 0 },
      { label: "D", content: "Selama enam bulan uji coba, ketepatan penyelesaian laporan unit hybrid naik 28%, sementara unit analis data pembanding yang tetap 100% di kantor stagnan di angka lama.", scoreWeight: 5 },
      { label: "E", content: "Instansi telah menyediakan jaringan VPN aman untuk seluruh laptop dinas.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Memperlemah Argumen • Level: Sedang",
    content:
      "Sebuah artikel menyimpulkan bahwa konsumsi suplemen herbal X secara rutin membuat orang jarang terkena flu, karena 85% responden yang membeli suplemen X melalui situs web produsen mengaku tidak pernah flu selama enam bulan terakhir.\n\nManakah pernyataan yang PALING MEMPERLEMAH simpulan artikel tersebut?",
    explanation:
      "Kelemahan fatal argumen berbasis survei adalah bias seleksi (self-selection bias) dan ketiadaan kelompok pembanding. Opsi C menyerang keduanya: responden yang mengisi ulasan mayoritas memang orang yang sudah disiplin berolahraga & vaksinasi, sedangkan pembeli yang tetap sakit flu cenderung tidak mengisi survei.",
    options: [
      { label: "A", content: "Suplemen herbal X dijual dalam kemasan botol kaca berisi 60 kapsul.", scoreWeight: 0 },
      { label: "B", content: "Harga suplemen herbal X sedikit lebih mahal dibandingkan vitamin C biasa.", scoreWeight: 0 },
      { label: "C", content: "Survei hanya diisi sukarela oleh pelanggan setia yang rutin berolahraga dan sudah divaksin influenza, tanpa membandingkan dengan kelompok yang tidak mengonsumsi suplemen X.", scoreWeight: 5 },
      { label: "D", content: "Produsen suplemen herbal X baru saja membuka cabang pemasaran di tiga provinsi.", scoreWeight: 0 },
      { label: "E", content: "Sebagian responden mengonsumsi suplemen herbal X pada pagi hari setelah sarapan.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Memperlemah Argumen • Level: Sulit",
    content:
      "Pemerintah Kabupaten K melaporkan bahwa angka pelanggaran lalu lintas tercatat naik 40% setahun setelah pemasangan kamera tilang elektronik (ETLE) di 25 persimpangan utama. Seorang anggota dewan menyimpulkan bahwa keberadaan ETLE justru gagal mendisiplinkan pengendara dan membuat pelanggaran makin marak.\n\nPernyataan manakah yang PALING MEMPERLEMAH simpulan anggota dewan tersebut?",
    explanation:
      "Ini jebakan klasik 'lonjakan angka terdeteksi vs kejadian riil' (detection bias). Opsi A menjelaskan mengapa angka tercatat naik: sebelum ETLE, mayoritas pelanggaran tidak terekam karena keterbatasan personel; setelah ETLE 24 jam, pencatatan jauh lebih akurat, padahal angka kecelakaan fatal justru turun 32%.",
    options: [
      { label: "A", content: "Sebelum ETLE dipasang, kurang dari 15% pelanggaran tercatat karena keterbatasan petugas lapangan; kini kamera merekam 24 jam penuh, sementara angka kecelakaan lalu lintas justru turun 32%.", scoreWeight: 5 },
      { label: "B", content: "Biaya pemeliharaan kamera ETLE membutuhkan alokasi anggaran tahunan dari APBD.", scoreWeight: 0 },
      { label: "C", content: "Sebagian pengendara baru mengetahui lokasi pemasangan kamera ETLE setelah menerima surat tilang.", scoreWeight: 0 },
      { label: "D", content: "Jumlah penduduk usia produktif di Kabupaten K naik 1,2% pada tahun yang sama.", scoreWeight: 0 },
      { label: "E", content: "Beberapa persimpangan kecil di pinggiran kabupaten belum dilengkapi kamera ETLE.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Memperkuat Argumen • Level: Sulit",
    content:
      "Penelitian awal di Kota M menduga bahwa paparan kebisingan jalan tol di atas 75 desibel pada malam hari menurunkan kualitas konsentrasi belajar siswa sekolah dasar yang tinggal dalam radius 300 meter dari jalan tol.\n\nManakah temuan tambahan yang PALING MEMPERKUAT dugaan kausalitas penelitian tersebut?",
    explanation:
      "Dugaan kausalitas antara kebisingan tol dan konsentrasi belajar akan sangat kuat bila ada intervensi langsung yang menurunkan kebisingan (sementara faktor sosial-ekonomi tetap sama) dan konsentrasi siswa langsung membaik. Opsi D persis menunjukkan hal itu (uji intervensi dinding peredam suara).",
    options: [
      { label: "A", content: "Rumah di dekat jalan tol umumnya memiliki harga sewa lebih rendah dibanding pusat kota.", scoreWeight: 0 },
      { label: "B", content: "Volume kendaraan berat yang melintas di jalan tol Kota M meningkat setiap akhir pekan.", scoreWeight: 0 },
      { label: "C", content: "Siswa di luar radius 300 meter juga ada yang mengalami kesulitan tidur karena penggunaan gawai.", scoreWeight: 0 },
      { label: "D", content: "Setelah dinding peredam suara dipasang sehingga kebisingan malam turun menjadi 52 desibel, skor tes konsentrasi siswa yang sama meningkat signifikan tanpa perubahan kurikulum maupun kondisi ekonomi keluarga.", scoreWeight: 5 },
      { label: "E", content: "Guru di sekolah sekitar jalan tol melaporkan sebagian siswa sering datang pagi hari.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Memperlemah Argumen • Level: Sulit",
    content:
      "Sebuah kementerian berencana memindahkan seluruh layanan pengaduan masyarakat dari tatap muka menjadi 100% berbasis aplikasi seluler agar biaya operasional turun 60% tanpa mengurangi jangkauan pelayanan publik.\n\nManakah pernyataan yang PALING MEMPERLEMAH bagian klaim 'tanpa mengurangi jangkauan pelayanan publik'?",
    explanation:
      "Klaim spesifik yang diuji adalah jangkauan layanan publik tidak berkurang bila 100% dipindah ke aplikasi seluler. Opsi B langsung mematahkan asumsi aksesibilitas: 44% pengadu sebelumnya berasal dari wilayah minim sinyal dan kelompok lansia tanpa ponsel pintar.",
    options: [
      { label: "A", content: "Pengembangan aplikasi seluler memerlukan biaya awal untuk server dan audit keamanan.", scoreWeight: 0 },
      { label: "B", content: "Data layanan tiga tahun terakhir menunjukkan 44% warga pengadu adalah lansia tanpa ponsel pintar dan penduduk desa terpencil dengan keterbatasan jaringan internet.", scoreWeight: 5 },
      { label: "C", content: "Beberapa kementerian lain masih mempertahankan loket pengaduan tatap muka.", scoreWeight: 0 },
      { label: "D", content: "Aplikasi seluler perlu diperbarui secara berkala mengikuti sistem operasi terbaru.", scoreWeight: 0 },
      { label: "E", content: "Petugas loket tatap muka harus dilatih ulang menjadi operator layanan daring.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Memperlemah Argumen • Level: HOTS (Sangat Sulit)",
    content:
      "Analisis sebuah lembaga riset menemukan bahwa rumah sakit tipe A memiliki angka kematian pasien lebih tinggi per 1.000 pasien rawat inap dibandingkan rumah sakit tipe C. Berdasarkan data tersebut, seorang kolumnis menyarankan warga menghindari rumah sakit tipe A karena dinilai memiliki mutu penanganan medis yang lebih buruk daripada rumah sakit tipe C.\n\nPernyataan manakah yang PALING TELAK MEMPERLEMAH kesimpulan kolumnis tersebut?",
    explanation:
      "Ini jebakan klasik perbedaan komposisi tingkat keparahan (case-mix / Simpson's Paradox). Opsi E langsung membongkar asumsi keliru bahwa profil pasien kedua RS sama: RS tipe A adalah pusat rujukan kasus kritis/kompleks, dan jika dibandingkan pada tingkat keparahan penyakit yang sama, tingkat kesembuhan RS tipe A justru lebih tinggi.",
    options: [
      { label: "A", content: "Rumah sakit tipe A memiliki jumlah tempat tidur dan dokter spesialis lebih banyak dibandingkan rumah sakit tipe C.", scoreWeight: 0 },
      { label: "B", content: "Biaya layanan kelas non-BPJS di rumah sakit tipe A lebih tinggi dibandingkan rumah sakit tipe C.", scoreWeight: 0 },
      { label: "C", content: "Sebagian warga memilih rumah sakit tipe C karena lokasinya lebih dekat dari permukiman.", scoreWeight: 0 },
      { label: "D", content: "Tidak semua kabupaten di Indonesia memiliki rumah sakit tipe A.", scoreWeight: 0 },
      { label: "E", content: "Rumah sakit tipe A menerima mayoritas pasien rujukan berisiko kritis, dan untuk kategori tingkat keparahan penyakit yang sama, rasio keselamatan pasien di rumah sakit tipe A jauh lebih tinggi daripada tipe C.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Memperlemah Argumen • Level: HOTS (Sangat Sulit)",
    content:
      "Untuk mengurangi kemacetan di koridor utama, pemerintah kota berencana memberlakukan tarif parkir progresif tiga kali lipat di seluruh gedung perkantoran pusat kota. Perencana kota beralasan bahwa lonjakan biaya parkir akan memaksa pekerja beralih ke kereta komuter sehingga kepadatan lalu lintas turun minimal 30%.\n\nManakah temuan studi lalu lintas berikut yang PALING MEMPERLEMAH proyeksi penurunan kepadatan lalu lintas tersebut?",
    explanation:
      "Asumsi tersembunyi argumen adalah: (a) mobil pekerja perkantoran merupakan penyebab utama kemacetan koridor, dan (b) mereka tidak beralih ke moda mobil lain (ojek/taksi daring/drop-off) yang tetap memadati jalan. Opsi C memukul langsung keduanya: 65% kendaraan di koridor adalah lalu lintas pelintas (tidak parkir di pusat kota) dan separuh pekerja yang batal parkir justru beralih ke antar-jemput/taksi daring yang menambah dua kali perjalanan kendaraan di jalan yang sama!",
    options: [
      { label: "A", content: "Pengelola gedung perkantoran perlu memperbarui perangkat lunak palang parkir otomatis.", scoreWeight: 0 },
      { label: "B", content: "Sebagian pekerja perkantoran tetap bersedia membayar tarif parkir baru selama jam lembur.", scoreWeight: 0 },
      { label: "C", content: "Studi asal-tujuan menunjukkan 65% volume kendaraan di koridor itu hanya melintas tanpa parkir di pusat kota, sementara mayoritas pekerja yang berhenti parkir diprediksi beralih ke layanan antar-jemput mobil daring yang tetap memadati koridor tersebut.", scoreWeight: 5 },
      { label: "D", content: "Tarif tiket kereta komuter tidak mengalami kenaikan dalam dua tahun terakhir.", scoreWeight: 0 },
      { label: "E", content: "Beberapa kota di Eropa menerapkan tarif parkir tinggi di kawasan bersejarah.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Memperkuat Argumen • Level: HOTS (Sangat Sulit)",
    content:
      "Banyak pihak menduga bahwa rendahnya partisipasi UMKM mendaftar sertifikasi halal gratis disebabkan kurangnya sosialisasi. Namun, Dinas Koperasi berargumen bahwa hambatan sebenarnya bukan kurangnya informasi, melainkan kerumitan pengumpulan dokumen bahan baku dari pemasok kecil.\n\nManakah bukti empiris berikut yang PALING KUAT mendukung argumen Dinas Koperasi sekaligus menyingkirkan dugaan kurangnya sosialisasi?",
    explanation:
      "Argumen Dinas Koperasi memiliki dua sisi: (1) informasi sudah diketahui (bukan kurang sosialisasi), dan (2) kendala nyata ada di dokumen pemasok. Opsi A membuktikan keduanya secara presisi: 88% UMKM sudah tahu program gratis, tetapi 76% pendaftar gagal/berhenti tepat pada tahap unggah dokumen pemasok, dan saat pendampingan dokumen diberikan, kelulusan melonjak 3 kali lipat.",
    options: [
      { label: "A", content: "88% pelaku UMKM sudah mengetahui program sertifikasi halal gratis, namun 76% pendaftar berhenti di tahap verifikasi dokumen pemasok; ketika diberi pendampingan dokumen pemasok tanpa sosialisasi tambahan, tingkat penyelesaian melonjak tiga kali lipat.", scoreWeight: 5 },
      { label: "B", content: "Dinas Koperasi telah mencetak 50.000 brosur sosialisasi untuk dibagikan di pasar tradisional.", scoreWeight: 0 },
      { label: "C", content: "Pelaku UMKM berharap proses penerbitan sertifikat halal dapat dipercepat menjadi tujuh hari kerja.", scoreWeight: 0 },
      { label: "D", content: "Sebagian besar pemasok bahan baku UMKM berlokasi di kecamatan yang sama dengan tempat produksi.", scoreWeight: 0 },
      { label: "E", content: "Produk UMKM yang sudah bersertifikat halal mengalami peningkatan penjualan di ritel modern.", scoreWeight: 0 },
    ],
  },

  // ============================================================================
  // C. VERBAL: PENALARAN INDUKTIF (14 SOAL - PENGGANTI ANALOGI 2024)
  // ============================================================================
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: Mudah",
    content:
      "Perhatikan fakta berikut:\n1) Puskesmas Kecamatan A menerapkan rekam medis elektronik dan waktu pencarian berkas pasien turun dari 12 menit menjadi 1 menit.\n2) Puskesmas Kecamatan B menerapkan rekam medis elektronik dan waktu pencarian berkas pasien turun dari 15 menit menjadi 2 menit.\n3) Puskesmas Kecamatan C menerapkan rekam medis elektronik dan waktu pencarian berkas pasien turun dari 10 menit menjadi 1 menit.\n\nGeneralisasi induktif yang PALING TEPAT dari fakta-fakta di atas adalah...",
    explanation:
      "Penalaran induktif menarik pola umum terukur dari beberapa kasus khusus tanpa klaim mutlak berlebihan. Opsi B ('cenderung mempercepat waktu pencarian berkas pasien secara signifikan') tepat merangkum ketiga fakta tanpa overgeneralisasi ekstrem seperti 'menghapus seluruh antrean' atau 'pasti menghilangkan semua kesalahan medis'.",
    options: [
      { label: "A", content: "Penerapan rekam medis elektronik pasti menghapus seluruh antrean di semua rumah sakit Indonesia.", scoreWeight: 0 },
      { label: "B", content: "Penerapan rekam medis elektronik di puskesmas cenderung mempercepat waktu pencarian berkas pasien secara signifikan.", scoreWeight: 5 },
      { label: "C", content: "Puskesmas tanpa rekam medis elektronik pasti tidak mampu melayani pasien gawat darurat.", scoreWeight: 0 },
      { label: "D", content: "Semua pasien di Kecamatan A, B, dan C lebih menyukai layanan konsultasi daring.", scoreWeight: 0 },
      { label: "E", content: "Biaya operasional Puskesmas Kecamatan B adalah yang paling mahal.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: Mudah",
    content:
      "Dalam empat tahun terakhir, jumlah pendaftar formasi CPNS bidang Pranata Komputer di Instansi P berturut-turut adalah 1.200 (2022), 1.560 (2023), 2.028 (2024), dan 2.636 (2025). Sementara itu, kuota formasi yang dibuka setiap tahun relatif tetap di kisaran 40 kursi.\n\nPrediksi induktif yang PALING LOGIS untuk seleksi tahun 2026 jika tren berlanjut adalah...",
    explanation:
      "Setiap tahun pendaftar naik konsisten sekitar 30% (1200 -> 1560 -> 2028 -> 2636) sedangkan kuota tetap ~40. Maka tren induktif yang paling masuk akal adalah tingkat keketatan persaingan (rasio pelamar per kursi) pada formasi Pranata Komputer Instansi P berpotensi makin tinggi (Opsi D).",
    options: [
      { label: "A", content: "Instansi P pasti akan menutup formasi Pranata Komputer pada tahun 2026.", scoreWeight: 0 },
      { label: "B", content: "Passing grade SKD untuk seluruh formasi nasional akan dinaikkan dua kali lipat.", scoreWeight: 0 },
      { label: "C", content: "Jumlah pendaftar formasi selain Pranata Komputer pasti menurun drastis.", scoreWeight: 0 },
      { label: "D", content: "Rasio keketatan persaingan pelamar per kursi formasi Pranata Komputer di Instansi P berpotensi kembali meningkat.", scoreWeight: 5 },
      { label: "E", content: "Seluruh pelamar formasi Pranata Komputer tahun 2026 berasal dari lulusan baru.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: Mudah",
    content:
      "Dari pengamatan di empat loket Samsat Keliling, diketahui bahwa loket yang beroperasi di halaman pasar tradisional pada Sabtu pagi rata-rata melayani 145 wajib pajak per hari, sedangkan loket yang beroperasi di pelataran kantor kecamatan pada hari Rabu siang rata-rata melayani 52 wajib pajak per hari.\n\nSimpulan induktif yang PALING DIDUKUNG oleh pengamatan tersebut adalah...",
    explanation:
      "Data menunjukkan tingginya kunjungan saat lokasi berada di pusat keramaian (pasar) pada akhir pekan (Sabtu pagi) dibandingkan hari kerja di kantor kecamatan. Opsi C merangkum kecenderungan lokasi & waktu tanpa melampaui data.",
    options: [
      { label: "A", content: "Semua kantor kecamatan sebaiknya tidak lagi melayani urusan administrasi warga.", scoreWeight: 0 },
      { label: "B", content: "Wajib pajak di sekitar kantor kecamatan memiliki kepatuhan pajak yang paling rendah.", scoreWeight: 0 },
      { label: "C", content: "Penempatan Samsat Keliling di pusat keramaian pada akhir pekan cenderung menjangkau lebih banyak wajib pajak dibanding lokasi perkantoran pada hari kerja.", scoreWeight: 5 },
      { label: "D", content: "Tarif pajak kendaraan bermotor pada hari Sabtu lebih murah dibanding hari Rabu.", scoreWeight: 0 },
      { label: "E", content: "Petugas Samsat Keliling di pasar bekerja tiga kali lebih cepat daripada petugas di kantor kecamatan.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: Mudah",
    content:
      "Setiap kali curah hujan di wilayah hulu melebihi 120 mm dalam 6 jam, tinggi muka air di Bendung Katulampa naik ke status Siaga 2 dalam waktu 3 jam berikutnya, dan permukiman bantaran sungai di hilir mulai tergenang 9 jam kemudian. Siang ini pukul 13.00, stasiun pemantau mencatat curah hujan di hulu telah mencapai 135 mm dalam 5 jam terakhir.\n\nPrediksi induktif yang PALING TEPAT untuk langkah antisipasi BPBD adalah...",
    explanation:
      "Berdasarkan pola berulang sebelumnya (>120 mm dalam <=6 jam -> Siaga 2 dalam ~3 jam -> genangan hilir ~9 jam setelah itu, total ~12 jam dari puncak hujan), maka bendung berpotensi naik ke Siaga 2 sekitar sore hari (~16.00) dan permukiman bantaran hilir berisiko tergenang sekitar tengah malam/dini hari (Opsi A).",
    options: [
      { label: "A", content: "Bendung berpotensi mencapai status Siaga 2 sekitar sore hari dan wilayah bantaran hilir perlu bersiaga menghadapi potensi genangan pada malam hingga dini hari.", scoreWeight: 5 },
      { label: "B", content: "Seluruh wilayah kota pasti akan tenggelam dalam waktu kurang dari satu jam.", scoreWeight: 0 },
      { label: "C", content: "Genangan di hilir tidak akan terjadi karena durasi hujan baru 5 jam.", scoreWeight: 0 },
      { label: "D", content: "Curah hujan di wilayah hilir pasti melebihi 135 mm pada pukul 16.00.", scoreWeight: 0 },
      { label: "E", content: "Status Bendung Katulampa akan langsung turun menjadi normal pada malam hari.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: Sedang",
    content:
      "Hasil audit di lima kantor cabang menunjukkan pola berikut:\n- Cabang 1 (ada rotasi kasir berkala, sistem approval 2 lapis): 0 temuan selisih kas.\n- Cabang 2 (tanpa rotasi, approval 1 lapis): 7 temuan selisih kas.\n- Cabang 3 (ada rotasi berkala, approval 1 lapis): 2 temuan selisih kas.\n- Cabang 4 (tanpa rotasi, approval 2 lapis): 1 temuan selisih kas.\n- Cabang 5 (ada rotasi berkala, approval 2 lapis): 0 temuan selisih kas.\n\nSimpulan induktif yang PALING AKURAT dari pola kelima cabang tersebut adalah...",
    explanation:
      "Bandingkan kombinasi kontrol (Metode Mill): 0 temuan hanya terjadi saat KEDUANYA diterapkan (Cabang 1 & 5). Jika salah satu hilang, temuan muncul (1-2 kasus), dan jika keduanya hilang temuan melonjak (7 kasus). Opsi E merangkum hubungan kedua mekanisme kontrol tersebut paling akurat.",
    options: [
      { label: "A", content: "Rotasi kasir berkala tidak berpengaruh sama sekali terhadap selisih kas.", scoreWeight: 0 },
      { label: "B", content: "Sistem approval 2 lapis saja sudah cukup menjamin nol temuan selisih kas di semua cabang.", scoreWeight: 0 },
      { label: "C", content: "Cabang 2 memiliki jumlah transaksi harian terbanyak dibandingkan cabang lain.", scoreWeight: 0 },
      { label: "D", content: "Menghapus jabatan kasir adalah satu-satunya cara mencegah selisih kas.", scoreWeight: 0 },
      { label: "E", content: "Kombinasi rotasi kasir berkala dan sistem approval dua lapis berkorelasi paling kuat dengan nihilnya temuan selisih kas.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: Sedang",
    content:
      "Kota A dan Kota B sama-sama merupakan kota pelabuhan berukuran menengah dengan kepadatan penduduk serupa, ketergantungan tinggi pada sepeda motor, dan masalah banjir rob musiman. Ketika Kota A membangun jaringan jalur sepeda terproteksi dan pompa polder otomatis di pesisir, tingkat gangguan distribusi logistik turun 40% dalam dua tahun.\n\nPenalaran analogi induktif yang PALING TEPAT untuk Kota B adalah...",
    explanation:
      "Analogi induktif yang valid harus memperhatikan dua hal: (1) kemiripan karakteristik relevan membuat hasil serupa BERPOTENSI terjadi, namun (2) bukan jaminan 100% pasti (harus tetap terukur). Opsi C tepat menggunakan bahasa probabilistik dan menautkannya pada kesamaan profil risiko kedua kota.",
    options: [
      { label: "A", content: "Kota B dijamin 100% bebas banjir selamanya begitu membangun jalur sepeda terproteksi.", scoreWeight: 0 },
      { label: "B", content: "Keberhasilan Kota A tidak relevan sama sekali bagi Kota B karena nama kotanya berbeda.", scoreWeight: 0 },
      { label: "C", content: "Dengan kemiripan karakteristik geografis dan mobilitas, penerapan kombinasi pompa polder otomatis dan perbaikan infrastruktur mobilitas berpotensi menurunkan gangguan logistik di Kota B.", scoreWeight: 5 },
      { label: "D", content: "Kota B harus melarang seluruh penggunaan sepeda motor agar sama seperti Kota A.", scoreWeight: 0 },
      { label: "E", content: "Gangguan logistik di Kota B saat ini pasti tepat 40% lebih buruk daripada Kota A.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: Sedang",
    content:
      "Dalam catatan gangguan server portal pendaftaran daring selama 6 bulan, ditemukan bahwa 9 dari 10 insiden server lambat terjadi tepat pada hari terakhir penutupan pendaftaran antara pukul 20.00 hingga 23.59 WIB, ketika lonjakan trafik mencapai 11 kali lipat rata-rata harian. Satu insiden lainnya terjadi akibat pemeliharaan jaringan pusat data yang tidak terjadwal.\n\nSimpulan induktif yang PALING TEPAT adalah...",
    explanation:
      "90% insiden (9 dari 10) memiliki pola pemicu seragam: penumpukan akses pendaftar pada jam-jam terakhir penutupan. Maka secara induktif, penyebab dominan perlambatan server adalah lonjakan trafik ekstrem menjelang tenggat waktu (Opsi B).",
    options: [
      { label: "A", content: "Semua gangguan server portal daring disebabkan kesalahan jadwal pemeliharaan pusat data.", scoreWeight: 0 },
      { label: "B", content: "Lonjakan trafik ekstrem menjelang batas akhir penutupan pendaftaran merupakan pola pemicu dominan perlambatan server.", scoreWeight: 5 },
      { label: "C", content: "Portal pendaftaran daring tidak pernah mengalami masalah antara pukul 08.00 hingga 19.59 WIB di seluruh instansi.", scoreWeight: 0 },
      { label: "D", content: "Menutup pendaftaran pada pukul 17.00 WIB pasti menghilangkan seluruh lonjakan trafik.", scoreWeight: 0 },
      { label: "E", content: "Mayoritas pendaftar tidak memiliki akses internet pada siang hari.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: Sedang",
    content:
      "Seorang peneliti mengamati empat desa wisata yang pendapatannya meningkat lebih dari 200% dalam tiga tahun: Desa R (mengelola homestay lewat BUMDes, promosi video pendek), Desa S (wisata edukasi tenun, pengelolaan koperasi warga, promosi video pendek), Desa T (wisata kopi, pengelolaan BUMDes, peta wisata digital, promosi video pendek), dan Desa U (wisata mangrove, pengelolaan kelompok sadar wisata lokal, promosi video pendek).\n\nFaktor umum yang PALING KONSISTEN muncul pada seluruh desa wisata sukses tersebut adalah...",
    explanation:
      "Dengan Metode Kesesuaian Mill, cari unsur yang hadir di KEEMPAT kasus: pengelolaan berbasis kelembagaan lokal (BUMDes/koperasi warga/Pokdarwis lokal) DAN pemanfaatan promosi video pendek. Opsi D persis merangkum dua unsur konsisten tersebut (homestay hanya di R, kopi hanya di T, mangrove hanya di U).",
    options: [
      { label: "A", content: "Kepemilikan kebun kopi dan hutan mangrove di sekitar wilayah desa.", scoreWeight: 0 },
      { label: "B", content: "Ketersediaan fasilitas homestay mewah yang dikelola investor luar daerah.", scoreWeight: 0 },
      { label: "C", content: "Penggunaan peta wisata digital berbayar di seluruh lokasi.", scoreWeight: 0 },
      { label: "D", content: "Keterlibatan kelembagaan ekonomi lokal dalam pengelolaan yang dipadukan dengan promosi video pendek.", scoreWeight: 5 },
      { label: "E", content: "Bantuan modal hibah tanpa syarat dari pemerintah pusat.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: Sulit",
    content:
      "Tiga uji coba pelatihan pegawai negeri menghasilkan data sebagai berikut:\n- Kelas 1 (ceramah 6 jam, tanpa praktik): retensi materi setelah 30 hari = 22%.\n- Kelas 2 (ceramah 3 jam + simulasi kasus 3 jam): retensi setelah 30 hari = 64%.\n- Kelas 3 (simulasi kasus 4 jam + umpan balik langsung 2 jam): retensi setelah 30 hari = 81%.\nSementara itu, biaya penyelenggaraan ketiga kelas hampir sama.\n\nPrinsip umum induktif yang PALING TEPAT untuk perancangan kurikulum diklat berikutnya adalah...",
    explanation:
      "Perhatikan gradasi proporsi praktik & umpan balik terhadap retensi dengan durasi total (6 jam) dan biaya yang sama: makin besar porsi praktik aktif + umpan balik, makin tinggi retensi jangka panjang (22% -> 64% -> 81%). Opsi A menarik prinsip umum akurat tanpa membuat klaim keliru soal pengurangan biaya atau penghapusan teori mutlak.",
    options: [
      { label: "A", content: "Pada durasi dan biaya yang setara, peningkatan porsi simulasi kasus dan umpan balik langsung cenderung menghasilkan retensi materi jangka panjang yang jauh lebih tinggi dibanding metode ceramah pasif.", scoreWeight: 5 },
      { label: "B", content: "Pelatihan yang berdurasi di bawah 6 jam pasti menghasilkan retensi di bawah 20%.", scoreWeight: 0 },
      { label: "C", content: "Metode ceramah harus dilarang total oleh undang-undang di seluruh lembaga pendidikan.", scoreWeight: 0 },
      { label: "D", content: "Simulasi kasus membutuhkan anggaran tiga kali lebih murah daripada metode ceramah.", scoreWeight: 0 },
      { label: "E", content: "Peserta Kelas 1 memiliki tingkat kecerdasan lebih rendah dibandingkan peserta Kelas 3.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: Sulit",
    content:
      "Perhatikan empat catatan anomali konsumsi listrik gedung kantor pemerintahan berikut:\n- Gedung Utara: tagihan naik 18% pada Mei; suhu rata-rata kota naik 2,5°C; jumlah pegawai tetap.\n- Gedung Selatan: tagihan naik 21% pada Mei; suhu rata-rata kota naik 2,5°C; 1 unit chiller AC rusak sehingga bekerja terus-menerus.\n- Gedung Timur: tagihan turun 4% pada Mei; suhu rata-rata kota naik 2,5°C; baru memasang sensor lampu otomatis dan mengatur suhu AC terkunci di 25°C.\n- Gedung Barat: tagihan naik 16% pada Mei; suhu rata-rata kota naik 2,5°C; jumlah pegawai tetap.\n\nSimpulan induktif yang PALING PRESISI dari perbandingan keempat gedung adalah...",
    explanation:
      "Di semua gedung suhu kota naik 2,5°C. Pada gedung normal (Utara & Barat) tagihan naik 16-18%; di Selatan naik lebih tinggi (21%) karena tambahan kerusakan chiller; di Timur justru turun 4% karena intervensi efisiensi (sensor + kunci AC 25°C). Jadi kenaikan suhu berkorelasi dengan naiknya beban listrik, tetapi pengendalian suhu AC dan otomasi lampu mampu meredam bahkan membalikkan lonjakan tersebut (Opsi C).",
    options: [
      { label: "A", content: "Kenaikan suhu kota tidak memengaruhi konsumsi listrik gedung pemerintahan.", scoreWeight: 0 },
      { label: "B", content: "Kerusakan chiller AC adalah penyebab utama kenaikan tagihan listrik di Gedung Utara dan Barat.", scoreWeight: 0 },
      { label: "C", content: "Kenaikan suhu lingkungan cenderung mendorong lonjakan konsumsi listrik gedung, namun kebijakan pembatasan suhu AC dan otomasi pencahayaan mampu menahan bahkan menurunkan tagihan.", scoreWeight: 5 },
      { label: "D", content: "Jumlah pegawai di Gedung Timur pasti berkurang drastis pada bulan Mei.", scoreWeight: 0 },
      { label: "E", content: "Semua gedung kantor yang tagihannya naik di atas 15% pasti mengalami kerusakan chiller AC.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: Sulit",
    content:
      "Data keluhan warga di portal Lapor! menunjukkan bahwa pada enam dinas daerah, dinas yang mempublikasikan SLA (batas waktu penyelesaian) secara terbuka sekaligus mengirim notifikasi progres otomatis via WhatsApp memperoleh tingkat kepuasan di atas 88%, meskipun waktu penyelesaian riilnya rata-rata 4 hari kerja. Sebaliknya, dinas yang tidak memberi notifikasi progres hanya memperoleh kepuasan 61%, walaupun waktu penyelesaian riilnya lebih cepat (2 hari kerja).\n\nPola induktif yang PALING TEPAT ditarik dari data tersebut adalah...",
    explanation:
      "Perbandingan paradoks menarik: selesai lebih cepat (2 hari) tapi tanpa kepastian/transparansi progres menghasilkan kepuasan lebih rendah (61%) dibanding 4 hari yang transparan dengan SLA & notifikasi (88%). Ini menunjukkan transparansi batas waktu dan kepastian informasi progres berperan sangat besar terhadap persepsi kepuasan warga (Opsi E).",
    options: [
      { label: "A", content: "Warga lebih senang jika dokumen mereka diproses selama 4 hari dibandingkan 2 hari.", scoreWeight: 0 },
      { label: "B", content: "Kecepatan penyelesaian dokumen tidak ada gunanya dalam pelayanan publik.", scoreWeight: 0 },
      { label: "C", content: "Dinas yang tidak memakai WhatsApp pasti melanggar standar pelayanan minimal.", scoreWeight: 0 },
      { label: "D", content: "Semua warga lebih memilih portal Lapor! dibandingkan datang ke kantor dinas.", scoreWeight: 0 },
      { label: "E", content: "Transparansi batas waktu layanan dan pembaruan status progres secara proaktif sangat berpengaruh terhadap tingginya kepuasan warga, bahkan melampaui sekadar kecepatan proses tanpa informasi.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: HOTS (Sangat Sulit)",
    content:
      "Perhatikan tabel tren evaluasi program bantuan bibit unggul di 3 kabupaten selama 3 musim tanam:\n- Kabupaten 1 (bibit unggul + pendampingan penyuluh + akses pasar koperasi): gagal panen 4%, pendapatan petani +45%.\n- Kabupaten 2 (bibit unggul + akses pasar koperasi, tanpa pendampingan penyuluh): gagal panen 29%, pendapatan petani +6%.\n- Kabupaten 3 (bibit unggul + pendampingan penyuluh, tanpa akses pasar koperasi): gagal panen 5%, pendapatan petani +9% (karena harga jual jatuh saat panen raya).\n\nGeneralisasi induktif paling utuh yang dapat dirumuskan oleh perancang kebijakan adalah...",
    explanation:
      "Bedah kontribusi tiap komponen secara silang: (a) Kab 1 & 3 punya pendampingan penyuluh -> gagal panen rendah (4-5%), sedangkan Kab 2 tanpa penyuluh -> gagal panen 29%. Jadi penyuluh krusial menekan gagal panen! (b) Kab 3 gagal panen rendah (5%) tapi pendapatan cuma +9% karena tak ada akses pasar koperasi; lonjakan pendapatan besar (+45%) hanya terjadi saat keduanya hadir bersama (Kab 1). Opsi B menangkap sinergi kausal dua tahap ini secara sempurna!",
    options: [
      { label: "A", content: "Pembagian bibit unggul secara mandiri sudah cukup menaikkan pendapatan petani minimal 45%.", scoreWeight: 0 },
      { label: "B", content: "Pendampingan penyuluh berperan kunci menekan risiko gagal panen, namun lonjakan pendapatan petani baru optimal bila disertai jaminan akses pasar untuk mencegah jatuhnya harga saat panen raya.", scoreWeight: 5 },
      { label: "C", content: "Akses pasar koperasi lebih penting daripada pendampingan penyuluh dalam mencegah hama tanaman.", scoreWeight: 0 },
      { label: "D", content: "Kabupaten 2 dan 3 sebaiknya menghentikan program bibit unggul dan kembali ke bibit lokal.", scoreWeight: 0 },
      { label: "E", content: "Gagal panen di Kabupaten 2 disebabkan oleh harga jual komoditas yang terlalu tinggi.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: HOTS (Sangat Sulit)",
    content:
      "Sebuah studi lintas 12 kota menemukan bahwa kota dengan jumlah kedai kopi modern terbanyak juga memiliki angka penjualan sepeda lipat tertinggi serta tingkat kelulusan perguruan tinggi tertinggi. Seorang analis pemula menyimpulkan bahwa minum kopi mendorong orang membeli sepeda lipat dan melanjutkan kuliah.\n\nEvaluasi induktif yang PALING CERMAT atas temuan data 12 kota tersebut adalah...",
    explanation:
      "Tiga variabel (kedai kopi modern, sepeda lipat, kelulusan perguruan tinggi) berkorelasi positif kuat bukan karena kopi menyebabkan pembelian sepeda, melainkan kemungkinan besar sama-sama dipicu variabel laten bersama (confounder), seperti profil kota berpendapatan menengah-atas & populasi urban muda. Opsi D mengidentifikasi jebakan korelasi vs kausalitas (spurious correlation) dengan sangat tepat.",
    options: [
      { label: "A", content: "Simpulan analis pemula benar karena data diambil dari 12 kota sekaligus.", scoreWeight: 0 },
      { label: "B", content: "Pemerintah harus membangun kedai kopi modern di desa agar angka kelulusan kuliah meningkat.", scoreWeight: 0 },
      { label: "C", content: "Bersepeda lipat terbukti secara biologis meningkatkan kecerdasan mahasiswa.", scoreWeight: 0 },
      { label: "D", content: "Ketiga indikator tersebut hanya menunjukkan korelasi yang besar kemungkinan dipengaruhi faktor latar belakang bersama (seperti tingkat pendapatan dan demografi urban), sehingga tidak dapat disimpulkan adanya hubungan sebab-akibat langsung.", scoreWeight: 5 },
      { label: "E", content: "Data 12 kota tersebut pasti palsu karena kopi tidak berhubungan dengan sepeda.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • Penalaran Induktif • Level: HOTS (Sangat Sulit)",
    content:
      "Dalam lima gelombang rekrutmen pegawai kontrak di Instansi Q, peserta yang lolos ujian tulis tetapi mendapat nilai rendah pada simulasi studi kasus mengalami tingkat pengunduran diri 38% dalam tahun pertama kerja. Sebaliknya, peserta yang skor ujian tulisnya sedang namun meraih nilai tinggi pada simulasi studi kasus hanya memiliki tingkat pengunduran diri 6% dan mendapat penilaian kinerja rata-rata 91/100.\n\nKesimpulan induktif yang PALING RASIONAL untuk menyempurnakan sistem seleksi Instansi Q adalah...",
    explanation:
      "Data lintas 5 gelombang konsisten memperlihatkan bahwa simulasi studi kasus jauh lebih prediktif terhadap daya tahan kerja (retensi 94% vs 62%) dan performa riil dibandingkan skor ujian tulis semata. Opsi C merekomendasikan penyesuaian bobot seleksi yang proporsional tanpa klaim ekstrem menghapus ujian tulis 100%.",
    options: [
      { label: "A", content: "Ujian tulis harus dihapus total karena peserta bernilai ujian tulis tinggi selalu tidak kompeten.", scoreWeight: 0 },
      { label: "B", content: "Pengunduran diri pegawai baru pasti 100% disebabkan rendahnya gaji pokok instansi.", scoreWeight: 0 },
      { label: "C", content: "Skor simulasi studi kasus menunjukkan daya prediksi lebih kuat terhadap retensi dan kinerja kerja dibanding skor ujian tulis semata, sehingga layak diberi bobot lebih besar dalam seleksi.", scoreWeight: 5 },
      { label: "D", content: "Semua peserta dengan nilai ujian tulis sedang pasti meraih penilaian kinerja di atas 91.", scoreWeight: 0 },
      { label: "E", content: "Instansi Q sebaiknya hanya merekrut pegawai yang pernah bekerja lebih dari sepuluh tahun.", scoreWeight: 0 },
    ],
  },
];
