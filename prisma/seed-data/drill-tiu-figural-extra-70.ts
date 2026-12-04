import { QuestionSeed } from "./skd-questions";

export const tiuFiguralExtra70Questions: QuestionSeed[] = [
  // ================= 1. ROTASI LANJUTAN, PERGERAKAN MULTI-ELEMEN & SUDUT JAM (10 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Rotasi 135 Derajat Searah Jarum Jam",
    content:
      "Sebuah panah mula-mula menunjuk ke arah Timur (→). Jika panah diputar 135 derajat SEARAH jarum jam, arah akhir panah tersebut adalah...",
    explanation:
      "Dari Timur (→) searah jarum jam: +45 derajat -> Tenggara (↘), +90 derajat -> Selatan (↓), +135 derajat -> Barat Daya (↙).",
    options: [
      { label: "A", content: "Tenggara (↘)", scoreWeight: 0 },
      { label: "B", content: "Selatan (↓)", scoreWeight: 0 },
      { label: "C", content: "Timur Laut (↗)", scoreWeight: 0 },
      { label: "D", content: "Barat Laut (↖)", scoreWeight: 0 },
      { label: "E", content: "Barat Daya (↙)", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Rotasi Huruf Kapital 90 Derajat",
    content:
      "Huruf kapital 'F' diletakkan tegak menghadap ke kanan. Jika huruf 'F' diputar 90 derajat BERLAWANAN arah jarum jam pada bidang datar, posisi kedua cabang horizontal huruf 'F' sekarang mengarah ke...",
    explanation:
      "Putaran 90 derajat berlawanan arah jarum jam mengubah garis vertikal kiri menjadi garis horizontal di bagian bawah, sedangkan kedua cabang yang semula menghadap kanan ikut berputar 90 derajat berlawanan jarum jam sehingga menunjuk ke atas di sisi kiri dan tengah.",
    options: [
      { label: "A", content: "Ke atas dari batang horizontal di bagian bawah", scoreWeight: 5 },
      { label: "B", content: "Ke bawah dari batang horizontal di bagian atas", scoreWeight: 0 },
      { label: "C", content: "Ke kiri dari batang vertikal di sisi kanan", scoreWeight: 0 },
      { label: "D", content: "Ke kanan dari batang vertikal di sisi kiri", scoreWeight: 0 },
      { label: "E", content: "Ke bawah dari batang vertikal di sisi kiri", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Rotasi Kecepatan Berbeda",
    content:
      "Pada keempat sudut sebuah persegi, simbol ● berpindah 1 sudut SEARAH jarum jam tiap langkah, sedangkan simbol ■ berpindah 2 sudut SEARAH jarum jam tiap langkah.\nAwal (Langkah 0): ● di Kiri-Atas, ■ di Kanan-Atas.\nPada Langkah ke-3, posisi ● dan ■ berturut-turut berada di...",
    explanation:
      "Simbol ● (+1 CW): 0=Kiri-Atas, 1=Kanan-Atas, 2=Kanan-Bawah, 3=Kiri-Bawah. Simbol ■ (+2 CW, bolak-balik diagonal): 0=Kanan-Atas, 1=Kiri-Bawah, 2=Kanan-Atas, 3=Kiri-Bawah. Pada Langkah ke-3 keduanya bertemu di Kiri-Bawah.",
    options: [
      { label: "A", content: "● di Kiri-Bawah dan ■ di Kanan-Atas", scoreWeight: 0 },
      { label: "B", content: "● di Kanan-Bawah dan ■ di Kiri-Bawah", scoreWeight: 0 },
      { label: "C", content: "● di Kiri-Atas dan ■ di Kanan-Bawah", scoreWeight: 0 },
      { label: "D", content: "● dan ■ bertemu di Kiri-Bawah", scoreWeight: 5 },
      { label: "E", content: "● dan ■ bertemu di Kanan-Atas", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Rotasi Grid 2x2",
    content:
      "Perhatikan isi grid 2x2 berikut:\n[ ● | ▲ ]\n[ ■ | ★ ]\nJika seluruh grid diputar 90 derajat SEARAH jarum jam satu kali, simbol yang kini menempati pojok Kiri-Atas adalah...",
    explanation:
      "Saat grid 2x2 diputar 90 derajat searah jarum jam: Kiri-Atas (●) -> Kanan-Atas, Kanan-Atas (▲) -> Kanan-Bawah, Kanan-Bawah (★) -> Kiri-Bawah, dan Kiri-Bawah (■) -> Kiri-Atas. Jadi pojok Kiri-Atas ditempati ■.",
    options: [
      { label: "A", content: "●", scoreWeight: 0 },
      { label: "B", content: "▲", scoreWeight: 0 },
      { label: "C", content: "Tidak ada yang berpindah", scoreWeight: 0 },
      { label: "D", content: "★", scoreWeight: 0 },
      { label: "E", content: "■", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Sudut Terkecil Jarum Jam",
    content:
      "Berapakah besar sudut terkecil yang dibentuk oleh jarum pendek (jam) dan jarum panjang (menit) pada jam dinding analog tepat pukul 03.30?",
    explanation:
      "Rumus sudut jarum jam: |30H - 5,5M|. Untuk H = 3 dan M = 30: |30(3) - 5,5(30)| = |90 - 165| = 75 derajat.",
    options: [
      { label: "A", content: "60 derajat", scoreWeight: 0 },
      { label: "B", content: "75 derajat", scoreWeight: 5 },
      { label: "C", content: "80 derajat", scoreWeight: 0 },
      { label: "D", content: "90 derajat", scoreWeight: 0 },
      { label: "E", content: "105 derajat", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Sudut Jarum Jam Lanjutan",
    content:
      "Besar sudut terkecil yang dibentuk oleh kedua jarum jam analog tepat pada pukul 02.30 adalah...",
    explanation:
      "Menggunakan rumus |30H - 5,5M| untuk H = 2 dan M = 30: |30(2) - 5,5(30)| = |60 - 165| = 105 derajat.",
    options: [
      { label: "A", content: "90 derajat", scoreWeight: 0 },
      { label: "B", content: "95 derajat", scoreWeight: 0 },
      { label: "C", content: "100 derajat", scoreWeight: 0 },
      { label: "D", content: "105 derajat", scoreWeight: 5 },
      { label: "E", content: "120 derajat", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Rotasi Poligon Beraturan",
    content:
      "Sebuah bintang segilima beraturan ditandai satu ujungnya dengan titik merah di posisi paling atas. Jika bintang diputar 72 derajat searah jarum jam setiap langkah, pada langkah ke berapa minimal titik merah kembali tepat ke posisi paling atas?",
    explanation:
      "Satu putaran penuh adalah 360 derajat. Jumlah langkah minimal = 360 / 72 = 5 langkah.",
    options: [
      { label: "A", content: "Langkah ke-3", scoreWeight: 0 },
      { label: "B", content: "Langkah ke-4", scoreWeight: 0 },
      { label: "C", content: "Langkah ke-10", scoreWeight: 0 },
      { label: "D", content: "Langkah ke-6", scoreWeight: 0 },
      { label: "E", content: "Langkah ke-5", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Navigasi Grid 4x4",
    content:
      "Pada peta grid 4x4 (kolom A sampai D dari kiri ke kanan, baris 1 sampai 4 dari atas ke bawah), sebuah robot mulai di petak A4 menghadap Utara. Robot maju 2 petak, berbelok 90 derajat ke kanan lalu maju 3 petak, kemudian berbelok 90 derajat ke kanan lagi dan maju 1 petak. Posisi akhir robot adalah...",
    explanation:
      "Mulai A4 hadap Utara: maju 2 petak -> A2. Belok kanan (hadap Timur) maju 3 petak -> D2. Belok kanan lagi (hadap Selatan) maju 1 petak -> D3.",
    options: [
      { label: "A", content: "C3", scoreWeight: 0 },
      { label: "B", content: "D1", scoreWeight: 0 },
      { label: "C", content: "D2", scoreWeight: 0 },
      { label: "D", content: "D3", scoreWeight: 5 },
      { label: "E", content: "D4", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Deret Rotasi Progresif",
    content:
      "Sebuah jarum menunjuk ke Utara (↑) pada Langkah 0. Setiap langkah berikutnya, jarum diputar SEARAH jarum jam dengan besar sudut bertambah secara teratur: Langkah 1 diputar +45 derajat, Langkah 2 diputar +90 derajat, dan Langkah 3 diputar +135 derajat. Arah akhir jarum setelah Langkah 3 adalah...",
    explanation:
      "Total putaran searah jarum jam dari Utara = 45 + 90 + 135 = 270 derajat. Putaran 270 derajat searah jarum jam dari Utara menunjuk tepat ke Barat (←).",
    options: [
      { label: "A", content: "Timur (→)", scoreWeight: 0 },
      { label: "B", content: "Selatan (↓)", scoreWeight: 0 },
      { label: "C", content: "Utara (↑)", scoreWeight: 0 },
      { label: "D", content: "Barat Laut (↖)", scoreWeight: 0 },
      { label: "E", content: "Barat (←)", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Pertemuan 2 Titik di 8 Arah",
    content:
      "Pada kompas 8 arah (Utara, Timur Laut, Timur, Tenggara, Selatan, Barat Daya, Barat, Barat Laut), titik P mulai di Utara dan bergerak 1 arah SEARAH jarum jam tiap detik. Titik Q mulai di Selatan dan bergerak 1 arah BERLAWANAN jarum jam tiap detik. Di arah manakah P dan Q pertama kali bertemu?",
    explanation:
      "Detik 0: P=Utara, Q=Selatan. Detik 1: P=Timur Laut, Q=Tenggara. Detik 2: P=Timur, Q=Timur. Jadi keduanya pertama kali bertemu di arah Timur pada detik ke-2.",
    options: [
      { label: "A", content: "Timur", scoreWeight: 5 },
      { label: "B", content: "Barat", scoreWeight: 0 },
      { label: "C", content: "Timur Laut", scoreWeight: 0 },
      { label: "D", content: "Tenggara", scoreWeight: 0 },
      { label: "E", content: "Tidak pernah bertemu", scoreWeight: 0 },
    ],
  },

  // ================= 2. PENCERMINAN, JAM CERMIN, LIPATAN KERTAS & SIMETRI (10 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Bayangan Jam di Cermin",
    content:
      "Sebuah jam dinding analog tanpa angka dilihat melalui cermin datar vertikal. Pada cermin, jarum jam tampak menunjukkan pukul 03.20. Pukul berapakah waktu yang sebenarnya?",
    explanation:
      "Waktu asli cermin jam = 11.60 - waktu bayangan = 11.60 - 03.20 = 08.40.",
    options: [
      { label: "A", content: "08.20", scoreWeight: 0 },
      { label: "B", content: "08.40", scoreWeight: 5 },
      { label: "C", content: "09.20", scoreWeight: 0 },
      { label: "D", content: "09.40", scoreWeight: 0 },
      { label: "E", content: "07.40", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Bayangan Jam di Cermin (2)",
    content:
      "Bayangan sebuah jam analog tanpa angka pada cermin datar menunjukkan pukul 09.45. Waktu sebenarnya yang ditunjukkan oleh jam tersebut adalah...",
    explanation:
      "Waktu asli = 11.60 - 09.45 = 02.15.",
    options: [
      { label: "A", content: "02.15", scoreWeight: 5 },
      { label: "B", content: "02.45", scoreWeight: 0 },
      { label: "C", content: "03.15", scoreWeight: 0 },
      { label: "D", content: "03.45", scoreWeight: 0 },
      { label: "E", content: "01.15", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Pencerminan Ganda Vertikal-Horizontal",
    content:
      "Sebuah panah menunjuk ke arah Timur Laut (↗). Panah tersebut pertama dicerminkan terhadap cermin vertikal, lalu hasilnya dicerminkan lagi terhadap cermin horizontal. Arah akhir panah setelah dua pencerminan tersebut adalah...",
    explanation:
      "Cermin vertikal mengubah ↗ menjadi ↖. Kemudian cermin horizontal mengubah ↖ menjadi ↙ (Barat Daya). Secara geometris, pencerminan vertikal diikuti horizontal selalu setara dengan rotasi 180 derajat.",
    options: [
      { label: "A", content: "Timur Laut (↗)", scoreWeight: 0 },
      { label: "B", content: "Barat Laut (↖)", scoreWeight: 0 },
      { label: "C", content: "Tenggara (↘)", scoreWeight: 0 },
      { label: "D", content: "Barat Daya (↙)", scoreWeight: 5 },
      { label: "E", content: "Barat (←)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Pencerminan Horizontal Matriks 2x2",
    content:
      "Perhatikan kotak 2x2 berikut:\nBaris Atas : [ ↑ | ↗ ]\nBaris Bawah: [ ● | ← ]\nJika kotak tersebut dicerminkan terhadap cermin datar HORIZONTAL di bagian bawahnya, susunan Baris Atas yang baru pada bayangan adalah...",
    explanation:
      "Pencerminan horizontal di bawah menukar posisi Baris Atas dan Baris Bawah sekaligus membalik arah vertikal simbol. Baris Bawah [ ● | ← ] naik menjadi Baris Atas bayangan; ● tetap ● dan ← (horizontal) tetap ←, sehingga Baris Atas bayangan adalah [ ● | ← ].",
    options: [
      { label: "A", content: "[ ● | ← ]", scoreWeight: 5 },
      { label: "B", content: "[ ● | → ]", scoreWeight: 0 },
      { label: "C", content: "[ ↓ | ↘ ]", scoreWeight: 0 },
      { label: "D", content: "[ ← | ● ]", scoreWeight: 0 },
      { label: "E", content: "[ ↑ | ↘ ]", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Kata Simetris Cermin Vertikal",
    content:
      "Di antara lima kata huruf kapital berikut, manakah kata yang apabila dicerminkan terhadap cermin vertikal akan TETAP terbaca persis sama (identik) dari kiri ke kanan?",
    explanation:
      "Syarat kata tetap identik saat dicerminkan vertikal: kata tersebut palindrom (urutan huruf sama dari depan/belakang) dan setiap hurufnya memiliki sumbu simetri vertikal. Pada 'M O M', huruf M dan O simetris vertikal dan urutan terbaliknya tetap M O M. Pada N O N huruf N terbalik; pada B O B huruf B terbalik; pada S O S huruf S terbalik.",
    options: [
      { label: "A", content: "B O B", scoreWeight: 0 },
      { label: "B", content: "N O N", scoreWeight: 0 },
      { label: "C", content: "D A D", scoreWeight: 0 },
      { label: "D", content: "S O S", scoreWeight: 0 },
      { label: "E", content: "M O M", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Lipatan Kertas 3 Kali",
    content:
      "Selembar kertas persegi dilipat tepat 3 kali secara penuh (setiap lipatan membagi dua kertas sama besar sehingga terbentuk 8 lapisan). Jika dibuat 1 lubang kecil tepat di tengah lipatan akhir (tidak mengenai garis lipat), berapa jumlah lubang saat kertas dibuka penuh?",
    explanation:
      "Tiga kali lipatan penuh menghasilkan 2^3 = 8 lapisan kertas. Satu lubang yang menembus 8 lapisan di bagian dalam menghasilkan tepat 8 lubang terpisah.",
    options: [
      { label: "A", content: "3 lubang", scoreWeight: 0 },
      { label: "B", content: "4 lubang", scoreWeight: 0 },
      { label: "C", content: "6 lubang", scoreWeight: 0 },
      { label: "D", content: "8 lubang", scoreWeight: 5 },
      { label: "E", content: "16 lubang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Lipatan Kertas 2 Lubang",
    content:
      "Selembar kertas persegi dilipat dua kali (vertikal lalu horizontal) sehingga menjadi 4 lapisan. Kemudian dibuat 2 lubang bundar terpisah di bagian dalam persegi kecil tersebut (tidak menyentuh tepi lipatan). Saat kertas dibuka penuh, jumlah seluruh lubang adalah...",
    explanation:
      "Dua kali lipatan menghasilkan 4 lapisan. Setiap lubang menembus 4 lapisan -> 2 lubang x 4 lapisan = 8 lubang.",
    options: [
      { label: "A", content: "4 lubang", scoreWeight: 0 },
      { label: "B", content: "6 lubang", scoreWeight: 0 },
      { label: "C", content: "8 lubang", scoreWeight: 5 },
      { label: "D", content: "10 lubang", scoreWeight: 0 },
      { label: "E", content: "12 lubang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Lipatan Kertas Diagonal",
    content:
      "Selembar kertas persegi dilipat tepat satu kali sepanjang garis diagonal (dari pojok Kiri-Atas ke Kanan-Bawah) membentuk segitiga siku-siku. Lalu dibuat 1 potongan kecil berbentuk segitiga tepat di tengah sisi lipatan diagonal. Ketika kertas dibuka kembali, lubang yang terbentuk di tengah kertas berbentuk...",
    explanation:
      "Dua potongan segitiga yang saling bercermin di sepanjang garis lipatan diagonal menyatu pada alasnya sehingga membentuk 1 lubang berbentuk belah ketupat (atau layang-layang simetris) tepat di tengah kertas.",
    options: [
      { label: "A", content: "Dua lubang segitiga terpisah di sudut", scoreWeight: 0 },
      { label: "B", content: "Dua lubang persegi di tepi atas dan bawah", scoreWeight: 0 },
      { label: "C", content: "Empat lubang segitiga di setiap sisi", scoreWeight: 0 },
      { label: "D", content: "Satu lubang lingkaran di sudut kertas", scoreWeight: 0 },
      { label: "E", content: "Satu lubang belah ketupat di tengah kertas", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Sumbu Simetri Bangun Segiempat",
    content:
      "Manakah bangun datar segiempat berikut yang TIDAK memiliki sumbu simetri lipat sama sekali (0 sumbu simetri)?",
    explanation:
      "Persegi memiliki 4 sumbu simetri, persegi panjang (bukan persegi) memiliki 2, belah ketupat (bukan persegi) memiliki 2, dan trapesium sama kaki memiliki 1. Jajar genjang umum (yang sudutnya bukan siku-siku dan sisinya tidak sama panjang) tidak memiliki sumbu simetri lipat (0), melainkan hanya simetri putar tingkat 2.",
    options: [
      { label: "A", content: "Persegi panjang", scoreWeight: 0 },
      { label: "B", content: "Belah ketupat", scoreWeight: 0 },
      { label: "C", content: "Trapesium sama kaki", scoreWeight: 0 },
      { label: "D", content: "Layang-layang", scoreWeight: 0 },
      { label: "E", content: "Jajar genjang (bukan persegi panjang/belah ketupat)", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Simetri Putar Huruf Kapital",
    content:
      "Manakah kelompok huruf kapital berikut yang SELURUHNYA tetap tampak persis sama jika diputar 180 derajat (memiliki simetri putar setengah putaran)?",
    explanation:
      "Huruf H, N, S, dan Z masing-masing terlihat persis sama setelah diputar 180 derajat. Huruf A, M, T, W berubah terbalik atas-bawah saat diputar 180 derajat.",
    options: [
      { label: "A", content: "A, H, M, T", scoreWeight: 0 },
      { label: "B", content: "H, I, K, U", scoreWeight: 0 },
      { label: "C", content: "B, C, D, E", scoreWeight: 0 },
      { label: "D", content: "M, O, V, W", scoreWeight: 0 },
      { label: "E", content: "H, N, S, Z", scoreWeight: 5 },
    ],
  },

  // ================= 3. JARING-JARING KUBUS, DADU & BANGUN RUANG 3D (10 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Jaring-jaring Kubus Pola 1-4-1",
    content:
      "Perhatikan jaring-jaring kubus pola 1-4-1 berikut:\nBaris 1:       [1]\nBaris 2: [2][3][4][5]\nBaris 3:          [6]\n(Kotak 1 menempel di atas kotak 3, kotak 6 menempel di bawah kotak 4).\nJika dilipat menjadi kubus, sisi nomor 2 akan berhadapan tepat dengan sisi nomor...",
    explanation:
      "Pada deretan horizontal 4 kotak [2][3][4][5], pasangan sisi berhadapan adalah kotak yang terpisah 1 sel: 2 berhadapan dengan 4, dan 3 berhadapan dengan 5. Sementara dua sayap atas-bawah (1 dan 6) saling berhadapan.",
    options: [
      { label: "A", content: "Nomor 1", scoreWeight: 0 },
      { label: "B", content: "Nomor 3", scoreWeight: 0 },
      { label: "C", content: "Nomor 6", scoreWeight: 0 },
      { label: "D", content: "Nomor 5", scoreWeight: 0 },
      { label: "E", content: "Nomor 4", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Jaring-jaring Kubus Pola 1-3-2",
    content:
      "Perhatikan jaring-jaring kubus pola 1-3-2 berikut:\nBaris 1: [P]\nBaris 2: [Q][R][S]\nBaris 3:       [T][U]\n(Kotak P di atas Q, kotak T di bawah S).\nJika dilipat menjadi kubus tertutup, sisi R akan berhadapan dengan sisi...",
    explanation:
      "Pada Baris 2, Q dan S terpisah 1 kotak sehingga Q berhadapan dengan S. Kotak P dan T membentuk pola Z terhadap Q-R-S -> P berhadapan dengan T. Tersisa R yang pasti berhadapan dengan U.",
    options: [
      { label: "A", content: "Sisi P", scoreWeight: 0 },
      { label: "B", content: "Sisi Q", scoreWeight: 0 },
      { label: "C", content: "Sisi S", scoreWeight: 0 },
      { label: "D", content: "Sisi T", scoreWeight: 0 },
      { label: "E", content: "Sisi U", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Validasi Jaring-jaring Kubus",
    content:
      "Manakah konfigurasi 6 persegi berikut yang TIDAK DAPAT dilipat menjadi sebuah kubus tertutup tanpa tumpang tindih?",
    explanation:
      "Jika 4 persegi berderet lurus dan 2 sayap diletakkan pada SISI YANG SAMA (keduanya di atas deretan), maka saat dilipat kedua sayap akan bertumpuk menutup sisi atas yang sama sementara sisi bawah tetap terbuka. Jaring-jaring valid mengharuskan 1 sayap di atas dan 1 sayap di bawah.",
    options: [
      { label: "A", content: "4 persegi berderet lurus dengan 1 sayap di atas dan 1 sayap di bawah", scoreWeight: 0 },
      { label: "B", content: "4 persegi berderet lurus dengan 2 sayap sama-sama di sisi atas", scoreWeight: 5 },
      { label: "C", content: "Pola tangga 2-2-2 yang saling menyambung satu kotak", scoreWeight: 0 },
      { label: "D", content: "Pola 3-3 dengan dua baris 3 kotak yang bergeser 2 posisi", scoreWeight: 0 },
      { label: "E", content: "Pola huruf 'T' dengan 4 kotak vertikal dan 2 sayap kiri-kanan di atas", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Dadu Standar Berguling 2 Kali",
    content:
      "Sebuah dadu standar (jumlah dua sisi berhadapan = 7) diletakkan dengan sisi 1 di ATAS, sisi 2 di DEPAN, dan sisi 3 di KANAN. Dadu digulingkan 1 kali ke KANAN, lalu digulingkan 1 kali ke DEPAN. Angka berapa yang akhirnya berada di sisi ATAS?",
    explanation:
      "Awal: Atas=1 (Bawah=6), Depan=2 (Belakang=5), Kanan=3 (Kiri=4). Guling 1 ke KANAN: sisi Kiri (4) naik ke Atas, Atas (1) pindah ke Kanan, sedangkan Depan (2) dan Belakang (5) tetap! Guling 2 ke DEPAN: sisi Belakang (5) naik ke Atas. Jadi sisi Atas akhir adalah 5.",
    options: [
      { label: "A", content: "2", scoreWeight: 0 },
      { label: "B", content: "3", scoreWeight: 0 },
      { label: "C", content: "4", scoreWeight: 0 },
      { label: "D", content: "5", scoreWeight: 5 },
      { label: "E", content: "6", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Tumpukan 3 Dadu Standar",
    content:
      "Tiga buah dadu standar (jumlah sisi berhadapan selalu 7) ditumpuk vertikal menjadi satu menara di atas meja datar. Jika sisi paling atas dadu teratas menunjukkan angka 2, berapakah total jumlah titik pada 5 sisi horizontal yang TIDAK terlihat (yaitu sisi bawah dadu teratas, sisi atas & bawah dadu tengah, serta sisi atas & bawah dadu terbawah)?",
    explanation:
      "Sisi bawah dadu teratas = 7 - 2 = 5. Untuk dadu tengah, jumlah sisi atas + sisi bawah pasti 7. Untuk dadu terbawah, jumlah sisi atas + sisi bawah juga pasti 7. Total 5 sisi horizontal tersembunyi = 5 + 7 + 7 = 19.",
    options: [
      { label: "A", content: "14", scoreWeight: 0 },
      { label: "B", content: "16", scoreWeight: 0 },
      { label: "C", content: "19", scoreWeight: 5 },
      { label: "D", content: "21", scoreWeight: 0 },
      { label: "E", content: "23", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Eliminasi Sisi Berhadapan Kubus",
    content:
      "Sebuah kubus memiliki 3 pasang sisi yang saling berhadapan: ● berhadapan dengan ★, ■ berhadapan dengan ○, dan ▲ berhadapan dengan ◆. Manakah kombinasi 3 sisi yang TIDAK MUNGKIN terlihat bersamaan dari satu sudut pandang kubus?",
    explanation:
      "Dua sisi yang saling berhadapan pada kubus tidak pernah bisa terlihat bersamaan dari satu sudut pandang. Pada opsi D terdapat ■ dan ○ yang saling berhadapan, sehingga mustahil tampak bersamaan.",
    options: [
      { label: "A", content: "●, ■, dan ▲", scoreWeight: 0 },
      { label: "B", content: "★, ○, dan ◆", scoreWeight: 0 },
      { label: "C", content: "●, ○, dan ◆", scoreWeight: 0 },
      { label: "D", content: "■, ○, dan ▲", scoreWeight: 5 },
      { label: "E", content: "★, ■, dan ◆", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Proyeksi Ortogonal 3D",
    content:
      "Suatu bangun ruang pejal apabila dilihat dari DEPAN tampak berbentuk segitiga sama kaki, dilihat dari SAMPING juga tampak berbentuk segitiga sama kaki, dan dilihat dari ATAS tampak berbentuk lingkaran dengan satu titik tepat di pusatnya. Bangun ruang tersebut adalah...",
    explanation:
      "Kerucut tegak memiliki alas lingkaran (tampak atas = lingkaran dengan puncak di titik pusat) serta penampang tampak depan dan samping berbentuk segitiga sama kaki.",
    options: [
      { label: "A", content: "Tabung", scoreWeight: 0 },
      { label: "B", content: "Bola", scoreWeight: 0 },
      { label: "C", content: "Limas segiempat", scoreWeight: 0 },
      { label: "D", content: "Prisma segitiga", scoreWeight: 0 },
      { label: "E", content: "Kerucut tegak", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Proyeksi Ortogonal Limas Segiempat",
    content:
      "Sebuah limas segiempat beraturan berdiri tegak di atas lantai datar. Jika dilihat lurus dari ATAS (tampak atas), bentuk gambar proyeksi yang terlihat adalah...",
    explanation:
      "Dari atas, alas limas segiempat tampak sebagai persegi, sedangkan keempat rusuk tegak yang bertemu di titik puncak tampak sebagai dua garis diagonal yang saling berpotongan tepat di tengah persegi.",
    options: [
      { label: "A", content: "Persegi dengan dua garis diagonal yang berpotongan di tengah", scoreWeight: 5 },
      { label: "B", content: "Segitiga sama kaki dengan satu garis tinggi di tengah", scoreWeight: 0 },
      { label: "C", content: "Lingkaran dengan empat jari-jari saling tegak lurus", scoreWeight: 0 },
      { label: "D", content: "Persegi polos tanpa garis di dalamnya", scoreWeight: 0 },
      { label: "E", content: "Segienam beraturan dengan titik pusat", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Sifat Limas Segienam",
    content:
      "Sebuah bangun ruang limas beralas segienam (limas segienam) memiliki jumlah titik sudut, rusuk, dan sisi berturut-turut sebanyak...",
    explanation:
      "Untuk limas segi-n: titik sudut = n + 1, rusuk = 2n, dan sisi = n + 1. Untuk n = 6: titik sudut = 7, rusuk = 12, sisi = 7.",
    options: [
      { label: "A", content: "6 titik sudut, 12 rusuk, 6 sisi", scoreWeight: 0 },
      { label: "B", content: "7 titik sudut, 12 rusuk, 7 sisi", scoreWeight: 5 },
      { label: "C", content: "7 titik sudut, 18 rusuk, 7 sisi", scoreWeight: 0 },
      { label: "D", content: "12 titik sudut, 18 rusuk, 8 sisi", scoreWeight: 0 },
      { label: "E", content: "8 titik sudut, 12 rusuk, 6 sisi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Rumus Euler Polihedron",
    content:
      "Sebuah bangun ruang sisi datar tertutup (polihedron cembung) diketahui memiliki 8 sisi dan 12 rusuk (seperti oktahedron beraturan). Berdasarkan rumus Euler (V - E + F = 2), berapakah jumlah titik sudut (V) bangun ruang tersebut?",
    explanation:
      "V - E + F = 2 -> V - 12 + 8 = 2 -> V - 4 = 2 -> V = 6 titik sudut.",
    options: [
      { label: "A", content: "4 titik sudut", scoreWeight: 0 },
      { label: "B", content: "5 titik sudut", scoreWeight: 0 },
      { label: "C", content: "6 titik sudut", scoreWeight: 5 },
      { label: "D", content: "8 titik sudut", scoreWeight: 0 },
      { label: "E", content: "10 titik sudut", scoreWeight: 0 },
    ],
  },

  // ================= 4. KUBUS SATUAN DICAT, TUMPUKAN BALOK & HITUNG BANGUN (10 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Kubus 4x4x4 Dicat (2 Sisi)",
    content:
      "Sebuah kubus besar berukuran 4 x 4 x 4 tersusun dari 64 kubus satuan kecil. Seluruh permukaan luarnya dicat kuning. Berapa banyak kubus satuan kecil yang terkena cat pada TEPAT 2 sisi?",
    explanation:
      "Kubus yang dicat tepat 2 sisi terletak di sepanjang rusuk (di luar pojok): 12 x (n - 2). Untuk n = 4: 12 x (4 - 2) = 12 x 2 = 24 kubus satuan.",
    options: [
      { label: "A", content: "12 kubus satuan", scoreWeight: 0 },
      { label: "B", content: "16 kubus satuan", scoreWeight: 0 },
      { label: "C", content: "24 kubus satuan", scoreWeight: 5 },
      { label: "D", content: "32 kubus satuan", scoreWeight: 0 },
      { label: "E", content: "36 kubus satuan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Kubus 4x4x4 Dicat (1 Sisi)",
    content:
      "Pada kubus besar berukuran 4 x 4 x 4 yang seluruh permukaan luarnya dicat biru, banyaknya kubus satuan kecil yang terkena cat pada TEPAT 1 sisi adalah...",
    explanation:
      "Kubus yang terkena cat tepat 1 sisi berada di bagian tengah setiap bidang sisi: 6 x (n - 2)^2. Untuk n = 4: 6 x (4 - 2)^2 = 6 x 4 = 24 kubus satuan.",
    options: [
      { label: "A", content: "8 kubus satuan", scoreWeight: 0 },
      { label: "B", content: "16 kubus satuan", scoreWeight: 0 },
      { label: "C", content: "24 kubus satuan", scoreWeight: 5 },
      { label: "D", content: "36 kubus satuan", scoreWeight: 0 },
      { label: "E", content: "48 kubus satuan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Kubus 5x5x5 Dicat (0 Sisi)",
    content:
      "Sebuah kubus besar berukuran 5 x 5 x 5 terdiri atas 125 kubus satuan kecil dan seluruh permukaan luarnya dicat merah. Berapa banyak kubus satuan kecil yang SAMA SEKALI TIDAK terkena cat?",
    explanation:
      "Bagian dalam tanpa cat berukuran (n - 2)^3. Untuk n = 5: (5 - 2)^3 = 3^3 = 27 kubus satuan.",
    options: [
      { label: "A", content: "9 kubus satuan", scoreWeight: 0 },
      { label: "B", content: "18 kubus satuan", scoreWeight: 0 },
      { label: "C", content: "27 kubus satuan", scoreWeight: 5 },
      { label: "D", content: "36 kubus satuan", scoreWeight: 0 },
      { label: "E", content: "54 kubus satuan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Kubus 5x5x5 Dicat (1 Sisi)",
    content:
      "Sebuah kubus besar berukuran 5 x 5 x 5 seluruh permukaan luarnya dicat putih. Banyaknya kubus satuan kecil yang terkena cat pada TEPAT 1 sisi adalah...",
    explanation:
      "Rumus kubus 1 sisi dicat = 6 x (n - 2)^2. Untuk n = 5: 6 x (5 - 2)^2 = 6 x 9 = 54 kubus satuan.",
    options: [
      { label: "A", content: "27 kubus satuan", scoreWeight: 0 },
      { label: "B", content: "36 kubus satuan", scoreWeight: 0 },
      { label: "C", content: "48 kubus satuan", scoreWeight: 0 },
      { label: "D", content: "54 kubus satuan", scoreWeight: 5 },
      { label: "E", content: "64 kubus satuan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Balok 3x4x5 Dicat (0 Sisi)",
    content:
      "Sebuah balok besar berukuran 3 x 4 x 5 tersusun dari 60 kubus satuan kecil, lalu seluruh 6 permukaan luar balok dicat hijau. Berapakah banyak kubus satuan kecil yang TIDAK terkena cat sama sekali?",
    explanation:
      "Kubus inti balok berukuran (p - 2)(l - 2)(t - 2) = (3 - 2)(4 - 2)(5 - 2) = 1 x 2 x 3 = 6 kubus satuan.",
    options: [
      { label: "A", content: "2 kubus satuan", scoreWeight: 0 },
      { label: "B", content: "4 kubus satuan", scoreWeight: 0 },
      { label: "C", content: "6 kubus satuan", scoreWeight: 5 },
      { label: "D", content: "8 kubus satuan", scoreWeight: 0 },
      { label: "E", content: "12 kubus satuan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Balok 2x3x4 Dicat Minimal 1 Sisi",
    content:
      "Sebuah balok berukuran 2 x 3 x 4 tersusun dari 24 kubus satuan kecil dan seluruh permukaan luarnya dicat oranye. Berapa banyak kubus satuan yang terkena cat pada MINIMAL 1 sisi?",
    explanation:
      "Karena salah satu dimensi balok adalah 2, bagian inti dalam = (2 - 2)(3 - 2)(4 - 2) = 0 kubus. Artinya SELURUH 24 kubus satuan menyentuh permukaan luar dan terkena cat minimal 1 sisi.",
    options: [
      { label: "A", content: "18 kubus satuan", scoreWeight: 0 },
      { label: "B", content: "20 kubus satuan", scoreWeight: 0 },
      { label: "C", content: "22 kubus satuan", scoreWeight: 0 },
      { label: "D", content: "23 kubus satuan", scoreWeight: 0 },
      { label: "E", content: "24 kubus satuan", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Spasial Menara Piramida 4 Tingkat",
    content:
      "Sebuah piramida kubus disusun dalam 4 tingkat persegi: lantai 1 (dasar) berukuran 4 x 4 kubus, lantai 2 berukuran 3 x 3 kubus, lantai 3 berukuran 2 x 2 kubus, dan lantai puncak 1 x 1 kubus. Total seluruh kubus satuan penyusun piramida tersebut adalah...",
    explanation:
      "Total kubus = 4^2 + 3^2 + 2^2 + 1^2 = 16 + 9 + 4 + 1 = 30 kubus satuan.",
    options: [
      { label: "A", content: "24 kubus", scoreWeight: 0 },
      { label: "B", content: "28 kubus", scoreWeight: 0 },
      { label: "C", content: "30 kubus", scoreWeight: 5 },
      { label: "D", content: "32 kubus", scoreWeight: 0 },
      { label: "E", content: "36 kubus", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Menghitung Jumlah Segitiga",
    content:
      "Sebuah segitiga besar ditarik 3 garis lurus dari titik puncak atas menuju sisi alasnya sehingga alas terbagi menjadi 4 ruas sejajar yang membentuk 4 ruang segitiga kecil berdampingan. Berapa total seluruh segitiga (kecil maupun gabungan) yang terbentuk pada gambar tersebut?",
    explanation:
      "Untuk segitiga dengan n ruang sejajar dari satu titik puncak, total segitiga = n(n + 1)/2. Dengan n = 4: 4 x 5 / 2 = 10 segitiga (4 tunggal + 3 gabungan 2 + 2 gabungan 3 + 1 gabungan 4).",
    options: [
      { label: "A", content: "4 segitiga", scoreWeight: 0 },
      { label: "B", content: "7 segitiga", scoreWeight: 0 },
      { label: "C", content: "8 segitiga", scoreWeight: 0 },
      { label: "D", content: "10 segitiga", scoreWeight: 5 },
      { label: "E", content: "12 segitiga", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Menghitung Persegi pada Grid 3x3",
    content:
      "Berapakah jumlah seluruh bangun PERSEGI (termasuk ukuran 1x1, 2x2, dan 3x3) yang terdapat pada sebuah papan grid berukuran 3 x 3?",
    explanation:
      "Jumlah persegi pada grid n x n adalah 1^2 + 2^2 + ... + n^2. Untuk grid 3x3: 9 (ukuran 1x1) + 4 (ukuran 2x2) + 1 (ukuran 3x3) = 14 persegi.",
    options: [
      { label: "A", content: "9 persegi", scoreWeight: 0 },
      { label: "B", content: "10 persegi", scoreWeight: 0 },
      { label: "C", content: "13 persegi", scoreWeight: 0 },
      { label: "D", content: "14 persegi", scoreWeight: 5 },
      { label: "E", content: "16 persegi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Menghitung Persegi pada Grid 4x4",
    content:
      "Berapakah jumlah seluruh bangun PERSEGI dari semua ukuran yang terdapat pada papan kotak berukuran 4 x 4?",
    explanation:
      "Jumlah persegi pada grid 4x4 = 4^2 + 3^2 + 2^2 + 1^2 = 16 + 9 + 4 + 1 = 30 persegi.",
    options: [
      { label: "A", content: "16 persegi", scoreWeight: 0 },
      { label: "B", content: "20 persegi", scoreWeight: 0 },
      { label: "C", content: "25 persegi", scoreWeight: 0 },
      { label: "D", content: "30 persegi", scoreWeight: 5 },
      { label: "E", content: "36 persegi", scoreWeight: 0 },
    ],
  },

  // ================= 5. MATRIKS 3x3 VISUAL & OPERASI LOGIKA GAMBAR (10 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Matriks 3x3 Latin Square Ganda",
    content:
      "Pada matriks 3x3 berikut, setiap baris dan kolom memuat 3 bentuk (●, ■, ▲) serta 3 warna (Hitam, Putih, Abu) masing-masing tepat satu kali:\nBaris 1:  ●-Hitam  |  ■-Putih  |  ▲-Abu\nBaris 2:  ▲-Putih  |  ●-Abu    |  ■-Hitam\nBaris 3:  ■-Abu    |  [ ? ]    |  ●-Putih\nIsian yang tepat untuk kotak [ ? ] adalah...",
    explanation:
      "Pada Baris 3 bentuk yang belum ada adalah ▲ (sudah ada ■ dan ●). Warna yang belum ada pada Baris 3 adalah Hitam (sudah ada Abu dan Putih). Cek Kolom 2: sudah ada ■-Putih dan ●-Abu -> cocok dengan ▲-Hitam.",
    options: [
      { label: "A", content: "▲-Hitam", scoreWeight: 5 },
      { label: "B", content: "▲-Putih", scoreWeight: 0 },
      { label: "C", content: "▲-Abu", scoreWeight: 0 },
      { label: "D", content: "■-Hitam", scoreWeight: 0 },
      { label: "E", content: "●-Hitam", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Matriks 3x3 Pengurangan Elemen",
    content:
      "Perhatikan matriks jumlah bintang per sel berikut (Kolom 3 adalah selisih mutlak Kolom 1 dan Kolom 2):\nBaris 1:  [ ★★★★★ ]  |  [ ★★ ]     |  [ ★★★ ]\nBaris 2:  [ ★★★★★★ ] |  [ ★★★★ ]   |  [ ★★ ]\nBaris 3:  [ ★★★★★★★ ]|  [ ★★★ ]    |  [ ? ]\nIsi yang tepat pada kotak [ ? ] adalah...",
    explanation:
      "Baris 1: 5 - 2 = 3. Baris 2: 6 - 4 = 2. Baris 3: 7 - 3 = 4 bintang (★★★★).",
    options: [
      { label: "A", content: "★★ (2 bintang)", scoreWeight: 0 },
      { label: "B", content: "★★★ (3 bintang)", scoreWeight: 0 },
      { label: "C", content: "★★★★★★ (6 bintang)", scoreWeight: 0 },
      { label: "D", content: "★★★★★ (5 bintang)", scoreWeight: 0 },
      { label: "E", content: "★★★★ (4 bintang)", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Matriks Operasi Irisan (AND)",
    content:
      "Pada matriks simbol berikut, Kolom 3 HANYA mempertahankan simbol yang MUNCUL DI KEDUA kotak (Kolom 1 DAN Kolom 2):\nBaris 1:  { ●, ■, ▲ }  &  { ■, ▲, ◆ }  ->  { ■, ▲ }\nBaris 2:  { ★, ○, ■, △ } & { ●, ■, △, ★ } ->  [ ? ]\nIsi yang tepat untuk Kolom 3 Baris 2 adalah...",
    explanation:
      "Elemen yang muncul di himpunan kiri { ★, ○, ■, △ } sekaligus di himpunan kanan { ●, ■, △, ★ } adalah ★, ■, dan △ -> { ★, ■, △ }.",
    options: [
      { label: "A", content: "{ ○, ● }", scoreWeight: 0 },
      { label: "B", content: "{ ★, ■, △ }", scoreWeight: 5 },
      { label: "C", content: "{ ★, ○, ■ }", scoreWeight: 0 },
      { label: "D", content: "{ ■, △ }", scoreWeight: 0 },
      { label: "E", content: "{ ★, ●, ■, △ }", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Matriks Operasi Gabungan (OR)",
    content:
      "Pada matriks segmen garis berikut, Kolom 3 adalah GABUNGAN semua sisi (Atas, Bawah, Kiri, Kanan) yang ada pada Kolom 1 dan Kolom 2:\nBaris 1:  (Atas, Kiri) + (Bawah, Kanan) = (Atas, Bawah, Kiri, Kanan)\nBaris 2:  (Atas, Kanan) + (Kanan, Bawah) = [ ? ]\nSisi yang tampak pada Kolom 3 Baris 2 adalah...",
    explanation:
      "Gabungan {Atas, Kanan} dan {Kanan, Bawah} tanpa duplikasi menghasilkan {Atas, Kanan, Bawah} (membentuk huruf C terbalik / 3 sisi terbuka di kiri).",
    options: [
      { label: "A", content: "(Kanan saja)", scoreWeight: 0 },
      { label: "B", content: "(Atas, Bawah)", scoreWeight: 0 },
      { label: "C", content: "(Atas, Bawah, Kiri, Kanan)", scoreWeight: 0 },
      { label: "D", content: "(Atas, Kiri, Bawah)", scoreWeight: 0 },
      { label: "E", content: "(Atas, Kanan, Bawah)", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Matriks 3x3 Rotasi Kolom",
    content:
      "Perhatikan matriks arah panah 3x3 berikut:\nBaris 1:  ↑   |   →   |   ↓\nBaris 2:  →   |   ↓   |   ←\nBaris 3:  ↓   |   ←   |  [ ? ]\nArah panah yang tepat mengisi [ ? ] adalah...",
    explanation:
      "Setiap bergerak ke kanan 1 kolom (maupun turun 1 baris), panah berputar 90 derajat searah jarum jam: pada Baris 3, ↓ -> ← -> ↑. Cek Kolom 3: ↓ -> ← -> ↑. Keduanya konsisten menghasilkan ↑.",
    options: [
      { label: "A", content: "↑", scoreWeight: 5 },
      { label: "B", content: "→", scoreWeight: 0 },
      { label: "C", content: "↓", scoreWeight: 0 },
      { label: "D", content: "←", scoreWeight: 0 },
      { label: "E", content: "↗", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Matriks Jumlah Sisi Poligon",
    content:
      "Pada matriks bangun datar berikut, total jumlah sisi ketiga poligon pada setiap baris selalu tetap yaitu 12 sisi:\nBaris 1:  Segitiga (3)  |  Persegi (4)   |  Segilima (5)\nBaris 2:  Persegi (4)   |  Persegi (4)   |  Persegi (4)\nBaris 3:  Segitiga (3)  |  Segitiga (3)  |  [ ? ]\nBangun yang tepat mengisi [ ? ] adalah...",
    explanation:
      "Baris 3: 3 + 3 + ? = 12 -> ? = 6 sisi, yaitu Segienam (Heksagon).",
    options: [
      { label: "A", content: "Persegi (4 sisi)", scoreWeight: 0 },
      { label: "B", content: "Segilima (5 sisi)", scoreWeight: 0 },
      { label: "C", content: "Segidelapan (8 sisi)", scoreWeight: 0 },
      { label: "D", content: "Segitujuh (7 sisi)", scoreWeight: 0 },
      { label: "E", content: "Segienam (6 sisi)", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Matriks Pergeseran Siklik",
    content:
      "Perhatikan matriks pergeseran petak hitam (■) pada baris 3 petak berikut:\nBaris 1:  [ ■ □ □ ]  ->  [ □ ■ □ ]  ->  [ □ □ ■ ]\nBaris 2:  [ □ ■ □ ]  ->  [ □ □ ■ ]  ->  [ ■ □ □ ]\nBaris 3:  [ □ □ ■ ]  ->  [ ■ □ □ ]  ->  [ ? ]\nPola yang tepat mengisi [ ? ] adalah...",
    explanation:
      "Setiap pindah satu kolom ke kanan, blok hitam bergeser 1 petak ke kanan secara melingkar (wrap-around). Pada Baris 3: posisi 3 -> posisi 1 -> posisi 2, yaitu [ □ ■ □ ].",
    options: [
      { label: "A", content: "[ ■ □ □ ]", scoreWeight: 0 },
      { label: "B", content: "[ □ ■ □ ]", scoreWeight: 5 },
      { label: "C", content: "[ □ □ ■ ]", scoreWeight: 0 },
      { label: "D", content: "[ ■ ■ □ ]", scoreWeight: 0 },
      { label: "E", content: "[ □ □ □ ]", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Matriks Inversi Warna & Ukuran",
    content:
      "Perhatikan aturan tiap baris pada matriks berikut:\nBaris 1:  ● (Kecil)  ->  ○ (Sedang)  ->  ● (Besar)\nBaris 2:  ■ (Kecil)  ->  □ (Sedang)  ->  ■ (Besar)\nBaris 3:  △ (Kecil)  ->  ▲ (Sedang)  ->  [ ? ]\nIsi yang tepat untuk [ ? ] adalah...",
    explanation:
      "Dari kiri ke kanan ukuran selalu naik (Kecil -> Sedang -> Besar) dan warna selalu berganti bolak-balik (Hitam <-> Putih). Pada Baris 3 dimulai Putih (△), lalu Hitam (▲), sehingga kolom ketiga kembali Putih ukuran Besar: △ (Besar).",
    options: [
      { label: "A", content: "▲ (Besar)", scoreWeight: 0 },
      { label: "B", content: "△ (Besar)", scoreWeight: 5 },
      { label: "C", content: "△ (Kecil)", scoreWeight: 0 },
      { label: "D", content: "▲ (Kecil)", scoreWeight: 0 },
      { label: "E", content: "▽ (Besar)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Matriks XOR Garis Diagonal",
    content:
      "Sebuah kotak dapat berisi garis diagonal kiri (\\), diagonal kanan (/), garis horizontal (-), atau vertikal (|). Aturan baris adalah XOR (garis yang sama di Kolom 1 dan Kolom 2 saling meniadakan):\nBaris 1:  [ \\ , - ]  &  [ / , - ]  ->  [ \\ , / ]\nBaris 2:  [ | , - , / ]  &  [ | , \\ ]  ->  [ ? ]\nGaris yang tersisa di Kolom 3 Baris 2 adalah...",
    explanation:
      "Garis vertikal (|) muncul di kedua kotak sehingga dihapus. Garis yang hanya muncul di salah satu kotak adalah (-), (/), dan (\\), sehingga hasilnya [ - , / , \\ ].",
    options: [
      { label: "A", content: "[ | ]", scoreWeight: 0 },
      { label: "B", content: "[ - , / , \\ ]", scoreWeight: 5 },
      { label: "C", content: "[ | , - , / , \\ ]", scoreWeight: 0 },
      { label: "D", content: "[ / , \\ ]", scoreWeight: 0 },
      { label: "E", content: "[ | , - ]", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Matriks Posisi Kuadran",
    content:
      "Setiap sel berisi satu titik di salah satu dari 4 kuadran (Kiri-Atas, Kanan-Atas, Kanan-Bawah, Kiri-Bawah). Pindah ke kanan memutar titik 90 derajat SEARAH jarum jam; turun ke bawah memutar 90 derajat BERLAWANAN jarum jam:\nBaris 1:  Kiri-Atas   |  Kanan-Atas  |  Kanan-Bawah\nBaris 2:  Kiri-Bawah  |  Kiri-Atas   |  Kanan-Atas\nBaris 3:  Kanan-Bawah |  Kiri-Bawah  |  [ ? ]\nPosisi titik pada kotak [ ? ] adalah...",
    explanation:
      "Dari Kiri-Bawah di Baris 3 Kolom 2, pindah ke kanan (CW 90 derajat) -> Kiri-Atas. Cek dari Kolom 3 Baris 2 (Kanan-Atas) turun ke bawah (CCW 90 derajat) -> Kiri-Atas. Keduanya konsisten: Kiri-Atas.",
    options: [
      { label: "A", content: "Kiri-Atas", scoreWeight: 5 },
      { label: "B", content: "Kanan-Atas", scoreWeight: 0 },
      { label: "C", content: "Kanan-Bawah", scoreWeight: 0 },
      { label: "D", content: "Kiri-Bawah", scoreWeight: 0 },
      { label: "E", content: "Tengah kotak", scoreWeight: 0 },
    ],
  },

  // ================= 6. SERIAL POLA VISUAL & DERET SIMBOL (10 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Serial Jumlah Garis Fibonacci",
    content:
      "Perhatikan deret jumlah ruas garis lurus di dalam setiap kotak berikut:\nKotak 1: 1 garis | Kotak 2: 1 garis | Kotak 3: 2 garis | Kotak 4: 3 garis | Kotak 5: 5 garis | Kotak 6: [ ? ]\nBanyak ruas garis pada Kotak 6 adalah...",
    explanation:
      "Pola mengikuti barisan Fibonacci (tiap suku = jumlah 2 suku sebelumnya): 1, 1, 2, 3, 5, maka Kotak 6 = 3 + 5 = 8 garis.",
    options: [
      { label: "A", content: "6 garis", scoreWeight: 0 },
      { label: "B", content: "7 garis", scoreWeight: 0 },
      { label: "C", content: "8 garis", scoreWeight: 5 },
      { label: "D", content: "9 garis", scoreWeight: 0 },
      { label: "E", content: "10 garis", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Serial Dua Larik Berselang",
    content:
      "Perhatikan deret kotak yang terdiri atas dua pola berselang (kotak ganjil dan kotak genap terpisah):\nKotak 1: [ ↑ ]  |  Kotak 2: [ • ]  |  Kotak 3: [ → ]  |  Kotak 4: [ • • ]  |  Kotak 5: [ ↓ ]  |  Kotak 6: [ • • • ]  |  Kotak 7: [ ? ]\nIsi yang tepat untuk Kotak 7 adalah...",
    explanation:
      "Kotak ganjil (1, 3, 5, 7) adalah rotasi panah 90 derajat searah jarum jam: ↑ -> → -> ↓ -> ←. Karena 7 adalah urutan ganjil keempat, isinya adalah [ ← ].",
    options: [
      { label: "A", content: "[ ↑ ]", scoreWeight: 0 },
      { label: "B", content: "[ ← ]", scoreWeight: 5 },
      { label: "C", content: "[ → ]", scoreWeight: 0 },
      { label: "D", content: "[ • • • • ]", scoreWeight: 0 },
      { label: "E", content: "[ ↓ ]", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Serial Bangun Luar-Dalam Berantai",
    content:
      "Perhatikan pola bangun luar dan bangun dalam berikut (notasi Luar(Dalam)):\nPola 1: ■(●)  ->  Pola 2: ●(▲)  ->  Pola 3: ▲(◆)  ->  Pola 4: ◆(★)  ->  Pola 5: [ ? ]\nJika urutan siklus bangun adalah ■ -> ● -> ▲ -> ◆ -> ★ -> ■, maka Pola 5 adalah...",
    explanation:
      "Bangun DALAM pada satu langkah selalu menjadi bangun LUAR pada langkah berikutnya, sementara bangun dalam baru mengikuti urutan siklus. Setelah ◆(★), bangun luar menjadi ★ dan bangun dalam kembali ke ■ -> ★(■).",
    options: [
      { label: "A", content: "★(■)", scoreWeight: 5 },
      { label: "B", content: "★(◆)", scoreWeight: 0 },
      { label: "C", content: "■(★)", scoreWeight: 0 },
      { label: "D", content: "★(●)", scoreWeight: 0 },
      { label: "E", content: "◆(■)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Serial Pergerakan Tepi Grid 3x3",
    content:
      "Pada grid 3x3, satu petak hitam menelusuri 8 petak TEPI searah jarum jam (tidak pernah masuk petak tengah):\nLangkah 1: Kiri-Atas -> Langkah 2: Tengah-Atas -> Langkah 3: Kanan-Atas -> Langkah 4: Kanan-Tengah.\nDi petak manakah posisi petak hitam pada Langkah ke-11?",
    explanation:
      "Terdapat 8 petak tepi sehingga siklus berulang setiap 8 langkah: 1=Kiri-Atas, 2=Tengah-Atas, 3=Kanan-Atas, ..., 9=Kiri-Atas, 10=Tengah-Atas, 11=Kanan-Atas (11 mod 8 = 3).",
    options: [
      { label: "A", content: "Kiri-Atas", scoreWeight: 0 },
      { label: "B", content: "Tengah-Atas", scoreWeight: 0 },
      { label: "C", content: "Kiri-Bawah", scoreWeight: 0 },
      { label: "D", content: "Kanan-Bawah", scoreWeight: 0 },
      { label: "E", content: "Kanan-Atas", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Serial Inversi & Geser Biner",
    content:
      "Perhatikan deret 4 lingkaran hitam-putih berikut (setiap langkah, seluruh lingkaran digeser 1 posisi ke kanan secara melingkar lalu warnanya dibalik Hitam <-> Putih):\nLangkah 1: [ ●  ○  ○  ○ ]\nLangkah 2: [ ●  ○  ●  ● ]\nLangkah 3: [ ? ]\nSusunan yang tepat pada Langkah 3 adalah...",
    explanation:
      "Cek Langkah 1 -> 2: [● ○ ○ ○] geser kanan 1 -> [○ ● ○ ○], balik warna -> [● ○ ● ●] (cocok!). Langkah 2 -> 3: [● ○ ● ●] geser kanan 1 -> [● ● ○ ●], balik warna -> [○ ○ ● ○].",
    options: [
      { label: "A", content: "[ ○  ○  ●  ○ ]", scoreWeight: 5 },
      { label: "B", content: "[ ●  ●  ○  ● ]", scoreWeight: 0 },
      { label: "C", content: "[ ○  ●  ○  ○ ]", scoreWeight: 0 },
      { label: "D", content: "[ ○  ○  ○  ● ]", scoreWeight: 0 },
      { label: "E", content: "[ ●  ○  ○  ● ]", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Serial Pertambahan Sisi & Rotasi",
    content:
      "Perhatikan barisan bangun berikut:\n1: Segitiga + Panah ↑\n2: Segiempat + Panah →\n3: Segilima + Panah ↓\n4: Segienam + Panah ←\n5: [ ? ]\nIsi yang tepat untuk urutan ke-5 adalah...",
    explanation:
      "Jumlah sisi poligon bertambah +1 tiap langkah (3, 4, 5, 6 -> 7 yaitu Segitujuh) dan arah panah berputar 90 derajat searah jarum jam (↑ -> → -> ↓ -> ← -> ↑). Maka urutan ke-5 adalah Segitujuh + Panah ↑.",
    options: [
      { label: "A", content: "Segitujuh + Panah →", scoreWeight: 0 },
      { label: "B", content: "Segitujuh + Panah ↑", scoreWeight: 5 },
      { label: "C", content: "Segidelapan + Panah ↑", scoreWeight: 0 },
      { label: "D", content: "Segitujuh + Panah ↓", scoreWeight: 0 },
      { label: "E", content: "Segienam + Panah ↑", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Serial Pergerakan Berlawanan 6 Petak",
    content:
      "Pada deret 6 petak (nomor 1 sampai 6 dari kiri ke kanan), simbol ● mulai di petak 1 dan bergerak +1 petak ke kanan tiap langkah, sedangkan simbol ▲ mulai di petak 6 dan bergerak -1 petak ke kiri tiap langkah. Pada Langkah ke-2, posisi ● dan ▲ berturut-turut di petak...",
    explanation:
      "Langkah 0: ●=1, ▲=6. Langkah 1: ●=2, ▲=5. Langkah 2: ●=3, ▲=4.",
    options: [
      { label: "A", content: "● di petak 2 dan ▲ di petak 5", scoreWeight: 0 },
      { label: "B", content: "● di petak 3 dan ▲ di petak 4", scoreWeight: 5 },
      { label: "C", content: "● di petak 4 dan ▲ di petak 3", scoreWeight: 0 },
      { label: "D", content: "● dan ▲ bertemu di petak 3", scoreWeight: 0 },
      { label: "E", content: "● di petak 3 dan ▲ di petak 5", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Serial Pengurangan & Penambahan Asimetris",
    content:
      "Perhatikan isi kotak simbol berikut:\nKotak 1: (★ 9, ▲ 1)\nKotak 2: (★ 7, ▲ 2)\nKotak 3: (★ 5, ▲ 4)\nKotak 4: (★ 3, ▲ 7)\nKotak 5: [ ? ]\nIsi yang tepat untuk Kotak 5 adalah...",
    explanation:
      "Jumlah ★ berkurang konstan -2 tiap kotak: 9, 7, 5, 3 -> 1. Jumlah ▲ naik dengan selisih bertingkat (+1, +2, +3, +4): 1 -> 2 -> 4 -> 7 -> 11. Jadi Kotak 5 berisi (★ 1, ▲ 11).",
    options: [
      { label: "A", content: "(★ 1, ▲ 10)", scoreWeight: 0 },
      { label: "B", content: "(★ 1, ▲ 11)", scoreWeight: 5 },
      { label: "C", content: "(★ 2, ▲ 11)", scoreWeight: 0 },
      { label: "D", content: "(★ 1, ▲ 12)", scoreWeight: 0 },
      { label: "E", content: "(★ 0, ▲ 11)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Serial Refleksi Bolak-Balik",
    content:
      "Sebuah panah mulai menunjuk ke Tenggara (↘) pada Langkah 0. Pada setiap langkah GANJIL panah dicerminkan horizontal (atas-bawah), dan pada setiap langkah GENAP panah dicerminkan vertikal (kiri-kanan). Arah panah pada Langkah ke-3 adalah...",
    explanation:
      "Langkah 0: ↘. Langkah 1 (ganjil, cermin atas-bawah): ↗. Langkah 2 (genap, cermin kiri-kanan): ↖. Langkah 3 (ganjil, cermin atas-bawah): ↙ (Barat Daya).",
    options: [
      { label: "A", content: "Barat Daya (↙)", scoreWeight: 5 },
      { label: "B", content: "Barat Laut (↖)", scoreWeight: 0 },
      { label: "C", content: "Timur Laut (↗)", scoreWeight: 0 },
      { label: "D", content: "Tenggara (↘)", scoreWeight: 0 },
      { label: "E", content: "Selatan (↓)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Pola Nokta Bilangan Segitiga",
    content:
      "Perhatikan pola susunan titik berbentuk segitiga berikut:\nPola 1: 1 titik | Pola 2: 3 titik | Pola 3: 6 titik | Pola 4: 10 titik | Pola 5: 15 titik | Pola 6: [ ? ]\nBanyak titik pada Pola 6 adalah...",
    explanation:
      "Pola bilangan segitiga memiliki rumus n(n + 1)/2 (pertambahan +2, +3, +4, +5, +6). Untuk Pola 6: 15 + 6 = 21 titik.",
    options: [
      { label: "A", content: "18 titik", scoreWeight: 0 },
      { label: "B", content: "20 titik", scoreWeight: 0 },
      { label: "C", content: "21 titik", scoreWeight: 5 },
      { label: "D", content: "24 titik", scoreWeight: 0 },
      { label: "E", content: "28 titik", scoreWeight: 0 },
    ],
  },

  // ================= 7. ANALOGI FIGURAL & KETIDAKSAMAAN / ODD ONE OUT (10 SOAL) =================
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Analogi Jumlah Diagonal Poligon",
    content:
      "Perhatikan analogi hubungan bangun datar dan jumlah diagonalnya:\nSegiempat : 2 diagonal = Segienam : ...",
    explanation:
      "Jumlah diagonal poligon bersisi n adalah n(n - 3)/2. Untuk segiempat (n = 4): 4(1)/2 = 2. Untuk segienam (n = 6): 6(6 - 3)/2 = 6(3)/2 = 9 diagonal.",
    options: [
      { label: "A", content: "5 diagonal", scoreWeight: 0 },
      { label: "B", content: "6 diagonal", scoreWeight: 0 },
      { label: "C", content: "8 diagonal", scoreWeight: 0 },
      { label: "D", content: "9 diagonal", scoreWeight: 5 },
      { label: "E", content: "12 diagonal", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Analogi Rotasi + Inversi Warna",
    content:
      "Perhatikan analogi transformasi gambar berikut:\n[ ▲ ] berubah menjadi [ ▷ ]\nDengan aturan transformasi yang tepat sama, maka [ ▼ ] akan berubah menjadi...",
    explanation:
      "Transformasinya menggabungkan 2 aturan: rotasi 90 derajat SEARAH jarum jam (▲ -> ▶) dan inversi warna hitam menjadi putih (▶ -> ▷). Diterapkan pada ▼: rotasi 90 derajat CW menjadi ◀, lalu inversi warna menjadi putih -> [ ◁ ].",
    options: [
      { label: "A", content: "[ ◁ ]", scoreWeight: 5 },
      { label: "B", content: "[ ▷ ]", scoreWeight: 0 },
      { label: "C", content: "[ ◀ ]", scoreWeight: 0 },
      { label: "D", content: "[ △ ]", scoreWeight: 0 },
      { label: "E", content: "[ ▽ ]", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Analogi Pembelahan Bangun",
    content:
      "Perhatikan analogi pemotongan simetris bangun datar berikut:\nPersegi dibelah sepanjang 1 diagonal : 2 Segitiga siku-siku sama kaki\n= Lingkaran dibelah sepanjang 1 diameter : ...",
    explanation:
      "Membelah persegi sepanjang diagonalnya menghasilkan dua segitiga siku-siku sama kaki yang kongruen. Membelah lingkaran sepanjang garis tengah (diameter) menghasilkan dua setengah lingkaran (semilingkaran) yang kongruen.",
    options: [
      { label: "A", content: "2 Juring seperempat lingkaran", scoreWeight: 0 },
      { label: "B", content: "2 Setengah lingkaran yang kongruen", scoreWeight: 5 },
      { label: "C", content: "4 Busur lingkaran terpisah", scoreWeight: 0 },
      { label: "D", content: "2 Elips sama besar", scoreWeight: 0 },
      { label: "E", content: "1 Persegi dan 1 lingkaran kecil", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Analogi Pertukaran Luar-Dalam",
    content:
      "Perhatikan analogi bangun bersarang berikut (notasi Luar(Dalam)):\n■(○) : ○(■) = ▲(◇) : ...",
    explanation:
      "Aturan analoginya adalah menukar posisi bangun luar menjadi bangun dalam dan bangun dalam menjadi bangun luar tanpa mengubah bentuk maupun warnanya. Maka ▲(◇) berubah menjadi ◇(▲).",
    options: [
      { label: "A", content: "◆(△)", scoreWeight: 0 },
      { label: "B", content: "◇(▲)", scoreWeight: 5 },
      { label: "C", content: "◇(△)", scoreWeight: 0 },
      { label: "D", content: "▲(◆)", scoreWeight: 0 },
      { label: "E", content: "▼(◇)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Analogi Alas 2D ke Limas 3D",
    content:
      "Perhatikan analogi bangun datar ke bangun ruang berikut:\nSegitiga : Limas Segitiga = Persegi : ...",
    explanation:
      "Limas segitiga terbentuk dari alas segitiga yang seluruh sudutnya dihubungkan ke satu titik puncak. Dengan pola sama, alas persegi membentuk Limas Segiempat.",
    options: [
      { label: "A", content: "Limas Segiempat", scoreWeight: 5 },
      { label: "B", content: "Tabung", scoreWeight: 0 },
      { label: "C", content: "Prisma Segitiga", scoreWeight: 0 },
      { label: "D", content: "Kerucut", scoreWeight: 0 },
      { label: "E", content: "Bola", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Ketidaksamaan Jumlah Sisi Genap-Ganjil",
    content:
      "Dari lima poligon beraturan berikut, empat di antaranya memiliki kesamaan sifat paritas jumlah sisi (dan memiliki sisi-sisi yang saling sejajar). Manakah satu bangun yang BERBEDA?",
    explanation:
      "Persegi (4 sisi), Segienam (6 sisi), Segidelapan (8 sisi), dan Segisepuluh (10 sisi) semuanya memiliki jumlah sisi GENAP serta pasangan sisi berhadapan yang sejajar. Segilima (5 sisi) bersisi GANJIL dan tidak memiliki sepasang pun sisi yang sejajar.",
    options: [
      { label: "A", content: "Persegi (4 sisi)", scoreWeight: 0 },
      { label: "B", content: "Segilima beraturan (5 sisi)", scoreWeight: 5 },
      { label: "C", content: "Segienam beraturan (6 sisi)", scoreWeight: 0 },
      { label: "D", content: "Segidelapan beraturan (8 sisi)", scoreWeight: 0 },
      { label: "E", content: "Segisepuluh beraturan (10 sisi)", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Ketidaksamaan Simetri Horizontal Huruf",
    content:
      "Dari lima huruf kapital berikut: C, D, E, K, dan W, manakah satu huruf yang BERBEDA berdasarkan jenis sumbu simetri lipatnya?",
    explanation:
      "Huruf C, D, E, dan K seluruhnya memiliki sumbu simetri HORIZONTAL (simetris bila dilipat atas-bawah). Huruf W hanya memiliki sumbu simetri VERTIKAL (kiri-kanan).",
    options: [
      { label: "A", content: "C", scoreWeight: 0 },
      { label: "B", content: "D", scoreWeight: 0 },
      { label: "C", content: "E", scoreWeight: 0 },
      { label: "D", content: "K", scoreWeight: 0 },
      { label: "E", content: "W", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Ketidaksamaan Sudut Pasangan Panah",
    content:
      "Perhatikan lima pasangan panah berikut. Empat pasangan membentuk sudut siku-siku (90 derajat). Manakah pasangan yang BERBEDA?",
    explanation:
      "Pasangan ↑&→, →&↓, ↓&←, dan ←&↑ masing-masing membentuk sudut 90 derajat. Pasangan ←&→ saling berlawanan lurus membentuk sudut 180 derajat.",
    options: [
      { label: "A", content: "← dan →", scoreWeight: 5 },
      { label: "B", content: "→ dan ↓", scoreWeight: 0 },
      { label: "C", content: "↑ dan →", scoreWeight: 0 },
      { label: "D", content: "↓ dan ←", scoreWeight: 0 },
      { label: "E", content: "← dan ↑", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Ketidaksamaan Komposisi Hitam-Putih",
    content:
      "Dari lima kelompok 3 simbol berikut, empat kelompok memiliki rasio jumlah simbol HITAM : PUTIH yang sama. Manakah satu kelompok yang BERBEDA?",
    explanation:
      "Opsi A (● ■ △), B (▲ ◆ ○), C (■ ★ □), dan E (● ▲ ◇) masing-masing terdiri atas 2 simbol HITAM dan 1 simbol PUTIH. Opsi D (○ △ ■) terdiri atas 1 simbol HITAM dan 2 simbol PUTIH.",
    options: [
      { label: "A", content: "[ ●  ■  △ ]", scoreWeight: 0 },
      { label: "B", content: "[ ▲  ◆  ○ ]", scoreWeight: 0 },
      { label: "C", content: "[ ■  ★  □ ]", scoreWeight: 0 },
      { label: "D", content: "[ ○  △  ■ ]", scoreWeight: 5 },
      { label: "E", content: "[ ●  ▲  ◇ ]", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-figural",
    sourceNote: "Kisi-kisi TIU BKN: Figural Ketidaksamaan Kesejajaran Sisi Segiempat",
    content:
      "Dari lima bangun segiempat berikut, empat bangun selalu memiliki DUA pasang sisi berhadapan yang sejajar. Manakah satu bangun yang BERBEDA?",
    explanation:
      "Persegi, Persegi Panjang, Belah Ketupat, dan Jajar Genjang semuanya termasuk keluarga paralelogram (memiliki 2 pasang sisi berhadapan yang sejajar). Trapesium hanya memiliki tepat 1 pasang sisi sejajar.",
    options: [
      { label: "A", content: "Persegi", scoreWeight: 0 },
      { label: "B", content: "Persegi panjang", scoreWeight: 0 },
      { label: "C", content: "Belah ketupat", scoreWeight: 0 },
      { label: "D", content: "Jajar genjang", scoreWeight: 0 },
      { label: "E", content: "Trapesium", scoreWeight: 5 },
    ],
  },
];
