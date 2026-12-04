import { QuestionSeed } from "./skd-questions";

export const twkHots40Questions: QuestionSeed[] = [
  // ================= 1. BAHASA NEGARA & EYD V (14 SOAL) =================
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (Kata Baku KBBI / EYD V)",
    content:
      "Deretan kata serapan dan kata umum berikut yang SELURUHNYA termasuk bentuk baku dalam KBBI adalah...",
    explanation:
      "Bentuk baku menurut KBBI adalah cenderamata (bukan cinderamata), hierarki (bukan hirarki), kuitansi (bukan kwitansi), dan nasihat (bukan nasehat). Kata 'antri' tidak baku (baku: antre), 'hakekat' (baku: hakikat), 'jadwal' baku namun 'materai' tidak baku (baku: meterai).",
    options: [
      { label: "A", content: "cinderamata, hierarki, kuitansi, nasihat", scoreWeight: 0 },
      { label: "B", content: "cenderamata, hierarki, kuitansi, nasihat", scoreWeight: 5 },
      { label: "C", content: "cenderamata, hirarki, kwitansi, nasehat", scoreWeight: 0 },
      { label: "D", content: "antri, hakekat, jadwal, materai", scoreWeight: 0 },
      { label: "E", content: "cenderamata, hirarki, kuitansi, materai", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (Penulisan Kata Depan 'di' vs Awalan 'di-')",
    content:
      "Penulisan kata 'di' sebagai kata depan (preposisi) dan awalan (prefiks) yang PALING TEPAT terdapat pada kalimat...",
    explanation:
      "'di kantor' dan 'di atas' menunjukkan tempat sehingga ditulis terpisah; 'disusun' adalah kata kerja pasif berawalan di- sehingga ditulis serangkai.",
    options: [
      { label: "A", content: "Laporan keuangan itu di susun dikantor pusat kemarin sore.", scoreWeight: 0 },
      { label: "B", content: "Berkas pengadaan disimpan diatas meja kepala bidang.", scoreWeight: 0 },
      { label: "C", content: "Dokumen perencanaan itu disusun di kantor pusat dan diletakkan di atas meja rapat.", scoreWeight: 5 },
      { label: "D", content: "Seluruh peserta di wajibkan hadir diaula utama tepat waktu.", scoreWeight: 0 },
      { label: "E", content: "Surat keputusan telah di tandatangani oleh pejabat dibidang kepegawaian.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (Kalimat Efektif & Pleonasme)",
    content:
      "Perhatikan kalimat tidak efektif berikut: 'Para hadirin sekalian dimohon agar supaya berdiri sejenak untuk menyanyikan lagu Indonesia Raya.' Perbaikan kalimat agar efektif tanpa pleonasme adalah...",
    explanation:
      "Kata 'para' + 'hadirin' + 'sekalian' bermakna jamak berlebih (cukup 'Hadirin'). Kata 'agar' dan 'supaya' bersinonim sehingga cukup dipakai salah satu.",
    options: [
      { label: "A", content: "Para hadirin dimohon agar supaya berdiri untuk menyanyikan lagu Indonesia Raya.", scoreWeight: 0 },
      { label: "B", content: "Hadirin sekalian dimohon agar berdiri sejenak untuk menyanyikan lagu Indonesia Raya.", scoreWeight: 0 },
      { label: "C", content: "Hadirin dimohon berdiri sejenak untuk menyanyikan lagu Indonesia Raya.", scoreWeight: 5 },
      { label: "D", content: "Semua hadirin sekalian mohon supaya berdiri menyanyikan lagu Indonesia Raya.", scoreWeight: 0 },
      { label: "E", content: "Kepada para hadirin dimohon untuk agar berdiri menyanyikan lagu Indonesia Raya.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (Huruf Kapital EYD V)",
    content:
      "Menurut EYD Edisi V, penulisan huruf kapital pada nama geografis yang menyertai jenis atau produk khas berikut ini yang BENAR adalah...",
    explanation:
      "Menurut EYD V, huruf kapital TIDAK dipakai pada nama diri geografi yang digunakan sebagai nama jenis (jeruk bali, kacang bogor, gula jawa, kunci inggris). Namun dipakai bila menunjukkan asal daerah yang melekat pada nama geografi asli (Selat Sunda, Danau Toba).",
    options: [
      { label: "A", content: "Ibu membeli Jeruk Bali dan Kacang Bogor di pasar tradisional.", scoreWeight: 0 },
      { label: "B", content: "Teknisi itu meminjam Kunci Inggris untuk memperbaiki pipa air.", scoreWeight: 0 },
      { label: "C", content: "Kapal feri tersebut menyeberangi selat sunda pada dini hari.", scoreWeight: 0 },
      { label: "D", content: "Ia membawa oleh-oleh gula jawa dan jeruk bali setelah berkunjung ke Danau Toba.", scoreWeight: 5 },
      { label: "E", content: "Kami mendaki gunung semeru bersama rombongan dari Provinsi jawa timur.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (Konjungsi Antarkalimat)",
    content:
      "Penggunaan konjungsi antarkalimat beserta tanda komanya yang tepat sesuai EYD V terdapat pada kalimat...",
    explanation:
      "Konjungsi antarkalimat seperti 'Oleh karena itu,', 'Meskipun demikian,', dan 'Akan tetapi,' diletakkan di awal kalimat dan wajib diikuti tanda koma. 'Sedangkan' dan 'melainkan' adalah konjungsi intrakalimat, bukan antarkalimat.",
    options: [
      { label: "A", content: "Anggaran terbatas. Sedangkan kebutuhan infrastruktur desa sangat mendesak.", scoreWeight: 0 },
      { label: "B", content: "Cuaca sangat ekstrem. Oleh karena itu jadwal survei lapangan ditunda.", scoreWeight: 0 },
      { label: "C", content: "Jumlah pendaftar meningkat tajam. Oleh karena itu, panitia menambah kapasitas server ujian.", scoreWeight: 5 },
      { label: "D", content: "Ia tidak menyerah. Melainkan terus berlatih mengerjakan soal setiap malam.", scoreWeight: 0 },
      { label: "E", content: "Pelayanan telah didigitalisasi. Akan tetapi masih banyak warga belum tahu.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (Ide Pokok Paragraf)",
    content:
      "Bacalah paragraf berikut:\n'Transformasi digital layanan publik di daerah terpencil tidak cukup hanya mengandalkan peluncuran aplikasi baru. Tanpa ketersediaan jaringan internet yang stabil dan pendampingan literasi digital bagi warga, aplikasi justru berisiko menciptakan kesenjangan akses baru. Oleh sebab itu, pembangunan infrastruktur telekomunikasi dan edukasi masyarakat harus berjalan beriringan dengan digitalisasi birokrasi.'\nGagasan utama paragraf tersebut adalah...",
    explanation:
      "Paragraf berpola deduktif-campuran dengan inti gagasan bahwa transformasi digital layanan publik di daerah terpencil memerlukan dukungan infrastruktur jaringan dan literasi digital warga, bukan sekadar peluncuran aplikasi.",
    options: [
      { label: "A", content: "Peluncuran aplikasi daerah terpencil sebaiknya dihentikan sementara", scoreWeight: 0 },
      { label: "B", content: "Transformasi digital layanan publik harus diimbangi infrastruktur jaringan dan literasi digital warga", scoreWeight: 5 },
      { label: "C", content: "Masyarakat daerah terpencil tidak membutuhkan aplikasi pelayanan publik", scoreWeight: 0 },
      { label: "D", content: "Kesenjangan akses hanya disebabkan oleh mahalnya harga perangkat gawai", scoreWeight: 0 },
      { label: "E", content: "Pemerintah pusat bertanggung jawab penuh atas seluruh aplikasi daerah", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (Penulisan Gelar Akademik)",
    content:
      "Penulisan nama dan gelar akademik yang paling tepat sesuai EYD V adalah...",
    explanation:
      "Antara nama orang dan gelar di belakangnya dipisahkan tanda koma; antargelar di belakang nama dipisahkan tanda koma; singkatan S.H. dan M.Kn. memakai titik di tiap unsur.",
    options: [
      { label: "A", content: "Dr. Rina Kusuma S.H., M.Kn.", scoreWeight: 0 },
      { label: "B", content: "Dr. Rina Kusuma, S.H., M.Kn.", scoreWeight: 5 },
      { label: "C", content: "DR. Rina Kusuma, SH., MKn.", scoreWeight: 0 },
      { label: "D", content: "Dr, Rina Kusuma, S.H, M.Kn", scoreWeight: 0 },
      { label: "E", content: "Dr. Rina Kusuma, S.H. M.Kn.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (Peluluhan Awalan meN- / KTSP)",
    content:
      "Sesuai kaidah peluluhan fonem k, t, s, p pada imbuhan meN- (bila diikuti vokal), bentuk kata berimbuhan yang BENAR adalah...",
    explanation:
      "Huruf awal k, t, s, p yang diikuti huruf vokal luluh saat mendapat awalan meN-: pesona -> memesona, ubah -> mengubah, taat -> menaati, sukses -> menyukseskan. Pada gugus konsonan (kr, pr, st, tr) seperti kritik -> mengkritik tidak luluh. Maka 'memesona' dan 'menyukseskan' benar.",
    options: [
      { label: "A", content: "mempesona dan mensukseskan", scoreWeight: 0 },
      { label: "B", content: "memesona dan menyukseskan", scoreWeight: 5 },
      { label: "C", content: "merubah dan mentaati", scoreWeight: 0 },
      { label: "D", content: "mengritik dan memproduksi", scoreWeight: 0 },
      { label: "E", content: "mempengaruhi dan mengkonsumsi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (Penggunaan Huruf Miring)",
    content:
      "Menurut EYD V, penggunaan huruf miring (italik) yang TIDAK tepat adalah untuk menuliskan...",
    explanation:
      "Huruf miring dipakai untuk judul buku/majalah dalam kalimat, menegaskan/mengkhususkan huruf atau kata, serta kata bahasa daerah/asing yang belum diserap. Nama lembaga atau organisasi berbahasa asing tidak ditulis miring.",
    options: [
      { label: "A", content: "Judul buku dan nama surat kabar yang dikutip dalam tulisan", scoreWeight: 0 },
      { label: "B", content: "Kata atau ungkapan dalam bahasa daerah atau bahasa asing", scoreWeight: 0 },
      { label: "C", content: "Huruf atau bagian kata yang ingin ditegaskan dalam kalimat", scoreWeight: 0 },
      { label: "D", content: "Nama lembaga atau organisasi resmi berbahasa asing seperti World Health Organization", scoreWeight: 5 },
      { label: "E", content: "Nama ilmiah spesies seperti Oryza sativa", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (Penulisan Bilangan & Rupiah)",
    content:
      "Penulisan nilai mata uang rupiah yang sesuai dengan kaidah EYD V adalah...",
    explanation:
      "Simbol Rp ditulis tanpa titik dan tanpa spasi sebelum angka; pemisah ribuan memakai titik, dan desimal memakai koma: Rp250.000,00.",
    options: [
      { label: "A", content: "Rp. 250.000,00", scoreWeight: 0 },
      { label: "B", content: "Rp 250.000,-", scoreWeight: 0 },
      { label: "C", content: "Rp250.000,00", scoreWeight: 5 },
      { label: "D", content: "Rp.250,000.00", scoreWeight: 0 },
      { label: "E", content: "250.000 Rp", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (Kedudukan Bahasa Indonesia dalam UU)",
    content:
      "Undang-Undang yang secara khusus mengatur tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan termasuk kewajiban penggunaan Bahasa Indonesia dalam dokumen resmi negara adalah...",
    explanation:
      "UU Nomor 24 Tahun 2009 mengatur Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan, dan menjabarkan amanat Pasal 36 UUD 1945 mengenai Bahasa Negara.",
    options: [
      { label: "A", content: "UU Nomor 20 Tahun 2003", scoreWeight: 0 },
      { label: "B", content: "UU Nomor 24 Tahun 2009", scoreWeight: 5 },
      { label: "C", content: "UU Nomor 12 Tahun 2011", scoreWeight: 0 },
      { label: "D", content: "UU Nomor 14 Tahun 2008", scoreWeight: 0 },
      { label: "E", content: "UU Nomor 20 Tahun 2023", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (Kata Serapan & Padanan Resmi)",
    content:
      "Padanan istilah Bahasa Indonesia yang resmi menurut KBBI untuk kata asing 'download', 'upload', 'offline', dan 'online' secara berurutan adalah...",
    explanation:
      "Padanan baku Bahasa Indonesia: download = unduh, upload = unggah, offline = luring (luar jaringan), online = daring (dalam jaringan).",
    options: [
      { label: "A", content: "unggah, unduh, daring, luring", scoreWeight: 0 },
      { label: "B", content: "unduh, unggah, luring, daring", scoreWeight: 5 },
      { label: "C", content: "unduh, unggah, daring, luring", scoreWeight: 0 },
      { label: "D", content: "muat turun, muat naik, luring, daring", scoreWeight: 0 },
      { label: "E", content: "salin, kirim, luring, daring", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (Kalimat Tanpa Subjek / Baku)",
    content:
      "Kalimat berikut yang memiliki struktur Subjek dan Predikat secara jelas dan baku adalah...",
    explanation:
      "Menempatkan kata depan ('Bagi', 'Dalam', 'Kepada', 'Untuk') sebelum subjek menghilangkan fungsi subjek kalimat. Opsi D jelas memiliki Subjek ('Penelitian ini') dan Predikat ('membahas').",
    options: [
      { label: "A", content: "Bagi peserta yang terlambat tidak diperkenankan masuk ruang ujian.", scoreWeight: 0 },
      { label: "B", content: "Dalam rapat koordinasi kemarin membahas anggaran pelayanan publik.", scoreWeight: 0 },
      { label: "C", content: "Kepada seluruh pegawai harap mengisi daftar hadir sebelum pukul delapan.", scoreWeight: 0 },
      { label: "D", content: "Penelitian ini membahas efektivitas sistem kerja fleksibel pada instansi pemerintah.", scoreWeight: 5 },
      { label: "E", content: "Untuk mengatasi kemacetan membutuhkan transportasi massal yang terintegrasi.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bahasa-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bahasa Negara (Penulisan Partikel 'pun')",
    content:
      "Penulisan partikel 'pun' yang benar sesuai kaidah EYD V terdapat pada kalimat...",
    explanation:
      "Partikel 'pun' ditulis terpisah dari kata yang mendahuluinya (apa pun, siapa pun, satu kali pun), kecuali pada 12 kata penghubung yang sudah dianggap padu (adapun, andaipun, ataupun, bagaimanapun, biarpun, jikapun, kalaupun, kendatipun, maupun, meskipun, sekalipun [bermakna walaupun], sungguhpun, walaupun).",
    options: [
      { label: "A", content: "Apapun keputusannya, tim tetap bekerja profesional.", scoreWeight: 0 },
      { label: "B", content: "Siapapun yang melanggar kode etik akan dikenai sanksi tegas.", scoreWeight: 0 },
      { label: "C", content: "Meskipun hujan deras, pelayanan kepada masyarakat tetap berjalan, dan apa pun kendalanya segera dicari solusinya.", scoreWeight: 5 },
      { label: "D", content: "Meski pun lelah, ia tetap menyelesaikan laporan hingga tuntas.", scoreWeight: 0 },
      { label: "E", content: "Baik pegawai senior mau pun junior wajib mengikuti pelatihan ini.", scoreWeight: 0 },
    ],
  },

  // ================= 2. PILAR NEGARA (12 SOAL) =================
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi TWK BKN: Pilar Negara (Kewenangan Mahkamah Konstitusi)",
    content:
      "Berdasarkan Pasal 24C ayat (1) UUD NRI Tahun 1945, pengujian peraturan perundang-undangan di bawah undang-undang (misalnya Peraturan Pemerintah atau Peraturan Daerah) terhadap undang-undang merupakan kewenangan...",
    explanation:
      "Mahkamah Konstitusi (MK) berwenang menguji Undang-Undang terhadap UUD 1945 (Pasal 24C ayat 1). Sedangkan Mahkamah Agung (MA) berwenang menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang (Pasal 24A ayat 1).",
    options: [
      { label: "A", content: "Mahkamah Konstitusi (MK)", scoreWeight: 0 },
      { label: "B", content: "Mahkamah Agung (MA)", scoreWeight: 5 },
      { label: "C", content: "Komisi Yudisial (KY)", scoreWeight: 0 },
      { label: "D", content: "Dewan Perwakilan Rakyat (DPR)", scoreWeight: 0 },
      { label: "E", content: "Majelis Permusyawaratan Rakyat (MPR)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi TWK BKN: Pilar Negara (Amandemen UUD 1945)",
    content:
      "Ketentuan mengenai bentuk Negara Kesatuan Republik Indonesia yang secara tegas dinyatakan tidak dapat dilakukan perubahan tercantum dalam UUD NRI Tahun 1945 pada...",
    explanation:
      "Pasal 37 ayat (5) UUD NRI Tahun 1945 hasil Amandemen Keempat menegaskan bahwa khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan.",
    options: [
      { label: "A", content: "Pasal 1 ayat (1)", scoreWeight: 0 },
      { label: "B", content: "Pasal 18 ayat (1)", scoreWeight: 0 },
      { label: "C", content: "Pasal 25A", scoreWeight: 0 },
      { label: "D", content: "Pasal 37 ayat (5)", scoreWeight: 5 },
      { label: "E", content: "Aturan Tambahan Pasal II", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi TWK BKN: Pilar Negara (Hierarki Peraturan UU 12/2011)",
    content:
      "Menurut Pasal 7 ayat (1) UU Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan, urutan hierarki yang benar setelah Undang-Undang / Perppu adalah...",
    explanation:
      "Urutan lengkap Pasal 7 ayat (1) UU 12/2011: (1) UUD NRI 1945, (2) Ketetapan MPR, (3) UU/Perppu, (4) Peraturan Pemerintah (PP), (5) Peraturan Presiden (Perpres), (6) Perda Provinsi, (7) Perda Kabupaten/Kota.",
    options: [
      { label: "A", content: "Peraturan Presiden -> Peraturan Pemerintah -> Peraturan Daerah", scoreWeight: 0 },
      { label: "B", content: "Peraturan Pemerintah -> Peraturan Presiden -> Perda Provinsi -> Perda Kabupaten/Kota", scoreWeight: 5 },
      { label: "C", content: "Peraturan Menteri -> Peraturan Pemerintah -> Peraturan Presiden", scoreWeight: 0 },
      { label: "D", content: "Ketetapan MPR -> Peraturan Pemerintah -> Peraturan Presiden", scoreWeight: 0 },
      { label: "E", content: "Peraturan Pemerintah -> Peraturan Menteri -> Perda Provinsi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi TWK BKN: Pilar Negara (Kewenangan Presiden & Pertimbangan DPR/MA)",
    content:
      "Berdasarkan Pasal 14 UUD NRI Tahun 1945, dalam memberikan grasi dan rehabilitasi, Presiden memperhatikan pertimbangan...",
    explanation:
      "Pasal 14 ayat (1): Presiden memberi grasi dan rehabilitasi dengan memperhatikan pertimbangan Mahkamah Agung (MA). Pasal 14 ayat (2): Presiden memberi amnesti dan abolisi dengan memperhatikan pertimbangan DPR.",
    options: [
      { label: "A", content: "Dewan Perwakilan Rakyat (DPR)", scoreWeight: 0 },
      { label: "B", content: "Mahkamah Agung (MA)", scoreWeight: 5 },
      { label: "C", content: "Mahkamah Konstitusi (MK)", scoreWeight: 0 },
      { label: "D", content: "Komisi Yudisial (KY)", scoreWeight: 0 },
      { label: "E", content: "Majelis Permusyawaratan Rakyat (MPR)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi TWK BKN: Pilar Negara (Urusan Pemerintahan Absolut Pusat)",
    content:
      "Menurut UU Nomor 23 Tahun 2014 tentang Pemerintahan Daerah, manakah yang termasuk 6 urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat?",
    explanation:
      "6 urusan pemerintahan absolut menurut Pasal 10 ayat (1) UU 23/2014: politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama. Pendidikan, kesehatan, dan pariwisata adalah urusan konkuren.",
    options: [
      { label: "A", content: "Pendidikan dasar, kesehatan, dan pariwisata daerah", scoreWeight: 0 },
      { label: "B", content: "Politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama", scoreWeight: 5 },
      { label: "C", content: "Pertanian, kelautan, perikanan, dan kehutanan", scoreWeight: 0 },
      { label: "D", content: "Pekerjaan umum, perumahan rakyat, dan ketenteraman umum", scoreWeight: 0 },
      { label: "E", content: "Ketenagakerjaan, koperasi, UKM, dan penanaman modal", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi TWK BKN: Pilar Negara (Dimensi Pancasila sebagai Ideologi Terbuka)",
    content:
      "Kemampuan nilai-nilai Pancasila untuk dijabarkan secara luwes ke dalam norma peraturan perundang-undangan dan kebijakan publik sesuai perkembangan zaman tanpa mengubah nilai dasarnya disebut dimensi...",
    explanation:
      "Pancasila sebagai ideologi terbuka memiliki 3 dimensi (Alfian): (1) Realitas (berakar dari nilai nyata masyarakat), (2) Idealitas (mengandung cita-cita luhur), dan (3) Fleksibilitas/Pengembangan (mampu menyesuaikan perkembangan zaman melalui nilai instrumental dan praksis).",
    options: [
      { label: "A", content: "Dimensi realitas", scoreWeight: 0 },
      { label: "B", content: "Dimensi idealitas", scoreWeight: 0 },
      { label: "C", content: "Dimensi fleksibilitas", scoreWeight: 5 },
      { label: "D", content: "Dimensi dogmatis", scoreWeight: 0 },
      { label: "E", content: "Dimensi normatif kaku", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi TWK BKN: Pilar Negara (BPK & Pemeriksaan Keuangan Negara)",
    content:
      "Berdasarkan Pasal 23E ayat (2) UUD NRI Tahun 1945, hasil pemeriksaan pengelolaan dan tanggung jawab keuangan negara oleh Badan Pemeriksa Keuangan (BPK) diserahkan kepada...",
    explanation:
      "Pasal 23E ayat (2) UUD 1945 menyatakan hasil pemeriksaan keuangan negara diserahkan kepada DPR, DPD, dan DPRD sesuai dengan kewenangannya.",
    options: [
      { label: "A", content: "Presiden dan Menteri Keuangan saja", scoreWeight: 0 },
      { label: "B", content: "DPR, DPD, dan DPRD sesuai dengan kewenangannya", scoreWeight: 5 },
      { label: "C", content: "Mahkamah Agung dan Kejaksaan Agung", scoreWeight: 0 },
      { label: "D", content: "Komisi Pemberantasan Korupsi secara eksklusif", scoreWeight: 0 },
      { label: "E", content: "MPR dan Mahkamah Konstitusi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi TWK BKN: Pilar Negara (Bhinneka Tunggal Ika)",
    content:
      "Semboyan Bhinneka Tunggal Ika yang diadopsi sebagai lambang persatuan bangsa Indonesia berasal dari kitab Sutasoma karya Mpu Tantular pada masa Kerajaan Majapahit. Prinsip utama penerapan Bhinneka Tunggal Ika dalam kehidupan bernegara adalah...",
    explanation:
      "Prinsip Bhinneka Tunggal Ika bersifat inklusif, tidak sektarian, dan konvergen (mencari titik temu persatuan di tengah keragaman tanpa menyeragamkan atau menghapus identitas budaya yang beragam).",
    options: [
      { label: "A", content: "Menyeragamkan seluruh adat istiadat daerah agar identik dengan satu budaya mayoritas", scoreWeight: 0 },
      { label: "B", content: "Bersifat inklusif, nonsektarian, dan konvergen untuk menjaga persatuan di tengah keragaman", scoreWeight: 5 },
      { label: "C", content: "Memisahkan wilayah permukiman berdasarkan latar belakang suku dan agama", scoreWeight: 0 },
      { label: "D", content: "Mengutamakan kepentingan kelompok daerah asal di atas kepentingan nasional", scoreWeight: 0 },
      { label: "E", content: "Menolak seluruh budaya daerah demi modernisasi global", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi TWK BKN: Pilar Negara (Hak DPR dalam UUD 1945)",
    content:
      "Hak Dewan Perwakilan Rakyat (DPR) untuk melakukan penyelidikan terhadap pelaksanaan suatu undang-undang atau kebijakan pemerintah yang penting, strategis, dan berdampak luas pada kehidupan bermasyarakat yang diduga bertentangan dengan peraturan perundang-undangan disebut...",
    explanation:
      "Pasal 20A ayat (2) UUD 1945: (1) Hak interpelasi = meminta keterangan pemerintah, (2) Hak angket = melakukan penyelidikan, (3) Hak menyatakan pendapat = menyatakan pendapat atas kebijakan/kejadian luar biasa.",
    options: [
      { label: "A", content: "Hak interpelasi", scoreWeight: 0 },
      { label: "B", content: "Hak angket", scoreWeight: 5 },
      { label: "C", content: "Hak imunitas", scoreWeight: 0 },
      { label: "D", content: "Hak inisiatif", scoreWeight: 0 },
      { label: "E", content: "Hak budget", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi TWK BKN: Pilar Negara (Pembukaan UUD 1945 Alinea IV)",
    content:
      "Tujuan nasional Negara Kesatuan Republik Indonesia sebagaimana tercantum dalam Alinea IV Pembukaan UUD NRI Tahun 1945 meliputi empat pokok, KECUALI...",
    explanation:
      "Empat tujuan negara pada Alinea IV Pembukaan UUD 1945 adalah: (1) melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia, (2) memajukan kesejahteraan umum, (3) mencerdaskan kehidupan bangsa, dan (4) ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial.",
    options: [
      { label: "A", content: "Melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia", scoreWeight: 0 },
      { label: "B", content: "Memajukan kesejahteraan umum", scoreWeight: 0 },
      { label: "C", content: "Mencerdaskan kehidupan bangsa", scoreWeight: 0 },
      { label: "D", content: "Ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial", scoreWeight: 0 },
      { label: "E", content: "Membangun aliansi pakta pertahanan militer dengan blok adidaya dunia", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi TWK BKN: Pilar Negara (Pasal 33 UUD 1945 Perekonomian)",
    content:
      "Prinsip demokrasi ekonomi yang ditegaskan dalam Pasal 33 ayat (4) UUD NRI Tahun 1945 memuat nilai-nilai berikut, termasuk efisiensi berkeadilan, berkelanjutan, berwawasan lingkungan, kemandirian, serta...",
    explanation:
      "Pasal 33 ayat (4) UUD 1945 berbunyi: Perekonomian nasional diselenggarakan berdasar atas demokrasi ekonomi dengan prinsip kebersamaan, efisiensi berkeadilan, berkelanjutan, berwawasan lingkungan, kemandirian, serta dengan menjaga keseimbangan kemajuan dan kesatuan ekonomi nasional.",
    options: [
      { label: "A", content: "Kebebasan monopoli pasar oleh korporasi swasta besar", scoreWeight: 0 },
      { label: "B", content: "Menjaga keseimbangan kemajuan dan kesatuan ekonomi nasional", scoreWeight: 5 },
      { label: "C", content: "Penghapusan peran koperasi dan badan usaha milik negara", scoreWeight: 0 },
      { label: "D", content: "Penguasaan seluruh cabang produksi oleh pihak asing", scoreWeight: 0 },
      { label: "E", content: "Pemusatan pertumbuhan ekonomi hanya di ibu kota negara", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-pilar-negara",
    sourceNote: "Kisi-kisi TWK BKN: Pilar Negara (Sistem Presidensial Indonesia)",
    content:
      "Salah satu ciri utama sistem pemerintahan presidensial yang dianut Indonesia menurut UUD NRI Tahun 1945 pasca-amandemen adalah...",
    explanation:
      "Dalam sistem presidensial Indonesia, Presiden dipilih langsung oleh rakyat untuk masa jabatan tetap 5 tahun (fixed term), berkedudukan sebagai kepala negara sekaligus kepala pemerintahan, dan menteri bertanggung jawab kepada Presiden, bukan kepada DPR.",
    options: [
      { label: "A", content: "Menteri-menteri diangkat dan bertanggung jawab langsung kepada DPR", scoreWeight: 0 },
      { label: "B", content: "Presiden dapat membubarkan DPR apabila RAPBN ditolak", scoreWeight: 0 },
      { label: "C", content: "Presiden berkedudukan sebagai kepala negara sekaligus kepala pemerintahan dengan masa jabatan tetap", scoreWeight: 5 },
      { label: "D", content: "Kepala pemerintahan dipegang oleh Perdana Menteri dari partai pemenang pemilu", scoreWeight: 0 },
      { label: "E", content: "DPR dapat menjatuhkan Presiden kapan saja melalui mosi tidak percaya politik", scoreWeight: 0 },
    ],
  },

  // ================= 3. INTEGRITAS & STUDI KASUS ASN (5 SOAL) =================
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi TWK BKN: Integritas (Gratifikasi UU Tipikor)",
    content:
      "Seorang Pejabat Pembuat Komitmen (PPK) menerima kiriman parsel mewah dan voucer hotel dari rekanan pemenang tender yang dikirim ke rumah pribadinya saat hari raya. Sesuai Pasal 12B dan 12C UU Nomor 20 Tahun 2001 tentang Pemberantasan Tindak Pidana Korupsi, agar tidak terjerat pidana gratifikasi, batas waktu pelaporan penerimaan gratifikasi tersebut kepada KPK adalah paling lambat...",
    explanation:
      "Berdasarkan Pasal 12C ayat (2) UU Tipikor, pelaporan gratifikasi wajib disampaikan kepada KPK (atau melalui Unit Pengendalian Gratifikasi instansi) paling lambat 30 hari kerja terhitung sejak tanggal gratifikasi tersebut diterima.",
    options: [
      { label: "A", content: "7 hari kalender sejak diterima", scoreWeight: 0 },
      { label: "B", content: "14 hari kerja sejak diterima", scoreWeight: 0 },
      { label: "C", content: "30 hari kerja sejak tanggal gratifikasi diterima", scoreWeight: 5 },
      { label: "D", content: "60 hari kalender sejak diterima", scoreWeight: 0 },
      { label: "E", content: "Akhir tahun anggaran berjalan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi TWK BKN: Integritas (Benturan Kepentingan / Conflict of Interest)",
    content:
      "Anda ditunjuk menjadi ketua panitia seleksi vendor pengadaan perangkat laboratorium senilai Rp2 miliar. Saat memeriksa daftar peserta lelang, ternyata salah satu perusahaan dimiliki oleh kakak kandung Anda. Tindakan berintegritas yang paling tepat adalah...",
    explanation:
      "Menghadapi benturan kepentingan (conflict of interest), prinsip tata kelola yang bersih mewajibkan pejabat mengungkapkan secara tertulis hubungan afiliasi tersebut kepada atasan dan mengundurkan diri dari proses penilaian/keputusan agar objektivitas terjaga.",
    options: [
      { label: "A", content: "Tetap memimpin seleksi sambil berjanji dalam hati akan menilai secara objektif", scoreWeight: 0 },
      { label: "B", content: "Mengungkapkan potensi benturan kepentingan secara resmi kepada pimpinan dan mengajukan pengunduran diri dari panitia seleksi", scoreWeight: 5 },
      { label: "C", content: "Langsung menggugurkan perusahaan kakak kandung secara sepihak tanpa berita acara", scoreWeight: 0 },
      { label: "D", content: "Meminta kakak kandung mengganti nama direktur di akta perusahaan agar tidak ketahuan", scoreWeight: 0 },
      { label: "E", content: "Menyerahkan skor penilaian kepada staf bawahan namun tetap menandatangani penetapan pemenang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi TWK BKN: Integritas (UU ASN No. 20 Tahun 2023)",
    content:
      "Dalam UU Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara, nilai dasar ASN yang menjadi pedoman perilaku seluruh PNS dan PPPK secara nasional dikodifikasikan dalam akronim...",
    explanation:
      "Pasal 4 UU Nomor 20 Tahun 2023 menetapkan nilai dasar ASN adalah BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif.",
    options: [
      { label: "A", content: "ANEKA", scoreWeight: 0 },
      { label: "B", content: "BerAKHLAK", scoreWeight: 5 },
      { label: "C", content: "PASTI", scoreWeight: 0 },
      { label: "D", content: "SMART", scoreWeight: 0 },
      { label: "E", content: "PRIMA", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi TWK BKN: Integritas (Whistleblowing System)",
    content:
      "Seorang staf keuangan menemukan bukti transfer fiktif perjalanan dinas yang dilakukan oleh pejabat di unitnya. Sikap integritas yang tepat serta terukur secara hukum adalah...",
    explanation:
      "Mengumpulkan bukti pendukung secara sah dan melaporkannya melalui saluran resmi (Whistleblowing System / Inspektorat / APIP) menjamin perlindungan pelapor serta penindakan sesuai prosedur hukum.",
    options: [
      { label: "A", content: "Diam saja demi menjaga keharmonisan suasana kantor dan karir pribadi", scoreWeight: 0 },
      { label: "B", content: "Menyebarkan dokumen rahasia keuangan tersebut secara anonim di kolom komentar media sosial", scoreWeight: 0 },
      { label: "C", content: "Mengamankan bukti objektif dan melaporkannya melalui mekanisme Whistleblowing System atau APIP/Inspektorat resmi", scoreWeight: 5 },
      { label: "D", content: "Meminta bagian dari dana fiktif tersebut agar tidak melaporkan temuannya", scoreWeight: 0 },
      { label: "E", content: "Mengubah catatan pembukuan agar kesalahan tersebut tidak terlihat saat audit", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-integritas",
    sourceNote: "Kisi-kisi TWK BKN: Integritas (Nilai Antikorupsi KPK)",
    content:
      "KPK merumuskan 9 nilai integritas antikorupsi yang sering disingkat 'Jumat Bersepeda KK'. Tiga nilai inti (core values) yang menjadi fondasi perilaku integritas tersebut adalah...",
    explanation:
      "9 nilai antikorupsi KPK terdiri atas 3 nilai inti (Jujur, Disiplin, Tanggung Jawab), 3 nilai etos kerja (Mandiri, Kerja Keras, Sederhana), dan 3 nilai sikap (Berani, Peduli, Adil).",
    options: [
      { label: "A", content: "Jujur, Disiplin, dan Tanggung Jawab", scoreWeight: 5 },
      { label: "B", content: "Cepat, Tepat, dan Murah", scoreWeight: 0 },
      { label: "C", content: "Kaya, Populer, dan Berkuasa", scoreWeight: 0 },
      { label: "D", content: "Loyal, Patuh, dan Tertutup", scoreWeight: 0 },
      { label: "E", content: "Tegas, Keras, dan Mutlak", scoreWeight: 0 },
    ],
  },

  // ================= 4. BELA NEGARA & WAWASAN NUSANTARA (5 SOAL) =================
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bela Negara (Ancaman Nirmiliter & Siber)",
    content:
      "Serangan ransomware terhadap pusat data layanan publik nasional yang melumpuhkan pelayanan imigrasi dan kependudukan termasuk kategori ancaman...",
    explanation:
      "Menurut UU Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara (UU 23/2019), serangan siber yang tidak menggunakan kekuatan bersenjata namun mengancam kedaulatan dan keselamatan bangsa termasuk ancaman nirmiliter (atau bagian dari ancaman hibrida bila dipadukan).",
    options: [
      { label: "A", content: "Ancaman militer konvensional", scoreWeight: 0 },
      { label: "B", content: "Ancaman nirmiliter berdimensi teknologi informasi dan siber", scoreWeight: 5 },
      { label: "C", content: "Pelanggaran ketertiban lalu lintas biasa", scoreWeight: 0 },
      { label: "D", content: "Bencana alam geologis", scoreWeight: 0 },
      { label: "E", content: "Sengketa dagang perdata semata", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bela Negara (Deklarasi Djuanda & UNCLOS 1982)",
    content:
      "Perjuangan diplomasi Indonesia untuk diakui sebagai Negara Kepulauan (Archipelagic State) berawal dari Deklarasi Djuanda 13 Desember 1957 dan akhirnya mendapat pengakuan hukum internasional melalui...",
    explanation:
      "Konsep Negara Kepulauan dari Deklarasi Djuanda 1957 diakui secara resmi dalam hukum laut internasional melalui Konvensi Hukum Laut PBB (UNCLOS) 1982, yang diratifikasi Indonesia lewat UU Nomor 17 Tahun 1985.",
    options: [
      { label: "A", content: "Konferensi Meja Bundar 1949", scoreWeight: 0 },
      { label: "B", content: "Konvensi Hukum Laut PBB (UNCLOS) Tahun 1982", scoreWeight: 5 },
      { label: "C", content: "Deklarasi Bangkok Tahun 1967", scoreWeight: 0 },
      { label: "D", content: "Piagam Jakarta Tahun 1945", scoreWeight: 0 },
      { label: "E", content: "Perjanjian Renville Tahun 1948", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bela Negara (5 Nilai Dasar Bela Negara)",
    content:
      "Seorang ASN yang aktif mengikuti pelatihan keamanan data, rutin berolahraga menjaga kebugaran agar siap ditugaskan ke wilayah perbatasan, dan bangga membeli produk UMKM lokal sedang mengamalkan nilai dasar Bela Negara terutama...",
    explanation:
      "Lima nilai dasar Bela Negara (UU 23/2019): (1) Cinta Tanah Air (bangga produk dalam negeri), (2) Sadar Berbangsa dan Bernegara, (3) Setia pada Pancasila, (4) Rela Berkorban, dan (5) Kemampuan Awal Bela Negara (kesiapan fisik dan kompetensi profesi).",
    options: [
      { label: "A", content: "Cinta Tanah Air dan Kemampuan Awal Bela Negara", scoreWeight: 5 },
      { label: "B", content: "Eksklusivisme daerah dan penolakan teknologi", scoreWeight: 0 },
      { label: "C", content: "Wajib militer bersenjata bagi seluruh warga sipil", scoreWeight: 0 },
      { label: "D", content: "Sentralisasi kekuasaan ekonomi di sektor swasta asing", scoreWeight: 0 },
      { label: "E", content: "Pengabdian khusus hanya bagi prajurit TNI", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bela Negara (Zona Ekonomi Eksklusif)",
    content:
      "Batas Zona Ekonomi Eksklusif (ZEE) Indonesia yang diukur dari garis pangkal kepulauan di mana Indonesia memiliki hak berdaulat untuk eksplorasi dan eksploitasi sumber daya alam lautnya adalah sejauh...",
    explanation:
      "Menurut UNCLOS 1982 dan UU Nomor 5 Tahun 1983, lebar Laut Teritorial adalah 12 mil laut, Zona Tambahan 24 mil laut, dan Zona Ekonomi Eksklusif (ZEE) adalah 200 mil laut dari garis pangkal.",
    options: [
      { label: "A", content: "12 mil laut", scoreWeight: 0 },
      { label: "B", content: "24 mil laut", scoreWeight: 0 },
      { label: "C", content: "100 mil laut", scoreWeight: 0 },
      { label: "D", content: "200 mil laut", scoreWeight: 5 },
      { label: "E", content: "350 mil laut", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-bela-negara",
    sourceNote: "Kisi-kisi TWK BKN: Bela Negara (Sishankamrata Pasal 30 UUD 1945)",
    content:
      "Dalam Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) menurut Pasal 30 ayat (2) UUD NRI Tahun 1945, kedudukan rakyat adalah sebagai...",
    explanation:
      "Pasal 30 ayat (2) UUD 1945 menyatakan usaha pertahanan dan keamanan negara dilaksanakan melalui Sishankamrata oleh TNI dan Polri sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung.",
    options: [
      { label: "A", content: "Kekuatan utama menggantikan TNI", scoreWeight: 0 },
      { label: "B", content: "Kekuatan pendukung", scoreWeight: 5 },
      { label: "C", content: "Pengamat netral di luar sistem pertahanan", scoreWeight: 0 },
      { label: "D", content: "Komando pengendali operasi militer", scoreWeight: 0 },
      { label: "E", content: "Pasukan khusus penjaga perbatasan", scoreWeight: 0 },
    ],
  },

  // ================= 5. NASIONALISME & SEJARAH DIPLOMASI (4 SOAL) =================
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi TWK BKN: Nasionalisme (Konferensi Asia Afrika 1955)",
    content:
      "Konferensi Asia Afrika (KAA) tahun 1955 di Bandung yang melahirkan Dasasila Bandung merupakan bukti nyata politik luar negeri bebas aktif Indonesia yang bertujuan utama...",
    explanation:
      "KAA 1955 digagas Indonesia bersama India, Pakistan, Burma, dan Sri Lanka untuk menggalang solidaritas bangsa-bangsa Asia-Afrika menentang kolonialisme/imperialisme serta mendorong perdamaian dunia di tengah Perang Dingin.",
    options: [
      { label: "A", content: "Membentuk pakta militer bersama Blok Timur melawan Blok Barat", scoreWeight: 0 },
      { label: "B", content: "Menggalang solidaritas bangsa Asia-Afrika menentang kolonialisme dan mewujudkan perdamaian dunia", scoreWeight: 5 },
      { label: "C", content: "Menutup hubungan dagang negara berkembang dengan Eropa", scoreWeight: 0 },
      { label: "D", content: "Menggantikan peran Perserikatan Bangsa-Bangsa secara permanen", scoreWeight: 0 },
      { label: "E", content: "Menyeragamkan sistem pemerintahan seluruh negara Asia menjadi federal", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi TWK BKN: Nasionalisme (PDRI Bukittinggi)",
    content:
      "Ketika ibu kota Yogyakarta diduduki Belanda dan Presiden Soekarno beserta Wakil Presiden Moh. Hatta ditawan pada Agresi Militer Belanda II (19 Desember 1948), mandat pembentukan Pemerintahan Darurat Republik Indonesia (PDRI) di Bukittinggi diemban oleh...",
    explanation:
      "Mr. Sjafruddin Prawiranegara memimpin PDRI di Sumatra Barat sejak 19 Desember 1948 hingga 13 Juli 1949 untuk membuktikan kepada dunia internasional bahwa pemerintahan Republik Indonesia tetap eksis dan berdaulat.",
    options: [
      { label: "A", content: "Sutan Sjahrir", scoreWeight: 0 },
      { label: "B", content: "Mr. Sjafruddin Prawiranegara", scoreWeight: 5 },
      { label: "C", content: "Amir Sjarifuddin", scoreWeight: 0 },
      { label: "D", content: "Mohammad Natsir", scoreWeight: 0 },
      { label: "E", content: "Agus Salim", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi TWK BKN: Nasionalisme (Nasionalisme vs Chauvinisme)",
    content:
      "Perbedaan mendasar antara sikap nasionalisme Indonesia (berdasarkan Pancasila) dengan chauvinisme adalah...",
    explanation:
      "Nasionalisme Indonesia memadukan cinta tanah air dengan sila kedua (Kemanusiaan yang adil dan beradab), sehingga mencintai bangsa sendiri tanpa merendahkan bangsa lain. Chauvinisme adalah cinta tanah air berlebihan yang menganggap bangsa lain lebih rendah.",
    options: [
      { label: "A", content: "Nasionalisme menolak kerja sama internasional, sedangkan chauvinisme mendukungnya", scoreWeight: 0 },
      { label: "B", content: "Nasionalisme Indonesia mencintai tanah air sekaligus menghormati harkat dan martabat bangsa lain, sedangkan chauvinisme merendahkan bangsa lain", scoreWeight: 5 },
      { label: "C", content: "Nasionalisme hanya berlaku saat perang, sedangkan chauvinisme berlaku di masa damai", scoreWeight: 0 },
      { label: "D", content: "Chauvinisme mengutamakan toleransi suku, sedangkan nasionalisme mengutamakan satu daerah", scoreWeight: 0 },
      { label: "E", content: "Keduanya memiliki arti dan dampak yang sama dalam hubungan antarbangsa", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "twk-nasionalisme",
    sourceNote: "Kisi-kisi TWK BKN: Nasionalisme (Perjanjian Roem-Royen & KMB)",
    content:
      "Perundingan diplomatik pada tahun 1949 di Den Haag yang menghasilkan pengakuan kedaulatan Indonesia oleh Kerajaan Belanda pada tanggal 27 Desember 1949 adalah...",
    explanation:
      "Konferensi Meja Bundar (KMB) di Den Haag (23 Agustus sampai 2 November 1949) dengan delegasi Indonesia dipimpin Drs. Moh. Hatta menghasilkan penyerahan dan pengakuan kedaulatan pada 27 Desember 1949.",
    options: [
      { label: "A", content: "Perundingan Linggarjati", scoreWeight: 0 },
      { label: "B", content: "Perjanjian Renville", scoreWeight: 0 },
      { label: "C", content: "Konferensi Meja Bundar (KMB)", scoreWeight: 5 },
      { label: "D", content: "Perjanjian New York", scoreWeight: 0 },
      { label: "E", content: "Perundingan Hooge Veluwe", scoreWeight: 0 },
    ],
  },
];
