import type { QuestionSeed } from "./skd-questions";

export const SKD2026_HOTS_SERI3_TIU: QuestionSeed[] = [
  // ================= 1. PENALARAN LOGIS / SILOGISME (5 SOAL) =================
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Silogisme • Level: HOTS Ekstrem",
    content:
      "Cermati tiga ketentuan penilaian Zona Integritas berikut:\n(1) Suatu kantor pelayanan memperoleh predikat Wilayah Bebas dari Korupsi (WBK) HANYA JIKA nilai Survei Persepsi Kualitas Pelayanan (SPKP) mencapai minimal 3,60 DAN seluruh rekomendasi audit internal tahun lalu tuntas dilaksanakan.\n(2) Jika seluruh rekomendasi audit internal tahun lalu tuntas dilaksanakan, maka tidak ada aset tetap yang belum bersertifikat ATAU jadwal penyertifikatan resminya telah disahkan oleh kantor pertanahan.\n(3) Jika nilai SPKP mencapai minimal 3,60, maka kantor pelayanan tersebut berhak mengikuti seleksi tingkat nasional pada triwulan keempat.\n\nPada verifikasi lapangan di Kantor Pelayanan Z, nilai SPKP tercatat 3,82, namun masih ditemukan aset tetap yang belum bersertifikat dan jadwal penyertifikatan resminya belum disahkan oleh kantor pertanahan. Simpulan yang PASTI BENAR adalah...",
    explanation:
      "Misalkan W = memperoleh WBK, S = nilai SPKP >= 3,60, T = seluruh rekomendasi audit tuntas, A = semua aset tetap bersertifikat, J = jadwal penyertifikatan disahkan, N = berhak mengikuti seleksi tingkat nasional. Premis (1) 'hanya jika': W -> (S dan T). Premis (2): T -> (A atau J). Premis (3): S -> N. Fakta: S benar (3,82 >= 3,60), ~A benar, dan ~J benar. Dengan hukum De Morgan, (~A dan ~J) ekuivalen dengan ~(A atau J). Modus tollens pada (2) menghasilkan ~T (rekomendasi belum tuntas), sehingga syarat perlu (S dan T) gagal dan modus tollens pada (1) menyimpulkan ~W (tidak memperoleh WBK). Sementara itu, dari S benar dan modus ponens pada (3), diperoleh N benar (berhak mengikuti seleksi tingkat nasional). Jadi Kantor Pelayanan Z berhak mengikuti seleksi tingkat nasional pada triwulan keempat, tetapi tidak memperoleh predikat WBK (Opsi B).",
    options: [
      {
        label: "A",
        content: "Kantor Pelayanan Z tetap memperoleh predikat WBK secara bersyarat karena nilai SPKP melampaui 3,60.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Kantor Pelayanan Z berhak mengikuti seleksi tingkat nasional pada triwulan keempat, tetapi tidak memperoleh predikat WBK.",
        scoreWeight: 5,
      },
      {
        label: "C",
        content: "Kantor Pelayanan Z tidak berhak mengikuti seleksi tingkat nasional karena rekomendasi audit internalnya belum tuntas.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Seluruh rekomendasi audit internal Kantor Pelayanan Z telah tuntas kecuali pengurusan sertifikat aset tetap.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Belum dapat disimpulkan apakah Kantor Pelayanan Z memperoleh predikat WBK maupun berhak mengikuti seleksi tingkat nasional.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Silogisme • Level: HOTS Ekstrem",
    content:
      "Perhatikan empat premis tata kelola aparatur berikut:\nPremis 1: Semua perancang peraturan ahli madya di biro hukum telah lulus uji kompetensi harmonisasi regulasi.\nPremis 2: Tidak ada pegawai yang lulus uji kompetensi harmonisasi regulasi yang diperbolehkan merangkap sebagai anggota panitia lelang pengadaan fisik.\nPremis 3: Semua pegawai yang diperbolehkan merangkap sebagai anggota panitia lelang pengadaan fisik wajib mengikuti pelatihan pengadaan barang dan jasa tingkat dasar.\nPremis 4: Sebagian anggota gugus tugas reformasi birokrasi merupakan perancang peraturan ahli madya di biro hukum.\n\nSimpulan logis yang PASTI BENAR dari keempat premis tersebut adalah...",
    explanation:
      "Misalkan G = anggota gugus tugas reformasi birokrasi, M = perancang peraturan ahli madya, L = lulus uji kompetensi harmonisasi regulasi, P = diperbolehkan merangkap panitia lelang pengadaan fisik, D = wajib mengikuti pelatihan pengadaan tingkat dasar. Rantai premis: M -> L (Premis 1), L -> ~P (Premis 2), P -> D (Premis 3), dan ada irisan eksistensial (G dan M) dari Premis 4. Individu pada irisan G dan M pasti memenuhi L dan ~P. Hati-hati jebakan Premis 3 (P -> D): dari ~P TIDAK BOLEH disimpulkan ~D (kekeliruan menyangkal anteseden / denying the antecedent), karena pegawai nonpanitia bisa saja tetap wajib pelatihan dasar atas ketentuan lain. Jadi simpulan paling kuat yang pasti benar adalah sebagian anggota gugus tugas reformasi birokrasi telah lulus uji kompetensi harmonisasi regulasi dan tidak diperbolehkan merangkap sebagai anggota panitia lelang pengadaan fisik (Opsi D).",
    options: [
      {
        label: "A",
        content: "Sebagian anggota gugus tugas reformasi birokrasi tidak wajib mengikuti pelatihan pengadaan barang dan jasa tingkat dasar.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Semua anggota gugus tugas reformasi birokrasi tidak diperbolehkan merangkap sebagai anggota panitia lelang pengadaan fisik.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Tidak ada peserta pelatihan pengadaan barang dan jasa tingkat dasar yang telah lulus uji kompetensi harmonisasi regulasi.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Sebagian anggota gugus tugas reformasi birokrasi telah lulus uji kompetensi harmonisasi regulasi dan tidak diperbolehkan merangkap sebagai anggota panitia lelang pengadaan fisik.",
        scoreWeight: 5,
      },
      {
        label: "E",
        content: "Semua pegawai yang tidak merangkap panitia lelang pengadaan fisik pasti merupakan perancang peraturan ahli madya di biro hukum.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Silogisme • Level: HOTS Ekstrem",
    content:
      "Cermati ketentuan manajemen talenta aparatur berikut:\n\"Jika seorang ASN pernah menerima sanksi pelanggaran kode etik dalam tiga tahun terakhir ATAU nilai sasaran kinerja pegawainya berada di bawah predikat Baik, maka ia tidak dapat diusulkan mengikuti tugas belajar beasiswa negara DAN tidak berhak menduduki jabatan pengawas.\"\n\nApabila diketahui seorang ASN bernama Bagas tahun ini resmi dilantik menduduki jabatan pengawas, sementara belum ada keterangan mengenai status usulan tugas belajarnya, simpulan yang PASTI BENAR adalah...",
    explanation:
      "Misalkan S = pernah menerima sanksi kode etik dalam tiga tahun terakhir, B = nilai SKP minimal predikat Baik (sehingga ~B = di bawah predikat Baik), TB = dapat diusulkan tugas belajar beasiswa negara, JP = berhak menduduki jabatan pengawas. Aturan berbentuk (S atau ~B) -> (~TB dan ~JP). Kontrapositif dengan hukum De Morgan adalah (TB atau JP) -> (~S dan B). Karena Bagas menduduki jabatan pengawas (JP benar), maka disjungsi (TB atau JP) pasti benar, sehingga pasti berlaku (~S dan B): Bagas tidak pernah menerima sanksi pelanggaran kode etik dalam tiga tahun terakhir dan nilai sasaran kinerja pegawainya tidak berada di bawah predikat Baik (Opsi A). Perhatikan bahwa TB tidak dapat dipastikan hanya dari JP.",
    options: [
      {
        label: "A",
        content: "Bagas tidak pernah menerima sanksi pelanggaran kode etik dalam tiga tahun terakhir dan nilai sasaran kinerja pegawainya tidak berada di bawah predikat Baik.",
        scoreWeight: 5,
      },
      {
        label: "B",
        content: "Bagas pasti dapat diusulkan mengikuti tugas belajar beasiswa negara karena ia telah memenuhi syarat menduduki jabatan pengawas.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Bagas tidak pernah menerima sanksi pelanggaran kode etik, namun nilai sasaran kinerja pegawainya masih mungkin berada di bawah predikat Baik.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Setiap ASN yang tidak pernah menerima sanksi pelanggaran kode etik pasti dapat diusulkan mengikuti tugas belajar beasiswa negara.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Bagas berhak menduduki jabatan pengawas hanya apabila ia terlebih dahulu menyelesaikan tugas belajar beasiswa negara.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Silogisme • Level: HOTS Ekstrem",
    content:
      "Pada protokol keamanan jaringan Pusat Data Nasional berlaku tiga ketentuan baku:\n(1) Gerbang akses jarak jauh (VPN) suatu akun diblokir secara otomatis apabila terdeteksi percobaan masuk dari luar negeri atau lonjakan permintaan autentikasi gagal, kecuali akun tersebut terdaftar dalam daftar putih penugasan resmi luar negeri.\n(2) Jika suatu akun terdaftar dalam daftar putih penugasan resmi luar negeri, maka surat tugas digital pemilik akun masih aktif dan token autentikasi perangkat kerasnya telah terverifikasi.\n(3) Jika token autentikasi perangkat keras telah terverifikasi, maka log pencatatan kunci keamanan terekam pada peladen utama.\n\nMalam ini sistem mencatat lonjakan permintaan autentikasi gagal pada akun Pegawai Y, namun gerbang akses jarak jauh (VPN) miliknya TIDAK diblokir secara otomatis. Simpulan yang PASTI BENAR adalah...",
    explanation:
      "Ketentuan (1) berbentuk (~W dan (LN atau G)) -> B, dengan W = terdaftar daftar putih penugasan luar negeri, LN = percobaan masuk luar negeri, G = lonjakan autentikasi gagal, B = VPN diblokir otomatis. Fakta: G benar (sehingga LN atau G pasti benar) dan ~B benar. Modus tollens pada (1) menghasilkan ~(~W dan (LN atau G)), yang dengan De Morgan menjadi W atau ~(LN atau G). Karena (LN atau G) benar, satu-satunya cara agar disjungsi tersebut benar adalah W bernilai benar. Selanjutnya modus ponens berantai pada (2) (W -> ST dan TK) dan (3) (TK -> LG) menyimpulkan surat tugas digital Pegawai Y masih aktif dan log pencatatan kunci keamanan terekam pada peladen utama (Opsi E). Adapun LN tidak dapat dipastikan nilainya.",
    options: [
      {
        label: "A",
        content: "Percobaan masuk pada akun Pegawai Y dipastikan berasal dari alamat jaringan luar negeri.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Akun Pegawai Y tidak terdaftar dalam daftar putih penugasan resmi luar negeri, melainkan mengalami gangguan sensor.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Token autentikasi perangkat keras Pegawai Y gagal terverifikasi sehingga gerbang VPN gagal melakukan pemblokiran.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Lonjakan permintaan autentikasi gagal tidak pernah memicu pemblokiran VPN sepanjang log keamanan terekam pada peladen utama.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Surat tugas digital Pegawai Y masih aktif dan log pencatatan kunci keamanan miliknya terekam pada peladen utama.",
        scoreWeight: 5,
      },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Silogisme • Level: HOTS Ekstrem",
    content:
      "Perhatikan empat proposisi pengendalian cadangan pangan strategis berikut:\n(1) Jika pasokan beras dari sentra produksi utama menyusut lebih dari 15%, maka harga eceran rata-rata naik menembus harga acuan ATAU pemerintah melepas stok cadangan pangan ke pasar operasi.\n(2) Jika harga eceran rata-rata naik menembus harga acuan, maka laju inflasi kelompok bahan makanan melampaui 4%.\n(3) Jika pemerintah melepas stok cadangan pangan ke pasar operasi, maka volume cadangan gudang turun di bawah 1,2 juta ton.\n(4) Jika pasokan beras dari sentra produksi utama tidak menyusut lebih dari 15%, maka kuota impor darurat tidak perlu diaktifkan.\n\nPada laporan evaluasi triwulan berjalan, laju inflasi kelompok bahan makanan tercatat 2,8% dan volume cadangan gudang bertahan pada angka 1,5 juta ton. Simpulan yang PASTI BENAR adalah...",
    explanation:
      "Fakta memberi ~Inf (inflasi 2,8% <= 4%) dan ~Turun (stok 1,5 juta ton >= 1,2 juta ton). Modus tollens pada (2) (H -> Inf) menghasilkan ~H (harga eceran tidak menembus harga acuan). Modus tollens pada (3) (O -> Turun) menghasilkan ~O (pemerintah tidak melepas stok ke pasar operasi). Gabungan (~H dan ~O) ekuivalen dengan ~(H atau O) lewat hukum De Morgan. Modus tollens pada (1) (S -> (H atau O)) memaksa ~S (pasokan beras dari sentra produksi utama tidak menyusut lebih dari 15%). Akhirnya modus ponens pada (4) (~S -> ~Impor) menyimpulkan kuota impor darurat tidak perlu diaktifkan (Opsi C).",
    options: [
      {
        label: "A",
        content: "Pemerintah tetap melepas stok cadangan pangan ke pasar operasi meskipun volume cadangan gudang bertahan pada 1,5 juta ton.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Kuota impor darurat tetap diaktifkan untuk mempertahankan laju inflasi kelompok bahan makanan di angka 2,8%.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Pasokan beras dari sentra produksi utama tidak menyusut lebih dari 15% dan kuota impor darurat tidak perlu diaktifkan.",
        scoreWeight: 5,
      },
      {
        label: "D",
        content: "Pasokan beras menyusut lebih dari 15%, tetapi dampaknya terkompensasi oleh harga eceran yang tetap stabil.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Hanya dapat dipastikan bahwa harga eceran tidak menembus harga acuan, sedangkan status kuota impor darurat belum dapat disimpulkan.",
        scoreWeight: 0,
      },
    ],
  },

  // ================= 2. PENALARAN INDUKTIF / LOGIKA DATA (4 SOAL) =================
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Induktif • Level: HOTS Ekstrem",
    content:
      "Inspektorat menguji algoritma deteksi dini kecurangan dokumen pengadaan dengan tingkat kepekaan 90% (mampu menandai 90% paket yang benar-benar curang) dan tingkat kesalahan positif palsu 10% (keliru menandai 10% paket yang sebenarnya bersih sebagai mencurigakan). Dari 1.000 paket pengadaan yang diperiksa pada tahun lalu, diketahui prevalensi aktual kecurangan hanya sebesar 2% (20 paket curang dan 980 paket bersih). Ketika sebuah paket ditandai 'Mencurigakan' oleh algoritma, seorang pejabat langsung menyimpulkan bahwa terdapat peluang 90% paket tersebut benar-benar mengandung kecurangan.\n\nKekeliruan penalaran dan perhitungan aktual yang PALING TEPAT mematahkan kesimpulan pejabat tersebut adalah...",
    explanation:
      "Pejabat terjebak kekeliruan mengabaikan tingkat dasar prevalensi (base-rate fallacy) dengan menukar P(Ditandai | Curang) = 90% menjadi P(Curang | Ditandai). Hitung jumlah aktual dari 1.000 paket: dari 20 paket curang, 90% x 20 = 18 paket terdeteksi (positif benar). Dari 980 paket bersih, 10% x 980 = 98 paket ikut ditandai secara keliru (positif palsu). Total paket berlabel 'Mencurigakan' adalah 18 + 98 = 116 paket. Jadi peluang bersyarat aktual suatu paket yang ditandai benar-benar curang hanyalah 18 / 116 = 9 / 58 atau sekitar 15,5%, jauh di bawah klaim 90% (Opsi A).",
    options: [
      {
        label: "A",
        content: "Pejabat mengabaikan tingkat dasar prevalensi kecurangan (base-rate fallacy): karena paket bersih jauh lebih banyak, jumlah positif palsu mencapai 98 paket berbanding hanya 18 paket curang yang terdeteksi, sehingga peluang aktualnya hanya sekitar 15,5%.",
        scoreWeight: 5,
      },
      {
        label: "B",
        content: "Algoritma tersebut cacat total karena tingkat kepekaan 90% selalu berarti 10% dari seluruh 1.000 paket pengadaan pasti mengandung kecurangan tersembunyi.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Kesimpulan pejabat keliru hanya karena ukuran sampel 1.000 paket terlalu kecil; jika dinaikkan menjadi 10.000 paket dengan prevalensi 2%, peluang benarnya akan otomatis mencapai 90%.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Peluang aktual suatu paket yang ditandai benar-benar curang seharusnya sebesar 80%, yakni hasil pengurangan tingkat kepekaan 90% dengan tingkat positif palsu 10%.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Algoritma deteksi dini tidak pernah boleh digunakan sebagai alat bantu penyaringan awal selama tingkat kesalahan positif palsunya tidak mencapai 0%.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Induktif • Level: HOTS Ekstrem",
    content:
      "Pemerintah Kota X menaikkan tarif parkir tepi jalan di Koridor Sudirman sebesar 200% sejak awal Januari 2026. Evaluasi enam bulan kemudian menunjukkan volume kendaraan pribadi yang melintas pada jam sibuk di koridor tersebut turun 34% dibandingkan semester kedua tahun 2025. Dinas Perhubungan menyimpulkan bahwa kenaikan tarif parkir sebesar 200% merupakan penyebab utama yang mendorong pengendara meninggalkan kendaraan pribadi di koridor tersebut.\n\nTemuan empiris manakah yang PALING TELAK MELEMAHKAN simpulan kausal Dinas Perhubungan tersebut?",
    explanation:
      "Untuk melemahkan klaim kausal tunggal ('kenaikan tarif parkir menyebabkan penurunan volume kendaraan 34%'), cari variabel pengganggu alternatif (confounding variable) yang terjadi serentak pada Januari 2026 dan secara langsung menurunkan arus kendaraan pribadi. Pengoperasian jalur LRT baru berkapasitas tinggi serta penutupan separuh lajur jalan untuk proyek drainase pada waktu yang sama langsung menawarkan penjelasan kausal alternatif yang jauh lebih kuat (Opsi C).",
    options: [
      {
        label: "A",
        content: "Tarif parkir tepi jalan di koridor permukiman pinggiran Kota X tidak mengalami kenaikan sejak tahun 2023.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Sebagian pengelola gedung perkantoran di Koridor Sudirman menyambut baik berkurangnya parkir liar di bahu jalan.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Sejak awal Januari 2026, koridor tersebut juga mulai mengoperasikan jalur lintas raya terpadu (LRT) baru berkapasitas tinggi serta menutup separuh lajur jalan untuk proyek perbaikan drainase bawah tanah.",
        scoreWeight: 5,
      },
      {
        label: "D",
        content: "Total penerimaan retribusi parkir di Koridor Sudirman meningkat 18% meskipun jumlah kendaraan yang parkir berkurang.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Penurunan volume kendaraan pribadi di Koridor Sudirman mencatat angka paling rendah pada bulan keempat pelaksanaan kebijakan.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Induktif • Level: HOTS Ekstrem",
    content:
      "Sebuah lembaga pelatihan ASN membuka program sukarela 'Akselerator Analitik Data' selama 8 minggu tanpa seleksi kuota bagi pegawai yang berminat mendaftar secara mandiri di luar jam kerja. Satu tahun pascaprogram, data kepegawaian menunjukkan 78% alumni program tersebut meraih promosi jabatan fungsional atau kenaikan kelas jabatan, sementara hanya 22% pegawai nonpeserta pada angkatan yang sama memperoleh capaian serupa. Panitia menyimpulkan bahwa mewajibkan seluruh ASN muda mengikuti program ini pasti akan melipatgandakan tingkat promosi jabatan di seluruh kementerian hingga tiga kali lipat.\n\nKelemahan paling fundamental yang meruntuhkan kesimpulan panitia tersebut adalah...",
    explanation:
      "Program bersifat sukarela di luar jam kerja, sehingga peserta yang mendaftar bukan sampel acak melainkan mengalami bias seleksi mandiri (self-selection bias): pegawai dengan motivasi intrinsik, disiplin tinggi, dan kesiapan karier unggul cenderung mendaftar secara sukarela sekaligus memang berpeluang tinggi meraih promosi. Selain itu, mewajibkan seluruh ASN ikut tidak akan menciptakan lonjakan promosi 3 kali lipat bila kuota formasi promosi bersifat terbatas dan faktor pembeda utamanya adalah motivasi awal peserta (Opsi E).",
    options: [
      {
        label: "A",
        content: "Durasi program selama 8 minggu seharusnya diperpanjang menjadi 16 minggu agar mencakup praktik pemrograman tingkat lanjut.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Data kepegawaian tersebut tidak merinci jumlah alumni yang berasal dari kantor pusat dibandingkan kantor wilayah.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Masih terdapat 22% alumni program sukarela yang belum memperoleh promosi jabatan fungsional dalam kurun waktu satu tahun.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Penyelenggaraan pelatihan di luar jam kerja menimbulkan tambahan biaya honorarium pengajar bagi lembaga pelatihan.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Terjadi bias seleksi mandiri (self-selection bias): pegawai yang sejak awal memiliki motivasi tinggi, inisiatif belajar kuat, dan kesiapan karier jauh lebih cenderung mendaftar program sukarela di luar jam kerja, sehingga lonjakan promosi belum tentu disebabkan oleh materi program semata.",
        scoreWeight: 5,
      },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Induktif • Level: HOTS Ekstrem",
    content:
      "Setelah Pemerintah Provinsi Z mengganti penyaluran pupuk bersubsidi manual menjadi sistem Kartu Tani Biometrik pada musim tanam pertama 2026, rata-rata produktivitas panen padi di 14 kabupaten meningkat 16% dan keluhan kelangkaan pupuk di tingkat petani turun 62% dibandingkan musim tanam yang sama pada tahun 2025. Kepala Dinas Pertanian menyimpulkan bahwa digitalisasi distribusi melalui Kartu Tani Biometrik secara langsung meningkatkan ketepatan sasaran pupuk dan mendongkrak hasil panen.\n\nBukti tambahan manakah yang PALING MEMPERKUAT simpulan kausal Kepala Dinas Pertanian tersebut?",
    explanation:
      "Untuk memperkuat simpulan kausal dari perbandingan sebelum-sesudah (2025 vs 2026), kita perlu menyingkirkan faktor eksternal bersama seperti cuaca, varietas benih, atau tren makro. Kehadiran kelompok pembanding (control group / natural experiment) berupa enam kabupaten tetangga dengan curah hujan, varietas benih, dan luas tanam setara yang belum menerapkan Kartu Tani Biometrik namun TIDAK mencatat peningkatan panen maupun penurunan kelangkaan pupuk secara tajam mengisolasi efek kausal Kartu Tani Biometrik (Opsi D). Sebaliknya, Opsi A justru melemahkan karena menghadirkan faktor cuaca sebagai penjelasan alternatif.",
    options: [
      {
        label: "A",
        content: "Curah hujan sepanjang musim tanam pertama 2026 berada pada tingkat paling ideal dalam sepuluh tahun terakhir di seluruh wilayah pulau.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Mayoritas penyuluh pertanian menyatakan antarmuka aplikasi Kartu Tani Biometrik cukup mudah dioperasikan melalui ponsel.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Harga gabah kering panen di pasar nasional naik sebesar 11% selama kuartal pertama tahun 2026.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Pada musim tanam pertama 2026 dengan curah hujan, varietas benih, dan luas tanam yang setara, enam kabupaten tetangga yang belum menerapkan Kartu Tani Biometrik tidak mencatat peningkatan produktivitas panen maupun penurunan keluhan kelangkaan pupuk.",
        scoreWeight: 5,
      },
      {
        label: "E",
        content: "Seluruh distributor pupuk bersubsidi di 14 kabupaten tersebut telah menandatangani pakta integritas pengadaan sejak tahun 2024.",
        scoreWeight: 0,
      },
    ],
  },

  // ================= 3. PENALARAN ANALITIS (5 SOAL) =================
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Analitis • Level: HOTS Ekstrem",
    content:
      "Enam delegasi rapat koordinasi (Galih, Hana, Iqbal, Jihan, Kemal, dan Laras) duduk melingkar menghadap pusat meja bundar pada enam kursi bernomor 1 sampai 6 yang tersusun berurutan searah jarum jam (pasangan berhadapan: 1-4, 2-5, dan 3-6) dengan ketentuan:\n(1) Galih duduk di kursi nomor 1 dan tidak duduk tepat berhadapan dengan Hana.\n(2) Iqbal duduk tepat berhadapan dengan Kemal, dengan nomor kursi Iqbal lebih besar daripada nomor kursi Kemal.\n(3) Laras duduk tepat bersebelahan dengan Galih, tetapi Laras tidak duduk bersebelahan dengan Iqbal.\n(4) Jihan duduk tepat satu kursi searah jarum jam dari Kemal.\n(5) Hana tidak duduk bersebelahan dengan Galih.\n\nBerdasarkan seluruh ketentuan tersebut, delegasi yang duduk tepat berhadapan dengan Galih dan delegasi yang duduk tepat berhadapan dengan Laras berturut-turut adalah...",
    explanation:
      "Galih = 1, sehingga kursi bersebelahan dengannya adalah 2 dan 6, sedangkan kursi hadapannya adalah 4. Pasangan berhadapan (Iqbal, Kemal) dengan nomor kursi Iqbal > Kemal hanya mungkin {2, 5} (Kemal=2, Iqbal=5) atau {3, 6} (Kemal=3, Iqbal=6).\n- Uji Kemal=2, Iqbal=5: aturan (4) menempatkan Jihan satu kursi searah jarum jam dari Kemal(2), maka Jihan=3. Kursi tersisa 4 dan 6 untuk Laras dan Hana. Karena Laras harus bersebelahan dengan Galih(1), Laras=6, namun Laras(6) menjadi bersebelahan dengan Iqbal(5) (melanggar aturan 3) dan Hana=4 menjadi berhadapan dengan Galih(1) (melanggar aturan 1). Jadi {2, 5} gugur!\n- Maka wajib Kemal=3 dan Iqbal=6. Aturan (4) memaksa Jihan=4. Tersisa kursi 2 dan 5 untuk Laras dan Hana. Karena Laras harus bersebelahan dengan Galih(1) (kursi 2 atau 6), maka Laras=2 (tidak bersebelahan dengan Iqbal=6, sah!) dan Hana=5 (tidak bersebelahan maupun berhadapan dengan Galih=1, sah!).\nSusunan unik 1-6 searah jarum jam: 1=Galih, 2=Laras, 3=Kemal, 4=Jihan, 5=Hana, 6=Iqbal. Berhadapan dengan Galih(1) adalah kursi 4 (Jihan), dan berhadapan dengan Laras(2) adalah kursi 5 (Hana) (Opsi B).",
    options: [
      { label: "A", content: "Kemal dan Hana", scoreWeight: 0 },
      { label: "B", content: "Jihan dan Hana", scoreWeight: 5 },
      { label: "C", content: "Jihan dan Iqbal", scoreWeight: 0 },
      { label: "D", content: "Iqbal dan Kemal", scoreWeight: 0 },
      { label: "E", content: "Hana dan Jihan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Analitis • Level: HOTS Ekstrem",
    content:
      "Tim inspeksi kementerian menjadwalkan pemeriksaan kepatuhan terhadap enam unit kerja (R, S, T, U, V, dan W) tepat satu unit per hari selama enam hari kerja berurutan dari Senin (hari ke-1) hingga Sabtu (hari ke-6) dengan aturan:\n(1) Unit R diinspeksi lebih awal daripada Unit U, dan terdapat tepat dua hari di antara inspeksi Unit R dan Unit U.\n(2) Unit S diinspeksi tepat satu hari sebelum Unit W.\n(3) Unit V tidak diinspeksi pada hari Senin maupun hari Sabtu.\n(4) Unit W diinspeksi lebih awal daripada Unit V.\n(5) Jika Unit S diinspeksi pada hari Senin, maka Unit T wajib diinspeksi pada hari Sabtu.\n\nUnit kerja yang diinspeksi pada hari Rabu dan hari Jumat berturut-turut adalah...",
    explanation:
      "Gunakan angka 1 (Senin) sampai 6 (Sabtu). Dari (1), U = R + 3, sehingga pasangan (R, U) hanya mungkin (1, 4), (2, 5), atau (3, 6).\n- Uji (R, U) = (2, 5): sisa hari {1, 3, 4, 6}. Pasangan berurutan (S, W) dengan W = S + 1 hanya bisa (3, 4). Karena W = 4 dan W < V (aturan 4), V harus di hari 5 atau 6; tetapi 5 sudah diisi U dan V != 6 (aturan 3). Gugur!\n- Uji (R, U) = (3, 6): sisa hari {1, 2, 4, 5}. Pasangan (S, W) yang memenuhi W < V (dan V != 6) hanya mungkin (1, 2) karena jika (4, 5) maka tidak ada tempat untuk V > 5 selain 6 (dilarang). Namun S = 1 memicu syarat kondisional (5): T wajib di hari Sabtu (6), padahal hari 6 sudah diisi U! Gugur!\n- Satu-satunya kemungkinan sah adalah (R, U) = (1, 4). Sisa hari {2, 3, 5, 6}. Agar W < V dan V != 6, pasangan (S, W) wajib (2, 3) (jika (5, 6) tidak ada V > 6). Sisa hari {5, 6} dengan V != 6 memaksa V = 5 (Jumat) dan T = 6 (Sabtu).\nJadwal unik Senin-Sabtu: 1=R, 2=S, 3=W, 4=U, 5=V, 6=T. Jadi hari Rabu adalah Unit W dan hari Jumat adalah Unit V (Opsi E).",
    options: [
      { label: "A", content: "Unit S dan Unit U", scoreWeight: 0 },
      { label: "B", content: "Unit R dan Unit V", scoreWeight: 0 },
      { label: "C", content: "Unit W dan Unit T", scoreWeight: 0 },
      { label: "D", content: "Unit U dan Unit V", scoreWeight: 0 },
      { label: "E", content: "Unit W dan Unit V", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Analitis • Level: HOTS Ekstrem",
    content:
      "Enam tim inovasi pelayanan publik (Nova, Orion, Polaris, Quasar, Rigel, dan Sirius) meraih enam peringkat akhir komposit berbeda dari peringkat 1 (tertinggi) sampai peringkat 6 (terendah) berdasarkan gabungan indeks dampak dan keberlanjutan, dengan ketentuan:\n(1) Peringkat Sirius lebih tinggi daripada Rigel, dan peringkat Rigel lebih tinggi daripada Quasar.\n(2) Terdapat tepat dua tim yang berada di antara peringkat Polaris dan peringkat Nova.\n(3) Peringkat Orion berada tepat satu tingkat di bawah peringkat Rigel.\n(4) Tim Nova tidak masuk ke dalam kelompok tiga besar (peringkat 1 sampai 3).\n\nBerdasarkan seluruh ketentuan tersebut, tim yang menempati peringkat ke-2 dan peringkat ke-4 berturut-turut adalah...",
    explanation:
      "Peringkat 1 (tertinggi) hingga 6 (terendah). Dari (2), |Nova - Polaris| = 3, dan karena Nova > 3 (aturan 4), pasangan (Polaris, Nova) hanya mungkin (1, 4), (2, 5), atau (3, 6). Dari (1) dan (3), Sirius < Rigel, Orion = Rigel + 1, dan Rigel < Quasar (jadi ada minimal 1 tim di atas Rigel, dan minimal 2 tim di bawah Rigel yaitu Orion dan Quasar).\n- Uji (Polaris=1, Nova=4): Rigel harus >= 3 (karena Sirius < Rigel) dan Orion = Rigel + 1 tidak boleh menabrak 4 (Nova), sehingga Rigel minimal 5 -> Orion = 6, tidak ada lagi tempat bagi Quasar > Rigel! Gugur!\n- Uji (Polaris=3, Nova=6): karena Sirius < Rigel dan Orion = Rigel + 1, Rigel tidak bisa di 1 (tak ada Sirius), tidak bisa di 2 (Orion=3 menabrak Polaris), maka Rigel minimal 4 -> Orion = 5, tetapi 6 sudah diisi Nova sehingga tidak ada tempat bagi Quasar > Rigel! Gugur!\n- Satu-satunya posisi sah adalah Polaris = 2 dan Nova = 5. Sisa peringkat {1, 3, 4, 6} untuk Sirius < Rigel < {Orion, Quasar} dengan Orion = Rigel + 1 memaksa Sirius = 1, Rigel = 3, Orion = 4, dan Quasar = 6.\nUrutan unik peringkat 1-6: 1=Sirius, 2=Polaris, 3=Rigel, 4=Orion, 5=Nova, 6=Quasar. Peringkat ke-2 adalah Polaris dan peringkat ke-4 adalah Orion (Opsi C).",
    options: [
      { label: "A", content: "Rigel dan Orion", scoreWeight: 0 },
      { label: "B", content: "Polaris dan Nova", scoreWeight: 0 },
      { label: "C", content: "Polaris dan Orion", scoreWeight: 5 },
      { label: "D", content: "Sirius dan Rigel", scoreWeight: 0 },
      { label: "E", content: "Nova dan Quasar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Analitis • Level: HOTS Ekstrem",
    content:
      "Tujuh ASN berkeahlian khusus yang terdiri atas tiga Analis Data (Dina, Eko, Fani), dua Ahli Hukum (Gita, Hadi), dan dua Spesialis Siber (Indra, Joko) dibagi ke dalam tiga tim proyek: Tim Satu (3 orang), Tim Dua (2 orang), dan Tim Tiga (2 orang), dengan syarat kuota keahlian berikut:\n(1) Setiap tim wajib memiliki tepat satu orang Analis Data.\n(2) Kedua Ahli Hukum (Gita dan Hadi) tidak boleh berada dalam tim yang sama, demikian pula kedua Spesialis Siber (Indra dan Joko) tidak boleh berada dalam tim yang sama.\n(3) Dina tidak boleh berada dalam satu tim dengan Indra maupun dengan Joko.\n(4) Eko ditempatkan di Tim Satu, sedangkan Gita ditempatkan di Tim Dua.\n(5) Indra tidak berada dalam satu tim dengan Fani.\n\nSusunan lengkap anggota Tim Satu dan Tim Tiga berturut-turut adalah...",
    explanation:
      "Karena setiap tim wajib berisi tepat 1 Analis Data (aturan 1), tersisa 2 kursi non-Analis di Tim Satu, 1 kursi non-Analis di Tim Dua, dan 1 kursi non-Analis di Tim Tiga untuk diisi oleh {Gita, Hadi, Indra, Joko}. Aturan (2) melarang dua Hukum bersama dan melarang dua Siber bersama, sehingga 2 kursi non-Analis di Tim Satu WAJIB berisi 1 Ahli Hukum dan 1 Spesialis Siber. Karena Gita di Tim Dua (aturan 4), maka Ahli Hukum di Tim Satu wajib Hadi. Karena 1 kursi non-Analis di Tim Dua sudah penuh oleh Gita, kedua Spesialis Siber (Indra dan Joko) pasti menempati Tim Satu dan Tim Tiga. Akibatnya hanya Tim Dua yang bebas dari Spesialis Siber, sehingga aturan (3) memaksa Dina masuk ke Tim Dua bersama Gita ({Dina, Gita}). Karena Eko di Tim Satu dan Dina di Tim Dua, Analis Data terakhir Fani wajib masuk Tim Tiga. Akhirnya aturan (5) melarang Indra satu tim dengan Fani (Tim Tiga), sehingga Indra wajib di Tim Satu bersama Eko dan Hadi ({Eko, Hadi, Indra}), dan Joko di Tim Tiga bersama Fani ({Fani, Joko}) (Opsi A).",
    options: [
      { label: "A", content: "Tim Satu: {Eko, Hadi, Indra} dan Tim Tiga: {Fani, Joko}", scoreWeight: 5 },
      { label: "B", content: "Tim Satu: {Eko, Hadi, Joko} dan Tim Tiga: {Fani, Indra}", scoreWeight: 0 },
      { label: "C", content: "Tim Satu: {Eko, Gita, Indra} dan Tim Tiga: {Fani, Hadi}", scoreWeight: 0 },
      { label: "D", content: "Tim Satu: {Dina, Hadi, Indra} dan Tim Tiga: {Fani, Joko}", scoreWeight: 0 },
      { label: "E", content: "Tim Satu: {Eko, Hadi, Indra} dan Tim Tiga: {Dina, Joko}", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Analitis • Level: HOTS Ekstrem",
    content:
      "Badan Perencanaan Daerah akan memilih tepat 4 usulan program prioritas dari 7 kandidat yang terbagi dalam tiga klaster: Klaster Pendidikan (P1, P2), Klaster Kesehatan (K1, K2, K3), dan Klaster Infrastruktur (I1, I2), dengan ketentuan ketat:\n(1) Setiap klaster wajib diwakili minimal satu program terpilih.\n(2) Program K1 dan Program I1 tidak dapat dipilih secara bersamaan.\n(3) Jika Program P2 dipilih, maka Program K2 wajib dipilih dan Program I2 tidak boleh dipilih.\n(4) Jika Program K3 tidak dipilih, maka Program P1 wajib dipilih.\n\nApabila pada rapat final dipastikan bahwa Program P2 DIPILIH dan Program K3 TIDAK dipilih, keempat program prioritas yang PASTI TERPILIH adalah...",
    explanation:
      "Lakukan deduksi berantai dari fakta P2 dipilih dan K3 tidak dipilih:\n1. Karena P2 dipilih, aturan (3) memaksa K2 DIPILIH dan I2 TIDAK dipilih.\n2. Karena I2 tidak dipilih sementara Klaster Infrastruktur {I1, I2} wajib minimal 1 program (aturan 1), maka I1 WAJIB DIPILIH.\n3. Karena I1 dipilih, aturan (2) melarang K1 dipilih (K1 gugur).\n4. Karena K3 tidak dipilih, aturan (4) memaksa P1 WAJIB DIPILIH.\nTerbentuk tepat 4 program: {P1, P2, K2, I1}. Verifikasi semua syarat: Pendidikan={P1, P2} (>=1), Kesehatan={K2} (>=1), Infrastruktur={I1} (>=1), K1 & I1 tidak bersama, P2->(K2 & ~I2), ~K3->P1. Seluruh kendala terpenuhi secara tunggal (Opsi D).",
    options: [
      { label: "A", content: "P1, P2, K1, dan I1", scoreWeight: 0 },
      { label: "B", content: "P1, P2, K2, dan I2", scoreWeight: 0 },
      { label: "C", content: "P2, K1, K2, dan I2", scoreWeight: 0 },
      { label: "D", content: "P1, P2, K2, dan I1", scoreWeight: 5 },
      { label: "E", content: "P2, K2, K3, dan I1", scoreWeight: 0 },
    ],
  },

  // ================= 4. DERET, HITUNG CEPAT & TABEL POLA BILANGAN (4 SOAL) =================
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Deret Bertingkat Tiga • Level: HOTS Ekstrem",
    content:
      "Cermati barisan bilangan bertingkat tiga berikut dan tentukan suku ketujuh yang tepat menggantikan tanda tanya (?):\n\n3, 7, 16, 36, 73, 133, ?",
    explanation:
      "Hitung selisih bertingkat dari kiri ke kanan:\n- Selisih tingkat 1 (d1): 7 - 3 = 4; 16 - 7 = 9; 36 - 16 = 20; 73 - 36 = 37; 133 - 73 = 60.\n- Selisih tingkat 2 (d2): 9 - 4 = 5; 20 - 9 = 11; 37 - 20 = 17; 60 - 37 = 23.\n- Selisih tingkat 3 (d3): 11 - 5 = 6; 17 - 11 = 6; 23 - 17 = 6 (konstan +6 pada tiga langkah berturut-turut!).\nLanjutkan pola d3 = +6 satu langkah ke kanan:\n- d2 selanjutnya = 23 + 6 = 29.\n- d1 selanjutnya = 60 + 29 = 89.\n- Suku ketujuh (?) = 133 + 89 = 222 (Opsi B).",
    options: [
      { label: "A", content: "212", scoreWeight: 0 },
      { label: "B", content: "222", scoreWeight: 5 },
      { label: "C", content: "226", scoreWeight: 0 },
      { label: "D", content: "230", scoreWeight: 0 },
      { label: "E", content: "238", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Hitung Cepat Teleskopik & Aljabar • Level: HOTS Ekstrem",
    content:
      "Nilai eksak dari operasi perkalian teleskopik, selisih kuadrat, dan pecahan persentase berikut adalah...\n\n[(1 - 1/2^2)(1 - 1/3^2)(1 - 1/4^2)...(1 - 1/16^2)] x 320 + ((128^2 - 72^2) / 140) - 22 2/9% x 180 = ...",
    explanation:
      "Sederhanakan masing-masing dari ketiga suku dengan identitas aljabar:\n1. Suku teleskopik: gunakan 1 - 1/k^2 = ((k - 1)(k + 1)) / (k x k). Perkalian dari k = 2 sampai k = 16 menghasilkan (1 x 3)/(2 x 2) x (2 x 4)/(3 x 3) x (3 x 5)/(4 x 4) x ... x (15 x 17)/(16 x 16). Seluruh faktor tengah saling mencoret sehingga tersisa (1/2) x (17/16) = 17/32. Dikalikan 320 -> (17/32) x 320 = 170.\n2. Suku selisih kuadrat: (128^2 - 72^2) / 140 = ((128 - 72)(128 + 72)) / 140 = (56 x 200) / 140 = 11.200 / 140 = 80.\n3. Suku persen istimewa: 22 2/9% = 2/9 -> (2/9) x 180 = 40.\nTotal akhir = 170 + 80 - 40 = 210 (Opsi E).",
    options: [
      { label: "A", content: "170", scoreWeight: 0 },
      { label: "B", content: "190", scoreWeight: 0 },
      { label: "C", content: "200", scoreWeight: 0 },
      { label: "D", content: "205", scoreWeight: 0 },
      { label: "E", content: "210", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Tabel Pola Bilangan • Level: HOTS Ekstrem",
    content:
      "[TABEL-S3-01] Amati susunan angka pada matriks selisih kuadrat empat baris berikut:\nBaris 1: 4 | 7 | 33\nBaris 2: 6 | 9 | 45\nBaris 3: 5 | 11 | 96\nBaris 4: 8 | ? | 105\n\nApabila tanda tanya (?) mewakili sebuah bilangan bulat positif di Kolom 2 Baris 4, angka yang memenuhi pola matriks tersebut adalah...",
    explanation:
      "Pola antar-kolom pada setiap baris mengikuti aturan selisih kuadrat Kolom 3 = (Kolom 2)^2 - (Kolom 1)^2:\n- Baris 1: 7^2 - 4^2 = 49 - 16 = 33 (benar).\n- Baris 2: 9^2 - 6^2 = 81 - 36 = 45 (benar).\n- Baris 3: 11^2 - 5^2 = 121 - 25 = 96 (benar).\n- Baris 4: (?)^2 - 8^2 = 105 -> (?)^2 - 64 = 105 -> (?)^2 = 169 -> karena bilangan bulat positif, diperoleh ? = 13 (Opsi C).",
    options: [
      { label: "A", content: "11", scoreWeight: 0 },
      { label: "B", content: "12", scoreWeight: 0 },
      { label: "C", content: "13", scoreWeight: 5 },
      { label: "D", content: "14", scoreWeight: 0 },
      { label: "E", content: "15", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Tabel Pola Bilangan • Level: HOTS Ekstrem",
    content:
      "[TABEL-S3-02] Amati pola hubungan kubik dan perkalian silang antar-kolom pada matriks 4x4 berikut:\nBaris 1: 3 | 4 | 5 | 7\nBaris 2: 4 | 6 | 7 | 22\nBaris 3: 5 | 9 | 8 | 53\nBaris 4: 6 | 11 | ? | 117\n\nAngka yang seharusnya menempati posisi tanda tanya (?) pada Kolom 3 Baris 4 adalah...",
    explanation:
      "Pola operasi tiap baris mengikuti aturan C4 = C1^3 - (C2 x C3):\n- Baris 1: 3^3 - (4 x 5) = 27 - 20 = 7 (benar).\n- Baris 2: 4^3 - (6 x 7) = 64 - 42 = 22 (benar).\n- Baris 3: 5^3 - (9 x 8) = 125 - 72 = 53 (benar).\n- Baris 4: 6^3 - (11 x ?) = 117 -> 216 - 11 x ? = 117 -> 11 x ? = 99 -> ? = 9 (Opsi D).",
    options: [
      { label: "A", content: "6", scoreWeight: 0 },
      { label: "B", content: "7", scoreWeight: 0 },
      { label: "C", content: "8", scoreWeight: 0 },
      { label: "D", content: "9", scoreWeight: 5 },
      { label: "E", content: "10", scoreWeight: 0 },
    ],
  },

  // ================= 5. KECUKUPAN DATA (4 SOAL) =================
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Kecukupan Data • Level: HOTS Ekstrem",
    content:
      "Jika x adalah bilangan real, berapakah nilai tunggal dari x^2 - 4x?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) x^2 - 8x + 15 = 0\n(2) (x - 2)^2 = 9",
    explanation:
      "Uji Pernyataan (1): x^2 - 8x + 15 = 0 -> (x - 3)(x - 5) = 0 menghasilkan dua akar x = 3 atau x = 5. Untuk x = 3, x^2 - 4x = 9 - 12 = -3; sedangkan untuk x = 5, x^2 - 4x = 25 - 20 = 5. Karena menghasilkan dua nilai berbeda, (1) SAJA tidak cukup. Uji Pernyataan (2): meskipun (x - 2)^2 = 9 juga memiliki dua akar (x = 5 atau x = -1), jabarkan ruas kiri menjadi x^2 - 4x + 4 = 9 -> langsung diperoleh x^2 - 4x = 5! Kedua akar (x = 5 maupun x = -1) sama-sama menghasilkan nilai tunggal 5. Jadi pernyataan (2) SAJA cukup, sedangkan pernyataan (1) SAJA tidak cukup (Opsi B).",
    options: [
      {
        label: "A",
        content: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        scoreWeight: 5,
      },
      {
        label: "C",
        content: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan ATAU pernyataan (2) SAJA cukup.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Kecukupan Data • Level: HOTS Ekstrem",
    content:
      "Untuk dua bilangan real tak nol x dan y, apakah berlaku |x - y| = x - y?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) |x| > |y|\n(2) x + y > 0",
    explanation:
      "Perhatikan bahwa |x - y| = x - y bernilai benar jika dan hanya jika x - y >= 0 (yaitu x >= y). Uji (1) saja: |x| > |y| bisa dipenuhi oleh x = 5, y = 2 (x >= y -> YA) maupun x = -5, y = 2 (x < y -> TIDAK), sehingga tidak cukup. Uji (2) saja: x + y > 0 bisa dipenuhi oleh x = 5, y = 2 (YA) maupun x = 2, y = 5 (TIDAK), sehingga tidak cukup. Gabungkan (1) dan (2): |x| > |y| ekuivalen dengan x^2 > y^2, yakni (x - y)(x + y) > 0. Karena (2) menjamin (x + y) > 0 (positif), maka faktor (x - y) WAJIB bernilai positif (x - y > 0), sehingga pasti berlaku |x - y| = x - y (PASTI YA). Jadi dua pernyataan bersama-sama cukup (Opsi C).",
    options: [
      {
        label: "A",
        content: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        scoreWeight: 5,
      },
      {
        label: "D",
        content: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan ATAU pernyataan (2) SAJA cukup.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Kecukupan Data • Level: HOTS Ekstrem",
    content:
      "Jika a dan b adalah bilangan bulat positif (a >= 1 dan b >= 1), berapakah nilai tunggal dari a + b?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) a^2 - b^2 = 13\n(2) a x b = 42 dan a > b",
    explanation:
      "Uji Pernyataan (1): faktorkan menjadi (a - b)(a + b) = 13. Karena a dan b bilangan bulat positif dengan a^2 > b^2, maka a + b dan a - b keduanya merupakan bilangan bulat positif dengan a + b > a - b. Karena 13 adalah bilangan prima, satu-satunya pasangan faktor bulat positifnya adalah a - b = 1 dan a + b = 13 (menghasilkan pasangan tunggal a = 7, b = 6). Jadi (1) SAJA sudah cukup menentukan a + b = 13! Uji Pernyataan (2): pasangan bilangan bulat positif dengan a x b = 42 dan a > b memiliki empat kemungkinan berbeda: (42, 1) -> jumlah 43; (21, 2) -> jumlah 23; (14, 3) -> jumlah 17; dan (7, 6) -> jumlah 13. Karena tidak tunggal, (2) SAJA tidak cukup. Jadi jawaban benar adalah A.",
    options: [
      {
        label: "A",
        content: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        scoreWeight: 5,
      },
      {
        label: "B",
        content: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan ATAU pernyataan (2) SAJA cukup.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Kecukupan Data • Level: HOTS Ekstrem",
    content:
      "Pada seleksi administrasi CPNS suatu kementerian, seluruh pelamar terdiri atas pelamar formasi Umum dan pelamar formasi Khusus (jumlah keduanya positif). Berapakah selisih jumlah pelamar formasi Umum dan pelamar formasi Khusus?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Perbandingan jumlah pelamar formasi Umum terhadap pelamar formasi Khusus adalah 7 : 3.\n(2) Jika 20% pelamar formasi Umum dan 40% pelamar formasi Khusus dinyatakan tidak memenuhi syarat (TMS), maka perbandingan pelamar lolos administrasi formasi Umum terhadap formasi Khusus menjadi 28 : 9.",
    explanation:
      "Misalkan jumlah pelamar Umum = U dan Khusus = K. Yang ditanyakan adalah nilai absolut U - K. Uji (1): U / K = 7 / 3 -> U = 7k, K = 3k, sehingga U - K = 4k (belum diketahui nilai k -> tidak cukup). Uji (2): (0,8 U) / (0,6 K) = 28 / 9 -> (4 U) / (3 K) = 28 / 9 -> U / K = (28 x 3) / (9 x 4) = 84 / 36 = 7 / 3! Pernyataan (2) ternyata hanya memuat informasi rasio yang sama persis dengan Pernyataan (1) tanpa skala jumlah absolut. Pasangan (U, K) bisa (700, 300) dengan selisih 400 maupun (1.400, 600) dengan selisih 800. Jadi kedua pernyataan bersama-sama pun tidak cukup (Opsi E).",
    options: [
      {
        label: "A",
        content: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan ATAU pernyataan (2) SAJA cukup.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
        scoreWeight: 5,
      },
    ],
  },

  // ================= 6. TABEL & PERNYATAAN / OPTIMASI DATA (5 SOAL) =================
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Tabel & Pernyataan • Level: HOTS Ekstrem",
    content:
      "[TABEL-S3-03] Perhatikan tabel realisasi anggaran pemeliharaan infrastruktur digital lima balai besar (dalam miliar rupiah) selama tiga tahun berturut-turut (2024 hingga 2026) berikut, lalu evaluasi keempat pernyataan ini:\n(1) Pertumbuhan persentase kumulatif tertinggi dari tahun 2024 ke tahun 2026 dicapai oleh Balai C.\n(2) Penambahan nominal terbesar dari tahun 2024 ke tahun 2026 terjadi pada Balai A.\n(3) Persentase pertumbuhan total gabungan kelima balai dari tahun 2024 ke tahun 2026 sama persis dengan pertumbuhan kumulatif Balai B dan Balai E.\n(4) Pangsa Balai D terhadap total anggaran gabungan menyusut lebih dari 3 poin persentase dari tahun 2024 ke tahun 2026.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Hitung perubahan kumulatif 2024 -> 2026 untuk tiap balai:\n- Balai A: 80 -> 120 (+Rp40M, +50,0%)\n- Balai B: 120 -> 162 (+Rp42M, +35,0%)\n- Balai C: 50 -> 78 (+Rp28M, +56,0%)\n- Balai D: 150 -> 180 (+Rp30M, +20,0%)\n- Balai E: 100 -> 135 (+Rp35M, +35,0%)\nTotal gabungan: 2024 = 500M; 2025 = 575M; 2026 = 675M -> kenaikan gabungan 2024->2026 = +175 / 500 = +35,0%.\nEvaluasi:\n(1) BENAR: Balai C mencatat pertumbuhan tertinggi (+56,0%).\n(2) SALAH: Penambahan nominal terbesar adalah Balai B (+Rp42M), bukan Balai A (+Rp40M).\n(3) BENAR: Pertumbuhan total gabungan (+35,0%) sama persis dengan Balai B (+35,0%) dan Balai E (+35,0%).\n(4) BENAR: Pangsa Balai D tahun 2024 = 150 / 500 = 30,00%, sedangkan tahun 2026 = 180 / 675 = 26,67%, menyusut 3,33 poin persentase (> 3 poin persentase).\nJadi pernyataan yang benar adalah (1), (3), dan (4) (Opsi D).",
    options: [
      { label: "A", content: "(1) dan (3)", scoreWeight: 0 },
      { label: "B", content: "(1), (2), dan (3)", scoreWeight: 0 },
      { label: "C", content: "(2), (3), dan (4)", scoreWeight: 0 },
      { label: "D", content: "(1), (3), dan (4)", scoreWeight: 5 },
      { label: "E", content: "Semua pernyataan benar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Tabel & Optimasi • Level: HOTS Ekstrem",
    content:
      "[TABEL-S3-04] Dinas Kesehatan Provinsi akan memilih TEPAT 3 paket inovasi layanan primer dari lima kandidat pada tabel (P1 hingga P5) dengan 4 kendala ketat: (a) Total biaya <= Rp180 juta, (b) Total durasi implementasi <= 24 hari kerja, (c) Paket P1 dan P2 tidak boleh dipilih bersamaan, dan (d) Wajib memuat minimal 1 paket kategori Telemedis (P4 atau P5).\n\nKombinasi 3 paket valid dengan TOTAL SKOR MANFAAT TERTINGGI adalah...",
    explanation:
      "Uji setiap kombinasi 3 paket berpotensi tinggi terhadap keempat kendala:\n- {P1, P2, P4}: manfaat 242, GUGUR karena melanggar aturan (c) (P1 & P2 eksklusif) serta melebihi biaya dan durasi.\n- {P2, P3, P4}: manfaat = 79 + 74 + 78 = 231 dan durasi = 8 + 8 + 8 = 24 hari (sah), NAMUN biaya = 60 + 65 + 65 = Rp190 juta (> Rp180 juta, GUGUR).\n- {P1, P4, P5}: manfaat = 85 + 78 + 67 = 230 dan biaya = 65 + 65 + 50 = Rp180 juta (sah), NAMUN durasi = 10 + 8 + 7 = 25 hari (> 24 hari, GUGUR).\n- {P1, P3, P5}: manfaat = 85 + 74 + 67 = 226 dan biaya = Rp180 juta, NAMUN durasi = 10 + 8 + 7 = 25 hari (> 24 hari, GUGUR).\n- {P2, P4, P5}: biaya = 60 + 65 + 50 = Rp175 juta (<= 180, SAH), durasi = 8 + 8 + 7 = 23 hari (<= 24, SAH), memuat Telemedis P4 dan P5 (SAH), tanpa P1 & P2 bersama (SAH) -> total manfaat = 79 + 78 + 67 = 224 (TERTINGGI dan SAH!), mengungguli {P2, P3, P5} (220) dan {P3, P4, P5} (219).\nJadi kombinasi terbaik adalah P2, P4, dan P5 (Opsi C).",
    options: [
      { label: "A", content: "P1, P4, dan P5", scoreWeight: 0 },
      { label: "B", content: "P2, P3, dan P4", scoreWeight: 0 },
      { label: "C", content: "P2, P4, dan P5", scoreWeight: 5 },
      { label: "D", content: "P2, P3, dan P5", scoreWeight: 0 },
      { label: "E", content: "P1, P3, dan P5", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Tabel Integrasi Nilai • Level: HOTS Ekstrem",
    content:
      "[TABEL-S3-05] Mengacu pada formula integrasi Nilai Akhir CPNS = (SKD / 550) x 40 + (SKB / 100) x 60 sesuai KepmenPANRB No. 674 Tahun 2026, perhatikan tabel nilai empat pelamar berikut lalu evaluasi keempat pernyataan:\n(1) Pelamar dengan skor SKD paling rendah justru meraih nilai akhir integrasi tertinggi.\n(2) Selisih nilai akhir antara peringkat pertama dan peringkat kedua tepat sebesar 0,2 poin.\n(3) Agar nilai akhir Candra melampaui nilai akhir Dini, Candra memerlukan tambahan minimal 2 poin pada skor SKB (jika skor SKB berupa bilangan bulat).\n(4) Rata-rata nilai akhir keempat pelamar berada di bawah 80,0 poin.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Hitung Nilai Akhir = (SKD/550) x 40 + 0,6 x SKB:\n- Dini: (407/550) x 40 + 0,6(85) = (0,74 x 40) + 51,0 = 29,6 + 51,0 = 80,6 (peringkat 1).\n- Bela: (429/550) x 40 + 0,6(82) = (0,78 x 40) + 49,2 = 31,2 + 49,2 = 80,4 (peringkat 2).\n- Candra: (506/550) x 40 + 0,6(72) = (0,92 x 40) + 43,2 = 36,8 + 43,2 = 80,0 (peringkat 3).\n- Arga: (462/550) x 40 + 0,6(76) = (0,84 x 40) + 45,6 = 33,6 + 45,6 = 79,2 (peringkat 4).\nEvaluasi:\n(1) BENAR: Dini berskor SKD terendah (407) namun nilai akhirnya tertinggi (80,6).\n(2) BENAR: Selisih peringkat 1 (Dini 80,6) dan peringkat 2 (Bela 80,4) = 0,2 poin.\n(3) BENAR: Candra tertinggal 0,6 poin dari Dini; tambahan +1 poin SKB hanya menambah 0,6 poin sehingga menyamai 80,6 (seri), maka untuk melampaui Dini dibutuhkan minimal +2 poin SKB (menjadi 81,2).\n(4) SALAH: Rata-rata = (80,6 + 80,4 + 80,0 + 79,2) / 4 = 320,2 / 4 = 80,05 poin (di atas 80,0).\nJadi yang benar adalah (1), (2), dan (3) (Opsi B).",
    options: [
      { label: "A", content: "(1) dan (2)", scoreWeight: 0 },
      { label: "B", content: "(1), (2), dan (3)", scoreWeight: 5 },
      { label: "C", content: "(1), (2), dan (4)", scoreWeight: 0 },
      { label: "D", content: "(2), (3), dan (4)", scoreWeight: 0 },
      { label: "E", content: "Semua pernyataan benar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Grafik Batang & Rasio • Level: HOTS Ekstrem",
    content:
      "[TABEL-S3-06] Grafik batang menyajikan perbandingan jumlah pelamar (dalam satuan ribuan orang) dan kuota formasi (dalam satuan ratusan kursi) pada empat instansi pusat tahun 2026. Evaluasi keempat pernyataan berikut:\n(1) Meskipun Instansi Y mencatat jumlah pelamar terbanyak, rasio keketatan pelamar terhadap kuotanya justru paling longgar di antara keempat instansi.\n(2) Rasio keketatan gabungan seluruh empat instansi (total pelamar dibagi total kuota) tepat sama dengan rasio keketatan Instansi W dan Instansi Z.\n(3) Jika 20% pelamar Instansi X gagal administrasi (TMS), maka Instansi X tidak lagi menjadi instansi dengan rasio keketatan tertinggi.\n(4) Kuota formasi Instansi Y mencakup tepat 40% dari total kuota gabungan keempat instansi.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Konversi satuan grafik (Pelamar dalam ribuan, Kuota dalam ratusan):\n- Instansi W: 45.000 / 900 = 50 : 1\n- Instansi X: 36.000 / 600 = 60 : 1 (paling ketat)\n- Instansi Y: 54.000 / 1.200 = 45 : 1 (paling longgar meski pelamar terbanyak)\n- Instansi Z: 25.000 / 500 = 50 : 1\nTotal pelamar = 160.000 orang; total kuota = 3.200 kursi.\nEvaluasi:\n(1) BENAR: Instansi Y memiliki pelamar terbanyak (54.000) namun rasio terendah (45 : 1).\n(2) BENAR: Rasio gabungan = 160.000 / 3.200 = 50 : 1, tepat sama dengan Instansi W (50 : 1) dan Instansi Z (50 : 1).\n(3) BENAR: Jika 20% pelamar X gugur TMS, sisa = 80% x 36.000 = 28.800 -> rasio baru = 28.800 / 600 = 48 : 1, menjadi lebih longgar daripada W dan Z (50 : 1).\n(4) SALAH: Pangsa kuota Instansi Y = 1.200 / 3.200 = 3/8 = 37,5% (bukan 40%).\nJadi pernyataan yang benar adalah (1), (2), dan (3) (Opsi E).",
    options: [
      { label: "A", content: "(1) dan (2)", scoreWeight: 0 },
      { label: "B", content: "(1) dan (3)", scoreWeight: 0 },
      { label: "C", content: "(1), (2), dan (4)", scoreWeight: 0 },
      { label: "D", content: "(2), (3), dan (4)", scoreWeight: 0 },
      { label: "E", content: "(1), (2), dan (3)", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Tabel Optimasi Biaya • Level: HOTS Ekstrem",
    content:
      "[TABEL-S3-07] Unit pusat data kementerian harus menyediakan kapasitas pemrosesan jaringan minimal 64 Gbps menggunakan maksimal 3 paket vendor berbeda (masing-masing hanya tersedia 1 paket). Aturan kontrak menetapkan Vendor S1 dan Vendor S2 TIDAK boleh dikontrak bersamaan karena konflik protokol enkripsi, serta setiap vendor terpilih dikenakan biaya lisensi dan integrasi tetap Rp3 juta/vendor.\n\nKombinasi vendor valid dengan TOTAL BIAYA PALING RENDAH adalah...",
    explanation:
      "Periksa setiap kombinasi berkapasitas >= 64 Gbps (maksimal 3 vendor) dengan memperhitungkan biaya lisensi dan integrasi tetap Rp3 juta x jumlah vendor:\n- {S1, S2}: 38 + 34 = 72 Gbps, total = 34 + 21 + 2(3) = Rp61 jt, NAMUN GUGUR karena S1 dan S2 dilarang bersamaan.\n- {S1, S3}: 38 + 26 = 64 Gbps (>= 64, SAH!), total = 34 + 22 + 2(3) = 56 + 6 = Rp62 juta (PALING MURAH dan SAH!).\n- {S2, S4, S5}: 34 + 22 + 18 = 74 Gbps, biaya paket hanya Rp54 jt, tetapi tambahan 3 vendor (+Rp9 jt) membuat total = 54 + 9 = Rp63 juta (lebih mahal Rp1 jt dari {S1, S3}!).\n- {S3, S4, S5}: 26 + 22 + 18 = 66 Gbps, biaya paket Rp55 jt (tampak lebih murah dari Rp56 jt bila lupa biaya integrasi), namun dengan +Rp9 jt totalnya menjadi Rp64 juta!\n- {S2, S3, S5}: 78 Gbps, total = 21 + 22 + 15 + 9 = Rp67 juta.\nJadi kombinasi valid termurah adalah Vendor S1 dan Vendor S3 sebesar Rp62 juta (Opsi A).",
    options: [
      { label: "A", content: "Vendor S1 dan Vendor S3", scoreWeight: 5 },
      { label: "B", content: "Vendor S1 dan Vendor S2", scoreWeight: 0 },
      { label: "C", content: "Vendor S2, Vendor S4, dan Vendor S5", scoreWeight: 0 },
      { label: "D", content: "Vendor S3, Vendor S4, dan Vendor S5", scoreWeight: 0 },
      { label: "E", content: "Vendor S2, Vendor S3, dan Vendor S5", scoreWeight: 0 },
    ],
  },

  // ================= 7. SOAL CERITA KUANTITATIF HOTS (3 SOAL) =================
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Perbandingan Kuantitatif • Level: HOTS Ekstrem",
    content:
      "Diketahui bilangan real x memenuhi pertidaksamaan -1 < x < 0. Perhatikan dua kuantitas P dan Q berikut:\n- Kuantitas P = x^2 - x^3\n- Kuantitas Q = x^4 - x\n\nManakah hubungan yang PASTI BENAR antara kuantitas P dan Q berdasarkan informasi tersebut?",
    explanation:
      "Karena -1 < x < 0, misalkan x = -t dengan 0 < t < 1 (t bilangan real positif kurang dari 1). Substitusikan ke P dan Q:\n- P = (-t)^2 - (-t)^3 = t^2 + t^3.\n- Q = (-t)^4 - (-t) = t^4 + t.\nHitung selisih Q - P:\nQ - P = (t^4 + t) - (t^2 + t^3) = t(t^3 - t^2 - t + 1) = t(t^2(t - 1) - (t - 1)) = t(t - 1)(t^2 - 1) = t(t - 1)^2(t + 1).\nUntuk setiap t pada selang (0, 1), berlaku t > 0, (t - 1)^2 > 0, dan (t + 1) > 0, sehingga Q - P selalu bernilai positif ketat (Q - P > 0). Dengan demikian Q > P pasti berlaku untuk seluruh nilai x pada -1 < x < 0 (Opsi B).",
    options: [
      { label: "A", content: "P > Q", scoreWeight: 0 },
      { label: "B", content: "Q > P", scoreWeight: 5 },
      { label: "C", content: "P = Q", scoreWeight: 0 },
      { label: "D", content: "P = 2Q", scoreWeight: 0 },
      {
        label: "E",
        content: "Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari pilihan di atas",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Laju Kerja Bertahap • Level: HOTS Ekstrem",
    content:
      "Tangki air cadangan gedung arsip nasional dilengkapi dua pompa pengisi (Pompa A dan Pompa B) serta satu katup kuras (Katup C). Dari keadaan kosong, Pompa A seorang diri mampu mengisi penuh tangki dalam 12 jam dan Pompa B seorang diri dalam 15 jam, sedangkan dari keadaan penuh Katup C mampu mengosongkan tangki dalam 20 jam. Pada suatu hari saat tangki kosong total, Pompa A dan Pompa B dinyalakan bersama-sama mulai pukul 06.00 WIB dengan Katup C tertutup. Tepat pukul 09.00 WIB, Katup C terbuka secara tidak sengaja sehingga ketiganya aktif bersamaan selama 2 jam. Pada pukul 11.00 WIB, petugas menutup kembali Katup C, tetapi pada saat yang sama Pompa A harus dimatikan untuk pendinginan mesin sehingga hanya Pompa B yang meneruskan pengisian hingga tangki tepat penuh 100%.\n\nPada pukul berapakah tangki air cadangan tersebut tepat terisi penuh?",
    explanation:
      "Gunakan KPK(12, 15, 20) = 60 unit sebagai kapasitas penuh tangki agar perhitungan cepat dan eksak:\n- Laju Pompa A = +60/12 = +5 unit/jam.\n- Laju Pompa B = +60/15 = +4 unit/jam.\n- Laju Katup C = -60/20 = -3 unit/jam.\nHitung volume air tiap tahap:\n1. Pukul 06.00 sampai 09.00 (3 jam, A + B): 3 x (5 + 4) = 27 unit.\n2. Pukul 09.00 sampai 11.00 (2 jam, A + B - C): 2 x (5 + 4 - 3) = 2 x 6 = 12 unit.\nTotal air pada pukul 11.00 WIB = 27 + 12 = 39 unit, sehingga sisa kapasitas = 60 - 39 = 21 unit.\n3. Sejak pukul 11.00 WIB hanya Pompa B (+4 unit/jam) yang beroperasi -> waktu tambahan = 21 / 4 = 5,25 jam = 5 jam 15 menit.\nWaktu penuh = 11.00 + 5 jam 15 menit = 16.15 WIB (Opsi D).",
    options: [
      { label: "A", content: "15.15 WIB", scoreWeight: 0 },
      { label: "B", content: "15.45 WIB", scoreWeight: 0 },
      { label: "C", content: "16.00 WIB", scoreWeight: 0 },
      { label: "D", content: "16.15 WIB", scoreWeight: 5 },
      { label: "E", content: "16.30 WIB", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Peluang Bersyarat & Kombinatorika • Level: HOTS Ekstrem",
    content:
      "Sebuah instansi akan membentuk panel penguji wawancara SKB beranggotakan 4 orang yang dipilih secara acak dari 9 asesor, terdiri atas 5 asesor senior dan 4 asesor junior. Jika diketahui bahwa panel yang terbentuk tersebut memuat minimal 2 asesor senior, berapakah peluang bahwa panel tersebut memuat tepat 1 asesor junior?",
    explanation:
      "Hitung ruang sampel bersyarat A (panel berisi 4 orang dengan minimal 2 asesor senior):\n- Kasus 2 Senior, 2 Junior: C(5, 2) x C(4, 2) = 10 x 6 = 60 cara.\n- Kasus 3 Senior, 1 Junior: C(5, 3) x C(4, 1) = 10 x 4 = 40 cara.\n- Kasus 4 Senior, 0 Junior: C(5, 4) x C(4, 0) = 5 x 1 = 5 cara.\nTotal ruang sampel bersyarat n(A) = 60 + 40 + 5 = 105 cara.\nKejadian B irisan A (memuat minimal 2 senior DAN tepat 1 junior) adalah tepat kasus 3 Senior, 1 Junior -> n(B irisan A) = 40 cara.\nMaka peluang bersyarat P(B | A) = 40 / 105 = 8 / 21 (Opsi C). Jebakan umum adalah membagi 40 dengan total tak bersyarat C(9, 4) = 126 yang menghasilkan 20/63.",
    options: [
      { label: "A", content: "20/63", scoreWeight: 0 },
      { label: "B", content: "1/3", scoreWeight: 0 },
      { label: "C", content: "8/21", scoreWeight: 5 },
      { label: "D", content: "10/21", scoreWeight: 0 },
      { label: "E", content: "4/7", scoreWeight: 0 },
    ],
  },

  // ================= 8. PENALARAN FIGURAL & MATRIKS (5 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Figural Analogi • Level: HOTS Ekstrem",
    content:
      "[FIGURAL-S3-01] Amati perubahan serentak tiga sifat bangun bersarang (penambahan sisi poligon luar, pertukaran warna luar-dalam, dan perputaran panah) dari Gambar 1 menjadi Gambar 2. Bila pola yang identik diberlakukan pada Gambar 3, figur yang tepat menggantikan tanda tanya (?) adalah...",
    explanation:
      "Identifikasi tiga aturan perubahan simultan dari Gambar 1 ke Gambar 2:\n1. Jumlah sisi bangun luar bertambah +2 sisi: Segitiga (3 sisi) -> Segilima (5 sisi).\n2. Warna bangun luar dan panah dalam saling dibalik: luar Hitam & dalam Putih -> luar Putih & dalam Hitam.\n3. Panah dalam berotasi -90 derajat berlawanan arah jarum jam (CCW): Kanan-Atas (45 derajat) -> Kiri-Atas (315 derajat).\nTerapkan ketiga aturan pada Gambar 3 (Persegi 4 sisi Putih luar, Panah Hitam ke Bawah 180 derajat): bangun luar menjadi Segienam (4 + 2 = 6 sisi) Hitam, sedangkan panah dalam menjadi Putih dan berotasi 180 - 90 = 90 derajat (ke Kanan). Hasilnya adalah Segienam Hitam luar, Panah Putih ke Kanan (Opsi D).",
    options: [
      { label: "A", content: "Segienam Putih luar, Panah Hitam ke Kanan", scoreWeight: 0 },
      { label: "B", content: "Segienam Hitam luar, Panah Putih ke Kiri", scoreWeight: 0 },
      { label: "C", content: "Segilima Hitam luar, Panah Putih ke Kanan", scoreWeight: 0 },
      { label: "D", content: "Segienam Hitam luar, Panah Putih ke Kanan", scoreWeight: 5 },
      { label: "E", content: "Segidelapan Hitam luar, Panah Putih ke Kanan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Figural Serial • Level: HOTS Ekstrem",
    content:
      "[FIGURAL-S3-02] Perhatikan deret 4 kotak berlintasan 8 titik tepi (4 sudut dan 4 titik tengah sisi) yang memuat Persegi Hitam dan Bintang Merah bergerak dengan arah berlawanan dan kecepatan tetap berbeda. Tentukan posisi tepat kedua elemen pada kotak kelima (?)...",
    explanation:
      "Urutkan 8 titik tepi kotak searah jarum jam: Kiri-Atas (TL) -> Tengah-Atas (TC) -> Kanan-Atas (TR) -> Kanan-Tengah (RC) -> Kanan-Bawah (BR) -> Tengah-Bawah (BC) -> Kiri-Bawah (BL) -> Kiri-Tengah (LC).\n- Persegi Hitam bergerak +1 titik searah jarum jam (CW) setiap kotak: TL -> TC -> TR -> RC -> pada kotak ke-5 tiba di Kanan-Bawah (BR).\n- Bintang Merah bergerak +2 titik berlawanan arah jarum jam (CCW) setiap kotak: TR -> TL -> BL -> BR -> pada kotak ke-5 kembali ke Kanan-Atas (TR).\nJadi pada kotak ke-5, Persegi Hitam berada di Kanan-Bawah dan Bintang Merah di Kanan-Atas (Opsi A).",
    options: [
      { label: "A", content: "Persegi Kanan-Bawah, Bintang Kanan-Atas", scoreWeight: 5 },
      { label: "B", content: "Persegi Kanan-Bawah, Bintang Kiri-Atas", scoreWeight: 0 },
      { label: "C", content: "Persegi Kanan-Bawah, Bintang Kiri-Bawah", scoreWeight: 0 },
      { label: "D", content: "Persegi Tengah-Bawah, Bintang Kanan-Atas", scoreWeight: 0 },
      { label: "E", content: "Persegi Kanan-Atas, Bintang Kanan-Bawah", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Matriks • Level: HOTS Ekstrem",
    content:
      "[FIGURAL-S3-03] Cermati kisi figural 3x3 tiga lapis yang memadukan distribusi Latin square bangun luar, sebaran warna panah bagian dalam, dan pergeseran sudut bertahap antarkolom maupun antarbaris. Figur pengisi kotak kanan-bawah (?) yang konsisten dengan seluruh aturan tersebut adalah...",
    explanation:
      "Tiga aturan bekerja secara serempak pada matriks 3x3:\n1. Bentuk bangun luar memenuhi Latin square {Segilima, Lingkaran, Persegi}: baris ke-3 sudah memiliki Persegi dan Segilima, sehingga bangun luar (?) wajib LINGKARAN.\n2. Warna panah dalam memenuhi Latin square {Merah, Hitam, Putih}: baris ke-3 sudah memiliki Hitam dan Putih (dan kolom ke-3 sudah memiliki Putih dan Hitam), sehingga panah (?) wajib berwarna MERAH.\n3. Sudut panah bertambah +90 derajat searah jarum jam ke kanan tiap kolom dan +45 derajat searah jarum jam ke bawah tiap baris: baris ke-3 bergerak dari 135 derajat (kolom 1) -> 225 derajat (kolom 2) -> 315 derajat (Kiri-Atas) pada kolom 3 (konsisten dengan kolom 3 dari atas ke bawah: 225 -> 270 -> 315 derajat).\nJadi pengisi (?) adalah Lingkaran Luar, Panah Merah ke Kiri-Atas (Opsi E).",
    options: [
      { label: "A", content: "Lingkaran Luar, Panah Hitam ke Kiri-Atas", scoreWeight: 0 },
      { label: "B", content: "Lingkaran Luar, Panah Merah ke Kanan-Atas", scoreWeight: 0 },
      { label: "C", content: "Segilima Luar, Panah Merah ke Kiri-Atas", scoreWeight: 0 },
      { label: "D", content: "Lingkaran Luar, Panah Putih ke Kiri-Atas", scoreWeight: 0 },
      { label: "E", content: "Lingkaran Luar, Panah Merah ke Kiri-Atas", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Matriks Logika Garis • Level: HOTS Ekstrem",
    content:
      "[FIGURAL-S3-04] Cermati kisi 3x3 kombinasi ruas garis berikut. Ruas garis di Kolom 3 diperoleh dari aturan interaksi logis antara ruas garis Kolom 1 dan Kolom 2 yang berlaku seragam pada ketiga baris. Susunan ruas garis untuk mengisi kotak tanda tanya (?) adalah...",
    explanation:
      "Aturan operasi tiap baris adalah logika XOR segmen garis (segmen tetap tampil di Kolom 3 HANYA JIKA muncul tepat pada salah satu dari Kolom 1 atau Kolom 2; segmen yang muncul di keduanya saling menghapus):\n- Baris 1: {/, |} XOR {\\, |} = {/, \\} (garis tegak '|' saling menghapus).\n- Baris 2: {/, \\, -} XOR {/, |} = {\\, -, |} (diagonal '/' saling menghapus).\n- Baris 3: {/, -, |} XOR {/, \\, -} = diagonal '/' dan garis datar '-' saling menghapus, sehingga tersisa diagonal miring kiri (\\) dan garis tegak (|) (Opsi B).",
    options: [
      { label: "A", content: "Diagonal Miring Kanan (/) dan Garis Tegak (|)", scoreWeight: 0 },
      { label: "B", content: "Diagonal Miring Kiri (\\) dan Garis Tegak (|)", scoreWeight: 5 },
      { label: "C", content: "Diagonal Silang (/ dan \\) dan Garis Datar (-)", scoreWeight: 0 },
      { label: "D", content: "Diagonal Miring Kiri (\\) dan Garis Datar (-)", scoreWeight: 0 },
      { label: "E", content: "Garis Tegak (|) dan Garis Datar (-)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Matriks Biner • Level: HOTS Ekstrem",
    content:
      "[FIGURAL-S3-05] Cermati kisi 3x3 pita empat petak hitam-putih berikut. Warna setiap petak pada Kolom 3 ditentukan lewat operasi logika biner terhadap posisi sepadan di Kolom 1 dan Kolom 2. Pita empat petak yang tepat mengisi kotak tanda tanya (?) adalah...",
    explanation:
      "Uji operasi per posisi dari Baris 1 dan Baris 2: Hitam + Hitam = Putih; Putih + Putih = Putih; warna berbeda (Hitam + Putih atau Putih + Hitam) = Hitam. Aturan ini merupakan logika XOR warna (beda -> Hitam, sama -> Putih).\nTerapkan pada Baris 3 (Kolom 1 = Hitam-Putih-Hitam-Hitam, Kolom 2 = Putih-Putih-Hitam-Putih):\n- Petak 1: Hitam vs Putih (beda) -> Hitam.\n- Petak 2: Putih vs Putih (sama) -> Putih.\n- Petak 3: Hitam vs Hitam (sama) -> Putih.\n- Petak 4: Hitam vs Putih (beda) -> Hitam.\nHasilnya adalah Strip Hitam-Putih-Putih-Hitam (Opsi A).",
    options: [
      { label: "A", content: "Strip Hitam-Putih-Putih-Hitam", scoreWeight: 5 },
      { label: "B", content: "Strip Putih-Hitam-Hitam-Putih", scoreWeight: 0 },
      { label: "C", content: "Strip Hitam-Putih-Hitam-Putih", scoreWeight: 0 },
      { label: "D", content: "Strip Putih-Putih-Hitam-Hitam", scoreWeight: 0 },
      { label: "E", content: "Strip Hitam-Hitam-Putih-Putih", scoreWeight: 0 },
    ],
  },
];
