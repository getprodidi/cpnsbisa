import { QuestionSeed } from "./skd-questions";

export const tiuFigural30Questions: QuestionSeed[] = [
  // ================= 1. ROTASI & PERGERAKAN SIMBOL (6 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Rotasi Searah Jarum Jam",
    content:
      "Perhatikan deret arah panah berikut yang diputar 90 derajat searah jarum jam di setiap langkah:\n[ ↑ ] -> [ → ] -> [ ↓ ] -> [ ← ] -> [ ? ]\nArah panah pada langkah ke-7 adalah...",
    explanation:
      "Siklus berulang setiap 4 langkah: 1=↑, 2=→, 3=↓, 4=←, 5=↑, 6=→, 7=↓. Jadi pada langkah ke-7 panah menunjuk ke bawah (↓).",
    options: [
      { label: "A", content: "↑", scoreWeight: 0 },
      { label: "B", content: "→", scoreWeight: 0 },
      { label: "C", content: "↓", scoreWeight: 5 },
      { label: "D", content: "←", scoreWeight: 0 },
      { label: "E", content: "↗", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Rotasi 45 Derajat",
    content:
      "Sebuah jarum kompas mula-mula menunjuk ke arah Utara (↑). Jarum tersebut diputar 45 derajat berlawanan arah jarum jam sebanyak 3 kali berturut-turut. Arah akhir jarum kompas adalah...",
    explanation:
      "Total putaran = 3 x 45 derajat = 135 derajat berlawanan jarum jam dari Utara: 45 derajat -> Barat Laut (↖), 90 derajat -> Barat (←), 135 derajat -> Barat Daya (↙).",
    options: [
      { label: "A", content: "Barat Laut (↖)", scoreWeight: 0 },
      { label: "B", content: "Barat (←)", scoreWeight: 0 },
      { label: "C", content: "Barat Daya (↙)", scoreWeight: 5 },
      { label: "D", content: "Tenggara (↘)", scoreWeight: 0 },
      { label: "E", content: "Timur Laut (↗)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Rotasi Ganda Dua Elemen",
    content:
      "Dalam sebuah persegi 4 sudut, titik ● bergerak 1 sudut SEARAH jarum jam tiap langkah, sedangkan titik ▲ bergerak 1 sudut BERLAWANAN arah jarum jam tiap langkah.\nAwal (Langkah 0): ● di Kiri-Atas, ▲ di Kanan-Bawah.\nPada Langkah ke-2, posisi kedua titik adalah...",
    explanation:
      "Titik ●: Kiri-Atas -> (1) Kanan-Atas -> (2) Kanan-Bawah. Titik ▲ (berlawanan jarum jam): Kanan-Bawah -> (1) Kanan-Atas -> (2) Kiri-Atas. Jadi ● di Kanan-Bawah dan ▲ di Kiri-Atas.",
    options: [
      { label: "A", content: "● di Kanan-Bawah dan ▲ di Kiri-Atas", scoreWeight: 5 },
      { label: "B", content: "● di Kiri-Bawah dan ▲ di Kanan-Atas", scoreWeight: 0 },
      { label: "C", content: "● dan ▲ bertemu di Kanan-Atas", scoreWeight: 0 },
      { label: "D", content: "● di Kiri-Atas dan ▲ di Kanan-Bawah", scoreWeight: 0 },
      { label: "E", content: "● di Kanan-Atas dan ▲ di Kiri-Bawah", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Rotasi Segitiga",
    content:
      "Sebuah segitiga sama sisi menunjuk ke atas (▲). Jika segitiga tersebut diputar 180 derajat terhadap titik pusatnya, bentuk orientasi yang dihasilkan adalah...",
    explanation:
      "Rotasi 180 derajat membalik orientasi atas menjadi bawah. Segitiga yang semula puncaknya di atas (▲) akan berbalik sehingga puncaknya menunjuk ke bawah (▼).",
    options: [
      { label: "A", content: "▲ (puncak ke atas)", scoreWeight: 0 },
      { label: "B", content: "▼ (puncak ke bawah)", scoreWeight: 5 },
      { label: "C", content: "▶ (puncak ke kanan)", scoreWeight: 0 },
      { label: "D", content: "◀ (puncak ke kiri)", scoreWeight: 0 },
      { label: "E", content: "◆ (belah ketupat)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Rotasi 270 Derajat",
    content:
      "Huruf kapital 'L' diputar 270 derajat searah jarum jam pada bidang datar. Posisi kaki pendek huruf 'L' yang semula mengarah ke kanan di bagian bawah sekarang mengarah ke...",
    explanation:
      "Putaran 270 derajat searah jarum jam setara dengan 90 derajat berlawanan jarum jam. Batang vertikal (atas-bawah) menjadi horizontal (kiri-kanan), dan kaki pendek di kanan bawah berpindah menunjuk ke atas di sisi kanan.",
    options: [
      { label: "A", content: "Ke bawah di sisi kiri", scoreWeight: 0 },
      { label: "B", content: "Ke atas di sisi kanan", scoreWeight: 5 },
      { label: "C", content: "Ke kiri di sisi atas", scoreWeight: 0 },
      { label: "D", content: "Ke kanan di sisi atas", scoreWeight: 0 },
      { label: "E", content: "Ke bawah di sisi kanan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Pergerakan Bidak Grid 3x3",
    content:
      "Pada papan 3x3 (baris 1 sampai 3 dari atas, kolom A sampai C dari kiri), pion berada di petak B2 (tengah). Pion bergerak: 1 langkah ke Utara, 1 langkah ke Timur, lalu 2 langkah ke Selatan. Petak akhir pion adalah...",
    explanation:
      "Dari B2: 1 Utara -> B1, 1 Timur -> C1, 2 Selatan -> C3.",
    options: [
      { label: "A", content: "A3", scoreWeight: 0 },
      { label: "B", content: "B3", scoreWeight: 0 },
      { label: "C", content: "C2", scoreWeight: 0 },
      { label: "D", content: "C3", scoreWeight: 5 },
      { label: "E", content: "C1", scoreWeight: 0 },
    ],
  },

  // ================= 2. PENCERMINAN & LIPATAN KERTAS (6 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Pencerminan Vertikal",
    content:
      "Jika susunan simbol [ ▲  →  ○  ■ ] dicerminkan terhadap cermin datar vertikal yang diletakkan di sebelah kanannya, urutan bayangan dari kiri ke kanan adalah...",
    explanation:
      "Cermin vertikal membalik urutan kiri-kanan dan membalik arah horizontal simbol asimetris: ■ paling kanan menjadi paling kiri, lalu ○, lalu → berbalik menjadi ←, lalu ▲ tetap ▲ di paling kanan -> [ ■  ○  ←  ▲ ].",
    options: [
      { label: "A", content: "[ ■  ○  →  ▲ ]", scoreWeight: 0 },
      { label: "B", content: "[ ■  ○  ←  ▲ ]", scoreWeight: 5 },
      { label: "C", content: "[ ▲  ←  ○  ■ ]", scoreWeight: 0 },
      { label: "D", content: "[ ■  ←  ○  ▲ ]", scoreWeight: 0 },
      { label: "E", content: "[ ▼  ○  ←  ■ ]", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Pencerminan Horizontal (Air)",
    content:
      "Susunan simbol [ ▲  ↗  ●  ↓ ] dicerminkan terhadap cermin datar horizontal (seperti permukaan air) di bawahnya. Hasil bayangan dari kiri ke kanan adalah...",
    explanation:
      "Pencerminan horizontal mempertahankan urutan kiri-kanan tetapi membalik arah atas-bawah: ▲ menjadi ▼, ↗ menjadi ↘, ● tetap ●, dan ↓ menjadi ↑ -> [ ▼  ↘  ●  ↑ ].",
    options: [
      { label: "A", content: "[ ▼  ↘  ●  ↑ ]", scoreWeight: 5 },
      { label: "B", content: "[ ↑  ●  ↘  ▼ ]", scoreWeight: 0 },
      { label: "C", content: "[ ▼  ↖  ●  ↑ ]", scoreWeight: 0 },
      { label: "D", content: "[ ▲  ↘  ●  ↑ ]", scoreWeight: 0 },
      { label: "E", content: "[ ▼  ↙  ●  ↓ ]", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Lipatan Kertas & Lubang",
    content:
      "Selembar kertas persegi dilipat tepat dua kali: pertama dilipat vertikal dari kanan ke kiri, kedua dilipat horizontal dari bawah ke atas sehingga menjadi persegi kecil seperempat ukuran semula. Lalu dibuat 1 lubang bundar tepat di tengah persegi kecil tersebut. Saat kertas dibuka penuh, jumlah lubang yang terbentuk adalah...",
    explanation:
      "Setiap lipatan penuh menggandakan jumlah lapisan kertas: 1 lipatan = 2 lapis, 2 lipatan = 4 lapis. Melubangi bagian tengah 4 lapisan menghasilkan 4 lubang simetris di masing-masing kuadran kertas.",
    options: [
      { label: "A", content: "1 lubang", scoreWeight: 0 },
      { label: "B", content: "2 lubang", scoreWeight: 0 },
      { label: "C", content: "4 lubang", scoreWeight: 5 },
      { label: "D", content: "6 lubang", scoreWeight: 0 },
      { label: "E", content: "8 lubang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Lipatan Kertas di Sudut Pusat",
    content:
      "Selembar kertas persegi dilipat vertikal menjadi dua, lalu dilipat horizontal menjadi empat lapis. Jika guntingan kecil berbentuk seperempat lingkaran dibuat tepat pada sudut yang merupakan titik pusat lipatan (pertemuan kedua garis lipat), maka saat kertas dibuka penuh akan tampak...",
    explanation:
      "Sudut pertemuan dua garis lipat merupakan titik tengah kertas utuh. Empat seperempat lingkaran yang bertemu di pusat menyatu membentuk tepat 1 lubang berbentuk lingkaran penuh di tengah kertas.",
    options: [
      { label: "A", content: "4 lubang kecil di keempat sudut luar kertas", scoreWeight: 0 },
      { label: "B", content: "1 lubang lingkaran penuh tepat di tengah kertas", scoreWeight: 5 },
      { label: "C", content: "2 lubang setengah lingkaran di tepi atas dan bawah", scoreWeight: 0 },
      { label: "D", content: "4 lubang lingkaran penuh yang terpisah", scoreWeight: 0 },
      { label: "E", content: "1 lubang persegi di tepi kiri kertas", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Sumbu Simetri Bangun",
    content:
      "Berapakah jumlah sumbu simetri lipat pada sebuah bangun segienam beraturan (heksagon beraturan)?",
    explanation:
      "Poligon beraturan bersisi n selalu memiliki tepat n sumbu simetri lipat. Untuk segienam beraturan (n = 6), terdapat 3 sumbu melewati pasangan titik sudut berhadapan dan 3 sumbu melewati titik tengah pasangan sisi berhadapan, total 6 sumbu.",
    options: [
      { label: "A", content: "2 sumbu simetri", scoreWeight: 0 },
      { label: "B", content: "3 sumbu simetri", scoreWeight: 0 },
      { label: "C", content: "4 sumbu simetri", scoreWeight: 0 },
      { label: "D", content: "6 sumbu simetri", scoreWeight: 5 },
      { label: "E", content: "12 sumbu simetri", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Simetri Huruf Kapital",
    content:
      "Manakah kelompok huruf kapital berikut yang SELURUHNYA memiliki baik sumbu simetri vertikal maupun sumbu simetri horizontal?",
    explanation:
      "Huruf H, I, O, dan X masing-masing simetris bila dilipat kiri-kanan (vertikal) maupun atas-bawah (horizontal). Huruf A dan M hanya vertikal; B, C, E hanya horizontal; S dan N hanya simetri putar.",
    options: [
      { label: "A", content: "A, H, M, O", scoreWeight: 0 },
      { label: "B", content: "B, C, D, E", scoreWeight: 0 },
      { label: "C", content: "H, I, O, X", scoreWeight: 5 },
      { label: "D", content: "N, O, S, Z", scoreWeight: 0 },
      { label: "E", content: "H, T, U, V", scoreWeight: 0 },
    ],
  },

  // ================= 3. JARING-JARING KUBUS, DADU & BANGUN RUANG (6 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Kubus Satuan Dicat (2 Sisi)",
    content:
      "Sebuah kubus besar berukuran 3 x 3 x 3 tersusun dari 27 kubus satuan kecil. Seluruh permukaan luar kubus besar dicat merah. Berapa banyak kubus satuan kecil yang terkena cat pada TEPAT 2 sisi?",
    explanation:
      "Kubus kecil yang terkena cat pada tepat 2 sisi berada di bagian tengah setiap rusuk (bukan di sudut). Kubus memiliki 12 rusuk, dan pada ukuran 3x3x3 setiap rusuk memiliki (3 - 2) = 1 kubus tengah rusuk. Total = 12 x 1 = 12 kubus.",
    options: [
      { label: "A", content: "6 kubus satuan", scoreWeight: 0 },
      { label: "B", content: "8 kubus satuan", scoreWeight: 0 },
      { label: "C", content: "12 kubus satuan", scoreWeight: 5 },
      { label: "D", content: "16 kubus satuan", scoreWeight: 0 },
      { label: "E", content: "18 kubus satuan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Kubus Satuan Dicat (0 Sisi)",
    content:
      "Sebuah kubus besar berukuran 4 x 4 x 4 tersusun dari 64 kubus satuan kecil dan seluruh permukaan luarnya dicat hijau. Banyaknya kubus satuan kecil yang SAMA SEKALI TIDAK terkena cat adalah...",
    explanation:
      "Kubus yang tidak terkena cat berada di bagian inti dalam berukuran (n - 2)^3. Untuk n = 4, jumlahnya = (4 - 2)^3 = 2^3 = 8 kubus satuan.",
    options: [
      { label: "A", content: "1 kubus satuan", scoreWeight: 0 },
      { label: "B", content: "4 kubus satuan", scoreWeight: 0 },
      { label: "C", content: "8 kubus satuan", scoreWeight: 5 },
      { label: "D", content: "16 kubus satuan", scoreWeight: 0 },
      { label: "E", content: "24 kubus satuan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Dadu Standar",
    content:
      "Pada sebuah dadu standar, jumlah titik dua sisi yang saling berhadapan selalu 7. Jika sebuah dadu standar diletakkan di meja dengan sisi 6 di atas dan sisi 2 menghadap ke depan (ke arah Anda), lalu dadu digulingkan 1 kali ke arah depan (menuju Anda), angka berapa yang sekarang berada di sisi ATAS?",
    explanation:
      "Sisi 2 di depan berarti sisi berhadapan di belakang adalah 7 - 2 = 5. Ketika dadu digulingkan 1 kali ke depan, sisi belakang (5) naik menggantikan posisi sisi atas.",
    options: [
      { label: "A", content: "1", scoreWeight: 0 },
      { label: "B", content: "2", scoreWeight: 0 },
      { label: "C", content: "3", scoreWeight: 0 },
      { label: "D", content: "4", scoreWeight: 0 },
      { label: "E", content: "5", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Jaring-jaring Kubus Tangga",
    content:
      "Perhatikan jaring-jaring kubus model tangga berikut:\nBaris 1: [A][B]\nBaris 2:    [C][D]\nBaris 3:       [E][F]\n(Kotak B tepat di atas C, dan kotak D tepat di atas E).\nJika dilipat menjadi kubus tertutup, sisi B akan berhadapan tepat dengan sisi...",
    explanation:
      "Pada jaring-jaring model tangga 2-2-2 (A-B, C-D, E-F): pasangan sisi berhadapan membentuk pola huruf Z: A berhadapan dengan D, B berhadapan dengan E, dan C berhadapan dengan F.",
    options: [
      { label: "A", content: "Sisi A", scoreWeight: 0 },
      { label: "B", content: "Sisi C", scoreWeight: 0 },
      { label: "C", content: "Sisi D", scoreWeight: 0 },
      { label: "D", content: "Sisi E", scoreWeight: 5 },
      { label: "E", content: "Sisi F", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Jumlah Sisi & Rusuk Prisma",
    content:
      "Sebuah bangun ruang prisma tegak beralas segilima (prisma segilima) memiliki jumlah rusuk dan jumlah sisi berturut-turut sebanyak...",
    explanation:
      "Untuk prisma segi-n: jumlah rusuk = 3n dan jumlah sisi = n + 2. Untuk prisma segilima (n = 5): rusuk = 3 x 5 = 15, sisi = 5 + 2 = 7 (alas, tutup, dan 5 sisi tegak).",
    options: [
      { label: "A", content: "10 rusuk dan 6 sisi", scoreWeight: 0 },
      { label: "B", content: "12 rusuk dan 7 sisi", scoreWeight: 0 },
      { label: "C", content: "15 rusuk dan 7 sisi", scoreWeight: 5 },
      { label: "D", content: "15 rusuk dan 8 sisi", scoreWeight: 0 },
      { label: "E", content: "18 rusuk dan 7 sisi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Tumpukan Balok",
    content:
      "Sebuah menara kubus disusun dalam 3 tingkat seperti piramida tangga: lantai dasar terdiri atas susunan 3 x 3 kubus, lantai kedua di atasnya 2 x 2 kubus, dan lantai puncak 1 x 1 kubus. Total seluruh kubus satuan yang menyusun menara tersebut adalah...",
    explanation:
      "Jumlah kubus = (3 x 3) + (2 x 2) + (1 x 1) = 9 + 4 + 1 = 14 kubus satuan.",
    options: [
      { label: "A", content: "12 kubus", scoreWeight: 0 },
      { label: "B", content: "13 kubus", scoreWeight: 0 },
      { label: "C", content: "14 kubus", scoreWeight: 5 },
      { label: "D", content: "15 kubus", scoreWeight: 0 },
      { label: "E", content: "18 kubus", scoreWeight: 0 },
    ],
  },

  // ================= 4. MATRIKS SIMBOL & DERET POLA VISUAL (6 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Matriks 3x3 Penjumlahan Elemen",
    content:
      "Perhatikan matriks jumlah titik pada setiap sel berikut (kolom 3 adalah hasil penjumlahan titik kolom 1 dan kolom 2):\nBaris 1:  [ • ]       +  [ • • ]     =  [ • • • ]\nBaris 2:  [ • • ]     +  [ • • • ]   =  [ • • • • • ]\nBaris 3:  [ • • • ]   +  [ ? ]       =  [ • • • • • • • ]\nBanyak titik yang tepat mengisi tanda tanya (?) adalah...",
    explanation:
      "Baris 1: 1 + 2 = 3. Baris 2: 2 + 3 = 5. Baris 3: 3 + ? = 7, sehingga ? = 7 - 3 = 4 titik (• • • •).",
    options: [
      { label: "A", content: "2 titik (• •)", scoreWeight: 0 },
      { label: "B", content: "3 titik (• • •)", scoreWeight: 0 },
      { label: "C", content: "4 titik (• • • •)", scoreWeight: 5 },
      { label: "D", content: "5 titik (• • • • •)", scoreWeight: 0 },
      { label: "E", content: "6 titik (• • • • • •)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Matriks 3x3 Warna & Bentuk",
    content:
      "Perhatikan matriks 3x3 berikut. Setiap baris memuat 3 bentuk (●, ■, ▲) dan 3 ukuran (Kecil, Sedang, Besar) masing-masing tepat satu kali:\nBaris 1:  ●-Kecil   |  ■-Sedang  |  ▲-Besar\nBaris 2:  ■-Besar   |  ▲-Kecil   |  ●-Sedang\nBaris 3:  ▲-Sedang  |  ●-Besar   |  [ ? ]\nIsian yang tepat untuk kotak [ ? ] adalah...",
    explanation:
      "Pada Baris 3 sudah ada bentuk ▲ dan ●, sehingga bentuk yang hilang adalah ■. Ukurannya sudah ada Sedang dan Besar, sehingga ukuran yang hilang adalah Kecil. Jadi jawabannya ■-Kecil.",
    options: [
      { label: "A", content: "■-Kecil", scoreWeight: 5 },
      { label: "B", content: "■-Sedang", scoreWeight: 0 },
      { label: "C", content: "●-Kecil", scoreWeight: 0 },
      { label: "D", content: "▲-Besar", scoreWeight: 0 },
      { label: "E", content: "■-Besar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Serial Pola Ganda",
    content:
      "Perhatikan urutan kotak berisi simbol berikut:\nKotak 1: (★ 1, ○ 4)\nKotak 2: (★ 2, ○ 3)\nKotak 3: (★ 3, ○ 2)\nKotak 4: [ ? ]\nIsi Kotak 4 yang melanjutkan pola tersebut adalah...",
    explanation:
      "Jumlah bintang (★) naik +1 di setiap kotak (1, 2, 3, 4), sementara jumlah lingkaran putih (○) turun -1 (4, 3, 2, 1). Maka Kotak 4 berisi ★ 4 dan ○ 1.",
    options: [
      { label: "A", content: "(★ 4, ○ 2)", scoreWeight: 0 },
      { label: "B", content: "(★ 4, ○ 1)", scoreWeight: 5 },
      { label: "C", content: "(★ 3, ○ 1)", scoreWeight: 0 },
      { label: "D", content: "(★ 5, ○ 1)", scoreWeight: 0 },
      { label: "E", content: "(★ 4, ○ 0)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Serial Pergeseran Posisi",
    content:
      "Perhatikan pergeseran blok hitam (■) dalam deret 5 petak berikut:\nLangkah 1: [ ■ □ □ □ □ ]\nLangkah 2: [ □ □ ■ □ □ ]\nLangkah 3: [ □ □ □ □ ■ ]\nLangkah 4 (memantul balik): [ □ □ ■ □ □ ]\nLangkah 5: [ ? ]\nPola pada Langkah 5 adalah...",
    explanation:
      "Blok hitam melompat 2 petak ke kanan hingga ujung (posisi 1 -> 3 -> 5), lalu memantul 2 petak ke kiri (5 -> 3 -> 1). Pada Langkah 5 blok kembali ke posisi 1: [ ■ □ □ □ □ ].",
    options: [
      { label: "A", content: "[ ■ □ □ □ □ ]", scoreWeight: 5 },
      { label: "B", content: "[ □ ■ □ □ □ ]", scoreWeight: 0 },
      { label: "C", content: "[ □ □ □ ■ □ ]", scoreWeight: 0 },
      { label: "D", content: "[ □ □ □ □ ■ ]", scoreWeight: 0 },
      { label: "E", content: "[ □ □ ■ □ □ ]", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Matriks Operasi XOR Visual",
    content:
      "Pada matriks simbol, aturan setiap baris adalah: simbol yang MUNCUL DI KEDUA kotak (Kolom 1 dan Kolom 2) akan DIHAPUS di Kolom 3, sedangkan simbol yang hanya muncul di salah satu kotak tetap dipertahankan.\nBaris 1:  { ●, ■ }  &  { ■, ▲ }  ->  { ●, ▲ }\nBaris 2:  { ▲, ◆, ○ }  &  { ◆, ○, ■ }  ->  [ ? ]\nHasil yang tepat pada Kolom 3 Baris 2 adalah...",
    explanation:
      "Simbol yang sama di kedua himpunan adalah ◆ dan ○ sehingga keduanya dihapus. Yang tersisa hanya ▲ (di kiri) dan ■ (di kanan), menghasilkan { ▲, ■ }.",
    options: [
      { label: "A", content: "{ ◆, ○ }", scoreWeight: 0 },
      { label: "B", content: "{ ▲, ■ }", scoreWeight: 5 },
      { label: "C", content: "{ ▲, ◆, ■ }", scoreWeight: 0 },
      { label: "D", content: "{ ○, ■ }", scoreWeight: 0 },
      { label: "E", content: "{ ▲, ○, ■ }", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Pertumbuhan Poligon Berseling",
    content:
      "Perhatikan deret bangun datar berikut:\nSegitiga (Hitam) -> Persegi (Putih) -> Segilima (Hitam) -> Segienam (Putih) -> [ ? ]\nBangun kelima yang tepat adalah...",
    explanation:
      "Jumlah sisi bertambah +1 setiap langkah (3, 4, 5, 6, 7 -> segitujuh/heptagon) dan warna bergantian Hitam, Putih, Hitam, Putih, Hitam. Maka bangun ke-5 adalah Segitujuh (Hitam).",
    options: [
      { label: "A", content: "Segitujuh (Putih)", scoreWeight: 0 },
      { label: "B", content: "Segitujuh (Hitam)", scoreWeight: 5 },
      { label: "C", content: "Segidelapan (Hitam)", scoreWeight: 0 },
      { label: "D", content: "Segidelapan (Putih)", scoreWeight: 0 },
      { label: "E", content: "Lingkaran (Hitam)", scoreWeight: 0 },
    ],
  },

  // ================= 5. KETIDAKSAMAAN (ODD ONE OUT) & ANALOGI FIGURAL (6 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Ketidaksamaan Sifat Bangun",
    content:
      "Dari lima bangun berikut, empat di antaranya memiliki kesamaan sifat geometris dasar. Manakah satu bangun yang BERBEDA?",
    explanation:
      "Persegi, Persegi Panjang, Belah Ketupat, dan Trapesium seluruhnya adalah bangun segiempat (memiliki 4 sisi lurus dan 4 sudut). Lingkaran tidak memiliki sisi lurus maupun titik sudut.",
    options: [
      { label: "A", content: "Persegi", scoreWeight: 0 },
      { label: "B", content: "Belah ketupat", scoreWeight: 0 },
      { label: "C", content: "Trapesium", scoreWeight: 0 },
      { label: "D", content: "Lingkaran", scoreWeight: 5 },
      { label: "E", content: "Persegi panjang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Ketidaksamaan Bangun Ruang",
    content:
      "Manakah satu bangun ruang berikut yang BERBEDA dari keempat bangun ruang lainnya berdasarkan bentuk permukaannya?",
    explanation:
      "Kubus, Balok, Prisma Segitiga, dan Limas Segiempat seluruhnya adalah polihedron (bangun ruang sisi datar). Tabung merupakan bangun ruang sisi lengkung.",
    options: [
      { label: "A", content: "Kubus", scoreWeight: 0 },
      { label: "B", content: "Balok", scoreWeight: 0 },
      { label: "C", content: "Tabung", scoreWeight: 5 },
      { label: "D", content: "Prisma segitiga", scoreWeight: 0 },
      { label: "E", content: "Limas segiempat", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Analogi 2D ke 3D",
    content:
      "Perhatikan analogi bangun berikut:\nPersegi : Kubus = Lingkaran : ...",
    explanation:
      "Kubus adalah padanan bangun ruang tiga dimensi yang beraturan dari persegi (2D). Padanan tiga dimensi yang simetris sempurna dari lingkaran (2D) adalah Bola.",
    options: [
      { label: "A", content: "Balok", scoreWeight: 0 },
      { label: "B", content: "Bola", scoreWeight: 5 },
      { label: "C", content: "Prisma", scoreWeight: 0 },
      { label: "D", content: "Limas", scoreWeight: 0 },
      { label: "E", content: "Trapesium", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Analogi Transformasi Warna & Jumlah",
    content:
      "Perhatikan analogi transformasi simbol berikut:\n[ ● ] berubah menjadi [ ○ ○ ]\nDengan aturan transformasi yang sama, [ ▲ ] akan berubah menjadi...",
    explanation:
      "Aturannya adalah: bangun yang sama digandakan menjadi 2 buah sekaligus dibalik warnanya dari hitam (terisi) menjadi putih (kosong). Maka [ ▲ ] berubah menjadi [ △ △ ].",
    options: [
      { label: "A", content: "[ ▲ ▲ ]", scoreWeight: 0 },
      { label: "B", content: "[ △ ]", scoreWeight: 0 },
      { label: "C", content: "[ △ △ ]", scoreWeight: 5 },
      { label: "D", content: "[ ▼ ▼ ]", scoreWeight: 0 },
      { label: "E", content: "[ △ △ △ ]", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Ketidaksamaan Pola Panah",
    content:
      "Perhatikan lima pasangan panah berikut. Empat pasangan memiliki arah yang SALING BERLAWANAN (membentuk sudut 180 derajat). Manakah pasangan yang BERBEDA?",
    explanation:
      "Opsi A (↑ dan ↓), B (← dan →), C (↗ dan ↙), serta E (↖ dan ↘) masing-masing berlawanan 180 derajat. Opsi D (↑ dan →) membentuk sudut siku-siku 90 derajat.",
    options: [
      { label: "A", content: "↑ dan ↓", scoreWeight: 0 },
      { label: "B", content: "← dan →", scoreWeight: 0 },
      { label: "C", content: "↗ dan ↙", scoreWeight: 0 },
      { label: "D", content: "↑ dan →", scoreWeight: 5 },
      { label: "E", content: "↖ dan ↘", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Ketidaksamaan Jumlah Diagonal",
    content:
      "Manakah bangun datar berikut yang memiliki jumlah diagonal TEPAT sama dengan jumlah sisinya?",
    explanation:
      "Rumus jumlah diagonal poligon bersisi n adalah n(n - 3)/2. Agar sama dengan n: n(n - 3)/2 = n -> n - 3 = 2 -> n = 5 (Segilima memiliki 5 sisi dan 5 diagonal).",
    options: [
      { label: "A", content: "Segitiga (3 sisi)", scoreWeight: 0 },
      { label: "B", content: "Segiempat (4 sisi)", scoreWeight: 0 },
      { label: "C", content: "Segilima (5 sisi)", scoreWeight: 5 },
      { label: "D", content: "Segienam (6 sisi)", scoreWeight: 0 },
      { label: "E", content: "Segidelapan (8 sisi)", scoreWeight: 0 },
    ],
  },
];
