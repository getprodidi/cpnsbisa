export type TiuTrickCategory = "hitung-deret" | "soal-cerita" | "verbal" | "figural";

export interface TiuTrickOption {
  label: "A" | "B" | "C" | "D" | "E";
  text: string;
}

export interface TiuTrickItem {
  id: string;
  episodeLabel: string;
  category: TiuTrickCategory;
  categoryLabel: string;
  /** Exact topic name in Prisma `Topic` table for 1-click drill deep linking. */
  topicName: string;
  title: string;
  solveTime: string;
  formulaTitle: string;
  formulaCode: string;
  trapWarning: string;
  steps: string[];
  practice: {
    source: string;
    question: string;
    image?: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
    options: TiuTrickOption[];
    correctLabel: "A" | "B" | "C" | "D" | "E";
    rationale: string;
  };
}

export const TIU_TRICK_CATEGORIES: Array<{ id: "all" | TiuTrickCategory; label: string }> = [
  { id: "all", label: "Semua" },
  { id: "hitung-deret", label: "Hitung & Deret" },
  { id: "soal-cerita", label: "Soal Cerita" },
  { id: "verbal", label: "Verbal & Logika" },
  { id: "figural", label: "Figural Visual" },
];

export const TIU_QUICK_TABLES = {
  ejoty: [
    { letter: "E", num: 5 },
    { letter: "J", num: 10 },
    { letter: "O", num: 15 },
    { letter: "T", num: 20 },
    { letter: "Y", num: 25 },
  ],
  pecahanPer8: [
    { pct: "12,5%", frac: "1/8" },
    { pct: "25%", frac: "1/4" },
    { pct: "37,5%", frac: "3/8" },
    { pct: "50%", frac: "1/2" },
    { pct: "62,5%", frac: "5/8" },
    { pct: "75%", frac: "3/4" },
    { pct: "87,5%", frac: "7/8" },
    { pct: "33,3%", frac: "1/3" },
  ],
  kecepatan: [
    {
      label: "Berpapasan (Saling Mendekat)",
      rule: "W = Jarak / (V1 + V2)",
      note: "Kecepatan DITAMBAH karena jarak cepat habis",
    },
    {
      label: "Menyusul (Searah, Jam Beda)",
      rule: "W = Jarak Duluan / (V2 - V1)",
      note: "Kecepatan DIKURANG; tambahkan W ke jam yang menyusul",
    },
  ],
} as const;

export const TIU_TRICKS: TiuTrickItem[] = [
  {
    id: "selisih-kuadrat",
    episodeLabel: "Bedah TIU Eps. 1",
    category: "hitung-deret",
    categoryLabel: "Hitung & Deret",
    topicName: "Numerik: Berhitung & Deret Angka",
    title: "Selisih Kuadrat Kilat (a^2 - b^2)",
    solveTime: "3 detik",
    formulaTitle: "Rumus Identitas",
    formulaCode: "a^2 - b^2 = (a + b) x (a - b)",
    trapWarning:
      "Jangan kuadratkan satu per satu (85 x 85 = 7.225 lalu kurang 225). Terlalu lama dan banyak peserta salah berhenti di 7.225.",
    steps: [
      "Jumlahkan kedua bilangan: 85 + 15 = 100.",
      "Kurangkan kedua bilangan: 85 - 15 = 70.",
      "Kalikan langsung: 100 x 70 = 7.000.",
    ],
    practice: {
      source: "Tryout Akbar SKD Paket 3 • No. 32",
      question: "Hasil dari 85^2 - 15^2 adalah...",
      options: [
        { label: "A", text: "6.400" },
        { label: "B", text: "6.800" },
        { label: "C", text: "7.000" },
        { label: "D", text: "7.225" },
        { label: "E", text: "7.500" },
      ],
      correctLabel: "C",
      rationale: "(85 + 15) x (85 - 15) = 100 x 70 = 7.000 (C).",
    },
  },
  {
    id: "pecahan-istimewa",
    episodeLabel: "Bedah TIU Eps. 4",
    category: "hitung-deret",
    categoryLabel: "Hitung & Deret",
    topicName: "Numerik: Berhitung & Deret Angka",
    title: "Konversi Persen Per-8 ke Pecahan",
    solveTime: "4 detik",
    formulaTitle: "Patokan Wajib Hafal",
    formulaCode: "12,5% = 1/8 | 37,5% = 3/8 | 62,5% = 5/8 | 87,5% = 7/8",
    trapWarning:
      "Menghitung 37,5/100 x 480 secara bersusun memakan waktu 25 detik lebih dan rawan salah geser koma.",
    steps: [
      "Ubah 37,5% langsung menjadi 3/8.",
      "Bagi 480 dengan 8 = 60, lalu kali 3 = 180.",
      "Hitung 1/4 x 120 = 30, jumlahkan 180 + 30 = 210.",
    ],
    practice: {
      source: "Tryout SKD Terpadu (Ringkas) • No. 17",
      question: "Hasil dari 37,5% x 480 + 1/4 x 120 adalah...",
      options: [
        { label: "A", text: "190" },
        { label: "B", text: "200" },
        { label: "C", text: "210" },
        { label: "D", text: "220" },
        { label: "E", text: "240" },
      ],
      correctLabel: "C",
      rationale: "(3/8 x 480) + (1/4 x 120) = 180 + 30 = 210 (C).",
    },
  },
  {
    id: "deret-dua-larik",
    episodeLabel: "Bedah TIU Eps. 5",
    category: "hitung-deret",
    categoryLabel: "Hitung & Deret",
    topicName: "Numerik: Berhitung & Deret Angka",
    title: "Pisahkan Deret 2 Larik Selang-Seling",
    solveTime: "3 detik",
    formulaTitle: "Ciri Deret 2 Larik",
    formulaCode: "Angka naik-turun tidak beraturan -> pisah urutan ganjil & genap",
    trapWarning:
      "Jangan tertipu melihat suku ke-7 (16) lalu buru-buru dikali dua menjadi 32 (Opsi E). Cek dulu posisi kotak kosong ada di larik ganjil atau genap.",
    steps: [
      "Larik ganjil (pos 1, 3, 5, 7): 2, 4, 8, 16 (pola x2).",
      "Larik genap (pos 2, 4, 6, 8): 5, 10, 15, ... (pola +5).",
      "Kotak kosong di posisi ke-8 (genap): 15 + 5 = 20.",
    ],
    practice: {
      source: "Tryout SKD Terpadu (Ringkas) • No. 16",
      question: "Tentukan bilangan selanjutnya pada deret: 2, 5, 4, 10, 8, 15, 16, ...",
      options: [
        { label: "A", text: "18" },
        { label: "B", text: "20" },
        { label: "C", text: "24" },
        { label: "D", text: "25" },
        { label: "E", text: "32" },
      ],
      correctLabel: "B",
      rationale: "Larik genap berpola +5: 5, 10, 15, sehingga suku ke-8 adalah 15 + 5 = 20 (B).",
    },
  },
  {
    id: "deret-huruf-ejoty",
    episodeLabel: "Bedah TIU Eps. 10",
    category: "hitung-deret",
    categoryLabel: "Hitung & Deret",
    topicName: "Numerik: Berhitung & Deret Angka",
    title: "Deret Huruf Kilat dengan Patokan E-J-O-T-Y",
    solveTime: "4 detik",
    formulaTitle: "Patokan Kelipatan 5",
    formulaCode: "E = 5 | J = 10 | O = 15 | T = 20 | Y = 25",
    trapWarning:
      "Jangan menghitung lompatan huruf satu per satu memakai jari dari A. Cukup konversi cepat ke angka dengan jangkar E-J-O-T-Y.",
    steps: [
      "Ubah huruf ke angka: A(1), C(3), F(6), J(10), O(15).",
      "Lihat selisih bertingkat: +2, +3, +4, +5, berikutnya +6.",
      "15 + 6 = 21. Karena T = 20, maka posisi 21 adalah U.",
    ],
    practice: {
      source: "Tryout Akbar SKD Paket 3 • No. 33",
      question: "Huruf berikutnya pada barisan A, C, F, J, O, ... adalah...",
      options: [
        { label: "A", text: "S" },
        { label: "B", text: "T" },
        { label: "C", text: "U" },
        { label: "D", text: "V" },
        { label: "E", text: "W" },
      ],
      correctLabel: "C",
      rationale: "Urutan angka 1, 3, 6, 10, 15 (+2,+3,+4,+5) -> berikutnya 15 + 6 = 21 = U (C).",
    },
  },
  {
    id: "berbalik-nilai-tambahan",
    episodeLabel: "Bedah TIU Eps. 3",
    category: "soal-cerita",
    categoryLabel: "Soal Cerita",
    topicName: "Numerik: Perbandingan Kuantitatif (2-3 Data) & Soal Cerita",
    title: "Berbalik Nilai & Jebakan Kata TAMBAHAN",
    solveTime: "5 detik",
    formulaTitle: "Total Beban Kerja Tetap",
    formulaCode: "Hari1 x Pekerja1 = Hari2 x Pekerja2  |  Tambahan = Pekerja2 - Pekerja1",
    trapWarning:
      "Banyak peserta menemukan total 20 pekerja lalu langsung memilih Opsi E (20 orang). Selalu lingkari apakah soal menanyakan TOTAL atau TAMBAHAN.",
    steps: [
      "Hitung total beban kerja: 24 hari x 15 pekerja = 360 orang-hari.",
      "Bagi dengan target hari baru: 360 / 18 = 20 pekerja total.",
      "Kurangi pekerja awal: 20 - 15 = 5 orang tambahan.",
    ],
    practice: {
      source: "Tryout SKD Terpadu (Ringkas) • No. 18",
      question:
        "Proyek renovasi direncanakan selesai dalam 24 hari oleh 15 pekerja. Jika harus selesai dalam 18 hari, berapa TAMBAHAN pekerja yang dibutuhkan?",
      options: [
        { label: "A", text: "3 orang" },
        { label: "B", text: "5 orang" },
        { label: "C", text: "6 orang" },
        { label: "D", text: "10 orang" },
        { label: "E", text: "20 orang" },
      ],
      correctLabel: "B",
      rationale: "Total pekerja = (24 x 15) / 18 = 20 orang. Tambahan = 20 - 15 = 5 orang (B).",
    },
  },
  {
    id: "berpapasan-vs-menyusul",
    episodeLabel: "Bedah TIU Eps. 8 & 15",
    category: "soal-cerita",
    categoryLabel: "Soal Cerita",
    topicName: "Numerik: Perbandingan Kuantitatif (2-3 Data) & Soal Cerita",
    title: "Berpapasan (+) vs Susul-Menyusul (-)",
    solveTime: "5 detik",
    formulaTitle: "Dua Rumus Kembar",
    formulaCode: "Berpapasan: S / (V1 + V2)  |  Menyusul: Jarak Duluan / (V2 - V1)",
    trapWarning:
      "Pada soal susul-menyusul dengan jam berangkat berbeda, waktu susul WAJIB ditambahkan ke jam berangkat orang YANG MENYUSUL (bukan yang berangkat duluan).",
    steps: [
      "Jarak duluan Rina selama 40 menit (2/3 jam): 45 x 2/3 = 30 km.",
      "Selisih kecepatan (searah -> dikurang): 60 - 45 = 15 km/jam.",
      "Waktu menyusul: 30 / 15 = 2 jam. Tambahkan ke jam Doni: 08.40 + 2 jam = 10.40.",
    ],
    practice: {
      source: "Mini Drill TIU Paket 1 • No. 87",
      question:
        "Rina berangkat pukul 08.00 (45 km/jam). Pukul 08.40, Doni menyusul lewat rute sama (60 km/jam). Pukul berapa Doni tepat menyusul Rina?",
      options: [
        { label: "A", text: "09.40" },
        { label: "B", text: "10.00" },
        { label: "C", text: "10.20" },
        { label: "D", text: "10.40" },
        { label: "E", text: "11.00" },
      ],
      correctLabel: "D",
      rationale: "Jarak duluan 30 km / (60 - 45) = 2 jam. 08.40 + 2 jam = 10.40 (D), bukan 10.00.",
    },
  },
  {
    id: "diskon-bertingkat",
    episodeLabel: "Bedah TIU Eps. 16",
    category: "soal-cerita",
    categoryLabel: "Soal Cerita",
    topicName: "Numerik: Perbandingan Kuantitatif (2-3 Data) & Soal Cerita",
    title: "Diskon Bertingkat: Kalikan Persen Yang Dibayar",
    solveTime: "4 detik",
    formulaTitle: "Trik Tanpa Hitung Potongan",
    formulaCode: "Harga Akhir = (100% - d1) x (100% - d2) x Harga Awal",
    trapWarning:
      "Diskon 20% + 10% BUKAN 30% (Rp280.000 di Opsi A adalah jebakan). Diskon kedua dihitung dari harga sisa setelah diskon pertama.",
    steps: [
      "Diskon 20% berarti bayar 80%; diskon lagi 10% berarti bayar 90%.",
      "Kalikan persen bayar: 80% x 90% = 72% (diskon asli 28%).",
      "72% x Rp400.000 = 72 x 4.000 = Rp288.000.",
    ],
    practice: {
      source: "Mini Drill TIU Paket 1 • No. 89",
      question:
        "Sebuah toko memberi diskon bertingkat 20% + 10% untuk jaket seharga Rp400.000. Berapakah harga akhir yang harus dibayar?",
      options: [
        { label: "A", text: "Rp280.000" },
        { label: "B", text: "Rp284.000" },
        { label: "C", text: "Rp288.000" },
        { label: "D", text: "Rp292.000" },
        { label: "E", text: "Rp300.000" },
      ],
      correctLabel: "C",
      rationale: "80% x 90% = 72%. 72% x Rp400.000 = Rp288.000 (C).",
    },
  },
  {
    id: "silogisme-de-morgan",
    episodeLabel: "Bedah TIU Eps. 2",
    category: "verbal",
    categoryLabel: "Verbal & Logika",
    topicName: "Verbal: Silogisme",
    title: "Hukum De Morgan: Negasi DAN Menjadi ATAU",
    solveTime: "4 detik",
    formulaTitle: "Aturan Modus Tollens + De Morgan",
    formulaCode: "Jika (A DAN B DAN C) -> Lulus, fakta Tidak Lulus  ==>  ~A ATAU ~B ATAU ~C",
    trapWarning:
      "Jangan memilih 'tidak memenuhi ketiga subtes sekaligus' (Opsi A). Gagal di satu subtes saja sudah membuat peserta tidak lulus SKD.",
    steps: [
      "Identifikasi syarat majemuk dengan kata hubung DAN (TWK, TIU, dan TKP).",
      "Fakta mengingkari akibat (Raka tidak lulus SKD -> Modus Tollens).",
      "Negasi kata DAN selalu berubah menjadi ATAU: minimal satu tidak terpenuhi.",
    ],
    practice: {
      source: "Tryout SKD Terpadu (Ringkas) • No. 13",
      question:
        "Jika peserta memenuhi ambang batas TWK, TIU, dan TKP, maka peserta lulus SKD. Raka tidak lulus SKD. Kesimpulan yang sah adalah...",
      options: [
        { label: "A", text: "Raka tidak memenuhi ketiga subtes sekaligus" },
        { label: "B", text: "Raka tidak memenuhi ambang batas TWK, TIU, atau TKP" },
        { label: "C", text: "Raka hanya gagal pada subtes TIU saja" },
        { label: "D", text: "Raka tidak menyelesaikan ujian sampai selesai" },
        { label: "E", text: "Raka memenuhi TWK dan TIU tetapi lulus SKB" },
      ],
      correctLabel: "B",
      rationale: "Negasi dari (TWK DAN TIU DAN TKP) menurut Hukum De Morgan adalah tidak memenuhi TWK, TIU, ATAU TKP (B).",
    },
  },
  {
    id: "silogisme-diagram-venn",
    episodeLabel: "Bedah TIU Eps. 11",
    category: "verbal",
    categoryLabel: "Verbal & Logika",
    topicName: "Verbal: Silogisme",
    title: "Silogisme HOTS: Cek Irisan dengan Venn 2 Lapis",
    solveTime: "5 detik",
    formulaTitle: "Prinsip Himpunan Bagian",
    formulaCode: "Semua A adalah B; Sebagian B adalah C  =/=>  Sebagian A pasti C",
    trapWarning:
      "Opsi B terdengar sangat meyakinkan, tetapi irisan C bisa saja hanya mengenai bagian B yang BUKAN A.",
    steps: [
      "Gambar lingkaran besar SRIKANDI, lalu lingkaran kecil Arsiparis di dalamnya.",
      "Irisan Tata Usaha menyentuh lingkaran SRIKANDI, belum tentu menyentuh Arsiparis.",
      "Simpulan 100% sah hanyalah konversi langsung premis 2: sebagian pegawai Tata Usaha menguasai SRIKANDI.",
    ],
    practice: {
      source: "Mini Drill TIU HOTS Campuran • No. 10",
      question:
        "Premis 1: Semua arsiparis menguasai aplikasi SRIKANDI. Premis 2: Sebagian pegawai yang menguasai SRIKANDI ditempatkan di unit tata usaha. Simpulan yang paling valid adalah...",
      options: [
        { label: "A", text: "Semua pegawai tata usaha adalah arsiparis" },
        { label: "B", text: "Sebagian arsiparis pasti ditempatkan di unit tata usaha" },
        { label: "C", text: "Sebagian pegawai di unit tata usaha menguasai aplikasi SRIKANDI" },
        { label: "D", text: "Tidak ada arsiparis di unit tata usaha" },
        { label: "E", text: "Semua penguasai SRIKANDI adalah arsiparis" },
      ],
      correctLabel: "C",
      rationale: "Konversi langsung Premis 2 selalu sah: sebagian pegawai di unit tata usaha menguasai SRIKANDI (C).",
    },
  },
  {
    id: "analitis-jam-enam",
    episodeLabel: "Bedah TIU Eps. 13",
    category: "verbal",
    categoryLabel: "Verbal & Logika",
    topicName: "Verbal: Penalaran Analitis",
    title: "Analitis Meja Bundar: Trik Kunci di Jam 6",
    solveTime: "5 detik",
    formulaTitle: "Anti Ketukar Kanan & Kiri",
    formulaCode: "Selalu taruh patokan pertama di posisi JAM 6 (bawah) menghadap ke atas",
    trapWarning:
      "Menaruh patokan pertama di atas (jam 12) membuat arah kanan-kiri terbalik dengan tangan kita sehingga rawan keliru saat dikejar waktu.",
    steps: [
      "Taruh P di jam 6 (bawah, menghadap ke atas/tengah).",
      "P berhadapan dengan R -> R otomatis di jam 12 (atas).",
      "Q di kanan P -> jam 3 (kanan layar). Sisa 1 kursi di jam 9 (kiri P & hadap Q) = S.",
    ],
    practice: {
      source: "Mini Drill TIU Paket 1 • No. 3",
      question:
        "Empat peserta rapat (P, Q, R, S) duduk menghadap ke tengah meja bundar. P tepat berhadapan dengan R, dan Q di sebelah kanan P. Posisi duduk S adalah...",
      options: [
        { label: "A", text: "Berhadapan dengan P" },
        { label: "B", text: "Di sebelah kanan P" },
        { label: "C", text: "Berhadapan dengan Q dan di sebelah kiri P" },
        { label: "D", text: "Di antara P dan Q" },
        { label: "E", text: "Berhadapan dengan R" },
      ],
      correctLabel: "C",
      rationale: "P di jam 6, R di jam 12, Q di jam 3 (kanan P), maka S di jam 9: berhadapan dengan Q dan di kiri P (C).",
    },
  },
  {
    id: "figural-kubus-3d",
    episodeLabel: "Bedah TIU Eps. 7",
    category: "figural",
    categoryLabel: "Figural Visual",
    topicName: "Figural: Serial, Analogi & Penalaran Matriks",
    title: "Jaring-Jaring Kubus 3D: Cek Sisi Berhadapan & Kiri-Kanan",
    solveTime: "8 detik",
    formulaTitle: "2 Tahap Eliminasi Kubus",
    formulaCode: "1) Coret pasangan lompat 1 kotak (berhadapan)  |  2) Cek urutan kiri-kanan & arah huruf",
    trapWarning:
      "Jangan tergoda Opsi E cuma karena huruf C-B-A tampak tegak rapi. Pada jaring-jaring, A berada di KIRI B, bukan di KANAN B.",
    steps: [
      "Pasangan berhadapan (lompat 1 kotak): C-D, A-E, B-F tidak boleh muncul bersamaan.",
      "Coret E (posisi A pindah ke kanan B), coret A (mulut C membelakangi E), coret C & D (arah perut B terbalik).",
      "Tersisa Gambar B (F atas, D depan, A kanan) yang cocok 100%.",
    ],
    practice: {
      source: "Bank Soal TIU Figural Visual Asli • No. 1",
      question: "Kubus manakah yang merupakan bentukan dari jaring-jaring kubus di bawah ini?",
      image: {
        src: "/soal-visuals/fig_atma1_spasial_01.webp",
        alt: "Jaring-jaring kubus dengan huruf A, B, C, D, E, F beserta lima pilihan bentuk kubus A sampai E",
        width: 820,
        height: 766,
      },
      options: [
        { label: "A", text: "Gambar A" },
        { label: "B", text: "Gambar B" },
        { label: "C", text: "Gambar C" },
        { label: "D", text: "Gambar D" },
        { label: "E", text: "Gambar E" },
      ],
      correctLabel: "B",
      rationale: "E salah posisi kiri-kanan (A pindah ke kanan B), A/C/D salah orientasi huruf. Jawaban tepat adalah Gambar B (B).",
    },
  },
  {
    id: "figural-serial-rotasi",
    episodeLabel: "Bedah TIU Eps. 14",
    category: "figural",
    categoryLabel: "Figural Visual",
    topicName: "Figural: Serial, Analogi & Penalaran Matriks",
    title: "Figural Serial Rotasi: Eliminasi 1 Elemen per Langkah",
    solveTime: "7 detik",
    formulaTitle: "Aturan Fokus Tunggal",
    formulaCode: "Jangan amati 6 simbol sekaligus -> lacak 1 elemen dominan, langsung coret opsi salah",
    trapWarning:
      "Melihat keseluruhan gambar sekaligus bikin mata cepat lelah. Fokus ke panah tengah dulu lalu 1 simbol sudut untuk menggugurkan 4 opsi.",
    steps: [
      "Panah tengah berputar 90 derajat berlawanan jarum jam + selang-seling warna -> harus PUTIH ke BAWAH (coret B).",
      "Lingkaran coret muter searah jarum jam: Kiri Atas -> Kanan Atas -> Kanan Bawah -> Kiri Bawah (coret D).",
      "Oktagon pindah ke Kanan Bawah (coret E) dan lingkaran polos pindah ke Kiri Atas (coret A) -> tersisa Gambar C.",
    ],
    practice: {
      source: "Bank Soal TIU Figural Visual Asli • No. 12",
      question: "Tentukan gambar keempat yang paling tepat sebagai kelanjutan seri gambar berikut:",
      image: {
        src: "/soal-visuals/fig_atma1_seri_01.webp",
        alt: "Tiga pola gambar serial dengan panah tengah dan empat simbol sudut beserta lima pilihan A sampai E",
        width: 869,
        height: 317,
      },
      options: [
        { label: "A", text: "Gambar A" },
        { label: "B", text: "Gambar B" },
        { label: "C", text: "Gambar C" },
        { label: "D", text: "Gambar D" },
        { label: "E", text: "Gambar E" },
      ],
      correctLabel: "C",
      rationale: "Panah putih ke bawah (coret B), lingkaran coret di kiri bawah (coret D), oktagon di kanan bawah (coret E), lingkaran polos di kiri atas (coret A) -> Gambar C (C).",
    },
  },
  {
    id: "perkalian-pembagian-setara-2026",
    episodeLabel: "Kisi-Kisi Baru 2026",
    category: "hitung-deret",
    categoryLabel: "Hitung & Deret",
    topicName: "Numerik: Berhitung & Deret Angka",
    title: "Perkalian & Pembagian Setara: Trik Kompensasi Faktor",
    solveTime: "4 detik",
    formulaTitle: "Hukum Kesetaraan Operasi",
    formulaCode: "a x b = (a x k) x (b / k)   |   a : b = (a x k) : (b x k)",
    trapWarning:
      "Pada perkalian arahnya BERLAWANAN (satu dikali k, satu dibagi k). Pada pembagian arahnya SEARAH (keduanya sama-sama dikali atau dibagi k). Jangan tertukar!",
    steps: [
      "Untuk perkalian (mis. 35 x 24), kalikan bilangan ganjil berujung 5 dengan 2 -> 70, lalu bagi pasangannya dengan 2 -> 12.",
      "Untuk pembagian (mis. 420 : 35), kalikan KEDUANYA dengan 2 -> 840 : 70 = 12 tanpa bagi kurung panjang.",
      "Cocokkan langsung ke bentuk setara di opsi jawaban tanpa menghitung penuh jika opsi juga berbentuk operasi.",
    ],
    practice: {
      source: "Kisi-Kisi SKD 2026 • Berhitung Setara",
      question: "Operasi perkalian 35 x 24 memiliki nilai yang setara dengan...",
      options: [
        { label: "A", text: "70 x 12" },
        { label: "B", text: "70 x 48" },
        { label: "C", text: "105 x 12" },
        { label: "D", text: "140 x 8" },
        { label: "E", text: "17,5 x 12" },
      ],
      correctLabel: "A",
      rationale: "35 dikali 2 = 70, maka 24 wajib dibagi 2 = 12. Cek: 35 x 24 = 840 dan 70 x 12 = 840 (A).",
    },
  },
  {
    id: "matriks-deret-pola-tabel-2026",
    episodeLabel: "Kisi-Kisi Baru 2026",
    category: "hitung-deret",
    categoryLabel: "Hitung & Deret",
    topicName: "Numerik: Berhitung & Deret Angka",
    title: "Matriks Deret & Pola Bilangan Tabel: Uji Baris vs Kolom",
    solveTime: "8 detik",
    formulaTitle: "Urutan Cek Pola Tabel 3x3",
    formulaCode: "1) Operasi Baris (Kiri -> Kanan)  |  2) Operasi Kolom (Atas -> Bawah)  |  3) Total Konstan",
    trapWarning:
      "Jangan terpaku satu rumus hanya dari Baris 1. Selalu validasi rumus yang sama ke Baris 2 (atau Kolom 2) sebelum menghitung tanda tanya.",
    steps: [
      "Bandingkan angka kolom terakhir (hasil terbesar) dengan dua angka sebelumnya di baris yang sama.",
      "Uji operasi kombinasi sederhana seperti 2A + B, A x B - C, atau selisih kuadrat pada Baris 1 dan Baris 2.",
      "Setelah terbukti konsisten di 2 baris, langsung terapkan pada baris yang memuat tanda tanya (?).",
    ],
    practice: {
      source: "Kisi-Kisi SKD 2026 • Matriks Deret",
      question:
        "Perhatikan pola bilangan pada matriks 3x3: Baris 1 = [4, 7, 15], Baris 2 = [6, 9, 21], Baris 3 = [5, 8, ?]. Bilangan yang tepat menggantikan (?) adalah...",
      options: [
        { label: "A", text: "16" },
        { label: "B", text: "17" },
        { label: "C", text: "18" },
        { label: "D", text: "19" },
        { label: "E", text: "20" },
      ],
      correctLabel: "C",
      rationale: "Pola tiap baris adalah (2 x Kolom 1) + Kolom 2 = Kolom 3. Baris 1: 2(4)+7=15; Baris 2: 2(6)+9=21; Baris 3: 2(5)+8 = 18 (C).",
    },
  },
  {
    id: "kecukupan-data-anti-hitung-2026",
    episodeLabel: "Kisi-Kisi Baru 2026",
    category: "soal-cerita",
    categoryLabel: "Soal Cerita",
    topicName: "Numerik: Perbandingan Kuantitatif & Kecukupan Data (HOTS)",
    title: "Kecukupan Data (1-2-B-M-T): Uji Tunggal, Jangan Hitung Tuntas",
    solveTime: "10 detik",
    formulaTitle: "Peta 5 Opsi Baku Kecukupan Data",
    formulaCode: "A: (1) saja | B: (2) saja | C: (1)&(2) bersama | D: (1) saja ATAU (2) saja | E: Tidak cukup",
    trapWarning:
      "Jebakan nomor satu BKN adalah solusi ganda (misal x^2 = 25 menghasilkan +5 dan -5 -> TIDAK cukup!) dan terbawa info pernyataan (1) saat menguji pernyataan (2) secara terpisah.",
    steps: [
      "Uji Pernyataan (1) SENDIRIAN (tutup mata pada Pernyataan 2). Apakah jawabannya pasti TUNGGAL?",
      "Reset otak! Uji Pernyataan (2) SENDIRIAN tanpa mengingat Pernyataan (1).",
      "Hanya jika (1) tidak cukup DAN (2) tidak cukup, barulah gabungkan keduanya untuk menentukan C atau E.",
    ],
    practice: {
      source: "Kisi-Kisi SKD 2026 • Kecukupan Data",
      question:
        "Berapakah nilai bilangan bulat x? Putuskan kecukupan pernyataan berikut:\n(1) x^2 = 25\n(2) x + 3 > 0",
      options: [
        { label: "A", text: "Pernyataan (1) SAJA cukup, tetapi (2) SAJA tidak cukup" },
        { label: "B", text: "Pernyataan (2) SAJA cukup, tetapi (1) SAJA tidak cukup" },
        { label: "C", text: "DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan saja tidak cukup" },
        { label: "D", text: "Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup" },
        { label: "E", text: "Pernyataan (1) dan (2) tidak cukup untuk menjawab pertanyaan" },
      ],
      correctLabel: "C",
      rationale: "(1) memberi x = 5 atau x = -5 (2 nilai, tidak cukup). (2) memberi x > -3 (banyak nilai, tidak cukup). Gabungan (1) & (2) mengunci tunggal x = 5 -> Cukup bersama-sama (C).",
    },
  },
  {
    id: "tabel-pernyataan-optimal-2026",
    episodeLabel: "Kisi-Kisi Baru 2026",
    category: "soal-cerita",
    categoryLabel: "Soal Cerita",
    topicName: "Numerik: Soal Cerita & Tabel Pernyataan (HOTS)",
    title: "Tabel Pernyataan Optimal: Coret yang Melebihi Batas Dulu",
    solveTime: "12 detik",
    formulaTitle: "Filter 2 Langkah Kombinasi Optimal",
    formulaCode: "1) Cek Syarat Batas (Anggaran/Waktu) -> Coret yang Lewat  |  2) Bandingkan Skor Sisa Opsi",
    trapWarning:
      "Jangan langsung memilih item dengan skor tunggal tertinggi atau rasio terbaik tanpa mengecek kombinasi pas anggaran. Kadang pasangan 'pas plafon' mengalahkan pasangan 'termurah'.",
    steps: [
      "Tandai batas keras soal (misal anggaran maksimal Rp600.000 atau durasi maksimal 5 jam).",
      "Langsung coret opsi kombinasi yang total biayanya melewati batas.",
      "Hitung total skor/manfaat hanya untuk kombinasi yang lolos batas lalu pilih nilai paling optimal.",
    ],
    practice: {
      source: "Kisi-Kisi SKD 2026 • Tabel Pernyataan Optimal",
      question:
        "Dengan anggaran maksimal Rp600.000 untuk memilih TEPAT 2 paket: A (Rp250rb, 40 poin), B (Rp350rb, 55 poin), C (Rp400rb, 62 poin), D (Rp200rb, 34 poin). Kombinasi 2 paket dengan total poin TERTINGGI adalah...",
      options: [
        { label: "A", text: "Paket A dan Paket B (95 poin)" },
        { label: "B", text: "Paket A dan Paket C (102 poin)" },
        { label: "C", text: "Paket B dan Paket D (89 poin)" },
        { label: "D", text: "Paket C dan Paket D (96 poin)" },
        { label: "E", text: "Paket A dan Paket D (74 poin)" },
      ],
      correctLabel: "D",
      rationale: "A+C = Rp650rb (gugur, lewat anggaran). Yang lolos batas Rp600rb: A+B = 95 poin, B+D = 89 poin, C+D = Rp600rb dengan 62+34 = 96 poin tertinggi (D).",
    },
  },
  {
    id: "penalaran-induktif-argumen-2026",
    episodeLabel: "Kisi-Kisi Baru 2026",
    category: "verbal",
    categoryLabel: "Verbal & Logika",
    topicName: "Verbal: Penalaran Induktif",
    title: "Memperkuat/Memperlemah Argumen & Penalaran Induktif",
    solveTime: "10 detik",
    formulaTitle: "Struktur Argumen: Premis + [Asumsi] -> Klaim",
    formulaCode: "Memperlemah = Serang Asumsi / Tunjukkan Faktor Lain  |  Induktif = Generalisasi Paling Aman",
    trapWarning:
      "Hindari opsi dengan kata ekstrem ('pasti semua', 'satu-satunya penyebab') pada soal Penalaran Induktif, dan hindari opsi yang hanya mengulang fakta soal pada soal Memperlemah Argumen.",
    steps: [
      "Pisahkan dulu mana FAKTA (bukti) dan mana KLAIM (simpulan sebab-akibat) di dalam teks.",
      "Untuk MEMPERLEMAH, cari bukti penyebab alternatif, bias sampel, atau pengecualian yang memutus hubungan sebab-akibat.",
      "Untuk PENALARAN INDUKTIF, pilih generalisasi yang merangkum seluruh tren data tanpa melampaui bukti teks.",
    ],
    practice: {
      source: "Kisi-Kisi SKD 2026 • Memperlemah Argumen",
      question:
        "Klaim: 'Penerapan aplikasi antrean daring di Dinas X adalah penyebab utama naiknya indeks kepuasan warga sebesar 35% tahun ini.' Manakah pernyataan yang PALING MEMPERLEMAH klaim tersebut?",
      options: [
        { label: "A", text: "Jumlah loket fisik di Dinas X tidak berubah dari tahun sebelumnya." },
        { label: "B", text: "Seluruh petugas loket telah mengikuti pelatihan penggunaan aplikasi." },
        { label: "C", text: "Tahun ini Dinas X juga memperpanjang jam layanan hingga sore dan survei kepuasan hanya dibagikan ke pengguna aplikasi." },
        { label: "D", text: "Dinas di kabupaten tetangga tertarik mengadopsi aplikasi serupa." },
        { label: "E", text: "Aplikasi antrean daring tersebut dapat diakses gratis melalui ponsel." },
      ],
      correctLabel: "C",
      rationale: "Opsi C langsung memutus klaim tunggal lewat dua serangan logis: ada faktor penyebab lain (jam layanan lebih panjang) sekaligus bias sampel survei (C).",
    },
  },
  {
    id: "figural-penalaran-matriks-2026",
    episodeLabel: "Kisi-Kisi Baru 2026",
    category: "figural",
    categoryLabel: "Figural Visual",
    topicName: "Figural: Penalaran Matriks",
    title: "Figural Penalaran Matriks 3x3: Cek Distribusi & Superposisi",
    solveTime: "9 detik",
    formulaTitle: "3 Pola Utama Matriks 3x3 SKD 2026",
    formulaCode: "1) Latin Square (1 per baris/kolom)  |  2) Progresi Rotasi/Jumlah  |  3) Gabung / XOR Baris",
    trapWarning:
      "Di matriks 3x3 HOTS, dua atribut bisa berjalan terpisah: misalnya BENTUK mengikuti pola baris (Latin Square), sedangkan WARNA atau ARAH PANAH mengikuti pola kolom!",
    steps: [
      "Pecah gambar menjadi atribut terpisah: bentuk luar, isi/warna, arah rotasi, dan jumlah elemen.",
      "Cek apakah setiap baris berisi kombinasi lengkap 3 item berbeda (aturan Latin Square).",
      "Jika bukan Latin Square, uji operasi Kolom 1 + Kolom 2 = Kolom 3 (gabung elemen atau hapus elemen yang sama/XOR).",
    ],
    practice: {
      source: "Kisi-Kisi SKD 2026 • Penalaran Matriks 3x3",
      question:
        "Pada sebuah matriks figural 3x3, setiap baris selalu memuat tepat 1 Lingkaran, 1 Persegi, dan 1 Segitiga; sekaligus memuat tepat 1 warna Hitam, 1 Putih, dan 1 Abu-abu. Jika pada Baris 3 kolom 1 adalah Lingkaran Hitam dan kolom 2 adalah Persegi Abu-abu, isi kolom 3 adalah...",
      options: [
        { label: "A", text: "Segitiga Hitam" },
        { label: "B", text: "Segitiga Putih" },
        { label: "C", text: "Segitiga Abu-abu" },
        { label: "D", text: "Persegi Putih" },
        { label: "E", text: "Lingkaran Putih" },
      ],
      correctLabel: "B",
      rationale: "Atribut bentuk yang belum muncul di Baris 3 adalah Segitiga, dan atribut warna yang belum muncul adalah Putih -> Segitiga Putih (B).",
    },
  },
];
