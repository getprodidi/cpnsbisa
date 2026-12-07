export type BedahTiuCategory = "Numerik" | "Verbal" | "Figural";

export interface BedahTiuQuizOption {
  label: "A" | "B" | "C" | "D" | "E";
  text: string;
}

export interface BedahTiuEpisode {
  episodeNumber: number;
  slug: string;
  fileName: string;
  posterName: string;
  title: string;
  shortTitle: string;
  category: BedahTiuCategory;
  subtopic: string;
  durationLabel: string;
  durationSec: number;
  trickBadge: string;
  hookSummary: string;
  trapWarning: string;
  cheatSteps: string[];
  question: {
    stem: string;
    options: BedahTiuQuizOption[];
    correctLabel: "A" | "B" | "C" | "D" | "E";
    explanation: string;
  };
  practiceHref: string;
  practiceLabel: string;
  /** Optional direct URL override (from Admin / Cloudflare R2 / YouTube) */
  overrideVideoUrl?: string | null;
  overrideYoutubeId?: string | null;
}

export const BEDAH_TIU_EPISODES: BedahTiuEpisode[] = [
  {
    episodeNumber: 1,
    slug: "eps-01",
    fileName: "eps-01.mp4",
    posterName: "eps-01.jpg",
    title: "Aljabar Kilat a² - b² (3 Detik Tanpa Kuadrat Manual)",
    shortTitle: "Aljabar a² - b²",
    category: "Numerik",
    subtopic: "Berhitung Cepat",
    durationLabel: "1:10",
    durationSec: 70,
    trickBadge: "Trik 3 Detik",
    hookSummary: "Ubah selisih kuadrat jadi perkalian jumlah dan selisih tanpa menghitung 85 x 85 manual.",
    trapWarning: "Menghitung 85 x 85 secara bersusun memakan 30 detik dan rawan terkecoh opsi D (7.225).",
    cheatSteps: [
      "Kenali pola selisih dua bilangan kuadrat: a² - b² = (a + b) x (a - b).",
      "Jumlahkan kedua angka: 85 + 15 = 100 (angka bulat enak dikali).",
      "Kurangkan kedua angka: 85 - 15 = 70, lalu kalikan 100 x 70 = 7.000.",
    ],
    question: {
      stem: "Nilai dari 85² - 15² adalah ...",
      options: [
        { label: "A", text: "4.900" },
        { label: "B", text: "6.400" },
        { label: "C", text: "7.000" },
        { label: "D", text: "7.225" },
        { label: "E", text: "7.500" },
      ],
      correctLabel: "C",
      explanation: "Pakai identitas a² - b² = (a + b)(a - b) -> (85 + 15) x (85 - 15) = 100 x 70 = 7.000.",
    },
    practiceHref: "/sprint-tiu",
    practiceLabel: "Latih Refleks di Sprint TIU",
  },
  {
    episodeNumber: 2,
    slug: "eps-02",
    fileName: "eps-02.mp4",
    posterName: "eps-02.jpg",
    title: "Silogisme 2 Baris: Jurus Hukum De Morgan (DAN -> ATAU)",
    shortTitle: "Hukum De Morgan",
    category: "Verbal",
    subtopic: "Silogisme",
    durationLabel: "1:19",
    durationSec: 79,
    trickBadge: "Trik 2 Detik",
    hookSummary: "Negasi syarat gabungan kata DAN selalu berubah menjadi ATAU (minimal salah satu gagal).",
    trapWarning: "Jangan buru-buru pilih 'tidak memenuhi ketiga subtes sekaligus'. Tidak lulus SKD bisa terjadi walau hanya 1 subtes kurang 5 poin.",
    cheatSteps: [
      "Tandai kata penghubung syarat pada premis 1: TWK, TIU, DAN TKP.",
      "Premis 2 menyatakan negasi hasil (Raka tidak lulus SKD) -> pakai Modus Tollens + Hukum De Morgan.",
      "Ubah kata DAN menjadi ATAU: minimal salah satu (TWK, TIU, atau TKP) tidak memenuhi PG.",
    ],
    question: {
      stem: "Jika memenuhi PG TWK, TIU, dan TKP, maka lulus SKD. Faktanya, Raka tidak lulus SKD. Kesimpulan yang sah adalah ...",
      options: [
        { label: "A", text: "Raka tidak memenuhi ketiga subtes sekaligus." },
        { label: "B", text: "Raka tidak memenuhi PG TWK, TIU, atau TKP." },
        { label: "C", text: "Raka hanya gagal di TIU saja." },
        { label: "D", text: "Raka tidak menyelesaikan ujian." },
        { label: "E", text: "Raka lulus SKB." },
      ],
      correctLabel: "B",
      explanation: "Hukum De Morgan: ~(P dan Q dan R) = (~P atau ~Q atau ~R). Jadi Raka tidak memenuhi PG TWK, TIU, atau TKP.",
    },
    practiceHref: "/sprint-tiu",
    practiceLabel: "Uji Refleks Silogisme",
  },
  {
    episodeNumber: 3,
    slug: "eps-03",
    fileName: "eps-03.mp4",
    posterName: "eps-03.jpg",
    title: "Perbandingan Berbalik Nilai: Jebakan Kata TAMBAHAN Pekerja",
    shortTitle: "Tambahan Pekerja",
    category: "Numerik",
    subtopic: "Soal Cerita",
    durationLabel: "1:09",
    durationSec: 69,
    trickBadge: "Anti Jebakan",
    hookSummary: "Hitung total beban kerja dulu, lalu cek apakah soal menanyakan total pekerja atau tambahan pekerja.",
    trapWarning: "Setelah ketemu 20 pekerja, banyak peserta langsung klik opsi E (20 orang) dan lupa mengurangi 15 pekerja awal.",
    cheatSteps: [
      "Hitung total beban kerja proyek: 24 hari x 15 pekerja = 360 satuan kerja.",
      "Bagi beban kerja dengan target waktu baru: 360 / 18 hari = 20 total pekerja.",
      "Cek kata kunci soal: ditanya TAMBAHAN pekerja -> 20 - 15 pekerja awal = 5 orang.",
    ],
    question: {
      stem: "Proyek renovasi selesai 24 hari oleh 15 pekerja. Jika proyek harus selesai dalam 18 hari, berapa jumlah TAMBAHAN pekerja yang dibutuhkan?",
      options: [
        { label: "A", text: "3 orang" },
        { label: "B", text: "5 orang" },
        { label: "C", text: "6 orang" },
        { label: "D", text: "10 orang" },
        { label: "E", text: "20 orang" },
      ],
      correctLabel: "B",
      explanation: "Total pekerja dibutuhkan = (24 x 15) / 18 = 20 orang. Tambahan pekerja = 20 - 15 = 5 orang.",
    },
    practiceHref: "/tryouts/skd?tab=tiu",
    practiceLabel: "Drill Soal Cerita TIU",
  },
  {
    episodeNumber: 4,
    slug: "eps-04",
    fileName: "eps-04.mp4",
    posterName: "eps-04.jpg",
    title: "Cheat Sheet Pecahan Istimewa 1/8 (Hitung 37,5% Tanpa Koma)",
    shortTitle: "Pecahan Istimewa 1/8",
    category: "Numerik",
    subtopic: "Berhitung Cepat",
    durationLabel: "1:12",
    durationSec: 72,
    trickBadge: "Wajib Hafal",
    hookSummary: "Ubah persen koma kelipatan 12,5% langsung menjadi pecahan per-8 agar angkanya langsung habis dibagi.",
    trapWarning: "Mengalikan 0,375 x 480 secara desimal manual memakan waktu lama dan rawan salah geser koma.",
    cheatSteps: [
      "Hafalkan keluarga pecahan 1/8: 12,5% = 1/8, 25% = 2/8, 37,5% = 3/8, 62,5% = 5/8, 87,5% = 7/8.",
      "Ubah 37,5% x 480 menjadi (3/8) x 480 -> 480 / 8 = 60, lalu 60 x 3 = 180.",
      "Tambahkan 1/4 x 120 = 30 -> hasil akhir 180 + 30 = 210.",
    ],
    question: {
      stem: "Hasil dari 37,5% x 480 + 1/4 x 120 adalah ...",
      options: [
        { label: "A", text: "190" },
        { label: "B", text: "200" },
        { label: "C", text: "210" },
        { label: "D", text: "220" },
        { label: "E", text: "240" },
      ],
      correctLabel: "C",
      explanation: "37,5% = 3/8. Maka (3/8 x 480) + (1/4 x 120) = 180 + 30 = 210.",
    },
    practiceHref: "/sprint-tiu",
    practiceLabel: "Tes Refleks Pecahan 60 Detik",
  },
  {
    episodeNumber: 5,
    slug: "eps-05",
    fileName: "eps-05.mp4",
    posterName: "eps-05.jpg",
    title: "Deret Angka Naik-Turun: Jurus 2 Larik Selang-Seling",
    shortTitle: "Deret 2 Larik",
    category: "Numerik",
    subtopic: "Deret Angka",
    durationLabel: "1:30",
    durationSec: 90,
    trickBadge: "Trik 3 Detik",
    hookSummary: "Saat angka naik-turun tidak beraturan, pisahkan posisi ganjil dan genap menjadi dua pola terpisah.",
    trapWarning: "Jangan terkecoh pola akhir 8 -> 16 (x2) lalu menebak 32 di opsi E. Cek dulu kotak kosong ada di urutan ke berapa.",
    cheatSteps: [
      "Pisahkan larik ganjil (urutan 1, 3, 5, 7): 2, 4, 8, 16 (pola dikali 2).",
      "Pisahkan larik genap (urutan 2, 4, 6, 8): 5, 10, 15, ... (pola selalu ditambah 5).",
      "Kotak kosong berada di posisi ke-8 (larik genap) -> 15 + 5 = 20.",
    ],
    question: {
      stem: "Tentukan bilangan selanjutnya dari barisan: 2, 5, 4, 10, 8, 15, 16, ...",
      options: [
        { label: "A", text: "18" },
        { label: "B", text: "20" },
        { label: "C", text: "24" },
        { label: "D", text: "25" },
        { label: "E", text: "32" },
      ],
      correctLabel: "B",
      explanation: "Posisi ke-8 milik larik genap (5, 10, 15, ...) yang bertambah +5, sehingga 15 + 5 = 20.",
    },
    practiceHref: "/tryouts/skd?tab=tiu",
    practiceLabel: "Latihan Deret Angka TIU",
  },
  {
    episodeNumber: 6,
    slug: "eps-06",
    fileName: "eps-06.mp4",
    posterName: "eps-06.jpg",
    title: "Penalaran Analitis 1 Paragraf: Trik Kunci 5 Kotak Pasti",
    shortTitle: "Analitis 5 Kotak",
    category: "Verbal",
    subtopic: "Penalaran Analitis",
    durationLabel: "1:31",
    durationSec: 91,
    trickBadge: "Trik 5 Detik",
    hookSummary: "Jangan ikuti urutan kalimat soal di kepala. Gambar 5 kotak hari dan kunci dulu posisi yang sudah pasti.",
    trapWarning: "Membayangkan posisi 5 orang di kepala membuat kamu membaca ulang paragraf 3 kali hingga timer habis.",
    cheatSteps: [
      "Gambar 5 kotak di kertas buram: [Sen] [Sel] [Rab] [Kam] [Jum], lalu isi info pasti: Senin = D, Rabu = C.",
      "Masukkan syarat menempel: E tepat 1 hari setelah C -> Kamis otomatis diisi E.",
      "Sisa 2 kotak kosong (Selasa & Jumat). Karena A sebelum B -> A = Selasa dan B pasti = Jumat.",
    ],
    question: {
      stem: "5 petugas (A, B, C, D, E) piket Senin sampai Jumat (1 hari berbeda). C piket Rabu, A sebelum B, E tepat 1 hari setelah C. Jika D piket Senin, hari apakah B bertugas?",
      options: [
        { label: "A", text: "Senin" },
        { label: "B", text: "Selasa" },
        { label: "C", text: "Rabu" },
        { label: "D", text: "Kamis" },
        { label: "E", text: "Jumat" },
      ],
      correctLabel: "E",
      explanation: "Urutan terkunci: Senin (D), Selasa (A), Rabu (C), Kamis (E), Jumat (B). Jadi B bertugas hari Jumat.",
    },
    practiceHref: "/tryouts/skd?tab=tiu",
    practiceLabel: "Latihan Penalaran Analitis",
  },
  {
    episodeNumber: 7,
    slug: "eps-07",
    fileName: "eps-07.mp4",
    posterName: "eps-07.jpg",
    title: "Figural Visual Kubus 3D HOTS: Cek Kiri-Kanan & Arah Huruf",
    shortTitle: "Kubus 3D HOTS",
    category: "Figural",
    subtopic: "Spasial & Jaring-Jaring",
    durationLabel: "1:34",
    durationSec: 94,
    trickBadge: "Figural HOTS",
    hookSummary: "Jika eliminasi sisi berhadapan belum cukup, cek posisi kiri-kanan tetangga dan arah hadap huruf saat dilipat.",
    trapWarning: "Banyak peserta langsung pilih opsi yang hurufnya terlihat paling tegak rapi (opsi E), padahal posisi huruf A dan B tertukar kiri-kanan.",
    cheatSteps: [
      "Eliminasi dulu pasangan sisi berhadapan (lompat 1 kotak): C vs D, A vs E, B vs F tidak boleh tampil bersamaan.",
      "Cek posisi relatif kiri-kanan di jaring-jaring: huruf A ada di kiri huruf B (coret opsi yang menempatkan A di kanan B).",
      "Cek orientasi mulut/perut huruf (C menghadap E, arah perut B tidak terbalik) untuk mengunci 1 opsi valid.",
    ],
    question: {
      stem: "Pada jaring-jaring kubus dengan baris tengah A-B-E-F (C di atas B, D di bawah B), pasangan sisi yang saling BERHADAPAN (tidak mungkin terlihat bersamaan) adalah ...",
      options: [
        { label: "A", text: "A berhadapan dengan B" },
        { label: "B", text: "C berhadapan dengan D, A dengan E, B dengan F" },
        { label: "C", text: "C berhadapan dengan E, A dengan D" },
        { label: "D", text: "B berhadapan dengan E, A dengan F" },
        { label: "E", text: "A berhadapan dengan C, D dengan F" },
      ],
      correctLabel: "B",
      explanation: "Aturan lompat 1 kotak pada jaring-jaring kubus: C lawan D, A lawan E, dan B lawan F.",
    },
    practiceHref: "/latihan-matriks",
    practiceLabel: "Latih Visual di Simulator Matriks 3x3",
  },
  {
    episodeNumber: 8,
    slug: "eps-08",
    fileName: "eps-08.mp4",
    posterName: "eps-08.jpg",
    title: "2 Mobil Berpapasan vs Menyusul: Rumus Cepat 4 Detik",
    shortTitle: "Berpapasan vs Menyusul",
    category: "Numerik",
    subtopic: "Jarak, Kecepatan, Waktu",
    durationLabel: "1:34",
    durationSec: 94,
    trickBadge: "Trik 4 Detik",
    hookSummary: "Saling mendekat (berpapasan) kecepatannya ditambah; searah (susul-menyusul) kecepatannya dikurang.",
    trapWarning: "Kesalahan paling sering di CAT adalah mengurangkan kecepatan (50 - 40) padahal kedua mobil melaju saling mendekat.",
    cheatSteps: [
      "Cek arah gerak: berpapasan (saling mendekat) -> kecepatan WAJIB ditambah (V1 + V2).",
      "Hitung waktu tempuh: t = Jarak / (V1 + V2) = 270 / (50 + 40) = 270 / 90 = 3 jam.",
      "Tambahkan ke jam berangkat bersama: 08.00 + 3 jam = Jam 11.00.",
    ],
    question: {
      stem: "Kota A dan B berjarak 270 km. Mobil P berangkat 08.00 dari A ke B (50 km/jam). Di jam sama, Mobil Q berangkat dari B ke A (40 km/jam). Jam berapa keduanya berpapasan?",
      options: [
        { label: "A", text: "Jam 10.00" },
        { label: "B", text: "Jam 10.30" },
        { label: "C", text: "Jam 11.00" },
        { label: "D", text: "Jam 11.30" },
        { label: "E", text: "Jam 12.00" },
      ],
      correctLabel: "C",
      explanation: "Waktu berpapasan = 270 / (50 + 40) = 3 jam. Jadi 08.00 + 3 jam = Jam 11.00.",
    },
    practiceHref: "/tryouts/skd?tab=tiu",
    practiceLabel: "Drill Soal Jarak & Waktu",
  },
  {
    episodeNumber: 9,
    slug: "eps-09",
    fileName: "eps-09.mp4",
    posterName: "eps-09.jpg",
    title: "Analogi Kalimat Panjang BKN: Bedah Jadi 3 Kotak Pola",
    shortTitle: "Analogi Kalimat",
    category: "Verbal",
    subtopic: "Analogi Kalimat",
    durationLabel: "1:29",
    durationSec: 89,
    trickBadge: "Trik 4 Detik",
    hookSummary: "Cari kesamaan struktur hubungan sebab-akibatnya, bukan kemiripan tema kata seperti selokan atau sungai.",
    trapWarning: "Jebakan psikologis BKN: opsi C (selokan) dan opsi E (tanggul sungai) terasa nyambung dengan banjir, padahal struktur hubungannya berbeda.",
    cheatSteps: [
      "Pecah kalimat soal menjadi 3 kotak pola: [Fenomena ekstrem] -> [menyebabkan dampak negatif] -> [di lokasi].",
      "Petakan soal: [Hujan deras] -> [menyebabkan banjir] -> [di permukiman].",
      "Cocokkan pola kembar 100%: [Kemarau panjang] -> [menyebabkan kekeringan] -> [di lahan pertanian].",
    ],
    question: {
      stem: "Kalimat 'Hujan deras menyebabkan banjir di permukiman' setara polanya dengan ...",
      options: [
        { label: "A", text: "Matahari terbit dari arah timur setiap pagi." },
        { label: "B", text: "Kemarau panjang menyebabkan kekeringan di lahan pertanian." },
        { label: "C", text: "Warga membersihkan selokan agar lingkungan sehat." },
        { label: "D", text: "Angin sepoi-sepoi bertiup di tepi pantai." },
        { label: "E", text: "Petugas membangun tanggul beton di pinggir sungai." },
      ],
      correctLabel: "B",
      explanation: "Keduanya memakai pola hubungan identik: [Fenomena cuaca ekstrem] menyebabkan [bencana/dampak negatif] di [lokasi terdampak].",
    },
    practiceHref: "/tryouts/skd?tab=tiu",
    practiceLabel: "Latihan Analogi Kalimat BKN",
  },
  {
    episodeNumber: 10,
    slug: "eps-10",
    fileName: "eps-10.mp4",
    posterName: "eps-10.jpg",
    title: "Deret Huruf Tanpa Hitung Jari: Patokan Kelipatan 5 E-J-O-T-Y",
    shortTitle: "Deret Huruf E-J-O-T-Y",
    category: "Numerik",
    subtopic: "Deret Huruf",
    durationLabel: "1:27",
    durationSec: 87,
    trickBadge: "E-J-O-T-Y",
    hookSummary: "Hafalkan 5 huruf jangkar kelipatan lima (E=5, J=10, O=15, T=20, Y=25) lalu konversi deret huruf ke angka.",
    trapWarning: "Menyanyi A-B-C-D memakai jari saat timer berjalan lambat dan sangat rawan meleset 1 huruf.",
    cheatSteps: [
      "Pasang patokan E-J-O-T-Y: E(5), J(10), O(15), T(20), Y(25).",
      "Ubah barisan A, C, F, J, O menjadi angka: 1, 3, 6, 10, 15 (selisih rapi +2, +3, +4, +5).",
      "Langkah berikut +6 -> 15 + 6 = 21. Karena T = 20, huruf ke-21 adalah tepat 1 huruf setelah T yaitu U.",
    ],
    question: {
      stem: "Huruf berikutnya pada barisan A, C, F, J, O, ... adalah ...",
      options: [
        { label: "A", text: "Huruf S" },
        { label: "B", text: "Huruf T" },
        { label: "C", text: "Huruf U" },
        { label: "D", text: "Huruf V" },
        { label: "E", text: "Huruf W" },
      ],
      correctLabel: "C",
      explanation: "Konversi angka: 1, 3, 6, 10, 15 (+2, +3, +4, +5, berikutnya +6 = 21). Patokan T = 20 -> 21 adalah U.",
    },
    practiceHref: "/sprint-tiu",
    practiceLabel: "Tes Refleks E-J-O-T-Y di Sprint TIU",
  },
  {
    episodeNumber: 11,
    slug: "eps-11",
    fileName: "eps-11.mp4",
    posterName: "eps-11.jpg",
    title: "Silogisme HOTS Diagram Venn: Jebakan Irisan Sebagian",
    shortTitle: "Silogisme Diagram Venn",
    category: "Verbal",
    subtopic: "Silogisme HOTS",
    durationLabel: "1:53",
    durationSec: 113,
    trickBadge: "Silogisme HOTS",
    hookSummary: "Gambarkan lingkaran kecil di dalam lingkaran besar agar tidak menyimpulkan irisan yang belum tentu kena.",
    trapWarning: "9 dari 10 peserta memilih opsi B ('Sebagian arsiparis pasti di tata usaha'), padahal penguasai Srikandi di TU bisa jadi bendahara atau prakom, bukan arsiparis.",
    cheatSteps: [
      "Gambar lingkaran besar = Penguasai Srikandi; lingkaran kecil di dalamnya = Arsiparis.",
      "Premis 2 hanya mengiris lingkaran besar (sebagian penguasai Srikandi di TU), belum tentu menyentuh lingkaran kecil Arsiparis -> coret B.",
      "Balikkan premis 2 yang pasti sah: sebagian pegawai di unit tata usaha menguasai aplikasi Srikandi.",
    ],
    question: {
      stem: "Premis 1: Semua arsiparis di kantor ini menguasai aplikasi Srikandi. Premis 2: Sebagian pegawai penguasai Srikandi ditempatkan di unit tata usaha. Simpulan yang paling valid adalah ...",
      options: [
        { label: "A", text: "Semua pegawai tata usaha adalah arsiparis." },
        { label: "B", text: "Sebagian arsiparis pasti ditempatkan di unit tata usaha." },
        { label: "C", text: "Sebagian pegawai di unit tata usaha menguasai aplikasi Srikandi." },
        { label: "D", text: "Tidak ada arsiparis di tata usaha." },
        { label: "E", text: "Semua penguasai Srikandi adalah arsiparis." },
      ],
      correctLabel: "C",
      explanation: "Konversi sah dari Premis 2 ('Sebagian A adalah B' <-> 'Sebagian B adalah A'): sebagian pegawai di unit tata usaha menguasai Srikandi.",
    },
    practiceHref: "/tryouts/skd?tab=tiu",
    practiceLabel: "Latihan Silogisme HOTS",
  },
  {
    episodeNumber: 12,
    slug: "eps-12",
    fileName: "eps-12.mp4",
    posterName: "eps-12.jpg",
    title: "Perbandingan Kuantitatif X vs Y + Trik Tanda K (Kecil)",
    shortTitle: "Perbandingan X vs Y",
    category: "Numerik",
    subtopic: "Perbandingan Kuantitatif",
    durationLabel: "1:33",
    durationSec: 93,
    trickBadge: "Trik 3 Detik",
    hookSummary: "Konversi persen ke pecahan sederhana dulu, lalu tarik garis di depan tanda < agar tidak tertukar saat panik.",
    trapWarning: "Dua jebakan klasik: menghitung 25/100 x 64 terlalu lama dan tertukar memilih tanda < dengan > saat melihat timer.",
    cheatSteps: [
      "Ubah 25% langsung jadi 1/4 -> X = 64 / 4 = 16.",
      "Hitung Y = 1/3 dari 54 -> 54 / 3 = 18.",
      "16 lebih kecil dari 18 (X < Y). Ingat trik tanda: tarik garis lurus di depan '<' jadi huruf K (Kecil).",
    ],
    question: {
      stem: "Diketahui X = 25% dari 64 dan Y = 1/3 dari 54. Hubungan yang benar antara X dan Y adalah ...",
      options: [
        { label: "A", text: "X lebih besar dari Y" },
        { label: "B", text: "X lebih kecil dari Y" },
        { label: "C", text: "X sama dengan Y" },
        { label: "D", text: "2X = Y" },
        { label: "E", text: "Tidak dapat ditentukan" },
      ],
      correctLabel: "B",
      explanation: "X = 1/4 x 64 = 16 dan Y = 1/3 x 54 = 18. Karena 16 < 18, maka X lebih kecil dari Y.",
    },
    practiceHref: "/sprint-tiu",
    practiceLabel: "Latih Tanda < & > di Sprint TIU",
  },
];

export function resolveR2PublicBaseUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_R2_PUBLIC_URL ||
    process.env.R2_PUBLIC_URL ||
    "";
  return raw.trim().replace(/\/+$/, "");
}

export function buildEpisodeMediaUrls(
  ep: BedahTiuEpisode,
  r2BaseUrl: string
): {
  videoUrl: string | null;
  posterUrl: string | null;
  youtubeId: string | null;
} {
  if (ep.overrideVideoUrl) {
    return {
      videoUrl: ep.overrideVideoUrl,
      posterUrl: r2BaseUrl ? `${r2BaseUrl}/bedah-tiu/${ep.posterName}` : null,
      youtubeId: null,
    };
  }
  if (ep.overrideYoutubeId) {
    return {
      videoUrl: null,
      posterUrl: `https://i.ytimg.com/vi/${ep.overrideYoutubeId}/hqdefault.jpg`,
      youtubeId: ep.overrideYoutubeId,
    };
  }
  if (r2BaseUrl) {
    return {
      videoUrl: `${r2BaseUrl}/bedah-tiu/${ep.fileName}`,
      posterUrl: `${r2BaseUrl}/bedah-tiu/${ep.posterName}`,
      youtubeId: null,
    };
  }
  return { videoUrl: null, posterUrl: null, youtubeId: null };
}
