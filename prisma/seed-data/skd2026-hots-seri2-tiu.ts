import type { QuestionSeed } from "./skd-questions";

export const SKD2026_HOTS_SERI2_TIU: QuestionSeed[] = [
  // ================= 1. PENALARAN LOGIS / SILOGISME (5 SOAL) =================
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Silogisme • Level: HOTS Ekstrem",
    content:
      "Cermati dua ketentuan pemberian penghargaan fiskal daerah berikut:\n(1) Suatu pemerintah kabupaten berhak memperoleh Dana Insentif Fiskal (DIF) hanya jika opini BPK atas laporan keuangannya berstatus Wajar Tanpa Pengecualian (WTP) dan realisasi serapan anggarannya melampaui 90%.\n(2) Jika opini BPK berstatus WTP, maka seluruh temuan selisih kas daerah tahun sebelumnya telah ditindaklanjuti atau kerugiannya telah dikembalikan seluruhnya ke kas negara.\n\nDiketahui pada tahun anggaran berjalan, Pemerintah Kabupaten M mencatat realisasi serapan anggaran sebesar 94%, tetapi sebagian temuan selisih kas daerah tahun sebelumnya belum ditindaklanjuti dan pengembalian ke kas negara belum dilaksanakan. Simpulan yang PASTI BENAR adalah...",
    explanation:
      "Misalkan D = berhak DIF, W = opini WTP, S = serapan > 90%, T = temuan kas ditindaklanjuti, K = dikembalikan ke kas negara. Ketentuan (1): D -> (W dan S). Ketentuan (2): W -> (T atau K). Fakta: S benar, namun ~T dan ~K benar. Dengan hukum De Morgan, ~T dan ~K bernilai ekuivalen dengan ~(T atau K). Melalui modus tollens pada Ketentuan (2), disimpulkan ~W (opini bukan WTP). Karena ~W benar, syarat perlu (W dan S) pada Ketentuan (1) tidak terpenuhi, sehingga melalui modus tollens diperoleh ~D: Kabupaten M tidak berhak menerima DIF (Opsi C).",
    options: [
      {
        label: "A",
        content: "Pemerintah Kabupaten M tetap berhak menerima DIF secara bersyarat karena serapan anggarannya mencapai 94%.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Opini BPK Pemerintah Kabupaten M masih mungkin berstatus WTP sepanjang temuan selisih kas tersebut dijadwalkan ulang.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Pemerintah Kabupaten M tidak berhak memperoleh Dana Insentif Fiskal meskipun serapan anggarannya telah melampaui 90%.",
        scoreWeight: 5,
      },
      {
        label: "D",
        content: "Kegagalan Pemerintah Kabupaten M memperoleh DIF semata-mata disebabkan oleh persentase serapan anggaran yang belum optimal.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Belum dapat disimpulkan apakah Pemerintah Kabupaten M berhak memperoleh DIF sebelum pemeriksaan lanjutan dilakukan.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Silogisme • Level: HOTS Ekstrem",
    content:
      "Perhatikan ketiga premis kepegawaian berikut:\nPremis 1: Semua peneliti ahli utama di badan riset nasional wajib mempublikasikan artikel pada jurnal ilmiah terindeks global.\nPremis 2: Sebagian pejabat fungsional yang memperoleh dana hibah kolaborasi internasional adalah peneliti ahli utama di badan riset nasional.\nPremis 3: Tidak ada pegawai yang mempublikasikan artikel pada jurnal ilmiah terindeks global yang bebas dari uji kemiripan naskah dan peninjauan mitra bestari.\n\nSimpulan logis yang PASTI BENAR dari ketiga premis tersebut adalah...",
    explanation:
      "Premis 2 menyatakan adanya irisan eksistensial: ada pejabat fungsional penerima hibah kolaborasi (H) yang juga peneliti ahli utama (U). Berdasarkan Premis 1 (Semua U -> J) dan Premis 3 (Semua J -> M dan P, sebab tidak ada J yang bebas dari M dan P), individu pada irisan tersebut otomatis mengikuti publikasi jurnal terindeks global (J) dan karenanya tidak bebas dari (alias wajib menjalani) uji kemiripan naskah serta peninjauan mitra bestari (Opsi B). Opsi A/E keliru memperluas 'sebagian' menjadi 'semua', sedangkan Opsi C/D membalik arah implikasi.",
    options: [
      {
        label: "A",
        content: "Semua pejabat fungsional penerima dana hibah kolaborasi internasional wajib menjalani uji kemiripan naskah.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Sebagian pejabat fungsional penerima dana hibah kolaborasi internasional wajib menjalani uji kemiripan naskah dan peninjauan mitra bestari.",
        scoreWeight: 5,
      },
      {
        label: "C",
        content: "Sebagian peneliti ahli utama tidak pernah memperoleh dana hibah kolaborasi internasional maupun peninjauan mitra bestari.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Semua pegawai yang menjalani uji kemiripan naskah pasti merupakan peneliti ahli utama di badan riset nasional.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Tidak ada penerima dana hibah kolaborasi internasional yang wajib mempublikasikan artikel tanpa menjadi peneliti ahli utama.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Silogisme • Level: HOTS Ekstrem",
    content:
      "Cermati aturan administrasi kepegawaian berikut:\n\"Jika seorang ASN mengambil cuti di luar tanggungan negara atau sedang menjalani hukuman disiplin tingkat sedang, maka ia tidak memperoleh tunjangan kinerja bulanan serta masa kerjanya tidak dihitung untuk kenaikan pangkat reguler.\"\n\nApabila diketahui seorang ASN bernama Rian pada bulan ini menerima pembayaran tunjangan kinerja bulanan, simpulan yang PASTI BENAR adalah...",
    explanation:
      "Misalkan C = cuti di luar tanggungan negara, H = menjalani hukuman disiplin sedang, T = memperoleh tukin, K = masa kerja dihitung untuk kenaikan pangkat reguler. Aturan berbentuk (C atau H) -> (~T dan ~K). Kontrapositifnya adalah (T atau K) -> (~C dan ~H). Karena Rian menerima tukin (T benar), maka (T atau K) bernilai benar, sehingga pasti berlaku (~C dan ~H): Rian tidak sedang mengambil cuti di luar tanggungan negara dan tidak sedang menjalani hukuman disiplin tingkat sedang (Opsi D). Perhatikan jebakan Opsi A dan E: menerima tukin T tidak menjamin K benar karena (T atau K) tidak berimplikasi pada K.",
    options: [
      {
        label: "A",
        content: "Rian tidak sedang mengambil cuti di luar tanggungan negara, namun masa kerjanya pasti dihitung untuk kenaikan pangkat reguler.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Rian sedang tidak menjalani hukuman disiplin tingkat sedang, meskipun kemungkinan ia sedang mengambil cuti di luar tanggungan negara.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Rian menerima tunjangan kinerja penuh hanya apabila masa kerjanya telah disahkan untuk kenaikan pangkat reguler.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Rian tidak sedang mengambil cuti di luar tanggungan negara dan tidak sedang menjalani hukuman disiplin tingkat sedang.",
        scoreWeight: 5,
      },
      {
        label: "E",
        content: "Seluruh pegawai yang masa kerjanya dihitung untuk kenaikan pangkat reguler tidak mengambil cuti maupun hukuman disiplin, sementara Rian pasti termasuk di dalamnya.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Silogisme • Level: HOTS Ekstrem",
    content:
      "Dalam pengoperasian sistem peringatan dini bendungan berlaku dua ketentuan baku:\n(1) Sirene evakuasi otomatis berbunyi jika elevasi waduk melewati batas kritis atau sensor getaran mendeteksi anomali, kecuali operator mengaktifkan mode uji coba terjadwal.\n(2) Jika operator mengaktifkan mode uji coba terjadwal, maka lampu suar kuning di menara pantau menyala dan buletin pemberitahuan dikirim ke posko desa.\n\nPada pukul 06.30 WIB, alat ukur mencatat elevasi waduk melewati batas kritis, namun sirene evakuasi otomatis tidak berbunyi. Berdasarkan ketentuan di atas, simpulan yang PASTI BENAR adalah...",
    explanation:
      "Ketentuan (1) berbunyi (~U dan (E atau G)) -> B. Fakta: E benar (sehingga (E atau G) pasti benar) dan B salah (~B). Dengan modus tollens terhadap Ketentuan (1), diperoleh ~(~U dan (E atau G)), yaitu U atau ~(E atau G). Karena (E atau G) sudah pasti benar, satu-satunya cara agar disjungsi tersebut benar adalah U bernilai benar (operator mengaktifkan mode uji coba terjadwal). Selanjutnya, dengan modus ponens pada Ketentuan (2) (U -> L dan K), disimpulkan lampu suar kuning di menara pantau menyala dan buletin pemberitahuan dikirim ke posko desa (Opsi A). Sensor getaran (G) tidak dapat dipastikan nilainya.",
    options: [
      {
        label: "A",
        content: "Lampu suar kuning di menara pantau menyala dan buletin pemberitahuan dikirim ke posko desa.",
        scoreWeight: 5,
      },
      {
        label: "B",
        content: "Sensor getaran dipastikan tidak mendeteksi anomali meskipun elevasi waduk melewati batas kritis.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Sirene evakuasi otomatis mengalami gangguan kelistrikan sehingga gagal membaca sinyal elevasi waduk.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Operator tidak mengaktifkan mode uji coba terjadwal karena elevasi waduk sudah melewati batas kritis.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Buletin pemberitahuan hanya dikirim ke posko desa apabila sensor getaran turut mendeteksi anomali.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Silogisme • Level: HOTS Ekstrem",
    content:
      "Perhatikan tiga proposisi perencanaan anggaran daerah berikut:\n(1) Jika pagu belanja modal daerah dipotong, maka pembangunan puskesmas pembantu ditunda atau pengadaan unit ambulans dikurangi.\n(2) Jika pembangunan puskesmas pembantu ditunda, maka target rasio fasilitas kesehatan tingkat pertama tidak tercapai.\n(3) Jika pengadaan unit ambulans dikurangi, maka waktu tanggap layanan gawat darurat melambat.\n\nPada laporan evaluasi akhir tahun, target rasio fasilitas kesehatan tingkat pertama berhasil tercapai dan waktu tanggap layanan gawat darurat tidak melambat. Kesimpulan yang PASTI BENAR adalah...",
    explanation:
      "Dari fakta 'target rasio tercapai' (R) dan proposisi (2) (D -> ~R), modus tollens menghasilkan ~D (pembangunan puskesmas pembantu tidak ditunda). Dari fakta 'waktu tanggap tidak melambat' (~W) dan proposisi (3) (A -> W), modus tollens menghasilkan ~A (pengadaan ambulans tidak dikurangi). Karena ~D dan ~A sama dengan ~(D atau A), modus tollens pada proposisi (1) (M -> (D atau A)) memaksa kesimpulan ~M: pagu belanja modal daerah tidak dipotong (Opsi E).",
    options: [
      {
        label: "A",
        content: "Pembangunan puskesmas pembantu sempat ditunda, tetapi dikejar kembali melalui penambahan jam kerja.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Pengadaan unit ambulans tetap dikurangi sebagian selama rasio fasilitas kesehatan masih tercapai.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Pagu belanja modal daerah dipotong tepat sebagian tanpa mengganggu pembangunan puskesmas pembantu.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Target rasio fasilitas kesehatan tercapai karena terjadi peningkatan anggaran operasional rutin.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Pagu belanja modal daerah tidak dipotong.",
        scoreWeight: 5,
      },
    ],
  },

  // ================= 2. PENALARAN INDUKTIF / LOGIKA DATA (5 SOAL) =================
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Induktif • Level: HOTS Ekstrem",
    content:
      "Dinas Koperasi dan UMKM menyurvei 400 pelaku usaha mikro yang masih aktif beroperasi tepat 2 tahun setelah mengikuti program 'Klinik Kemasan Digital' yang dahulu diikuti oleh 1.000 peserta awal. Hasil survei menunjukkan 86% responden mengalami kenaikan omzet rata-rata 42% dibanding sebelum pelatihan. Atas dasar itu, kepala dinas menyimpulkan bahwa program tersebut terbukti sangat efektif menaikkan omzet hampir seluruh peserta pelatihan.\n\nKelemahan logis paling mendasar yang melemahkan kesimpulan kausal kepala dinas tersebut adalah...",
    explanation:
      "Dari 1.000 peserta awal, sebanyak 600 peserta sudah tidak aktif beroperasi atau keluar dari populasi survei setelah 2 tahun, dan survei hanya mengambil sampel dari 400 peserta yang bertahan (survivorship bias / bias seleksi). Menggeneralisasikan kenaikan omzet pada penyintas ke 'hampir seluruh peserta' mengabaikan mayoritas peserta yang kemungkinan usahanya gugur atau gagal (Opsi B).",
    options: [
      {
        label: "A",
        content: "Responden survei belum dibedakan berdasarkan latar belakang pendidikan formal pemilik usaha mikro.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Sampel hanya mencakup 400 usaha yang masih bertahan (survivorship bias) dan mengabaikan 600 peserta awal yang tidak lagi aktif atau mungkin gulung tikar.",
        scoreWeight: 5,
      },
      {
        label: "C",
        content: "Angka 86% masih berpotensi naik hingga 95% apabila periode pemantauan diperpanjang menjadi 5 tahun penuh.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Survei tidak merinci merek perangkat lunak desain yang dipakai pelaku UMKM saat mengikuti Klinik Kemasan Digital.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Kenaikan omzet sebesar 42% tetap bernilai kecil jika dibandingkan omzet perusahaan ritel skala besar nasional.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Induktif • Level: HOTS Ekstrem",
    content:
      "Laporan evaluasi dua Balai Latihan Kerja (BLK) selama tahun 2025 menyajikan data kelulusan sertifikasi kompetensi sebagai berikut:\n- Pada jenjang Dasar, tingkat kelulusan BLK Utara sebesar 92% (dari 100 peserta), sedangkan BLK Selatan sebesar 88% (dari 500 peserta).\n- Pada jenjang Lanjutan, tingkat kelulusan BLK Utara sebesar 65% (dari 500 peserta), sedangkan BLK Selatan sebesar 60% (dari 100 peserta).\n\nNamun dalam rekapitulasi total gabungan kedua jenjang, BLK Utara mencatat angka kelulusan total 69,5%, kalah dari BLK Selatan yang mencapai 83,3%. Manakah penjelasan induktif PALING TEPAT atas fenomena tersebut?",
    explanation:
      "Meskipun BLK Utara unggul di kedua subkelompok (92% > 88% pada jenjang Dasar dan 65% > 60% pada jenjang Lanjutan), rerata agregatnya berbalik lebih rendah karena perbedaan bobot komposisi peserta (Paradoks Simpson): mayoritas peserta BLK Utara berada di jenjang Lanjutan yang memang memiliki tingkat kelulusan lebih rendah (500 dari 600 peserta), sedangkan mayoritas peserta BLK Selatan berada di jenjang Dasar yang tingkat kelulusannya tinggi (Opsi D).",
    options: [
      {
        label: "A",
        content: "Terjadi kesalahan penjumlahan angka kelulusan karena mustahil persentase gabungan suatu balai lebih rendah bila menang di setiap kategori.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "BLK Selatan terbukti memiliki instruktur dan fasilitas bengkel kerja yang secara keseluruhan lebih unggul di semua tingkatan.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Standar kelulusan uji kompetensi nasional harus diturunkan agar peserta jenjang Lanjutan BLK Utara juga mencapai 90%.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Terjadi Paradoks Simpson akibat perbedaan bobot komposisi peserta: BLK Utara didominasi peserta jenjang Lanjutan yang lebih sulit, sehingga skor totalnya tertarik turun meski lebih unggul di setiap jenjang.",
        scoreWeight: 5,
      },
      {
        label: "E",
        content: "Data peserta jenjang Dasar dan Lanjutan seharusnya dikeluarkan dari laporan karena jumlah total peserta di kedua BLK tidak identik.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Induktif • Level: HOTS Ekstrem",
    content:
      "Sebuah kementerian memasang kanal pelaporan pelanggaran disiplin dan pungutan liar berbasis aplikasi anonim di 20 kantor perwakilan daerah. Enam bulan setelah diluncurkan, kantor-kantor dengan tingkat adopsi aplikasi tertinggi justru mencatat jumlah laporan kasus pelanggaran 3 kali lipat lebih banyak daripada kantor yang masih memakai kotak saran fisik. Seorang pengamat menyimpulkan bahwa penerapan aplikasi anonim memicu meningkatnya perilaku pelanggaran disiplin pegawai.\n\nPernyataan manakah yang PALING MELEMAHKAN simpulan pengamat tersebut?",
    explanation:
      "Korelasi antara aplikasi pelaporan digital dan jumlah laporan kasus mencerminkan peningkatan kapasitas deteksi serta rasa aman pelapor (reporting rate), bukan peningkatan jumlah pelanggaran nyata. Aplikasi anonim mengungkap pelanggaran laten yang sebelumnya tidak terlaporkan lewat kotak saran fisik berisiko tinggi (Opsi C).",
    options: [
      {
        label: "A",
        content: "Biaya pengadaan peladen aplikasi pelaporan anonim relatif jauh lebih tinggi daripada harga kotak saran berbahan akrilik.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Sebagian pegawai baru di kantor perwakilan daerah belum memperoleh sosialisasi mengenai tata cara penggunaan kotak saran fisik.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Hasil audit investigasi independen sebelum aplikasi diluncurkan menunjukkan tingkat pelanggaran aktual sebenarnya merata di semua kantor, namun pelapor takut melapor lewat kotak saran fisik sehingga hanya aplikasi anonim yang berhasil mengungkap kasus tersembunyi.",
        scoreWeight: 5,
      },
      {
        label: "D",
        content: "Aplikasi pelaporan anonim dilengkapi fitur pengingat otomatis sehingga inspektorat dapat memantau status tindak lanjut laporan lebih cepat.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Jumlah laporan pelanggaran yang masuk ke dalam aplikasi anonim mulai menunjukkan tren penurunan pada bulan ketujuh.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Induktif • Level: HOTS Ekstrem",
    content:
      "Pada Triwulan I, sebuah lembaga memilih 10 kantor pelayanan dengan skor Indeks Pelayanan Publik terendah (rata-rata 61 poin, jauh di bawah rata-rata nasional 78 poin) untuk mengikuti lokakarya daring selama 2 jam tentang etika pelayanan. Pada Triwulan II, rata-rata skor ke-10 kantor tersebut naik menjadi 71 poin. Tim penyelenggara mengklaim bahwa lokakarya 2 jam itu terbukti sangat ampuh memperbaiki kinerja kantor berkinerja buruk secara kausal.\n\nTemuan empiris tambahan manakah yang PALING MERUNTUHKAN klaim efektivitas mutlak lokakarya tersebut?",
    explanation:
      "Ketika memilih unit dengan skor paling ekstrem rendah pada periode pertama lalu mengukur ulang tanpa kelompok kontrol, kenaikan skor pada periode kedua sangat mungkin disebabkan oleh regresi ke rata-rata (regression to the mean) dan fluktuasi acak. Bukti paling mematikan terhadap klaim kausal adalah jika 10 kantor berperingkat rendah serupa yang TIDAK mengikuti lokakarya ternyata juga mencatat kenaikan skor rata-rata ke 71 poin (atau 10 kantor tertinggi justru turun mendekati rata-rata) pada Triwulan II (Opsi A).",
    options: [
      {
        label: "A",
        content: "Sepuluh kantor lain dengan skor terendah pada Triwulan I yang dijadikan kelompok pembanding tanpa mengikuti lokakarya apa pun ternyata juga naik rata-rata ke 71 poin pada Triwulan II akibat regresi alami terhadap fluktuasi sementara.",
        scoreWeight: 5,
      },
      {
        label: "B",
        content: "Materi salindia lokakarya daring 2 jam tersebut disusun oleh akademisi senior dari universitas negeri ternama.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Dua dari sepuluh kantor peserta lokakarya baru saja mengganti kepala kantornya pada pertengahan Triwulan II.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Skor rata-rata ke-10 kantor tersebut setelah naik menjadi 71 poin masih berada di bawah standar rata-rata nasional sebesar 78 poin.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Penyelenggaraan lokakarya daring memakan biaya yang jauh lebih hemat dibandingkan pelatihan tatap muka di hotel.",
        scoreWeight: 0,
      },
    ],
  },
  {
    topicSlug: "tiu-penalaran-induktif",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Induktif • Level: HOTS Ekstrem",
    content:
      "Selama 6 bulan uji coba kebijakan kerja fleksibel dari mana saja (work from anywhere) selama 2 hari per minggu pada 12 unit analisis kebijakan, tercatat konsumsi listrik gedung kantor turun 24% dan ketepatan waktu penyelesaian telaahan staf naik 13% dibandingkan 6 bulan sebelumnya. Pimpinan berkesimpulan bahwa kebijakan kerja fleksibel 2 hari per minggu secara langsung meningkatkan efisiensi energi sekaligus produktivitas penyelesaian naskah.\n\nData tambahan manakah yang PALING MEMPERKUAT kesimpulan kausal pimpinan tersebut?",
    explanation:
      "Untuk menyingkirkan faktor musiman, tren makro, atau perubahan beban kerja (confounder), diperlukan pembanding (control group) berkarakteristik serupa pada periode yang sama. Jika 12 unit analisis lain dengan volume dokumen dan jam layanan identik yang tetap mewajibkan masuk kantor penuh 5 hari pada periode 6 bulan yang sama tidak menunjukkan penurunan listrik maupun kenaikan ketepatan waktu, kesimpulan kausal kebijakan hybrid menjadi jauh lebih kuat (Opsi E).",
    options: [
      {
        label: "A",
        content: "Mayoritas pegawai pada 12 unit uji coba menyatakan lebih menyukai sistem kerja fleksibel karena menghemat ongkos transportasi harian.",
        scoreWeight: 0,
      },
      {
        label: "B",
        content: "Tarif dasar listrik gedung pemerintahan tidak mengalami penyesuaian sepanjang tahun pelaksanaan uji coba.",
        scoreWeight: 0,
      },
      {
        label: "C",
        content: "Pada periode 6 bulan uji coba tersebut, volume dokumen kebijakan yang masuk ke seluruh kementerian sebenarnya sedang turun musiman sebesar 25%.",
        scoreWeight: 0,
      },
      {
        label: "D",
        content: "Sebagian besar pimpinan unit juga ikut menerapkan tanda tangan elektronik selama 6 bulan masa uji coba berlangsung.",
        scoreWeight: 0,
      },
      {
        label: "E",
        content: "Pada periode 6 bulan yang sama, 12 unit analisis lain dengan volume beban naskah setara yang tetap wajib masuk kantor penuh 5 hari tidak mengalami penurunan konsumsi listrik gedung maupun kenaikan ketepatan waktu penyelesaian naskah.",
        scoreWeight: 5,
      },
    ],
  },

  // ================= 3. PENALARAN ANALITIS (5 SOAL) =================
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Analitis • Level: HOTS Ekstrem",
    content:
      "Enam pejabat eselon (Aris, Bima, Citra, Dita, Eka, dan Fajar) duduk melingkar menghadap pusat meja bundar pada enam kursi bernomor 1 sampai 6 yang tersusun berurutan searah jarum jam, dengan ketentuan:\n(1) Aris duduk di kursi nomor 1.\n(2) Bima duduk tepat berhadapan dengan Dita (selisih nomor kursi tepat 3), dan nomor kursi Bima lebih kecil daripada nomor kursi Dita.\n(3) Citra duduk tepat bersebelahan dengan Aris dan duduk tepat berhadapan dengan Eka.\n(4) Fajar tidak duduk bersebelahan dengan Dita.\n\nBerdasarkan ketentuan tersebut, dua pejabat yang duduk tepat mengapit Dita di sebelah kanan dan kirinya adalah...",
    explanation:
      "Aris di kursi 1; kursi yang tepat berhadapan dengannya adalah kursi 4. Karena Aris bukan bagian dari pasangan berhadapan (Bima-Dita) maupun (Citra-Eka), maka Fajar wajib menempati kursi 4. Pasangan berhadapan yang tersisa adalah {2, 5} dan {3, 6}. Karena Fajar (4) tidak bersebelahan dengan Dita, Dita tidak boleh menempati kursi 3 ataupun kursi 5. Akibatnya Dita hanya mungkin di kursi 2 atau 6. Syarat nomor kursi Bima < nomor kursi Dita menyingkirkan kemungkinan Dita=2 (karena pasangannya Bima=5 lebih besar dari 2), sehingga Dita=6 dan Bima=3. Pasangan {2, 5} diisi Citra dan Eka; karena Citra bersebelahan dengan Aris (1), Citra=2 dan Eka=5. Susunan lengkap 1-6: Aris, Citra, Bima, Fajar, Eka, Dita. Mengelilingi kursi 6 (Dita) tepat bersebelahan adalah kursi 5 (Eka) dan kursi 1 (Aris) (Opsi C).",
    options: [
      { label: "A", content: "Bima dan Fajar", scoreWeight: 0 },
      { label: "B", content: "Citra dan Eka", scoreWeight: 0 },
      { label: "C", content: "Aris dan Eka", scoreWeight: 5 },
      { label: "D", content: "Aris dan Bima", scoreWeight: 0 },
      { label: "E", content: "Citra dan Fajar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Analitis • Level: HOTS Ekstrem",
    content:
      "Inspektorat menjadwalkan audit kepatuhan terhadap enam pemerintah daerah (K, L, M, N, O, dan P) tepat satu daerah per hari selama enam hari kerja berurutan dari Senin sampai Sabtu, dengan aturan:\n(1) Daerah M diaudit tepat dua hari sebelum Daerah O.\n(2) Daerah K diaudit setelah Daerah P, tetapi sebelum Daerah N.\n(3) Daerah L dijadwalkan pada hari Rabu atau hari Jumat.\n(4) Daerah O tidak diaudit pada hari Sabtu, dan Daerah P tidak diaudit pada hari Senin.\n(5) Daerah L tidak dijadwalkan pada hari yang berurutan langsung (sebelum atau sesudah) dengan Daerah M.\n\nDaerah yang diaudit pada hari Rabu dan hari Kamis berturut-turut adalah...",
    explanation:
      "Gunakan angka 1 (Senin) sampai 6 (Sabtu). Dari (1) dan (4), pasangan (M, O) = (M, M+2) dengan O < 6 hanya mungkin: (1,3), (2,4), atau (3,5). Jika L = 3 (Rabu), maka pasangan (M,O) tidak bisa (1,3), sedangkan (2,4) membuat M=2 bersebelahan dengan L=3 (melanggar aturan 5), dan (3,5) memaksa M=3=L (mustahil). Jadi L TIDAK mungkin hari Rabu, memaksa L = 5 (Jumat). Karena L=5 dan |L-M| != 1, maka (M,O) tidak bisa (3,5) karena O=5=L, tidak bisa (4,6) atau (2,4)?? Cek (2,4): jika M=2, O=4, L=5 -> P < K < N di sisa hari {1, 3, 6} memaksa P=1, melanggar aturan P != Senin! Oleh karena itu, satu-satunya posisi sah (M,O) adalah M=1 (Senin) dan O=3 (Rabu). Sisa hari {2, 4, 6} untuk P < K < N menghasilkan P=2 (Selasa), K=4 (Kamis), N=6 (Sabtu). Urutan unik Senin-Sabtu: M, P, O, K, L, N. Hari Rabu = Daerah O dan hari Kamis = Daerah K (Opsi B).",
    options: [
      { label: "A", content: "Daerah P dan Daerah O", scoreWeight: 0 },
      { label: "B", content: "Daerah O dan Daerah K", scoreWeight: 5 },
      { label: "C", content: "Daerah L dan Daerah K", scoreWeight: 0 },
      { label: "D", content: "Daerah O dan Daerah L", scoreWeight: 0 },
      { label: "E", content: "Daerah K dan Daerah N", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Analitis • Level: HOTS Ekstrem",
    content:
      "Tujuh analis digital (A, B, C, D, E, F, dan G) dibagi ke dalam tiga gugus tugas: Gugus Infrastruktur (3 orang), Gugus Regulasi (2 orang), dan Gugus Edukasi (2 orang), dengan persyaratan ketat:\n(1) A dan B harus ditempatkan pada gugus yang berbeda.\n(2) C dan D harus selalu berada dalam satu gugus yang sama.\n(3) Jika E berada di Gugus Infrastruktur, maka F wajib berada di Gugus Regulasi.\n(4) G ditempatkan di Gugus Edukasi, sedangkan B tidak berada di Gugus Edukasi.\n(5) F tidak dapat ditempatkan di Gugus Infrastruktur.\n\nApabila E ditempatkan di Gugus Infrastruktur, maka anggota Gugus Regulasi dan Gugus Edukasi berturut-turut adalah...",
    explanation:
      "Karena E di Gugus Infrastruktur, syarat (3) memaksa F masuk ke Gugus Regulasi (kapasitas 2 orang). Karena G sudah menempati 1 dari 2 kursi di Gugus Edukasi dan F menempati 1 dari 2 kursi di Gugus Regulasi, pasangan wajib C dan D (yang butuh 2 kursi dalam satu gugus) tidak muat di Regulasi maupun Edukasi, sehingga C dan D wajib masuk ke Gugus Infrastruktur -> Gugus Infrastruktur penuh oleh {C, D, E}. Tersisa A dan B untuk mengisi 1 kursi kosong di Regulasi dan 1 kursi kosong di Edukasi. Karena B tidak boleh di Edukasi (syarat 4), maka B masuk Regulasi bersama F ({B, F}) dan A masuk Edukasi bersama G ({A, G}) (Opsi D).",
    options: [
      { label: "A", content: "Regulasi: {A, F} dan Edukasi: {B, G}", scoreWeight: 0 },
      { label: "B", content: "Regulasi: {C, F} dan Edukasi: {D, G}", scoreWeight: 0 },
      { label: "C", content: "Regulasi: {B, E} dan Edukasi: {F, G}", scoreWeight: 0 },
      { label: "D", content: "Regulasi: {B, F} dan Edukasi: {A, G}", scoreWeight: 5 },
      { label: "E", content: "Regulasi: {A, B} dan Edukasi: {F, G}", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Analitis • Level: HOTS Ekstrem",
    content:
      "Enam kandidat pejabat pimpinan tinggi (P, Q, R, S, T, dan U) memperoleh enam peringkat akhir berbeda dari peringkat 1 (tertinggi) sampai peringkat 6 (terendah):\n(1) Skor P lebih tinggi dari R, namun peringkat P berada tepat satu tingkat di bawah S.\n(2) Terdapat tepat dua kandidat yang berada di antara peringkat T dan peringkat R.\n(3) Q tidak menempati peringkat 1 maupun peringkat 6, dan peringkatnya lebih tinggi daripada U.\n(4) Peringkat U tidak bersebelahan langsung dengan peringkat S.\n(5) R menempati peringkat bernomor genap, dan peringkat T lebih tinggi daripada peringkat S.\n\nBerdasarkan informasi tersebut, kandidat pada peringkat ke-1 dan peringkat ke-4 berturut-turut adalah...",
    explanation:
      "Syarat (1) memberi pasangan berurutan (S, P) dengan P < R. Syarat (5) menyebut T < S < P < R dan R genap -> karena di bawah T minimal ada S dan P, T maksimal peringkat 3, padahal |T - R| = 3 (tepat 2 orang di antara T dan R) dan R genap: jika T=1 -> R=4 (genap, valid!); jika T=2 -> R=5 (ganjil, ditolak); jika T=3 -> R=6 (genap). Cek T=3, R=6: maka S=4, P=5 (valid agar T<S<P<R). Sisa kursi {1, 2} untuk Q dan U -> melanggar syarat (3) karena Q tidak boleh di peringkat 1! Maka T=1 dan R=4 adalah satu-satunya posisi sah. Di antara 1 (T) dan 4 (R), urutan S dan P (S tepat di atas P) memaksa S=2 dan P=3. Sisa peringkat {5, 6} dengan Q lebih tinggi dari U menghasilkan Q=5 dan U=6 (U=6 tidak bersebelahan dengan S=2, Q!=1/6). Susunan unik peringkat 1-6: T, S, P, R, Q, U. Peringkat ke-1 adalah T dan peringkat ke-4 adalah R (Opsi E).",
    options: [
      { label: "A", content: "S dan R", scoreWeight: 0 },
      { label: "B", content: "T dan P", scoreWeight: 0 },
      { label: "C", content: "T dan Q", scoreWeight: 0 },
      { label: "D", content: "S dan Q", scoreWeight: 0 },
      { label: "E", content: "T dan R", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Analitis • Level: HOTS Ekstrem",
    content:
      "Badan Meteorologi akan membangun 4 pos pemantau cuaca baru dari 7 lokasi kandidat: zona pesisir (Alfa, Beta, Gamma), zona pegunungan (Delta, Epsilon), dan zona penyangga (Zeta, Eta), dengan syarat:\n(1) Minimal 2 lokasi berasal dari zona pesisir dan minimal 1 lokasi berasal dari zona pegunungan.\n(2) Beta dan Delta tidak boleh dipilih bersamaan.\n(3) Jika Epsilon dipilih, maka Eta tidak boleh dipilih.\n(4) Jika Alfa dipilih, maka Delta wajib ikut dipilih.\n\nApabila dipastikan bahwa Beta TIDAK dipilih dan Zeta DIPILIH, maka keempat lokasi pos pemantau yang PASTI TERPILIH adalah...",
    explanation:
      "Karena Beta tidak dipilih sementara zona pesisir wajib minimal 2 dari {Alfa, Beta, Gamma}, maka Alfa dan Gamma KEDUANYA wajib dipilih. Karena Alfa dipilih, syarat (4) memaksa Delta wajib dipilih. Bersama Zeta yang dipastikan terpilih, kuota tepat 4 lokasi langsung terpenuhi sempurna: {Alfa, Gamma, Delta, Zeta}. Seluruh syarat lain juga terpenuhi (minimal 1 pegunungan terpenuhi oleh Delta, Beta tidak dipilih sehingga aman dari larangan Beta-Delta, Epsilon tidak dipilih sehingga syarat (3) aman) (Opsi A).",
    options: [
      { label: "A", content: "Alfa, Gamma, Delta, dan Zeta", scoreWeight: 5 },
      { label: "B", content: "Alfa, Gamma, Epsilon, dan Zeta", scoreWeight: 0 },
      { label: "C", content: "Alfa, Delta, Epsilon, dan Zeta", scoreWeight: 0 },
      { label: "D", content: "Gamma, Delta, Zeta, dan Eta", scoreWeight: 0 },
      { label: "E", content: "Alfa, Gamma, Delta, dan Eta", scoreWeight: 0 },
    ],
  },

  // ================= 4. DERET & HITUNG CEPAT + TABEL ANGKA (5 SOAL) =================
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Hitung Cepat Aljabar & Pecahan • Level: HOTS Ekstrem",
    content:
      "Nilai eksak dari operasi aljabar dan pecahan persentase berikut adalah...\n\n((144^3 - 64^3) / (144^2 + 144 x 64 + 64^2)) x 37,5% + 44 4/9% x 135 - 16 2/3% x 108 = ...",
    explanation:
      "Gunakan identitas selisih kubik a^3 - b^3 = (a - b)(a^2 + ab + b^2), sehingga suku pecahan pertama menyederhana menjadi (144 - 64) = 80. Ubah persentase istimewa ke pecahan: 37,5% = 3/8, 44 4/9% = 4/9, dan 16 2/3% = 1/6. Hitung tiap suku: (80 x 3/8) + (4/9 x 135) - (1/6 x 108) = 30 + 60 - 18 = 72 (Opsi D).",
    options: [
      { label: "A", content: "54", scoreWeight: 0 },
      { label: "B", content: "64", scoreWeight: 0 },
      { label: "C", content: "68", scoreWeight: 0 },
      { label: "D", content: "72", scoreWeight: 5 },
      { label: "E", content: "84", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Deret Angka • Level: HOTS Ekstrem",
    content:
      "Tentukan dua bilangan berikutnya secara berurutan yang tepat melanjutkan pola deret berikut:\n\n4, 95, 5, 90, 13, 80, 40, 65, ..., ...",
    explanation:
      "Deret terdiri atas dua larik selang-seling:\n- Larik posisi ganjil (4, 5, 13, 40, ...): bertambah pangkat tiga bilangan asli (+1^3 = +1, +2^3 = +8, +3^3 = +27), maka suku berikutnya = 40 + 4^3 = 40 + 64 = 104.\n- Larik posisi genap (95, 90, 80, 65, ...): berkurang kelipatan 5 (-5, -10, -15), maka suku berikutnya = 65 - 20 = 45.\nJadi dua bilangan berikutnya adalah 104 dan 45 (Opsi B).",
    options: [
      { label: "A", content: "94, 45", scoreWeight: 0 },
      { label: "B", content: "104, 45", scoreWeight: 5 },
      { label: "C", content: "104, 50", scoreWeight: 0 },
      { label: "D", content: "121, 45", scoreWeight: 0 },
      { label: "E", content: "105, 40", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Deret Angka • Level: HOTS Ekstrem",
    content:
      "Bilangan yang tepat untuk menggantikan tanda tanya (?) di tengah deret bertingkat berikut adalah...\n\n5, 7, 12, 26, ?, 189, 554",
    explanation:
      "Cermati selisih tingkat pertama: 7 - 5 = +2, 12 - 7 = +5, 26 - 12 = +14. Perhatikan selisih tingkat kedua: 5 - 2 = 3 (3^1), 14 - 5 = 9 (3^2). Maka beda tingkat kedua selanjutnya merupakan barisan geometri x3: +27 (3^3), +81 (3^4), +243 (3^5). Dengan demikian selisih tingkat pertama berikutnya adalah 14 + 27 = +41 -> nilai ? = 26 + 41 = 67. Uji mundur konsistensi ke belakang: selisih selanjutnya 41 + 81 = +122 -> 67 + 122 = 189 (tepat!), lalu 122 + 243 = +365 -> 189 + 365 = 554 (terbukti akurat!) (Opsi C).",
    options: [
      { label: "A", content: "58", scoreWeight: 0 },
      { label: "B", content: "63", scoreWeight: 0 },
      { label: "C", content: "67", scoreWeight: 5 },
      { label: "D", content: "71", scoreWeight: 0 },
      { label: "E", content: "80", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Tabel Pola Bilangan • Level: HOTS Ekstrem",
    content:
      "[TABEL-S2-01] Perhatikan matriks pola bilangan kuadrat-kurang 3x3 berikut:\nBaris 1: 6 | 7 | 22\nBaris 2: 8 | 11 | 42\nBaris 3: 11 | 19 | ?\n\nBilangan yang tepat menggantikan tanda tanya (?) adalah...",
    explanation:
      "Pola antar-kolom di setiap baris mengikuti aturan C3 = C1^2 - 2 x C2:\n- Baris 1: 6^2 - 2(7) = 36 - 14 = 22 (benar).\n- Baris 2: 8^2 - 2(11) = 64 - 22 = 42 (benar).\n- Baris 3: 11^2 - 2(19) = 121 - 38 = 83 (Opsi D).",
    options: [
      { label: "A", content: "75", scoreWeight: 0 },
      { label: "B", content: "79", scoreWeight: 0 },
      { label: "C", content: "81", scoreWeight: 0 },
      { label: "D", content: "83", scoreWeight: 5 },
      { label: "E", content: "87", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Tabel Pola Bilangan • Level: HOTS Ekstrem",
    content:
      "[TABEL-S2-02] Perhatikan matriks bilangan 3x4 dengan tanda tanya pada Kolom 2 (C2) berikut:\nBaris 1: 4 | 5 | 3 | 29\nBaris 2: 6 | 7 | 4 | 58\nBaris 3: 7 | ? | 5 | 109\n\nNilai yang tepat menggantikan tanda tanya (?) pada Kolom 2 Baris 3 adalah...",
    explanation:
      "Pola operasi silang tiap baris adalah C4 = (C1 x C2) + C3^2:\n- Baris 1: (4 x 5) + 3^2 = 20 + 9 = 29.\n- Baris 2: (6 x 7) + 4^2 = 42 + 16 = 58.\n- Baris 3: (7 x ?) + 5^2 = 109 -> 7 x ? = 109 - 25 = 84 -> ? = 84 / 7 = 12 (Opsi C).",
    options: [
      { label: "A", content: "9", scoreWeight: 0 },
      { label: "B", content: "11", scoreWeight: 0 },
      { label: "C", content: "12", scoreWeight: 5 },
      { label: "D", content: "13", scoreWeight: 0 },
      { label: "E", content: "14", scoreWeight: 0 },
    ],
  },

  // ================= 5. KECUKUPAN DATA / PERBANDINGAN KUANTITATIF (5 SOAL) =================
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Kecukupan Data • Level: HOTS Ekstrem",
    content:
      "Jika p dan q adalah bilangan real, berapakah nilai tunggal dari 6p - 4q + 5?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) 9p - 6q = 21\n(2) p + q = 8",
    explanation:
      "Uji Pernyataan (1): bagi kedua ruas dengan 3 menjadi 3p - 2q = 7, lalu kalikan 2 sehingga diperoleh 6p - 4q = 14. Tanpa perlu mencari nilai p dan q masing-masing, langsung diperoleh 6p - 4q + 5 = 14 + 5 = 19 (nilai tunggal! -> (1) SAJA cukup). Uji Pernyataan (2): p + q = 8 memberi banyak pasangan berbeda (misal p=8, q=0 menghasilkan 53; sedangkan p=4, q=4 menghasilkan 13) -> (2) SAJA tidak cukup. Jadi jawaban benar adalah A.",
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
      "Jika n adalah bilangan bulat positif lebih besar dari 1, apakah n merupakan bilangan prima?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) n^2 - 1 habis dibagi 24.\n(2) 10 < n < 18",
    explanation:
      "Uji (1) saja: n = 5 memenuhi 24 | 24 (prima: YA), sedangkan n = 25 memenuhi 24 | 624 (komposit: TIDAK) -> tidak cukup. Uji (2) saja: kandidat n dalam {11, 12, 13, 14, 15, 16, 17} memuat bilangan prima (11) maupun komposit (12) -> tidak cukup. Uji (1) dan (2) bersama-sama: bilangan bulat antara 11 dan 17 yang membuat n^2 - 1 habis dibagi 24 hanyalah n = 11 (120/24=5), n = 13 (168/24=7), dan n = 17 (288/24=12), sedangkan 12, 14, 15, 16 semuanya gagal habis dibagi 24. Ketiga kandidat yang tersisa (11, 13, 17) SELURUHNYA adalah bilangan prima! Jawaban YA dapat diputuskan secara pasti hanya bila keduanya digabung (Opsi C).",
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
      "Untuk dua bilangan real tak nol a dan b, apakah a / b > 1?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) a^2 > b^2\n(2) a - b > 0",
    explanation:
      "Uji (1) saja: a = 5, b = 2 memberi a/b = 2,5 > 1 (YA), sedangkan a = -5, b = 2 memberi a/b = -2,5 <= 1 (TIDAK) -> tidak cukup. Uji (2) saja: a = 5, b = 2 memberi YA, sedangkan a = 2, b = -3 memberi a/b = -2/3 <= 1 (TIDAK) -> tidak cukup. Uji (1) dan (2) bersama-sama: syarat a^2 > b^2 dan a > b tetap dapat dipenuhi oleh pasangan positif a = 5, b = 2 (a/b = 2,5 > 1 -> YA) MAUPUN pasangan bertanda beda a = 5, b = -2 (sebab 25 > 4 dan 5 - (-2) = 7 > 0, namun a/b = -2,5 <= 1 -> TIDAK). Kedua pernyataan belum mengunci tanda bilangan b, sehingga tidak cukup (Opsi E).",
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
  {
    topicSlug: "tiu-kecukupan-data",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Kecukupan Data • Level: HOTS Ekstrem",
    content:
      "Sebuah aula rapat berbentuk persegi panjang PQRS memiliki panjang p meter dan lebar l meter (dengan p > l > 0), serta diagonal PR sepanjang d meter. Berapakah luas aula PQRS tersebut?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Keliling aula PQRS adalah 34 meter.\n(2) Nilai dari (p + l)^2 - d^2 = 120.",
    explanation:
      "Uji (1) saja: 2(p + l) = 34 -> p + l = 17. Nilai p dan l bisa (12, 5) dengan luas 60 atau (10, 7) dengan luas 70 -> (1) SAJA tidak cukup. Uji (2) saja: menurut teorema Pythagoras pada persegi panjang, d^2 = p^2 + l^2. Jabarkan identitas: (p + l)^2 - d^2 = (p^2 + 2pl + l^2) - (p^2 + l^2) = 2pl = 120, sehingga Luas = pl = 60 m^2 diperoleh secara tunggal tanpa perlu mengetahui p, l, atau d secara terpisah! Jadi pernyataan (2) SAJA cukup (Opsi B).",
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
      "Suatu kelas diklat kepemimpinan diikuti oleh tepat 30 peserta ASN yang terbagi habis ke dalam Kelompok Alpha (rata-rata usia 32 tahun) dan Kelompok Beta (rata-rata usia 42 tahun). Berapakah jumlah peserta pada Kelompok Alpha?\n\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) Rata-rata usia gabungan seluruh 30 peserta adalah 36 tahun.\n(2) Jumlah total usia Kelompok Alpha melebihi jumlah total usia Kelompok Beta tepat sebesar 72 tahun.",
    explanation:
      "Misalkan banyak anggota Alpha = a, maka anggota Beta = 30 - a. Uji (1) saja: (32a + 42(30 - a)) / 30 = 36 -> 32a + 1260 - 42a = 1080 -> 10a = 180 -> a = 18 orang (SAJA cukup!). Uji (2) saja: 32a - 42(30 - a) = 72 -> 74a - 1260 = 72 -> 74a = 1332 -> a = 18 orang (SAJA cukup!). Karena masing-masing pernyataan secara mandiri sudah menghasilkan nilai tunggal yang sama (a = 18), maka jawaban benar adalah D.",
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
        scoreWeight: 5,
      },
      {
        label: "E",
        content: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
        scoreWeight: 0,
      },
    ],
  },

  // ================= 6. TABEL & PERNYATAAN / OPTIMASI DATA (5 SOAL) =================
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Tabel & Pernyataan • Level: HOTS Ekstrem",
    content:
      "[TABEL-S2-03] Perhatikan tabel realisasi anggaran program digitalisasi lima biro kementerian tahun 2025 dan 2026 (dalam miliar rupiah) berikut, lalu evaluasi keempat pernyataan ini:\n(1) Kenaikan persentase tertinggi terjadi pada Biro Sumber Daya Manusia.\n(2) Penambahan nominal terbesar (dalam miliar rupiah) dicapai oleh Biro Keuangan.\n(3) Persentase pertumbuhan total gabungan kelima biro sama persis dengan pertumbuhan Biro Hukum.\n(4) Pangsa Biro Umum pada tahun 2026 tetap berada di bawah 26% dari total anggaran kelima biro.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Hitung tiap biro:\n- Perencanaan: 60 -> 75 (+15M, +25,0%)\n- Keuangan: 125 -> 150 (+25M, +20,0%)\n- SDM: 40 -> 52 (+12M, +30,0%)\n- Hukum: 100 -> 122 (+22M, +22,0%)\n- Umum: 115 -> 129 (+14M, +12,17%)\nTotal 2025 = 440M; Total 2026 = 528M.\nEvaluasi:\n(1) BENAR: SDM tumbuh +30,0% (tertinggi).\n(2) BENAR: Keuangan bertambah +Rp25M (terbesar).\n(3) SALAH: pertumbuhan total gabungan = (528 - 440)/440 = 88/440 = +20,0%, sedangkan Biro Hukum tumbuh +22,0% (tidak sama).\n(4) BENAR: pangsa Biro Umum 2026 = 129 / 528 = 24,43% (< 26%).\nPernyataan yang benar adalah (1), (2), dan (4) (Opsi C).",
    options: [
      { label: "A", content: "(1) dan (2)", scoreWeight: 0 },
      { label: "B", content: "(1), (2), dan (3)", scoreWeight: 0 },
      { label: "C", content: "(1), (2), dan (4)", scoreWeight: 5 },
      { label: "D", content: "(2), (3), dan (4)", scoreWeight: 0 },
      { label: "E", content: "Semua pernyataan benar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Tabel & Optimasi • Level: HOTS Ekstrem",
    content:
      "[TABEL-S2-04] Tim transformasi digital akan memilih TEPAT 3 modul layanan SPBE dari lima kandidat pada tabel (M1-M5) dengan 4 kendala ketat: (a) Total biaya <= Rp150 juta, (b) Total durasi <= 20 hari kerja, (c) Modul M1 dan M2 tidak boleh dipilih bersamaan, dan (d) Wajib memuat minimal 1 modul keamanan (M4 atau M5).\n\nKombinasi 3 modul valid dengan TOTAL SKOR DAMPAK TERTINGGI adalah...",
    explanation:
      "Enumerasi kandidat 3 modul terbaik dengan aturan kendala:\n- {M1, M3, M4}: dampak = 74+54+63 = 191, namun biaya = 65+40+50 = Rp155 juta (> Rp150 jt, GUGUR) dan durasi = 21 hari (> 20 hari, GUGUR).\n- {M1, M2, M4}: melanggar aturan (c) karena M1 dan M2 bersamaan (GUGUR).\n- {M1, M4, M5}: biaya = 65+50+35 = Rp150 juta (<= 150, SAH), durasi = 8+7+5 = 20 hari (<= 20, SAH), memuat M4 dan M5 (SAH), dampak = 74+63+49 = 186.\n- {M2, M3, M4}: biaya = 55+40+50 = Rp145 juta, durasi = 7+6+7 = 20 hari, dampak = 68+54+63 = 185 (kalah tipis 1 poin dari {M1, M4, M5}).\n- {M1, M3, M5}: biaya = 140 jt, durasi = 19 hari, dampak = 177.\nJadi kombinasi valid berdampak tertinggi adalah M1, M4, dan M5 dengan total skor dampak 186 (Opsi B).",
    options: [
      { label: "A", content: "M1, M3, dan M4", scoreWeight: 0 },
      { label: "B", content: "M1, M4, dan M5", scoreWeight: 5 },
      { label: "C", content: "M2, M3, dan M4", scoreWeight: 0 },
      { label: "D", content: "M1, M2, dan M4", scoreWeight: 0 },
      { label: "E", content: "M1, M3, dan M5", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Tabel Integrasi Nilai • Level: HOTS Ekstrem",
    content:
      "[TABEL-S2-05] Mengacu pada formula integrasi Nilai Akhir CPNS = (SKD / 550) x 40 + (SKB / 100) x 60 sesuai KepmenPANRB No. 674 Tahun 2026, perhatikan tabel nilai empat pelamar berikut lalu evaluasi keempat pernyataan:\n(1) Nilai akhir tertinggi diraih oleh Nadia.\n(2) Peringkat pertama hingga ketiga seluruhnya melampaui ambang batas kumulatif 79,0 poin.\n(3) Selisih nilai akhir antara Raka dan Dimas tepat sebesar 1,2 poin.\n(4) Kenaikan skor SKB sebesar 5 poin memberikan tambahan nilai akhir yang sama besar dengan kenaikan skor SKD sebesar 41,25 poin.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Hitung Nilai Akhir = (SKD/550)x40 + 0,6xSKB:\n- Nadia: (418/550)x40 + 0,6(84) = (0,76 x 40) + 50,4 = 30,4 + 50,4 = 80,8.\n- Tiara: (396/550)x40 + 0,6(85) = (0,72 x 40) + 51,0 = 28,8 + 51,0 = 79,8.\n- Raka: (495/550)x40 + 0,6(72) = (0,90 x 40) + 43,2 = 36,0 + 43,2 = 79,2.\n- Dimas: (440/550)x40 + 0,6(78) = (0,80 x 40) + 46,8 = 32,0 + 46,8 = 78,8.\nEvaluasi:\n(1) BENAR: Nadia tertinggi (80,8).\n(2) BENAR: Peringkat 1-3 (Nadia 80,8; Tiara 79,8; Raka 79,2) semuanya di atas 79,0.\n(3) SALAH: Selisih Raka dan Dimas = 79,2 - 78,8 = 0,4 poin (bukan 1,2 poin).\n(4) BENAR: +5 SKB menambah 5 x 0,6 = +3,0 poin; +41,25 SKD menambah (41,25/550) x 40 = 0,075 x 40 = +3,0 poin (sama besar!).\nJadi yang benar adalah (1), (2), dan (4) (Opsi D).",
    options: [
      { label: "A", content: "(1) dan (4)", scoreWeight: 0 },
      { label: "B", content: "(1), (2), dan (3)", scoreWeight: 0 },
      { label: "C", content: "(2), (3), dan (4)", scoreWeight: 0 },
      { label: "D", content: "(1), (2), dan (4)", scoreWeight: 5 },
      { label: "E", content: "Semua pernyataan benar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Grafik Batang & Rasio • Level: HOTS Ekstrem",
    content:
      "[TABEL-S2-06] Grafik batang menyajikan perbandingan jumlah pelamar (dalam satuan ribuan orang) dan kuota formasi (dalam satuan ratusan kursi) pada empat instansi pusat tahun 2026. Evaluasi keempat pernyataan berikut:\n(1) Rasio keketatan pelamar terhadap kuota paling tinggi terjadi di Instansi Q.\n(2) Total seluruh pelamar pada keempat instansi melebihi 140.000 orang.\n(3) Jika 25% pelamar di Instansi S dinyatakan tidak memenuhi syarat (TMS), rasio sisa pelamar terhadap kuota di Instansi S tetap lebih ketat daripada Instansi R.\n(4) Rata-rata kuota formasi keempat instansi melebihi 850 kursi.\n\nKombinasi pernyataan yang BENAR adalah...",
    explanation:
      "Konversi satuan grafik (Pelamar dalam ribuan, Kuota dalam ratusan):\n- P: 36.000 / 1.200 = 30 : 1\n- Q: 48.000 / 800 = 60 : 1 (paling ketat)\n- R: 28.000 / 700 = 40 : 1\n- S: 30.000 / 600 = 50 : 1\nEvaluasi:\n(1) BENAR: Instansi Q memiliki rasio 60:1 (tertinggi).\n(2) BENAR: Total pelamar = 36.000 + 48.000 + 28.000 + 30.000 = 142.000 orang (> 140.000).\n(3) SALAH: Jika 25% pelamar Instansi S gugur TMS, sisa pelamar = 75% x 30.000 = 22.500 orang -> rasio baru = 22.500 / 600 = 37,5 : 1, menjadi LEBIH LONGGAR daripada Instansi R (40 : 1).\n(4) SALAH: Total kuota = 1.200 + 800 + 700 + 600 = 3.300 kursi -> rata-rata = 3.300 / 4 = 825 kursi (kurang dari 850).\nJadi yang benar hanya (1) dan (2) (Opsi A).",
    options: [
      { label: "A", content: "(1) dan (2)", scoreWeight: 5 },
      { label: "B", content: "(1) dan (3)", scoreWeight: 0 },
      { label: "C", content: "(1), (2), dan (3)", scoreWeight: 0 },
      { label: "D", content: "(2) dan (4)", scoreWeight: 0 },
      { label: "E", content: "(1), (2), dan (4)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-tabel-pernyataan",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Tabel Optimasi Biaya • Level: HOTS Ekstrem",
    content:
      "[TABEL-S2-07] Sebuah unit arsip nasional harus menyediakan kapasitas penyimpanan minimal 48 TB menggunakan maksimal 3 paket vendor berbeda (masing-masing hanya tersedia 1 paket). Aturan kontrak menetapkan Vendor V1 dan Vendor V2 TIDAK dapat dikontrak bersamaan karena konflik kompatibilitas perangkat, serta setiap vendor terpilih dikenakan biaya integrasi awal Rp2 juta/vendor.\n\nKombinasi vendor valid dengan TOTAL BIAYA PALING RENDAH adalah...",
    explanation:
      "Periksa setiap kombinasi kapasitas >= 48 TB (maksimal 3 vendor) beserta tambahan biaya integrasi Rp2 jt x jumlah vendor:\n- {V1, V2}: 26 + 22 = 48 TB, biaya 23+18+4 = Rp45 jt, NAMUN GUGUR karena V1 dan V2 dilarang bersamaan.\n- {V1, V3, V5}: 26+18+12 = 56 TB, biaya = 23+15+10 + 6 = Rp54 jt.\n- {V1, V4, V5}: 26+16+12 = 54 TB, biaya = 23+13+10 + 6 = Rp52 jt.\n- {V2, V3, V4}: 22+18+16 = 56 TB, biaya = 18+15+13 + 6 = Rp52 jt.\n- {V2, V3, V5}: 22+18+12 = 52 TB, biaya = 18+15+10 + 6 = Rp49 jt.\n- {V2, V4, V5}: 22+16+12 = 50 TB (>= 48 TB, SAH!), biaya = 18+13+10 + 6 = Rp47 jt (PALING MURAH dan sah!).\nJadi kombinasi termurah yang memenuhi seluruh syarat adalah Vendor V2, Vendor V4, dan Vendor V5 (Opsi E).",
    options: [
      { label: "A", content: "Vendor V1 dan Vendor V2", scoreWeight: 0 },
      { label: "B", content: "Vendor V1, Vendor V4, dan Vendor V5", scoreWeight: 0 },
      { label: "C", content: "Vendor V2, Vendor V3, dan Vendor V5", scoreWeight: 0 },
      { label: "D", content: "Vendor V2, Vendor V3, dan Vendor V4", scoreWeight: 0 },
      { label: "E", content: "Vendor V2, Vendor V4, dan Vendor V5", scoreWeight: 5 },
    ],
  },

  // ================= 7. PENALARAN FIGURAL & MATRIKS (5 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Figural Analogi • Level: HOTS Ekstrem",
    content:
      "[FIGURAL-S2-01] Perhatikan analogi transformasi tiga atribut sekaligus pada pasangan bangun bersarang Gambar 1 ke Gambar 2. Dengan menerapkan aturan perubahan yang persis sama dari Gambar 3 ke tanda tanya (?), gambar pengisi tanda tanya yang paling tepat adalah...",
    explanation:
      "Amati perubahan Gambar 1 -> Gambar 2: (1) jumlah sisi bangun luar berkurang 1 (persegi 4 sisi -> segitiga 3 sisi); (2) warna luar dan warna panah dalam saling dibalik (luar putih, dalam hitam -> luar hitam, dalam putih); (3) panah dalam berotasi +90 derajat searah jarum jam (atas 0 derajat -> kanan 90 derajat). Terapkan tiga aturan yang sama pada Gambar 3 (segienam 6 sisi hitam di luar, panah putih arah kanan-bawah 135 derajat): bangun luar menjadi segilima (5 sisi) putih, dan panah dalam menjadi hitam berotasi ke 135 + 90 = 225 derajat (kiri-bawah) (Opsi B).",
    options: [
      { label: "A", content: "Segilima Hitam luar, Panah Putih Kiri-Bawah", scoreWeight: 0 },
      { label: "B", content: "Segilima Putih luar, Panah Hitam Kiri-Bawah", scoreWeight: 5 },
      { label: "C", content: "Segilima Putih luar, Panah Hitam Kanan-Atas", scoreWeight: 0 },
      { label: "D", content: "Segienam Putih luar, Panah Hitam Kiri-Bawah", scoreWeight: 0 },
      { label: "E", content: "Persegi Putih luar, Panah Hitam Kiri-Bawah", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Figural Serial • Level: HOTS Ekstrem",
    content:
      "[FIGURAL-S2-02] Perhatikan deret 4 kotak kuadran yang memuat Lingkaran Hitam dan Bintang Merah bergerak secara simultan. Tentukan posisi tepat kedua elemen pada kotak kelima (?)...",
    explanation:
      "Lacak pergerakan masing-masing elemen antar-kuadran:\n- Lingkaran Hitam bergerak konstan +1 kuadran searah jarum jam: Kiri-Atas (TL) -> Kanan-Atas (TR) -> Kanan-Bawah (BR) -> Kiri-Bawah (BL) -> kembali ke Kiri-Atas (TL).\n- Bintang Merah bergerak berlawanan arah jarum jam (CCW) dengan langkah bertambah 1 setiap transisi (-1, -2, -3, -4): Kiri-Bawah (BL) -1 -> Kanan-Bawah (BR) -2 -> Kiri-Atas (TL) -3 -> Kanan-Atas (TR) -4 (putaran penuh 4 kuadran) -> tetap di Kanan-Atas (TR).\nJadi pada kotak ke-5, Lingkaran Hitam berada di Kiri-Atas dan Bintang Merah di Kanan-Atas (Opsi C).",
    options: [
      { label: "A", content: "Lingkaran Kiri-Atas, Bintang Kiri-Bawah", scoreWeight: 0 },
      { label: "B", content: "Lingkaran Kiri-Atas, Bintang Kanan-Bawah", scoreWeight: 0 },
      { label: "C", content: "Lingkaran Kiri-Atas, Bintang Kanan-Atas", scoreWeight: 5 },
      { label: "D", content: "Lingkaran Kanan-Atas, Bintang Kiri-Atas", scoreWeight: 0 },
      { label: "E", content: "Lingkaran Kanan-Bawah, Bintang Kanan-Atas", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Matriks • Level: HOTS Ekstrem",
    content:
      "[FIGURAL-S2-03] Perhatikan matriks figural 3x3 berlapis (aturan Latin square bentuk bangun luar, distribusi warna panah dalam, dan rotasi sudut bertingkat). Gambar paling tepat mengisi tanda tanya (?) pada baris ke-3 kolom ke-3 adalah...",
    explanation:
      "Tiga aturan bekerja bersamaan di matriks 3x3:\n1. Bentuk luar memenuhi Latin square {lingkaran, persegi, segienam}: baris ke-3 sudah memiliki segienam dan lingkaran, maka (?) berbingkai luar PERSEGI.\n2. Warna panah dalam juga memenuhi Latin square {hitam, merah, biru}: baris ke-3 sudah memiliki merah dan biru, maka panah (?) berwarna HITAM.\n3. Sudut panah bertambah +45 derajat ke kanan pada tiap kolom dan +90 derajat ke bawah pada tiap baris: baris 3 dimulai dari 180 derajat (kolom 1) -> 225 derajat (kolom 2) -> 270 derajat (arah KIRI tepat) pada kolom 3.\nJadi pengisi (?) adalah Persegi Luar, Panah Hitam ke Kiri (Opsi D).",
    options: [
      { label: "A", content: "Persegi Luar, Panah Merah ke Kiri", scoreWeight: 0 },
      { label: "B", content: "Persegi Luar, Panah Hitam ke Kanan", scoreWeight: 0 },
      { label: "C", content: "Segienam Luar, Panah Hitam ke Kiri", scoreWeight: 0 },
      { label: "D", content: "Persegi Luar, Panah Hitam ke Kiri", scoreWeight: 5 },
      { label: "E", content: "Persegi Luar, Panah Biru ke Kiri-Bawah", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Matriks Logika Garis • Level: HOTS Ekstrem",
    content:
      "[FIGURAL-S2-04] Perhatikan matriks operasi segmen garis 3x3 berikut. Kolom 3 terbentuk dari operasi logika antara Kolom 1 dan Kolom 2 dengan aturan seragam di semua baris. Gambar pengisi tanda tanya (?) adalah...",
    explanation:
      "Aturan operasi tiap baris adalah logika XOR segmen garis (segmen tetap dipertahankan di Kolom 3 HANYA JIKA muncul tepat pada salah satu dari Kolom 1 atau Kolom 2; jika muncul di keduanya, segmen saling menghapus):\n- Baris 1: {/, -} XOR {\\, -} = {/, \\} (garis '-' terhapus).\n- Baris 2: {/, \\, |} XOR {/, -} = {\\, -, |} (garis '/' terhapus).\n- Baris 3: {\\, |, -} XOR {/, \\, -} = membuang '\\' dan '-', sehingga tersisa garis miring kanan (/) dan garis tegak (|) (Opsi A).",
    options: [
      { label: "A", content: "Diagonal Miring Kanan (/) dan Garis Tegak (|)", scoreWeight: 5 },
      { label: "B", content: "Diagonal Silang (/ dan \\) dan Garis Tegak (|)", scoreWeight: 0 },
      { label: "C", content: "Diagonal Miring Kiri (\\) dan Garis Datar (-)", scoreWeight: 0 },
      { label: "D", content: "Diagonal Miring Kanan (/) dan Garis Datar (-)", scoreWeight: 0 },
      { label: "E", content: "Garis Tegak (|) dan Garis Datar (-)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-penalaran-matriks",
    sourceNote: "Kisi-kisi SKD 2026 (KepmenPANRB 674/2026) • TIU Penalaran Matriks Biner • Level: HOTS Ekstrem",
    content:
      "[FIGURAL-S2-05] Perhatikan matriks strip 4-petak berikut. Strip Kolom 3 diperoleh dari operasi logika warna tiap posisi antara Kolom 1 dan Kolom 2 secara konsisten. Pola strip pengisi tanda tanya (?) adalah...",
    explanation:
      "Uji operasi tiap posisi dari Baris 1 dan Baris 2: Hitam + Hitam = Hitam; Putih + Putih = Hitam; warna berbeda (Hitam + Putih atau Putih + Hitam) = Putih. Aturan ini adalah kesamaan warna (logika XNOR: sama -> Hitam, beda -> Putih).\nCek Baris 3:\n- Petak 1: Putih vs Putih (sama) -> Hitam.\n- Petak 2: Hitam vs Putih (beda) -> Putih.\n- Petak 3: Hitam vs Hitam (sama) -> Hitam.\n- Petak 4: Putih vs Hitam (beda) -> Putih.\nHasil: Strip Hitam-Putih-Hitam-Putih (Opsi E).",
    options: [
      { label: "A", content: "Strip Putih-Hitam-Putih-Hitam", scoreWeight: 0 },
      { label: "B", content: "Strip Hitam-Putih-Putih-Hitam", scoreWeight: 0 },
      { label: "C", content: "Strip Putih-Putih-Hitam-Hitam", scoreWeight: 0 },
      { label: "D", content: "Strip Hitam-Hitam-Putih-Putih", scoreWeight: 0 },
      { label: "E", content: "Strip Hitam-Putih-Hitam-Putih", scoreWeight: 5 },
    ],
  },
];
