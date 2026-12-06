import type { QuestionSeed } from "./skd-questions";

/**
 * 30 Soal TWK HOTS Ekstrem SKD CPNS 2026 (KepmenPANRB 674/2026):
 * - Nasionalisme (6 soal)
 * - Integritas (6 soal)
 * - Bela Negara (6 soal)
 * - Empat Konsensus Negara (6 soal)
 * - Bahasa Indonesia (6 soal)
 * Seluruh soal disusun pada level Sulit hingga HOTS Ekstrem dengan opsi pengecoh konseptual rapat.
 */
export const skd2026HotsTwkQuestions: QuestionSeed[] = [
  // ================= 1. NASIONALISME (6 SOAL) =================
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Nasionalisme • Level: HOTS Ekstrem",
    content:
      "Perdebatan antara golongan nasionalis sekuler dan golongan Islam dalam sidang Panitia Sembilan menjelang pengesahan Piagam Jakarta 22 Juni 1945 hingga penghapusan tujuh kata pada 18 Agustus 1945 menunjukkan karakter khas nasionalisme Indonesia. Makna konstitusional terdalam dari kompromi sejarah tersebut bagi praktik tata kelola pemerintahan ASN masa kini adalah...",
    explanation:
      "Kompromi 18 Agustus 1945 membuktikan bahwa nasionalisme Indonesia bersifat inklusif-konstitusional: identitas keagamaan dihormati secara substansial dalam sila pertama tanpa menjadikan negara berasas satu golongan, sehingga kebijakan publik wajib melindungi kesetaraan seluruh warga negara lintas keyakinan dan wilayah (Opsi C).",
    options: [
      {
        label: "A",
        content: "Negara wajib memisahkan sepenuhnya nilai ketuhanan dari seluruh proses perumusan etika birokrasi demi menjaga netralitas absolut.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Kepentingan kelompok mayoritas dapat dijadikan dasar kebijakan tunggal selama proses musyawarah formal telah dijalankan.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Nasionalisme Indonesia dibangun di atas kesepakatan kebangsaan inklusif yang menempatkan keutuhan negara dan kesetaraan seluruh warga di atas klaim eksklusif golongan.",
        scoreWeight: 5,
      },
      {
        label: "D",
        content: "Keputusan politik di tingkat pusat selalu dapat mengesampingkan aspirasi daerah timur apabila mendesak bagi percepatan pembangunan.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Identitas kultural dan keagamaan masyarakat daerah sebaiknya diseragamkan agar tidak memicu perbedaan tafsir konstitusi di masa depan.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Nasionalisme • Level: HOTS Ekstrem",
    content:
      "Sebuah perusahaan teknologi global menawarkan hibah perangkat lunak analisis data kependudukan gratis kepada pemerintah daerah dengan syarat pemrosesan data mentah dilakukan di server luar negeri dan perusahaan berhak memanfaatkan pola agregat untuk pelatihan model komersialnya. Ditinjau dari perspektif nasionalisme digital dan kedaulatan negara, sikap kebijakan paling tepat adalah...",
    explanation:
      "Nasionalisme modern mencakup kedaulatan data strategis nasional dan perlindungan warga negara (selaras UU PDP No. 27/2022 & SPBE). Menolak syarat yang mengorbankan kontrol data sensitif sambil mengupayakan kemandirian teknologi dalam negeri atau skema transfer teknologi yang tunduk pada yurisdiksi hukum RI adalah wujud nasionalisme substantif, bukan anti-asing (Opsi D).",
    options: [
      {
        label: "A",
        content: "Menerima hibah tersebut segera karena efisiensi anggaran daerah lebih utama dibanding lokasi penyimpanan data agregat.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Menolak seluruh kerja sama teknologi dengan perusahaan asing dalam bentuk apa pun untuk menjaga kemurnian sistem nasional.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Menerima hibah dengan menyamarkan sebagian kolom nama warga sambil tetap membiarkan server utama berada di yurisdiksi negara lain.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Menolak syarat pemrosesan lintas batas atas data kependudukan strategis dan memprioritaskan infrastruktur pusat data nasional serta kemitraan yang menjamin kedaulatan hukum RI dan alih teknologi.",
        scoreWeight: 5,
      },
      {
        label: "E",
        content: "Menyerahkan keputusan sepenuhnya kepada vendor swasta lokal sebagai perantara agar pemerintah daerah tidak menanggung risiko kontrak langsung.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Nasionalisme • Level: HOTS Ekstrem",
    content:
      "Di media sosial berkembang gerakan boikot terhadap produk usaha kecil milik warga keturunan tertentu yang diklaim sebagai wujud cinta tanah air, padahal usaha tersebut mempekerjakan ratusan tenaga kerja lokal dan patuh membayar pajak di Indonesia. Analisis paling tepat atas fenomena tersebut berdasarkan konsep nasionalisme Pancasila adalah...",
    explanation:
      "Gerakan tersebut keliru karena memelintir nasionalisme menjadi primordialisme/eksklusivisme etnis (chauvinisme sempit). Nasionalisme Pancasila (civic nationalism) memandang setiap warga negara yang berkontribusi sah bagi ekonomi nasional sebagai bagian setara dari bangsa Indonesia (Opsi A).",
    options: [
      {
        label: "A",
        content: "Tindakan tersebut merupakan penyimpangan ke arah etnosentrisme sempit yang bertentangan dengan nasionalisme sipil Pancasila karena mendiskriminasi sesama warga negara dan merugikan ekonomi domestik.",
        scoreWeight: 5,
      },
      {
        label: "B",
        content: "Tindakan tersebut dapat dibenarkan sebagai bentuk proteksionisme pasar domestik selama tidak disertai kekerasan fisik di lapangan.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Tindakan tersebut mencerminkan semangat kemandirian ekonomi karena mendorong konsumen hanya membeli dari kelompok asal daerahnya sendiri.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Tindakan tersebut merupakan ekspresi kebebasan berpendapat yang netral terhadap prinsip persatuan bangsa selama terjadi di ruang digital.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Tindakan tersebut wajar terjadi dalam persaingan usaha modern sehingga negara cukup membiarkan mekanisme pasar menyelesaikannya.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Nasionalisme • Level: HOTS Ekstrem",
    content:
      "Salah satu kritik tajam Bung Hatta terhadap gagasan nasionalisme tanpa kerakyatan pada masa pergerakan adalah munculnya oligarki pribumi yang menggantikan penjajah asing namun tetap menindas rakyatnya sendiri. Relevansi gagasan tersebut terhadap etos kerja ASN saat ini adalah...",
    explanation:
      "Nasionalisme kerakyatan ala Hatta menuntut kemerdekaan bermakna keadilan sosial bagi rakyat, bukan sekadar pergantian elit. Bagi ASN, cinta tanah air dibuktikan dengan keberpihakan kebijakan yang adil, transparan, dan tidak tunduk pada kepentingan segelintir pemodal atau kroni (Opsi E).",
    options: [
      {
        label: "A",
        content: "ASN cukup menunjukkan nasionalisme melalui upacara bendera rutin dan pemakaian atribut kebangsaan tanpa perlu mengevaluasi dampak kebijakan.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Pembangunan ekonomi nasional sebaiknya diserahkan sepenuhnya kepada korporasi besar dalam negeri agar cepat menyaingi negara maju.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Kewenangan pejabat lokal harus diperluas tanpa pengawasan pusat karena pemimpin pribumi secara otomatis memahami keadilan rakyat.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Nasionalisme ekonomi menuntut negara menolak seluruh investasi asing meskipun menciptakan lapangan kerja dan memenuhi regulasi lingkungan.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Nasionalisme sejati harus terwujud dalam kebijakan publik yang berpihak pada kesejahteraan rakyat secara merata dan bebas dari perburuan rente segelintir kelompok.",
        scoreWeight: 5,
      },
    ],
  },
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Nasionalisme • Level: HOTS Ekstrem",
    content:
      "Sebuah provinsi penghasil sumber daya mineral mengajukan tuntutan agar 100% penerimaan royalti tambang dikelola eksklusif oleh provinsi tersebut dan menolak skema dana perimbangan nasional ke daerah non-tambang yang tertinggal. Jika ditelaah dari prinsip nasionalisme dalam wadah NKRI, argumen konstitusional yang paling tepat menanggapi tuntutan tersebut adalah...",
    explanation:
      "Pasal 33 ayat (3) UUD 1945 menegaskan kekayaan alam dikuasai negara untuk sebesar-besar kemakmuran seluruh rakyat Indonesia. Nasionalisme Indonesia menolak separatisme fiskal; otonomi dan dana bagi hasil yang adil tetap harus diseimbangkan dengan solidaritas antardaerah melalui transfer ke daerah (DAU/DAK) agar tidak tercipta ketimpangan ekstrem antarwilayah NKRI (Opsi B).",
    options: [
      {
        label: "A",
        content: "Seluruh pendapatan daerah penghasil harus ditarik 100% ke pusat tanpa skema dana bagi hasil agar daerah penghasil tidak merasa lebih kaya.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Pengelolaan sumber daya alam harus menyeimbangkan hak bagi hasil yang adil bagi daerah penghasil dengan prinsip solidaritas fiskal nasional demi pemerataan kemakmuran seluruh wilayah NKRI.",
        scoreWeight: 5,
      },
      {
        label: "C",
        content: "Tuntutan retensi 100% dapat dikabulkan penuh sebagai konsekuensi mutlak dari asas desentralisasi dan otonomi seluas-luasnya.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Daerah non-tambang seharusnya menanggung sendiri ketertinggalannya karena setiap provinsi memiliki kewenangan fiskal terpisah seperti negara bagian.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Pemerintah pusat cukup memindahkan penduduk daerah tertinggal ke provinsi penghasil tambang agar distribusi kekayaan menjadi setara.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Nasionalisme • Level: HOTS Ekstrem",
    content:
      "Peristiwa Perhimpunan Indonesia di Belanda tahun 1925 yang menerbitkan Manifesto Politik memiliki arti strategis melampaui organisasi pergerakan sebelumnya karena secara konseptual berhasil merumuskan...",
    explanation:
      "Manifesto Politik 1925 Perhimpunan Indonesia (Mohammad Hatta dkk.) menjadi tonggak diplomasi nasionalisme modern dengan 4 prinsip tegas: kesatuan nasional, solidaritas, non-kooperasi, dan swadaya (self-help), serta memperkenalkan nama 'Indonesia' secara politik di forum internasional (Opsi C).",
    options: [
      {
        label: "A",
        content: "Strategi kooperasi penuh dengan parlemen kolonial Belanda guna memperoleh status dominion secara bertahap.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Pembentukan federasi negara-negara kerajaan Nusantara yang berdiri sendiri di bawah perlindungan mahkota Belanda.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Empat prinsip kesatuan nasional, solidaritas, non-kooperasi, dan swadaya sekaligus mempopulerkan identitas politik Indonesia di panggung internasional.",
        scoreWeight: 5,
      },
      {
        label: "D",
        content: "Rancangan naskah konstitusi pertama yang menetapkan sistem pemerintahan parlementer untuk Hindia Belanda.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Penyatuan seluruh partai politik di tanah air ke dalam satu partai tunggal bernama Partai Nasional Indonesia pada tahun 1925.",
        scoreWeight: 0,
      },
    ],
  },

  // ================= 2. INTEGRITAS (6 SOAL) =================
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Integritas • Level: HOTS Ekstrem",
    content:
      "Seorang ketua tim evaluasi tender proyek infrastruktur senilai Rp40 miliar mengetahui bahwa yayasan pendidikan milik adik iparnya baru saja menerima donasi ruang komputer senilai Rp150 juta dari anak perusahaan salah satu peserta tender. Peserta tersebut tidak pernah menghubungi ketua tim secara langsung. Tindakan berintegritas paling tepat sesuai prinsip pencegahan konflik kepentingan dan UU Tipikor adalah...",
    explanation:
      "Gratifikasi dan benturan kepentingan tidak harus diterima langsung secara pribadi; pemberian kepada pihak terafiliasi (keluarga/yayasan keluarga) dari pihak terkait jabatan merupakan konflik kepentingan nyata yang mengancam objektivitas tender. Pejabat wajib melaporkan secara tertulis kepada atasan/UPG dan mengundurkan diri dari tim evaluasi tender tersebut (Opsi D).",
    options: [
      {
        label: "A",
        content: "Tetap memimpin tim evaluasi secara objektif karena donasi diberikan kepada badan hukum yayasan, bukan ke rekening pribadi ketua tim.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Langsung mendiskualifikasi peserta tender tersebut secara sepihak tanpa berita acara agar tidak dianggap menerima suap.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Meminta adik ipar menunda publikasi donasi hingga proses pemenang tender selesai ditetapkan agar tidak menimbulkan spekulasi.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Mengungkapkan potensi benturan kepentingan secara tertulis kepada atasan dan Unit Pengendalian Gratifikasi (UPG) serta mengundurkan diri dari kepanitiaan tender tersebut.",
        scoreWeight: 5,
      },
      {
        label: "E",
        content: "Melanjutkan proses evaluasi seperti biasa lalu melaporkan donasi tersebut hanya jika perusahaan itu terpilih sebagai pemenang.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Integritas • Level: HOTS Ekstrem",
    content:
      "Seorang analis anggaran menemukan indikasi penggelembungan harga satuan dalam dokumen usulan yang telah diparaf oleh atasan langsungnya. Saat dikonfirmasi secara tertutup, atasan berdalih bahwa selisih dana tersebut akan dipakai untuk dana operasional darurat kantor yang tidak tertampung di DIPA demi kelancaran pelayanan publik. Respons paling mencerminkan integritas konstitusional ASN adalah...",
    explanation:
      "Tujuan yang tampak baik ('dana operasional kantor') TIDAK pernah membenarkan mark-up anggaran (off-budget/dana taktis ilegal melanggar UU Keuangan Negara & integritas). Langkah tepat adalah menolak menyetujui rekayasa, mendokumentasikan temuan secara faktual, dan menempuh mekanisme revisi anggaran sah atau melapor melalui saluran pengawasan internal/whistleblowing system (Opsi B).",
    options: [
      {
        label: "A",
        content: "Menyetujui usulan tersebut dengan syarat seluruh penggunaan dana darurat dicatat dalam buku kas internal unit agar tidak disalahgunakan pribadi.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Menolak memproses penggelembungan harga, menyarankan pengajuan revisi anggaran sesuai prosedur sah, dan melaporkan temuan lewat mekanisme pengawasan internal apabila pemaksaan berlanjut.",
        scoreWeight: 5,
      },
      {
        label: "C",
        content: "Memaraf dokumen karena tanggung jawab hukum sepenuhnya berada pada atasan selaku kuasa pengguna anggaran.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Membocorkan tangkapan layar dokumen rancangan anggaran tersebut ke akun anonim media sosial agar segera viral sebelum disahkan.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Meminta dipindahkan ke divisi lain secara diam-diam tanpa membuat catatan koreksi agar tidak merusak relasi kerja dengan atasan.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Integritas • Level: HOTS Ekstrem",
    content:
      "Perbedaan prinsipil antara penggunaan diskresi pejabat pemerintahan yang sah menurut UU No. 30 Tahun 2014 tentang Administrasi Pemerintahan dengan penyalahgunaan wewenang yang merusak integritas adalah...",
    explanation:
      "Menurut UU No. 30 Tahun 2014, diskresi hanya sah bila peraturan tidak mengatur, tidak lengkap/tidak jelas, atau terjadi stagnasi pemerintahan, wajib bertujuan untuk kepentingan umum sesuai AUPB, tidak bertentangan dengan ketentuan peraturan perundang-undangan, serta dapat dipertanggungjawabkan secara transparan tanpa konflik kepentingan (Opsi A).",
    options: [
      {
        label: "A",
        content: "Diskresi sah hanya dilakukan saat aturan belum mengatur atau terjadi stagnasi demi kepentingan umum sesuai AUPB dan bebas benturan kepentingan, sedangkan penyalahgunaan wewenang melampaui tujuan pemberian kewenangan.",
        scoreWeight: 5,
      },
      {
        label: "B",
        content: "Diskresi boleh menyimpangi undang-undang secara bebas selama tidak menimbulkan kerugian keuangan negara secara langsung.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Diskresi hanya boleh diambil oleh pejabat politik terpilih, sedangkan ASN karier tidak pernah diperbolehkan mengambil keputusan diskresi.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Penyalahgunaan wewenang hanya terjadi jika pejabat menerima suap uang tunai, sementara kebijakan yang menguntungkan kerabat tanpa suap tergolong diskresi.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Diskresi tidak memerlukan dasar alasan tertulis maupun pemberitahuan kepada atasan sepanjang hasilnya mempercepat serapan anggaran.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Integritas • Level: HOTS Ekstrem",
    content:
      "Seorang auditor inspektorat yang baru saja menyelesaikan pemeriksaan kepatuhan pada sebuah badan usaha menerima undangan menjadi narasumber seminar berbayar Rp12 juta dari asosiasi yang sebagian besar pengurusnya adalah direksi badan usaha yang baru diperiksanya. Meskipun audit dinyatakan selesai, risiko integritas utama yang harus dicegah adalah...",
    explanation:
      "Penerimaan honorarium tidak wajar atau fasilitas dari pihak terkait objek audit segera setelah pemeriksaan berpotensi merupakan bentuk gratifikasi tertunda (deferred bribery / konflik kepentingan pasca-penugasan) yang merusak independensi institusi pengawas di mata publik (Opsi E).",
    options: [
      {
        label: "A",
        content: "Tidak ada pelanggaran integritas karena periode surat tugas pemeriksaan telah berakhir sehingga hubungan kerja telah putus.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Honorarium boleh diterima penuh selama pajak penghasilan dipotong resmi dan materi seminar bersifat umum.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Auditor cukup menyumbangkan separuh honorarium tersebut ke kas sosial kantor agar tidak tergolong gratifikasi.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Risiko utama hanyalah masalah ketepatan jadwal kerja sehingga cukup mengajukan izin cuti tahunan satu hari.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Potensi gratifikasi terselubung dan benturan kepentingan pasca-pemeriksaan yang mencederai independensi pengawasan sehingga undangan berbayar tersebut wajib ditolak atau dilaporkan sesuai ketentuan UPG.",
        scoreWeight: 5,
      },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Integritas • Level: HOTS Ekstrem",
    content:
      "Dalam pembangunan Zona Integritas menuju Wilayah Bebas dari Korupsi (WBK), sebuah unit layanan berhasil meraih skor survei kepuasan masyarakat 96%, namun audit kepatuhan menemukan bahwa petugas masih memungut 'biaya cetak sukarela' di luar PNBP yang disepakati warga agar dokumen cepat selesai. Evaluasi integritas paling akurat atas kondisi ini adalah...",
    explanation:
      "Kualitas integritas tidak diukur dari kerelaan warga membayar pungutan tidak resmi (konsensual pun tetap pungli/gratifikasi ilegal yang melanggar kepastian hukum & integritas WBK). Skor kepuasan tinggi yang ditopang jalur berbayar di luar aturan justru menandakan normalisasi korupsi kecil (petty corruption) dan menggugurkan standar WBK (Opsi C).",
    options: [
      {
        label: "A",
        content: "Unit layanan tetap layak memperoleh predikat WBK karena pungutan bersifat sukarela tanpa unsur pemaksaan dan kepuasan warga sangat tinggi.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Pungutan dapat diteruskan sementara dengan membuat kuitansi koperasi pegawai hingga pemerintah menerbitkan tarif PNBP baru.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Praktik tersebut tetap merupakan pungutan liar yang menggugurkan standar WBK karena melanggar asas legalitas layanan dan menormalisasi korupsi skala kecil meskipun disetujui pemohon.",
        scoreWeight: 5,
      },
      {
        label: "D",
        content: "Pelanggaran hanya terjadi apabila jumlah pungutan melampaui batas pelaporan gratifikasi sebesar Rp10 juta per transaksi.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Audit kepatuhan dapat dikesampingkan karena indikator utama reformasi birokrasi adalah kecepatan penerbitan dokumen dan indeks kepuasan warga.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Integritas • Level: HOTS Ekstrem",
    content:
      "Salah satu pembeda esensial antara kepatuhan semu (compliance) dan integritas sejati dalam etika penyelenggara negara adalah...",
    explanation:
      "Kepatuhan semu hanya taat pada huruf aturan ketika ada pengawasan atau ancaman sanksi (bahkan mencari celah hukum), sedangkan integritas sejati memadukan konsistensi nilai moral, ketulusan niat, dan tindakan etis termasuk saat tidak diawasi dan ketika celah administratif memungkinkan penyimpangan (Opsi B).",
    options: [
      {
        label: "A",
        content: "Kepatuhan menekankan inovasi layanan cepat, sedangkan integritas menuntut penerapan seluruh SOP lama tanpa pernah diperbarui.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Kepatuhan semu bergantung pada pengawasan eksternal dan celah tertulis aturan, sedangkan integritas menjaga konsistensi antara prinsip moral, ucapan, dan tindakan etis sekalipun tidak ada pengawasan.",
        scoreWeight: 5,
      },
      {
        label: "C",
        content: "Integritas hanya berkaitan dengan urusan keuangan negara, sedangkan kepatuhan berkaitan dengan disiplin jam masuk kerja.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Kepatuhan merupakan standar moral lebih tinggi daripada integritas karena bersumber langsung dari peraturan perundang-undangan tertulis.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Integritas mengizinkan pegawai mengabaikan prosedur formal asalkan target indikator kinerja utama tercapai tepat waktu.",
        scoreWeight: 0,
      },
    ],
  },

  // ================= 3. BELA NEGARA (6 SOAL) =================
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bela Negara • Level: HOTS Ekstrem",
    content:
      "Sebuah serangan ransomware terkoordinasi melumpuhkan layanan sistem informasi rumah sakit rujukan daerah serta mengancam menyebarkan rekam medis pasien apabila tebusan tidak dibayarkan dalam 24 jam. Dilihat dari doktrin Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) menghadapi ancaman nir-militer, langkah bela negara paling tepat bagi jajaran ASN instansi terkait adalah...",
    explanation:
      "Ancaman siber terhadap infrastruktur vital merupakan ancaman nir-militer. Membayar tebusan justru mendanai pelaku dan tidak menjamin keamanan data; langkah bela negara siber yang benar adalah isolasi sistem terdampak, aktivasi rencana kontingensi layanan pasien, koordinasi cepat dengan CSIRT/BSSN dan aparat hukum, serta pemulihan dari cadangan terisolasi (Opsi A).",
    options: [
      {
        label: "A",
        content: "Menolak pembayaran tebusan, mengisolasi jaringan terdampak, mengaktifkan protokol layanan darurat manual bagi pasien, serta segera berkoordinasi dengan BSSN/CSIRT dan penegak hukum untuk mitigasi dan pemulihan cadangan data.",
        scoreWeight: 5,
      },
      {
        label: "B",
        content: "Segera membayarkan tebusan menggunakan dana darurat operasional agar data cepat kembali tanpa perlu melaporkan insiden ke publik maupun BSSN.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Menghentikan seluruh layanan medis rumah sakit secara total sampai pelaku serangan siber berhasil ditangkap oleh aparat pertahanan militer.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Menyerahkan penanganan sepenuhnya kepada TNI karena setiap bentuk ancaman keamanan negara merupakan domain eksklusif pertahanan militer.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Menghapus seluruh log server yang terserang agar tidak menjadi temuan audit keamanan informasi di kemudian hari.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bela Negara • Level: HOTS Ekstrem",
    content:
      "Berdasarkan UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, kedudukan dan prinsip keikutsertaan warga negara dalam Komponen Cadangan (Komcad) yang paling tepat adalah...",
    explanation:
      "Menurut UU No. 23 Tahun 2019, Komponen Cadangan dibentuk melalui pendaftaran sukarela (bukan wajib militer paksa), dipersiapkan untuk dikerahkan melalui mobilisasi oleh Presiden dengan persetujuan DPR guna memperbesar dan memperkuat kekuatan serta kemampuan Komponen Utama (TNI) saat menghadapi ancaman militer/hibrida (Opsi D).",
    options: [
      {
        label: "A",
        content: "Bersifat wajib militer mutlak bagi seluruh lulusan perguruan tinggi dan ASN baru sebelum diangkat menjadi PNS penuh.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Bertugas menggantikan peran Polri dalam penegakan hukum sehari-hari dan penanganan unjuk rasa di wilayah perkotaan.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Dapat dimobilisasi secara sepihak oleh Menteri Pertahanan kapan saja tanpa persetujuan DPR apabila terjadi dinamika politik dalam negeri.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Bersifat sukarela melalui seleksi dan pelatihan dasar kemiliteran, serta hanya dimobilisasi oleh Presiden dengan persetujuan DPR untuk memperkuat Komponen Utama (TNI).",
        scoreWeight: 5,
      },
      {
        label: "E",
        content: "Otomatis mengubah status kepegawaian ASN peserta Komcad menjadi prajurit TNI aktif secara permanen setelah lulus pelatihan.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bela Negara • Level: HOTS Ekstrem",
    content:
      "Menjelang tahapan pemilu serentak, beredar video deepfake yang memanipulasi wajah dan suara seorang pejabat penyelenggara negara seolah-olah memerintahkan kecurangan penghitungan suara, sehingga memicu kepanikan dan mobilisasi massa di beberapa daerah. Dalam klasifikasi lima nilai dasar Bela Negara, tindakan ASN yang sigap memverifikasi fakta, memproduksi klarifikasi berbasis bukti forensik digital, dan mengedukasi literasi publik secara tenang paling kuat mencerminkan sinergi nilai...",
    explanation:
      "Melindungi stabilitas demokrasi dan kohesi sosial dari operasi disinformasi membutuhkan kesadaran berbangsa dan bernegara (menjaga ketertiban dan keutuhan publik) serta kemampuan awal bela negara secara psikis dan keahlian profesi (literasi digital & verifikasi forensik) (Opsi C).",
    options: [
      {
        label: "A",
        content: "Kemampuan awal bela negara secara fisik semata melalui pengamanan perimeter gedung kantor pemerintahan.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Rela berkorban secara finansial dengan membiayai kampanye tandingan terhadap pihak pembuat video.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Kesadaran berbangsa dan bernegara yang dipadukan dengan kemampuan awal bela negara berbasis keahlian profesi dan literasi informasi.",
        scoreWeight: 5,
      },
      {
        label: "D",
        content: "Cinta tanah air dalam bentuk pembatasan total akses internet masyarakat di seluruh provinsi terdampak.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Setia pada Pancasila sebagai ideologi negara melalui pemblokiran seluruh saluran kritik publik terhadap pemerintah.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bela Negara • Level: HOTS Ekstrem",
    content:
      "Di sebuah wilayah kepulauan terluar Indonesia, kapal penangkap ikan asing berulang kali memasuki Zona Ekonomi Eksklusif (ZEE) Indonesia saat cuaca buruk. Secara hukum laut internasional (UNCLOS 1982) dan strategi bela negara maritim, pemahaman paling tepat mengenai hak dan tindakan negara di ZEE adalah...",
    explanation:
      "Berdasarkan UNCLOS 1982 (diratifikasi UU No. 17/1985), di ZEE (hingga 200 mil laut dari garis pangkal) Indonesia memiliki hak berdaulat (sovereign rights) atas eksplorasi/eksploitasi sumber daya alam hayati dan non-hayati serta yurisdiksi penegakan hukum perikanan, sementara kebebasan navigasi damai kapal asing tetap dihormati; sehingga penegakan hukum laut (Bakamla/KKP/TNI AL) dilakukan terukur sesuai hukum internasional (Opsi E).",
    options: [
      {
        label: "A",
        content: "Indonesia tidak berhak menangkap kapal pencuri ikan asing di ZEE karena ZEE berstatus laut lepas sepenuhnya.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Indonesia memiliki kedaulatan teritorial mutlak di ZEE sehingga berhak melarang seluruh kapal niaga asing melintas tanpa izin khusus.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Penindakan terhadap pencurian ikan di ZEE hanya dapat dilakukan setelah memperoleh mandat tertulis dari Dewan Keamanan PBB.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Hak eksploitasi perikanan di ZEE wajib dibagi sama rata dengan negara tetangga yang memiliki garis pantai terdekat.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Indonesia memiliki hak berdaulat atas sumber daya alam di ZEE sehingga berwenang menegakkan hukum terhadap pencurian ikan secara tegas dan proporsional tanpa melanggar kebebasan pelayaran internasional.",
        scoreWeight: 5,
      },
    ],
  },
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bela Negara • Level: HOTS Ekstrem",
    content:
      "Pasal 27 ayat (3) dan Pasal 30 ayat (1) UUD 1945 sama-sama mengatur hak dan kewajiban warga negara terkait pertahanan dan keamanan. Analisis pembeda yang paling akurat antara substansi kedua pasal tersebut adalah...",
    explanation:
      "Pasal 27 ayat (3) berfokus pada hak dan kewajiban warga negara dalam upaya pembelaan negara (cakupan luas: ideologi, politik, ekonomi, sosial budaya, profesi, hingga hankam), sedangkan Pasal 30 ayat (1)-(2) secara spesifik mengatur usaha pertahanan dan keamanan negara melalui sistem Sishankamrata dengan TNI dan Polri sebagai kekuatan utama dan rakyat sebagai kekuatan pendukung (Opsi B).",
    options: [
      {
        label: "A",
        content: "Pasal 27 ayat (3) hanya berlaku bagi warga sipil, sedangkan Pasal 30 ayat (1) hanya berlaku bagi anggota TNI dan Polri.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Pasal 27 ayat (3) mengatur cakupan luas upaya pembelaan negara lintas bidang kehidupan, sedangkan Pasal 30 ayat (1) secara khusus menegaskan peran dalam sistem pertahanan dan keamanan negara (Sishankamrata).",
        scoreWeight: 5,
      },
      {
        label: "C",
        content: "Pasal 27 ayat (3) hanya berlaku pada masa darurat perang, sedangkan Pasal 30 ayat (1) hanya berlaku pada masa damai.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Pasal 30 ayat (1) menempatkan rakyat sebagai kekuatan utama pertahanan negara, sedangkan TNI dan Polri sebagai kekuatan cadangan.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Kedua pasal tersebut mengatur hal yang identik dan hanya diulang untuk menekankan kewajiban militer bagi setiap warga negara.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bela Negara • Level: HOTS Ekstrem",
    content:
      "Ketika terjadi krisis pasokan bahan pangan pokok akibat anomali iklim global, seorang perencana kebijakan pangan di kementerian menghadapi tekanan agar membuka keran impor jangka panjang secara besar-besaran tanpa peta jalan penguatan petani lokal. Dari sudut pandang bela negara di sektor ketahanan pangan, kebijakan yang paling strategis adalah...",
    explanation:
      "Ketahanan pangan merupakan pilar vital ketahanan nasional (ancaman nir-militer). Menutup mata terhadap krisis stok bisa memicu gejolak sosial, tetapi ketergantungan impor jangka panjang melemahkan kedaulatan pangan; maka stabilisasi pasokan darurat secara terukur harus dipadukan dengan diversifikasi pangan lokal, modernisasi rantai pasok, dan perlindungan harga petani dalam negeri (Opsi D).",
    options: [
      {
        label: "A",
        content: "Melarang total impor bahan pangan dalam kondisi krisis apa pun meskipun cadangan nasional menipis dan harga melonjak tajam.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Menetapkan kontrak impor permanen berjangka 10 tahun karena harga pangan global selalu lebih murah daripada biaya produksi lokal.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Menyerahkan stabilisasi harga pangan sepenuhnya kepada mekanisme pasar bebas tanpa intervensi cadangan pangan pemerintah.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Mengombinasikan stabilisasi cadangan darurat secara terukur dengan akselerasi diversifikasi pangan lokal, penguatan logistik domestik, dan perlindungan nilai tukar petani agar kemandirian jangka panjang terjaga.",
        scoreWeight: 5,
      },
      {
        label: "E",
        content: "Menurunkan standar mutu dan keamanan pangan nasional sementara agar pasokan domestik tampak mencukupi di laporan statistik.",
        scoreWeight: 0,
      },
    ],
  },

  // ================= 4. EMPAT KONSENSUS NEGARA (6 SOAL) =================
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Empat Konsensus Negara • Level: HOTS Ekstrem",
    content:
      "Pemerintah menerbitkan Peraturan Pemerintah Pengganti Undang-Undang (Perppu) dalam kondisi kegentingan memaksa. Sebulan kemudian, sekelompok warga mengajukan pengujian materiil atas Perppu tersebut sebelum DPR memutuskan menyetujui atau menolak Perppu dalam masa sidang berikutnya. Berdasarkan praktik ketatanegaraan UUD 1945 dan yurisprudensi Mahkamah Konstitusi (Putusan MK No. 138/PUU-VII/2009), lembaga yang berwenang menguji Perppu terhadap UUD 1945 adalah...",
    explanation:
      "Meskipun Pasal 24C ayat (1) UUD 1945 menyebut 'undang-undang terhadap UUD', Putusan MK No. 138/PUU-VII/2009 menegaskan bahwa Perppu melahirkan norma hukum yang kekuatan mengikatnya setara UU sehingga MK berwenang menguji Perppu terhadap UUD 1945 sebelum DPR mengambil keputusan (Opsi C).",
    options: [
      {
        label: "A",
        content: "Mahkamah Agung, karena Perppu diterbitkan oleh Presiden sehingga kedudukannya setara Peraturan Pemerintah di bawah undang-undang.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Tidak ada lembaga peradilan yang berwenang karena Perppu hanya dapat diuji secara politik oleh DPR pada masa sidang berikutnya.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Mahkamah Konstitusi, karena Perppu menciptakan norma hukum yang daya ikatnya setara undang-undang sehingga dapat diuji konstitusionalitasnya terhadap UUD 1945.",
        scoreWeight: 5,
      },
      {
        label: "D",
        content: "Majelis Permusyawaratan Rakyat, karena Perppu menyangkut keadaan darurat konstitusional yang melampaui kewenangan pembentuk undang-undang.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Dewan Perwakilan Daerah bersama Mahkamah Agung secara gabungan apabila Perppu berkaitan dengan pemerintahan daerah.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Empat Konsensus Negara • Level: HOTS Ekstrem",
    content:
      "Dalam mekanisme pemberhentian Presiden dan/atau Wakil Presiden dalam masa jabatannya menurut Pasal 7B UUD 1945, peran Mahkamah Konstitusi apabila DPR mengajukan usul pemberhentian adalah memeriksa, mengadili, dan memutus pendapat DPR bahwa Presiden telah melakukan pelanggaran hukum tertentu. Apabila MK memutus bahwa pendapat DPR TERBUKTI, konsekuensi ketatanegaraan berikutnya yang paling tepat adalah...",
    explanation:
      "Menurut Pasal 7B ayat (5)-(7) UUD 1945, putusan MK yang membenarkan pendapat DPR TIDAK otomatis memberhentikan Presiden. DPR masih harus menyelenggarakan sidang paripurna untuk meneruskan usul pemberhentian ke MPR, lalu MPR wajib bersidang paling lambat 30 hari dan mengambil keputusan dengan kuorum minimal 3/4 anggota serta disetujui minimal 2/3 yang hadir (Opsi A).",
    options: [
      {
        label: "A",
        content: "Presiden tidak otomatis berhenti; DPR meneruskan usul melalui sidang paripurna kepada MPR, yang memutus dalam sidang dengan kehadiran minimal 3/4 anggota dan persetujuan minimal 2/3 anggota yang hadir.",
        scoreWeight: 5,
      },
      {
        label: "B",
        content: "Presiden langsung diberhentikan seketika sejak putusan Mahkamah Konstitusi dibacakan karena putusan MK bersifat final dan mengikat.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Putusan MK langsung dikirim ke MPR tanpa melalui sidang paripurna DPR lagi, lalu MPR cukup memutuskan dengan suara terbanyak sederhana (50% + 1).",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Mahkamah Agung mengambil alih kepemimpinan sementara sampai pemilu presiden dipercepat diselenggarakan oleh KPU.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "MPR wajib mengesahkan pemberhentian tanpa pemungutan suara karena putusan MK mengikat secara hukum atas forum politik MPR.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Empat Konsensus Negara • Level: HOTS Ekstrem",
    content:
      "Sebuah pemerintah kabupaten menerbitkan Peraturan Daerah (Perda) yang menetapkan kurs tukar lokal wajib dan membentuk pengadilan adat tersendiri yang berwenang menjatuhkan pidana penjara 5 tahun. Berdasarkan Pasal 18 ayat (5) UUD 1945 dan UU Pemerintahan Daerah, cacat konstitusional mendasar dari Perda tersebut adalah...",
    explanation:
      "Berdasarkan UU Pemerintahan Daerah (penjabaran Pasal 18 ayat 5 UUD 1945), terdapat 6 urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat: politik luar negeri, pertahanan, keamanan, yustisi (peradilan), moneter dan fiskal nasional, serta agama. Perda yang mengatur moneter dan membentuk peradilan pidana melanggar batas kewenangan absolut tersebut (Opsi D).",
    options: [
      {
        label: "A",
        content: "Perda tersebut sah secara substansi asalkan disetujui oleh seluruh fraksi DPRD kabupaten dan gubernur setempat.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Pengadilan adat diperbolehkan menjatuhkan pidana penjara sepanjang maksimal 2 tahun dan disahkan oleh bupati.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Cacatnya hanya terletak pada prosedur tidak dilibatkannya DPD RI dalam perancangan naskah akademik Perda.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Perda tersebut melampaui batas otonomi daerah karena memasuki urusan moneter dan yustisi yang merupakan kewenangan absolut Pemerintah Pusat dalam negara kesatuan.",
        scoreWeight: 5,
      },
      {
        label: "E",
        content: "Pengujian atas Perda tersebut menjadi kewenangan Mahkamah Konstitusi karena bertentangan langsung dengan prinsip negara kesatuan.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Empat Konsensus Negara • Level: HOTS Ekstrem",
    content:
      "Dalam teori hierarki norma hukum (Hans Nawiasky) yang diadopsi dalam ilmu hukum tata negara Indonesia, kedudukan Pembukaan UUD 1945 yang memuat Pancasila sebagai Staatsfundamentalnorm membawa implikasi hukum yang sangat tegas terhadap perubahan UUD 1945, yaitu...",
    explanation:
      "Sebagai Staatsfundamentalnorm (norma fundamental negara), Pembukaan UUD 1945 beserta Pancasila merupakan syarat berdirinya negara dan sumber dari segala sumber hukum. Karena itu, perubahan terhadap Pembukaan UUD 1945 secara yuridis-konstitusional berarti membubarkan negara proklamasi 17 Agustus 1945; MPR hanya berwenang mengubah pasal-pasal UUD 1945 (Pasal 37) dengan tetap mempertahankan Pembukaan dan bentuk NKRI (Opsi E).",
    options: [
      {
        label: "A",
        content: "Pembukaan UUD 1945 dapat diubah sewaktu-waktu oleh MPR asalkan diusulkan minimal 1/3 anggota dan disetujui 50% + 1 anggota.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Pancasila berkedudukan sejajar dengan ketetapan MPR dan undang-undang sehingga dapat disesuaikan melalui judicial review di MK.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Pasal-pasal UUD 1945 tidak boleh diamandemen sama sekali karena terikat secara kaku pada kalimat dalam Pembukaan.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Pembukaan UUD 1945 bersifat deklarasi moral semata sehingga tidak memiliki daya mengikat terhadap pembentukan undang-undang.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Pembukaan UUD 1945 tidak dapat diubah melalui mekanisme amandemen biasa karena mengubahnya berarti mengubah eksistensi negara Proklamasi, sehingga MPR hanya mengubah batang tubuh dengan tetap berpedoman pada nilai Pembukaan.",
        scoreWeight: 5,
      },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Empat Konsensus Negara • Level: HOTS Ekstrem",
    content:
      "Amandemen ketiga UUD 1945 mengubah rumusan Pasal 1 ayat (2) dari 'Kedaulatan adalah di tangan rakyat, dan dilakukan sepenuhnya oleh Majelis Permusyawaratan Rakyat' menjadi 'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar'. Perubahan sistemik terpenting dari reformulasi tersebut terhadap struktur ketatanegaraan Indonesia adalah...",
    explanation:
      "Dengan dihapuskannya frasa 'dilakukan sepenuhnya oleh MPR', MPR tidak lagi menjadi lembaga tertinggi negara yang membawahi lembaga lain. Seluruh lembaga negara (MPR, DPR, DPD, Presiden, MA, MK, BPK) kini berkedudukan sejajar sebagai lembaga tinggi negara yang menjalankan checks and balances langsung menurut UUD 1945 (Opsi B).",
    options: [
      {
        label: "A",
        content: "Kedaulatan rakyat berpindah sepenuhnya kepada Presiden sebagai pemegang mandat pemilu langsung sehingga DPR tidak lagi memiliki fungsi pengawasan.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Berakhirnya supremasi MPR sebagai lembaga tertinggi negara sehingga seluruh lembaga negara berkedudukan sejajar dalam sistem saling mengawasi dan mengimbangi (checks and balances) di bawah supremasi konstitusi.",
        scoreWeight: 5,
      },
      {
        label: "C",
        content: "Penghapusan kewenangan MPR untuk melantik Presiden dan Wakil Presiden maupun mengubah pasal-pasal UUD 1945.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Peralihan sistem pemerintahan Indonesia dari presidensial menjadi parlementer berbasis koalisi mayoritas di DPR.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Pemberian kewenangan kepada Mahkamah Konstitusi untuk membubarkan MPR apabila tidak menjalankan amanat konstitusi.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Empat Konsensus Negara • Level: HOTS Ekstrem",
    content:
      "Dalam masyarakat multikultural, sebuah pemerintah kota merancang peraturan tata ruang fasilitas publik. Kelompok A menuntut aturan seragam tanpa ruang ekspresi budaya lokal demi efisiensi, sementara Kelompok B menuntut pembagian zonasi pemukiman terpisah berdasarkan latar belakang suku/agama demi mencegah gesekan. Mengacu pada filosofi Bhinneka Tunggal Ika (Kitab Sutasoma) dan Sila ke-3 Pancasila, pendekatan kebijakan yang paling konstitusional adalah...",
    explanation:
      "Bhinneka Tunggal Ika menolak dua ekstrem sekaligus: asimilasi paksa yang menghapus keberagaman (Kelompok A) maupun segregasi/eksklusivisme sosial yang memecah persatuan (Kelompok B). Solusi konstitusional adalah integrasi inklusif yang menyediakan ruang publik bersama setara sambil menghormati ekspresi budaya/ibadah warga secara adil (Opsi A).",
    options: [
      {
        label: "A",
        content: "Menolak baik penyeragaman paksa maupun segregasi pemukiman, lalu menata ruang publik inklusif yang memfasilitasi interaksi lintas latar belakang sekaligus melindungi hak ekspresi budaya dan ibadah secara setara.",
        scoreWeight: 5,
      },
      {
        label: "B",
        content: "Mengadopsi usulan Kelompok B karena pemisahan pemukiman berbasis identitas terbukti meminimalkan potensi konflik antarkelompok.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Mengadopsi usulan Kelompok A agar seluruh warga melebur dalam satu standar budaya tunggal tanpa atribut identitas lokal.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Menyerahkan penataan fasilitas publik sepenuhnya kepada kelompok penduduk dengan jumlah terbesar di tiap kecamatan.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Menunda seluruh pembangunan fasilitas publik bersama sampai kedua kelompok menyepakati satu identitas budaya yang sama.",
        scoreWeight: 0,
      },
    ],
  },

  // ================= 5. BAHASA INDONESIA (6 SOAL) =================
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bahasa Indonesia • Level: HOTS Ekstrem",
    content:
      "Cermati kelima kalimat berikut dengan saksama. Manakah kalimat yang PALING EFEKTIF serta mematuhi kaidah struktur subjek-predikat dan EYD V secara utuh?",
    explanation:
      "Uji satu per satu: (A) tidak bersubjek karena diawali preposisi 'Dalam rapat... membahas' (seharusnya tidak memakai 'Dalam' atau ubah menjadi pasif 'dibahas'); (B) 'Sedangkan' adalah konjungsi intrakalimat, tidak boleh di awal kalimat; (C) pleonasme 'agar supaya' dan 'hanya... saja'; (D) tepat struktur S-P-O-K, penulisan 'mengubah' (bukan merubah), koma setelah anak kalimat di awal kalimat, dan tanpa pleonasme! (E) salah huruf kapital 'Gubernur' (bukan diikuti nama orang/instansi langsung dalam konteks jabatan umum) dan 'dimana' bukan kata hubung baku (Opsi D).",
    options: [
      {
        label: "A",
        content: "Dalam rapat koordinasi lintas kementerian kemarin membahas percepatan integrasi layanan digital nasional.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Sebagian instansi telah mengintegrasikan basis data kepegawaian. Sedangkan, instansi lainnya masih menyelesaikan tahap uji coba.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Evaluasi berkala dilakukan agar supaya kesalahan input data hanya terjadi pada tahap awal uji coba saja.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Meskipun anggaran operasional terbatas, tim layanan berhasil mengubah alur verifikasi dokumen sehingga waktu tunggu berkurang separuh.",
        scoreWeight: 5,
      },
      {
        label: "E",
        content: "Setiap Gubernur wajib melaporkan capaian kinerja daerah dimana laporan tersebut menjadi dasar evaluasi tahunan.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bahasa Indonesia • Level: HOTS Ekstrem",
    content:
      "Perhatikan kalimat berikut:\n\"Pemerintah daerah tidak menolak pembangunan kawasan industri baru, ... menuntut penerapan teknologi pengolahan limbah ramah lingkungan; ..., rencana tata ruang tetap menjamin keberlanjutan sumber air warga.\"\n\nPasangan konjungsi yang paling tepat secara sintaksis dan semantis untuk mengisi kedua rumpang secara berurutan adalah...",
    explanation:
      "Pasangan konjungsi korelatif baku dalam bahasa Indonesia adalah 'tidak ..., tetapi ...' (bukan 'tidak ..., melainkan ...'; 'melainkan' berpasangan dengan 'bukan'). Sementara itu, klausa setelah tanda titik koma menyatakan simpulan logis antarkalimat sehingga diisi konjungsi 'dengan demikian' (Opsi C).",
    options: [
      {
        label: "A",
        content: "melainkan ; sedangkan",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "namun ; sehingga",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "tetapi ; dengan demikian",
        scoreWeight: 5,
      },
      {
        label: "D",
        content: "melainkan ; oleh karenanya",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "akan tetapi ; lalu",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bahasa Indonesia • Level: HOTS Ekstrem",
    content:
      "Manakah penulisan gabungan kata berimbuhan dan kata serapan berikut yang SELURUHNYA BAKU menurut KBBI dan EYD V?",
    explanation:
      "Cek kaidah EYD V: (1) Gabungan kata mendapat awalan dan akhiran (konfiks) ditulis SERANGKAI ('pertanggungjawaban', 'penyebarluasan', 'menggarisbawahi'); jika hanya awalan atau hanya akhiran ditulis TERPISAH ('bertanggung jawab', 'sebar luaskan', 'garis bawahi'). (2) Kata baku KBBI: 'menganalisis' (bukan menganalisa), 'kualitas' (bukan kwalitas), 'risiko' (bukan resiko), 'sistematis' (bukan sistimatis), 'memengaruhi' (peluluhan k-p-t-s: meN- + pengaruh -> memengaruhi, bukan mempengaruhi). Hanya Opsi B yang 100% baku seluruhnya!",
    options: [
      {
        label: "A",
        content: "bertanggungjawab, menganalisa, memengaruhi, risiko",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "pertanggungjawaban, menganalisis, memengaruhi, risiko",
        scoreWeight: 5,
      },
      {
        label: "C",
        content: "pertanggung jawaban, menganalisis, mempengaruhi, risiko",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "penyebar luasan, menganalisis, memengaruhi, resiko",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "menggaris bawahi, menganalisis, memengaruhi, sistematis",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bahasa Indonesia • Level: HOTS Ekstrem",
    content:
      "Bacalah paragraf berikut dengan teliti:\n\"Digitalisasi layanan perizinan di 42 kabupaten memangkas durasi penerbitan dokumen dari rata-rata sebelas hari menjadi tiga hari kerja. Namun, laporan Ombudsman pada kuartal terakhir mencatat bahwa keluhan warga di wilayah pedesaan justru meningkat 18 persen karena antarmuka aplikasi sulit diakses pada jaringan lambat dan tidak tersedia pendampingan tatap muka bagi warga lanjut usia. Kondisi ini menegaskan bahwa transformasi digital birokrasi yang hanya mengejar kecepatan sistem tanpa memperhatikan inklusivitas akses berisiko memperlebar ketimpangan layanan publik.\"\n\nGagasan utama paling tepat yang merangkum keseluruhan paragraf tersebut adalah...",
    explanation:
      "Paragraf bertipe induktif-kontrastif yang puncaknya ada pada kalimat terakhir: percepatan lewat digitalisasi belum cukup apabila mengabaikan inklusivitas akses (jaringan pedesaan dan kelompok lansia), sehingga berisiko memperlebar ketimpangan layanan publik (Opsi E).",
    options: [
      {
        label: "A",
        content: "Digitalisasi perizinan di 42 kabupaten gagal total sehingga seluruh layanan sebaiknya dikembalikan ke sistem manual berbasis kertas.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Keberhasilan transformasi digital birokrasi cukup diukur dari pemangkasan durasi penerbitan dokumen menjadi tiga hari kerja.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Peningkatan keluhan sebesar 18 persen di wilayah pedesaan disebabkan oleh rendahnya minat warga menggunakan layanan pemerintah.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Ombudsman merekomendasikan penghapusan aplikasi perizinan di kabupaten yang belum memiliki jaringan fiber optik merata.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Transformasi digital layanan publik yang semata mengejar kecepatan tanpa inklusivitas akses berpotensi memperlebar ketimpangan pelayanan.",
        scoreWeight: 5,
      },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bahasa Indonesia • Level: HOTS Ekstrem",
    content:
      "Cermati pemakaian tanda baca dan huruf kapital pada lima kalimat resmi berikut menurut kaidah EYD V. Kalimat yang penulisannya PALING BENAR adalah...",
    explanation:
      "Periksa EYD V secara rinci: (A) 'Gula Jawa' salah karena bukan nama geografi asli melainkan jenis barang (seharusnya 'gula jawa'), dan 'Undang-undang' seharusnya 'Undang-Undang' bila merujuk judul resmi; (B) 'Presiden' berdiri sendiri tanpa nama orang sebagai jabaran umum harus huruf kecil, dan tanda koma sebelum 'karena' tidak tepat pada klausa induk mendahului anak kalimat; (C) tepat semua: 'Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara' (kata tugas 'tentang' huruf kecil), 'Bahasa Indonesia' -> nama bahasa 'bahasa Indonesia' huruf kecil 'bahasa' kapital 'Indonesia', dan 'kacang bogor' huruf kecil! Cek (C) lebih teliti: penulisan 'bahasa Indonesia' dan 'suku Bugis' sesuai EYD V (kata 'bahasa' dan 'suku' huruf kecil, nama bangsa/bahasanya kapital), serta koma sebelum rincian terakhir (Oxford comma dalam EYD V wajib sebelum 'dan' pada pemerincian >= 3 unsur)! (D) 'Bahasa Inggris' salah huruf kapital pada 'Bahasa'; (E) 'Suku Dayak' salah huruf kapital pada 'Suku' dan kurang koma sebelum 'serta' (Opsi C).",
    options: [
      {
        label: "A",
        content: "Koperasi desa memasarkan Gula Jawa, kopi Toraja, dan kain tenun ikat sesuai Undang-undang Koperasi.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Setiap Presiden yang terpilih wajib mematuhi konstitusi, karena jabatan tersebut berasal dari mandat rakyat.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara mewajibkan penguasaan bahasa Indonesia, penghormatan adat suku Bugis, dan etika pelayanan publik.",
        scoreWeight: 5,
      },
      {
        label: "D",
        content: "Pelatihan diplomasi tersebut mewajibkan peserta menguasai Bahasa Inggris, Bahasa Prancis dan tata krama protokol.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Penelitian antropologi di Kalimantan Timur mengkaji kearifan lokal Suku Dayak, sistem irigasi tradisional serta hukum adat.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TWK Bahasa Indonesia • Level: HOTS Ekstrem",
    content:
      "Kalimat \"Kepala bagian keuangan yang baru dilantik minggu lalu menyerahkan laporan audit pegawai honorer yang bermasalah kepada inspektorat\" mengandung ambiguitas sintaksis (ketaksaan makna). Perubahan struktur kalimat paling tepat untuk menegaskan bahwa YANG BERMASALAH adalah LAPORAN AUDIT (bukan pegawai honorer) adalah...",
    explanation:
      "Pada kalimat asli, frasa 'yang bermasalah' menempel langsung setelah 'pegawai honorer' sehingga bermakna ambigu. Untuk menegaskan secara pasti bahwa 'laporan audit' yang bermasalah, letakkan pewatas 'yang bermasalah' langsung menerangkan 'laporan audit' (misalnya: 'laporan audit yang bermasalah mengenai pegawai honorer' atau memindahkan frasa 'tentang pegawai honorer' sebelum/sesudah inti secara taksa-bebas). Opsi A paling jernih dan bebas ketaksaan!",
    options: [
      {
        label: "A",
        content: "Kepala bagian keuangan yang baru dilantik minggu lalu menyerahkan laporan audit yang bermasalah terkait pegawai honorer kepada inspektorat.",
        scoreWeight: 5,
      },
      {
        label: "B",
        content: "Kepala bagian keuangan menyerahkan laporan audit pegawai honorer kepada inspektorat yang baru dilantik dan bermasalah minggu lalu.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Laporan audit pegawai honorer yang bermasalah minggu lalu diserahkan kepada inspektorat oleh kepala bagian keuangan baru.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Kepada inspektorat, kepala bagian keuangan yang bermasalah menyerahkan laporan audit pegawai honorer yang baru dilantik minggu lalu.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Minggu lalu, laporan audit yang diserahkan kepala bagian keuangan kepada inspektorat adalah pegawai honorer yang bermasalah.",
        scoreWeight: 0,
      },
    ],
  },
];
