import { QuestionSeed } from "./skd-questions";

export const tiuDrillExtraQuestions: QuestionSeed[] = [
  // ================= TIU ANALOGI (18 SOAL) =================
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Profesi : Alat Kerja)",
    content: "DOKTER : STETOSKOP = ASTRONOM : ...",
    explanation:
      "Hubungan kata adalah 'profesi : alat kerja utama'. Dokter menggunakan stetoskop untuk bekerja, sebagaimana astronom menggunakan teleskop.",
    options: [
      { label: "A", content: "Planet", scoreWeight: 0 },
      { label: "B", content: "Observatorium", scoreWeight: 0 },
      { label: "C", content: "Teleskop", scoreWeight: 5 },
      { label: "D", content: "Bintang", scoreWeight: 0 },
      { label: "E", content: "Kompas", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Alat Ukur : Besaran)",
    content: "ANEMOMETER : KECEPATAN ANGIN = HIGROMETER : ...",
    explanation:
      "Hubungan kata adalah 'alat ukur : besaran yang diukur'. Anemometer digunakan untuk mengukur kecepatan angin, sedangkan higrometer digunakan untuk mengukur kelembapan udara.",
    options: [
      { label: "A", content: "Kelembapan udara", scoreWeight: 5 },
      { label: "B", content: "Tekanan udara", scoreWeight: 0 },
      { label: "C", content: "Curah hujan", scoreWeight: 0 },
      { label: "D", content: "Kedalaman laut", scoreWeight: 0 },
      { label: "E", content: "Intensitas cahaya", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Bahan : Produk)",
    content: "KEDELAI : TEMPE = GANDUM : ...",
    explanation:
      "Hubungan kata adalah 'bahan baku utama : produk olahan'. Kedelai diolah menjadi tempe, sebagaimana gandum diolah menjadi roti.",
    options: [
      { label: "A", content: "Sawah", scoreWeight: 0 },
      { label: "B", content: "Petani", scoreWeight: 0 },
      { label: "C", content: "Penggilingan", scoreWeight: 0 },
      { label: "D", content: "Roti", scoreWeight: 5 },
      { label: "E", content: "Padi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Sebab : Akibat)",
    content: "API : ASAP = GESEKAN : ...",
    explanation:
      "Hubungan kata adalah 'sebab : akibat langsung'. Api menimbulkan asap, sebagaimana gesekan dua benda menimbulkan panas.",
    options: [
      { label: "A", content: "Air", scoreWeight: 0 },
      { label: "B", content: "Panas", scoreWeight: 5 },
      { label: "C", content: "Dingin", scoreWeight: 0 },
      { label: "D", content: "Kayu", scoreWeight: 0 },
      { label: "E", content: "Batu", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Bagian : Keseluruhan)",
    content: "KELOPAK : BUNGA = JARI : ...",
    explanation:
      "Hubungan kata adalah 'bagian : keseluruhan'. Kelopak merupakan bagian dari bunga, sebagaimana jari merupakan bagian dari tangan.",
    options: [
      { label: "A", content: "Cincin", scoreWeight: 0 },
      { label: "B", content: "Kuku", scoreWeight: 0 },
      { label: "C", content: "Lengan", scoreWeight: 0 },
      { label: "D", content: "Tulang", scoreWeight: 0 },
      { label: "E", content: "Tangan", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Pencipta : Karya)",
    content: "ARSITEK : DENAH = KARTOGRAFER : ...",
    explanation:
      "Hubungan kata adalah 'profesi perancang : karya yang dihasilkan'. Arsitek merancang denah bangunan, sedangkan kartografer membuat peta.",
    options: [
      { label: "A", content: "Peta", scoreWeight: 5 },
      { label: "B", content: "Kompas", scoreWeight: 0 },
      { label: "C", content: "Gunung", scoreWeight: 0 },
      { label: "D", content: "Penggaris", scoreWeight: 0 },
      { label: "E", content: "Negara", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Alat : Proyektil)",
    content: "SENAPAN : PELURU = BUSUR : ...",
    explanation:
      "Hubungan kata adalah 'alat pelontar : proyektil yang dilontarkan'. Senapan melontarkan peluru, sebagaimana busur melontarkan anak panah.",
    options: [
      { label: "A", content: "Tali", scoreWeight: 0 },
      { label: "B", content: "Sasaran", scoreWeight: 0 },
      { label: "C", content: "Anak panah", scoreWeight: 5 },
      { label: "D", content: "Kayu", scoreWeight: 0 },
      { label: "E", content: "Perisai", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Satuan : Besaran)",
    content: "KILOMETER : JARAK = KILOGRAM : ...",
    explanation:
      "Hubungan kata adalah 'satuan pengukuran : besaran yang diukur'. Kilometer merupakan satuan untuk jarak, sedangkan kilogram merupakan satuan untuk massa.",
    options: [
      { label: "A", content: "Timbangan", scoreWeight: 0 },
      { label: "B", content: "Volume", scoreWeight: 0 },
      { label: "C", content: "Waktu", scoreWeight: 0 },
      { label: "D", content: "Massa", scoreWeight: 5 },
      { label: "E", content: "Kecepatan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Alat : Fungsi)",
    content: "KULKAS : MENDINGINKAN = OVEN : ...",
    explanation:
      "Hubungan kata adalah 'alat : fungsi utamanya'. Kulkas berfungsi untuk mendinginkan, sebagaimana oven berfungsi untuk memanggang.",
    options: [
      { label: "A", content: "Dapur", scoreWeight: 0 },
      { label: "B", content: "Memanggang", scoreWeight: 5 },
      { label: "C", content: "Listrik", scoreWeight: 0 },
      { label: "D", content: "Loyang", scoreWeight: 0 },
      { label: "E", content: "Roti", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Alat Ukur : Fenomena)",
    content: "SEISMOGRAF : GEMPA BUMI = SPIDOMETER : ...",
    explanation:
      "Hubungan kata adalah 'alat ukur : besaran atau fenomena yang diukur'. Seismograf mengukur getaran gempa bumi, sedangkan spidometer mengukur kelajuan kendaraan.",
    options: [
      { label: "A", content: "Arah angin", scoreWeight: 0 },
      { label: "B", content: "Suhu mesin", scoreWeight: 0 },
      { label: "C", content: "Tekanan ban", scoreWeight: 0 },
      { label: "D", content: "Kapasitas bahan bakar", scoreWeight: 0 },
      { label: "E", content: "Kelajuan kendaraan", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Unsur : Satuan Lebih Besar)",
    content: "BENANG : KAIN = KATA : ...",
    explanation:
      "Hubungan kata adalah 'unsur penyusun : satuan yang terbentuk'. Kumpulan benang ditenun menjadi kain, sebagaimana rangkaian kata disusun membentuk kalimat.",
    options: [
      { label: "A", content: "Huruf", scoreWeight: 0 },
      { label: "B", content: "Pena", scoreWeight: 0 },
      { label: "C", content: "Kalimat", scoreWeight: 5 },
      { label: "D", content: "Kertas", scoreWeight: 0 },
      { label: "E", content: "Kamus", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Profesi : Tempat Kerja)",
    content: "PEDAGANG : PASAR = HAKIM : ...",
    explanation:
      "Hubungan kata adalah 'profesi : tempat kerja utama'. Pedagang bekerja di pasar, sebagaimana hakim menjalankan tugasnya di pengadilan.",
    options: [
      { label: "A", content: "Pengadilan", scoreWeight: 5 },
      { label: "B", content: "Palu", scoreWeight: 0 },
      { label: "C", content: "Jaksa", scoreWeight: 0 },
      { label: "D", content: "Undang-undang", scoreWeight: 0 },
      { label: "E", content: "Terdakwa", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Zat : Manfaat Utama)",
    content: "VAKSIN : IMUNITAS = PUPUK : ...",
    explanation:
      "Hubungan kata adalah 'zat pemberi : kondisi positif yang dihasilkan'. Vaksin diberikan untuk meningkatkan imunitas, sebagaimana pupuk diberikan untuk meningkatkan kesuburan.",
    options: [
      { label: "A", content: "Cangkul", scoreWeight: 0 },
      { label: "B", content: "Petani", scoreWeight: 0 },
      { label: "C", content: "Tanaman", scoreWeight: 0 },
      { label: "D", content: "Kesuburan", scoreWeight: 5 },
      { label: "E", content: "Ladang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Cabang Ilmu : Objek)",
    content: "KARDIOLOGI : JANTUNG = DERMATOLOGI : ...",
    explanation:
      "Hubungan kata adalah 'cabang ilmu kedokteran : organ yang dipelajari'. Kardiologi mempelajari jantung, sedangkan dermatologi mempelajari kulit.",
    options: [
      { label: "A", content: "Paru-paru", scoreWeight: 0 },
      { label: "B", content: "Kulit", scoreWeight: 5 },
      { label: "C", content: "Ginjal", scoreWeight: 0 },
      { label: "D", content: "Saraf", scoreWeight: 0 },
      { label: "E", content: "Tulang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Pengemudi : Kendaraan)",
    content: "NAHKODA : KAPAL = MASINIS : ...",
    explanation:
      "Hubungan kata adalah 'pengemudi : moda transportasi yang dikemudikan'. Nahkoda mengemudikan kapal, sedangkan masinis mengemudikan kereta api.",
    options: [
      { label: "A", content: "Pesawat", scoreWeight: 0 },
      { label: "B", content: "Stasiun", scoreWeight: 0 },
      { label: "C", content: "Rel", scoreWeight: 0 },
      { label: "D", content: "Gerbong", scoreWeight: 0 },
      { label: "E", content: "Kereta api", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Fenomena : Dampak)",
    content: "KEMARAU : KEKERINGAN = HUJAN DERAS : ...",
    explanation:
      "Hubungan kata adalah 'fenomena cuaca : dampak bencana yang dapat ditimbulkan'. Musim kemarau berkepanjangan menyebabkan kekeringan, sebagaimana hujan deras menyebabkan banjir.",
    options: [
      { label: "A", content: "Payung", scoreWeight: 0 },
      { label: "B", content: "Awan", scoreWeight: 0 },
      { label: "C", content: "Banjir", scoreWeight: 5 },
      { label: "D", content: "Dingin", scoreWeight: 0 },
      { label: "E", content: "Petir", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Antonim Urutan)",
    content: "PROLOG : EPILOG = PEMBUKAAN : ...",
    explanation:
      "Hubungan kata adalah 'antonim posisi awal dan akhir'. Prolog adalah bagian pembuka karya sastra dan epilog adalah bagian penutupnya, setara dengan pasangan pembukaan dan penutupan.",
    options: [
      { label: "A", content: "Penutupan", scoreWeight: 5 },
      { label: "B", content: "Pengantar", scoreWeight: 0 },
      { label: "C", content: "Ringkasan", scoreWeight: 0 },
      { label: "D", content: "Bab", scoreWeight: 0 },
      { label: "E", content: "Isi", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analogi",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Analogi (Klasifikasi : Contoh)",
    content: "AMFIBI : KATAK = MAMALIA : ...",
    explanation:
      "Hubungan kata adalah 'kelas hewan : contoh spesies anggotanya'. Katak termasuk kelas amfibi, sedangkan paus termasuk kelas mamalia (bernapas dengan paru-paru dan menyusui). Hiu termasuk ikan, sedangkan buaya, penyu, dan komodo termasuk reptil.",
    options: [
      { label: "A", content: "Hiu", scoreWeight: 0 },
      { label: "B", content: "Buaya", scoreWeight: 0 },
      { label: "C", content: "Penyu", scoreWeight: 0 },
      { label: "D", content: "Paus", scoreWeight: 5 },
      { label: "E", content: "Komodo", scoreWeight: 0 },
    ],
  },

  // ================= TIU SILOGISME (18 SOAL) =================
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Modus Ponens)",
    content:
      "Jika berkas lamaran lengkap, maka pelamar lolos seleksi administrasi. Berkas lamaran Dimas lengkap. Kesimpulan yang sah adalah...",
    explanation:
      "Menggunakan Modus Ponens: P -> Q dan P benar, maka Q pasti benar. Karena berkas lamaran Dimas lengkap (P), maka Dimas lolos seleksi administrasi (Q).",
    options: [
      { label: "A", content: "Dimas belum tentu lolos seleksi administrasi.", scoreWeight: 0 },
      { label: "B", content: "Dimas lolos seleksi administrasi.", scoreWeight: 5 },
      { label: "C", content: "Semua pelamar memiliki berkas lamaran yang lengkap.", scoreWeight: 0 },
      { label: "D", content: "Dimas langsung lulus hingga tahap pemberkasan akhir.", scoreWeight: 0 },
      { label: "E", content: "Tidak dapat ditarik kesimpulan yang pasti.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Modus Tollens)",
    content:
      "Jika jaringan internet kantor aktif, maka sistem absensi daring dapat diakses. Pagi ini sistem absensi daring tidak dapat diakses. Kesimpulan yang sah adalah...",
    explanation:
      "Menggunakan Modus Tollens: P -> Q dan ~Q benar, maka ~P pasti benar. Karena sistem absensi daring tidak dapat diakses (~Q), maka jaringan internet kantor tidak aktif (~P).",
    options: [
      { label: "A", content: "Jaringan internet kantor sedang aktif.", scoreWeight: 0 },
      { label: "B", content: "Semua pegawai tidak masuk kantor pagi ini.", scoreWeight: 0 },
      { label: "C", content: "Sistem absensi daring sedang dalam pemeliharaan rutin.", scoreWeight: 0 },
      { label: "D", content: "Jaringan internet kantor tidak aktif.", scoreWeight: 5 },
      { label: "E", content: "Sebagian jaringan internet kantor masih aktif.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Silogisme Hipotetis)",
    content:
      "Jika anggaran disetujui, maka pengadaan komputer dimulai. Jika pengadaan komputer dimulai, maka ruang layanan diperluas. Jika ruang layanan diperluas, maka antrean warga berkurang. Kesimpulan yang sah adalah...",
    explanation:
      "Menggunakan Silogisme Hipotetis berantai: P -> Q, Q -> R, dan R -> S menghasilkan P -> S. Jadi, jika anggaran disetujui, maka antrean warga berkurang.",
    options: [
      { label: "A", content: "Jika anggaran disetujui, maka antrean warga berkurang.", scoreWeight: 5 },
      { label: "B", content: "Jika antrean warga berkurang, maka anggaran pasti disetujui.", scoreWeight: 0 },
      { label: "C", content: "Jika anggaran tidak disetujui, maka antrean warga selalu bertambah.", scoreWeight: 0 },
      { label: "D", content: "Pengadaan komputer selalu berjalan tanpa persetujuan anggaran.", scoreWeight: 0 },
      { label: "E", content: "Ruang layanan tidak memengaruhi panjang antrean warga.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Silogisme Disjungtif)",
    content:
      "Laporan tahunan akan dicetak pada hari Kamis atau hari Jumat. Ternyata laporan tahunan tidak dicetak pada hari Kamis. Kesimpulan yang sah adalah...",
    explanation:
      "Menggunakan Silogisme Disjungtif: (P v Q) dan ~P, maka Q pasti benar. Jadi laporan tahunan dicetak pada hari Jumat.",
    options: [
      { label: "A", content: "Laporan tahunan batal dicetak minggu ini.", scoreWeight: 0 },
      { label: "B", content: "Laporan tahunan dicetak pada hari Rabu.", scoreWeight: 0 },
      { label: "C", content: "Laporan tahunan dicetak pada hari Kamis dan Jumat.", scoreWeight: 0 },
      { label: "D", content: "Tidak dapat dipastikan hari pencetakan laporan.", scoreWeight: 0 },
      { label: "E", content: "Laporan tahunan dicetak pada hari Jumat.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Kuantor Universal)",
    content:
      "Semua pegawai di Biro Hukum adalah sarjana hukum. Semua sarjana hukum memahami tata cara penyusunan peraturan. Kesimpulan yang sah adalah...",
    explanation:
      "Silogisme kategoris Barbara: Semua A adalah B, dan semua B adalah C, maka semua A adalah C. Jadi semua pegawai di Biro Hukum memahami tata cara penyusunan peraturan.",
    options: [
      { label: "A", content: "Semua sarjana hukum bekerja di Biro Hukum.", scoreWeight: 0 },
      { label: "B", content: "Sebagian pegawai di Biro Hukum tidak memahami penyusunan peraturan.", scoreWeight: 0 },
      { label: "C", content: "Semua pegawai di Biro Hukum memahami tata cara penyusunan peraturan.", scoreWeight: 5 },
      { label: "D", content: "Hanya pegawai Biro Hukum yang memahami penyusunan peraturan.", scoreWeight: 0 },
      { label: "E", content: "Semua orang yang memahami penyusunan peraturan adalah pegawai Biro Hukum.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Kuantor Semua dan Sebagian)",
    content:
      "Semua pegawai tetap menerima tunjangan kinerja. Sebagian pegawai tetap bertugas di kantor cabang. Kesimpulan yang sah adalah...",
    explanation:
      "Premis 1: Semua A adalah B. Premis 2: Sebagian A adalah C. Maka terdapat irisan A yang sekaligus B dan C, sehingga sah disimpulkan bahwa sebagian pegawai yang bertugas di kantor cabang menerima tunjangan kinerja.",
    options: [
      { label: "A", content: "Sebagian pegawai yang bertugas di kantor cabang menerima tunjangan kinerja.", scoreWeight: 5 },
      { label: "B", content: "Semua pegawai yang bertugas di kantor cabang adalah pegawai tetap.", scoreWeight: 0 },
      { label: "C", content: "Pegawai di kantor pusat tidak menerima tunjangan kinerja.", scoreWeight: 0 },
      { label: "D", content: "Semua penerima tunjangan kinerja bertugas di kantor cabang.", scoreWeight: 0 },
      { label: "E", content: "Sebagian pegawai tetap tidak menerima tunjangan kinerja.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Kuantor Universal Negatif)",
    content:
      "Semua anggota tim pemeriksa wajib bebas dari konflik kepentingan. Tidak ada orang yang memiliki hubungan keluarga dengan pihak terperiksa yang bebas dari konflik kepentingan. Kesimpulan yang sah adalah...",
    explanation:
      "Semua A adalah B. Tidak ada C yang B (ekuivalen: tidak ada B yang C). Maka tidak ada A yang C: tidak ada anggota tim pemeriksa yang memiliki hubungan keluarga dengan pihak terperiksa.",
    options: [
      { label: "A", content: "Sebagian anggota tim pemeriksa memiliki hubungan keluarga dengan pihak terperiksa.", scoreWeight: 0 },
      { label: "B", content: "Semua orang yang bebas dari konflik kepentingan adalah anggota tim pemeriksa.", scoreWeight: 0 },
      { label: "C", content: "Pihak terperiksa tidak memiliki anggota keluarga sama sekali.", scoreWeight: 0 },
      { label: "D", content: "Tidak ada anggota tim pemeriksa yang memiliki hubungan keluarga dengan pihak terperiksa.", scoreWeight: 5 },
      { label: "E", content: "Semua anggota tim pemeriksa boleh memeriksa keluarganya sendiri.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Kontraposisi)",
    content:
      "Pernyataan 'Jika cuaca tidak berkabut, maka penerbangan berangkat tepat waktu' secara logika ekuivalen dengan pernyataan...",
    explanation:
      "Misalkan P = 'cuaca tidak berkabut' (~K) dan Q = 'penerbangan berangkat tepat waktu' (T). Kontraposisi dari (~K -> T) adalah (~T -> K), yaitu 'Jika penerbangan tidak berangkat tepat waktu, maka cuaca berkabut.'",
    options: [
      { label: "A", content: "Jika cuaca berkabut, maka penerbangan tidak berangkat tepat waktu.", scoreWeight: 0 },
      { label: "B", content: "Jika penerbangan tidak berangkat tepat waktu, maka cuaca berkabut.", scoreWeight: 5 },
      { label: "C", content: "Jika penerbangan berangkat tepat waktu, maka cuaca tidak berkabut.", scoreWeight: 0 },
      { label: "D", content: "Cuaca berkabut dan penerbangan berangkat tepat waktu.", scoreWeight: 0 },
      { label: "E", content: "Jika penerbangan terlambat, maka cuaca tidak berkabut.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Hukum De Morgan Konjungsi)",
    content:
      "Ingkaran (negasi) yang tepat dari pernyataan 'Ruang rapat bersih dan pendingin udara menyala' adalah...",
    explanation:
      "Menurut Hukum De Morgan, negasi dari konjungsi ~(P dan Q) ekuivalen dengan (~P atau ~Q). Jadi ingkarannya adalah 'Ruang rapat tidak bersih atau pendingin udara tidak menyala.'",
    options: [
      { label: "A", content: "Ruang rapat tidak bersih dan pendingin udara tidak menyala.", scoreWeight: 0 },
      { label: "B", content: "Ruang rapat bersih atau pendingin udara menyala.", scoreWeight: 0 },
      { label: "C", content: "Jika ruang rapat tidak bersih, maka pendingin udara menyala.", scoreWeight: 0 },
      { label: "D", content: "Ruang rapat bersih dan pendingin udara tidak menyala.", scoreWeight: 0 },
      { label: "E", content: "Ruang rapat tidak bersih atau pendingin udara tidak menyala.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Hukum De Morgan Disjungsi)",
    content:
      "Ingkaran (negasi) yang tepat dari pernyataan 'Peserta membawa pensil kayu atau membawa kartu identitas sementara' adalah...",
    explanation:
      "Menurut Hukum De Morgan, negasi dari disjungsi ~(P atau Q) ekuivalen dengan (~P dan ~Q). Jadi ingkarannya adalah 'Peserta tidak membawa pensil kayu dan tidak membawa kartu identitas sementara.'",
    options: [
      { label: "A", content: "Peserta tidak membawa pensil kayu atau tidak membawa kartu identitas sementara.", scoreWeight: 0 },
      { label: "B", content: "Peserta membawa pensil kayu dan tidak membawa kartu identitas sementara.", scoreWeight: 0 },
      { label: "C", content: "Peserta tidak membawa pensil kayu dan tidak membawa kartu identitas sementara.", scoreWeight: 5 },
      { label: "D", content: "Jika peserta tidak membawa pensil kayu, maka ia membawa kartu identitas sementara.", scoreWeight: 0 },
      { label: "E", content: "Peserta membawa pensil kayu dan kartu identitas sementara.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Negasi Implikasi)",
    content:
      "Ingkaran (negasi) dari pernyataan 'Jika hari ini tanggal merah, maka seluruh loket pelayanan tutup' adalah...",
    explanation:
      "Negasi dari implikasi ~(P -> Q) adalah (P dan ~Q). P adalah 'hari ini tanggal merah', sedangkan negasi dari Q ('seluruh loket pelayanan tutup') adalah 'ada loket pelayanan yang tidak tutup'. Jadi ingkarannya: 'Hari ini tanggal merah dan ada loket pelayanan yang tidak tutup.'",
    options: [
      { label: "A", content: "Hari ini tanggal merah dan ada loket pelayanan yang tidak tutup.", scoreWeight: 5 },
      { label: "B", content: "Jika hari ini bukan tanggal merah, maka seluruh loket pelayanan buka.", scoreWeight: 0 },
      { label: "C", content: "Hari ini bukan tanggal merah atau seluruh loket pelayanan tutup.", scoreWeight: 0 },
      { label: "D", content: "Jika seluruh loket pelayanan tutup, maka hari ini tanggal merah.", scoreWeight: 0 },
      { label: "E", content: "Hari ini bukan tanggal merah dan seluruh loket pelayanan tidak tutup.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Negasi Kuantor)",
    content:
      "Ingkaran (negasi) yang tepat dari pernyataan 'Semua pegawai dinas pendidikan hadir dalam upacara bendera' adalah...",
    explanation:
      "Negasi dari kuantor universal 'Semua A adalah B' adalah kuantor eksistensial 'Ada (atau sebagian) A yang bukan B'. Jadi ingkarannya adalah 'Ada pegawai dinas pendidikan yang tidak hadir dalam upacara bendera.'",
    options: [
      { label: "A", content: "Semua pegawai dinas pendidikan tidak hadir dalam upacara bendera.", scoreWeight: 0 },
      { label: "B", content: "Tidak ada pegawai dinas pendidikan yang hadir dalam upacara bendera.", scoreWeight: 0 },
      { label: "C", content: "Sebagian pegawai dinas pendidikan hadir dalam upacara bendera.", scoreWeight: 0 },
      { label: "D", content: "Ada pegawai dinas pendidikan yang tidak hadir dalam upacara bendera.", scoreWeight: 5 },
      { label: "E", content: "Hanya kepala dinas pendidikan yang hadir dalam upacara bendera.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Modus Tollens dan De Morgan)",
    content:
      "Jika sebuah proposal disetujui, maka proposal tersebut lengkap secara administratif atau memiliki rekomendasi kepala bidang. Ternyata proposal Budi tidak lengkap secara administratif dan tidak memiliki rekomendasi kepala bidang. Kesimpulan yang sah adalah...",
    explanation:
      "Premis 1: S -> (L v R). Premis 2: (~L dan ~R), yang menurut Hukum De Morgan ekuivalen dengan ~(L v R). Dengan Modus Tollens, karena konsekuen salah, maka anteseden juga salah (~S): proposal Budi tidak disetujui.",
    options: [
      { label: "A", content: "Proposal Budi tetap disetujui dengan catatan perbaikan.", scoreWeight: 0 },
      { label: "B", content: "Proposal Budi tidak disetujui.", scoreWeight: 5 },
      { label: "C", content: "Kepala bidang sedang tidak berada di tempat.", scoreWeight: 0 },
      { label: "D", content: "Proposal Budi disetujui sebagian.", scoreWeight: 0 },
      { label: "E", content: "Tidak dapat disimpulkan status proposal Budi.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Ekuivalensi Implikasi)",
    content:
      "Pernyataan 'Jika peserta terlambat lebih dari 15 menit, maka peserta tidak diperbolehkan masuk ruang ujian' secara logika ekuivalen dengan...",
    explanation:
      "Implikasi (P -> Q) secara logika ekuivalen dengan (~P v Q). Di sini ~P adalah 'peserta tidak terlambat lebih dari 15 menit' dan Q adalah 'peserta tidak diperbolehkan masuk ruang ujian'.",
    options: [
      { label: "A", content: "Peserta terlambat lebih dari 15 menit dan tidak diperbolehkan masuk ruang ujian.", scoreWeight: 0 },
      { label: "B", content: "Peserta terlambat lebih dari 15 menit atau diperbolehkan masuk ruang ujian.", scoreWeight: 0 },
      { label: "C", content: "Jika peserta tidak terlambat lebih dari 15 menit, maka ia pasti lulus ujian.", scoreWeight: 0 },
      { label: "D", content: "Peserta tidak terlambat lebih dari 15 menit dan diperbolehkan masuk ruang ujian.", scoreWeight: 0 },
      { label: "E", content: "Peserta tidak terlambat lebih dari 15 menit atau peserta tidak diperbolehkan masuk ruang ujian.", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Hipotetis dan Modus Tollens)",
    content:
      "Jika mesin cetak rusak, maka pencetakan kartu antrean terhenti. Jika pencetakan kartu antrean terhenti, maka petugas mencatat nomor secara manual. Siang ini petugas tidak mencatat nomor secara manual. Kesimpulan yang sah adalah...",
    explanation:
      "Dari silogisme hipotetis diperoleh: Jika mesin cetak rusak (P), maka petugas mencatat nomor secara manual (R). Karena ~R terjadi (petugas tidak mencatat manual), berdasarkan Modus Tollens diperoleh ~P: mesin cetak tidak rusak.",
    options: [
      { label: "A", content: "Mesin cetak sedang rusak.", scoreWeight: 0 },
      { label: "B", content: "Pencetakan kartu antrean terhenti sejak pagi.", scoreWeight: 0 },
      { label: "C", content: "Mesin cetak tidak rusak.", scoreWeight: 5 },
      { label: "D", content: "Petugas sedang beristirahat siang.", scoreWeight: 0 },
      { label: "E", content: "Tidak ada warga yang mengantre siang ini.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Kuantor Sebagian Negatif)",
    content:
      "Sebagian pengunjung perpustakaan adalah mahasiswa. Tidak ada mahasiswa yang diperbolehkan membawa makanan ke ruang koleksi langka. Kesimpulan yang sah adalah...",
    explanation:
      "Sebagian A adalah B, dan tidak ada B yang C. Maka bagian dari A yang merupakan B juga tidak C: sebagian pengunjung perpustakaan tidak diperbolehkan membawa makanan ke ruang koleksi langka.",
    options: [
      { label: "A", content: "Sebagian pengunjung perpustakaan tidak diperbolehkan membawa makanan ke ruang koleksi langka.", scoreWeight: 5 },
      { label: "B", content: "Semua pengunjung perpustakaan tidak diperbolehkan membawa makanan ke ruang koleksi langka.", scoreWeight: 0 },
      { label: "C", content: "Semua mahasiswa adalah pengunjung perpustakaan.", scoreWeight: 0 },
      { label: "D", content: "Pengunjung non-mahasiswa bebas membawa makanan ke ruang koleksi langka.", scoreWeight: 0 },
      { label: "E", content: "Tidak ada pengunjung perpustakaan yang berstatus mahasiswa.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Hipotetis dan Modus Ponens)",
    content:
      "Jika tingkat kepuasan masyarakat melampaui 90 persen, maka unit pelayanan memperoleh predikat Wilayah Bebas dari Korupsi. Jika unit pelayanan memperoleh predikat tersebut, maka seluruh staf menerima piagam penghargaan. Tahun ini tingkat kepuasan masyarakat mencapai 94 persen. Kesimpulan yang sah adalah...",
    explanation:
      "Karena 94 persen melampaui 90 persen, premis awal P benar. Melalui silogisme hipotetis (P -> Q dan Q -> R) dilanjutkan Modus Ponens, maka R pasti benar: seluruh staf unit pelayanan tersebut menerima piagam penghargaan.",
    options: [
      { label: "A", content: "Hanya kepala unit pelayanan yang menerima piagam penghargaan.", scoreWeight: 0 },
      { label: "B", content: "Unit pelayanan belum memperoleh predikat Wilayah Bebas dari Korupsi.", scoreWeight: 0 },
      { label: "C", content: "Sebagian staf unit pelayanan tidak menerima piagam penghargaan.", scoreWeight: 0 },
      { label: "D", content: "Seluruh staf unit pelayanan tersebut menerima piagam penghargaan.", scoreWeight: 5 },
      { label: "E", content: "Tingkat kepuasan masyarakat tahun depan pasti menurun.", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-silogisme",
    sourceNote: "Kisi-kisi TIU BKN: Verbal Silogisme (Bikondisional)",
    content:
      "Seorang pegawai berhak menerima cuti besar jika dan hanya jika ia telah bekerja paling singkat 5 tahun secara terus-menerus. Diketahui Sinta baru bekerja selama 3 tahun. Kesimpulan yang sah adalah...",
    explanation:
      "Bikondisional (C <-> W5) mencakup implikasi C -> W5. Karena Sinta baru bekerja 3 tahun (~W5), maka dengan Modus Tollens diperoleh ~C: Sinta belum berhak menerima cuti besar.",
    options: [
      { label: "A", content: "Sinta berhak menerima cuti besar sebagian.", scoreWeight: 0 },
      { label: "B", content: "Sinta dapat mengambil cuti besar jika mengajukan surat izin.", scoreWeight: 0 },
      { label: "C", content: "Semua pegawai yang bekerja 3 tahun mendapat cuti besar.", scoreWeight: 0 },
      { label: "D", content: "Sinta tidak berhak menerima cuti tahunan.", scoreWeight: 0 },
      { label: "E", content: "Sinta belum berhak menerima cuti besar.", scoreWeight: 5 },
    ],
  },

  // ================= TIU PENALARAN ANALITIS (14 SOAL) =================
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Urutan Tinggi Badan",
    content:
      "Lima calon taruna (Rama, Soni, Tio, Umar, dan Vino) diukur tinggi badannya dan tidak ada yang sama tinggi. Rama lebih tinggi dari Soni, tetapi lebih pendek dari Tio. Umar lebih tinggi dari Tio, tetapi lebih pendek dari Vino. Siapakah yang berada tepat di urutan ketiga tertinggi?",
    explanation:
      "Dari informasi pertama: Tio > Rama > Soni. Dari informasi kedua: Vino > Umar > Tio. Digabungkan menjadi urutan tunggal: Vino (1) > Umar (2) > Tio (3) > Rama (4) > Soni (5). Maka urutan ketiga tertinggi adalah Tio.",
    options: [
      { label: "A", content: "Rama", scoreWeight: 0 },
      { label: "B", content: "Umar", scoreWeight: 0 },
      { label: "C", content: "Tio", scoreWeight: 5 },
      { label: "D", content: "Soni", scoreWeight: 0 },
      { label: "E", content: "Vino", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Urutan Peringkat",
    content:
      "Lima peserta lomba karya tulis (Nia, Oki, Putri, Qori, dan Rina) meraih peringkat 1 sampai 5 tanpa nilai kembar. Putri meraih peringkat lebih baik daripada Oki dan Rina. Nia meraih peringkat tepat satu tingkat di atas Putri. Qori meraih peringkat ke-5, sedangkan Oki meraih peringkat lebih baik daripada Rina. Siapakah yang meraih peringkat ke-4?",
    explanation:
      "Qori berada di peringkat 5. Tersisa peringkat 1 sampai 4. Nia tepat di atas Putri, Putri di atas Oki, dan Oki di atas Rina, sehingga urutan tunggalnya adalah: 1. Nia, 2. Putri, 3. Oki, 4. Rina, 5. Qori. Maka peringkat ke-4 adalah Rina.",
    options: [
      { label: "A", content: "Nia", scoreWeight: 0 },
      { label: "B", content: "Putri", scoreWeight: 0 },
      { label: "C", content: "Oki", scoreWeight: 0 },
      { label: "D", content: "Rina", scoreWeight: 5 },
      { label: "E", content: "Qori", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Jadwal Rapat",
    content:
      "Lima bidang (Anggaran, Humas, Kepegawaian, Logistik, dan Perencanaan) dijadwalkan rapat evaluasi dari Senin hingga Jumat, masing-masing tepat satu hari. Rapat Perencanaan dilaksanakan pada hari Senin, dan rapat Humas pada hari Selasa. Rapat Kepegawaian dilaksanakan tepat satu hari setelah rapat Logistik, sedangkan rapat Anggaran tidak dilaksanakan pada hari Jumat. Pada hari apakah rapat Logistik dilaksanakan?",
    explanation:
      "Senin = Perencanaan, Selasa = Humas. Tersisa Rabu, Kamis, dan Jumat. Pasangan berurutan (Logistik lalu Kepegawaian) hanya bisa menempati Rabu-Kamis atau Kamis-Jumat. Karena Anggaran tidak boleh hari Jumat, maka Anggaran wajib pada hari Rabu. Akibatnya Logistik pada hari Kamis dan Kepegawaian pada hari Jumat.",
    options: [
      { label: "A", content: "Rabu", scoreWeight: 0 },
      { label: "B", content: "Kamis", scoreWeight: 5 },
      { label: "C", content: "Jumat", scoreWeight: 0 },
      { label: "D", content: "Selasa", scoreWeight: 0 },
      { label: "E", content: "Senin", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Meja Bundar",
    content:
      "Enam peserta rapat (A, B, C, D, E, dan F) duduk mengelilingi meja bundar dengan jarak kursi sama sambil menghadap ke pusat meja. A duduk berhadapan langsung dengan D. B duduk tepat di sebelah kanan A, sedangkan C duduk tepat di sebelah kiri D. Jika E duduk berhadapan langsung dengan B, siapakah yang duduk berhadapan langsung dengan C?",
    explanation:
      "Beri nomor kursi 1 sampai 6 berlawanan arah jarum jam (sehingga kanan saat menghadap pusat adalah +1, kiri adalah -1). Letakkan A = 1, maka D (berhadapan) = 4. B tepat di kanan A = 2. C tepat di kiri D = 3. E berhadapan dengan B (2) = 5. Kursi tersisa adalah 6 untuk F. Posisi yang berhadapan dengan C (3) adalah kursi 6, yaitu F.",
    options: [
      { label: "A", content: "A", scoreWeight: 0 },
      { label: "B", content: "B", scoreWeight: 0 },
      { label: "C", content: "D", scoreWeight: 0 },
      { label: "D", content: "E", scoreWeight: 0 },
      { label: "E", content: "F", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Posisi Duduk Berbaris",
    content:
      "Lima staf (P, Q, R, S, dan T) duduk berjajar pada lima kursi bernomor 1 sampai 5 dari kiri ke kanan. P duduk di kursi nomor 1. S duduk tepat di antara Q dan T, dengan Q berada di sebelah kiri T. Jika R duduk di sebelah kanan T, siapakah yang duduk di kursi nomor 4?",
    explanation:
      "Kursi 1 ditempati P. Kelompok berurutan (Q, S, T) harus mengisi tiga kursi berdampingan, yaitu (2, 3, 4) atau (3, 4, 5). Jika (3, 4, 5) dipakai, maka R duduk di kursi 2 (di sebelah kiri T), yang melanggar syarat. Jadi (Q, S, T) berada di kursi (2, 3, 4) dan R di kursi 5. Maka kursi nomor 4 ditempati T.",
    options: [
      { label: "A", content: "T", scoreWeight: 5 },
      { label: "B", content: "S", scoreWeight: 0 },
      { label: "C", content: "Q", scoreWeight: 0 },
      { label: "D", content: "R", scoreWeight: 0 },
      { label: "E", content: "P", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Pemilihan Tim Bersyarat",
    content:
      "Dari lima pegawai (Dina, Eko, Fani, Gani, dan Hendra), akan dipilih tepat 3 orang untuk tim verifikasi lapangan dengan syarat: (1) Jika Dina dipilih, maka Eko harus dipilih; (2) Fani dan Gani tidak boleh dipilih bersama-sama; (3) Jika Hendra tidak dipilih, maka Gani harus dipilih. Apabila Dina terpilih dan Hendra tidak terpilih, susunan tim yang pasti terbentuk adalah...",
    explanation:
      "Karena Dina terpilih, syarat (1) mewajibkan Eko terpilih. Karena Hendra tidak terpilih, syarat (3) mewajibkan Gani terpilih. Sudah terkumpul 3 orang: Dina, Eko, dan Gani. Syarat (2) juga terpenuhi karena Fani tidak dipilih.",
    options: [
      { label: "A", content: "Dina, Eko, dan Fani", scoreWeight: 0 },
      { label: "B", content: "Dina, Eko, dan Gani", scoreWeight: 5 },
      { label: "C", content: "Dina, Fani, dan Gani", scoreWeight: 0 },
      { label: "D", content: "Eko, Fani, dan Gani", scoreWeight: 0 },
      { label: "E", content: "Dina, Gani, dan Hendra", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Arah Mata Angin",
    content:
      "Dari rumah dinasnya, Ardi berjalan lurus ke utara sejauh 60 meter, lalu berbelok ke timur sejauh 80 meter, kemudian ke selatan sejauh 60 meter, dan terakhir ke barat sejauh 20 meter hingga tiba di kantor kelurahan. Posisi kantor kelurahan terhadap rumah dinas Ardi adalah...",
    explanation:
      "Gunakan koordinat dengan rumah dinas di (0, 0). Ke utara 60 m -> (0, 60). Ke timur 80 m -> (80, 60). Ke selatan 60 m -> (80, 0). Ke barat 20 m -> (60, 0). Jadi kantor kelurahan berada 60 meter tepat di sebelah timur rumah dinas.",
    options: [
      { label: "A", content: "60 meter di sebelah barat", scoreWeight: 0 },
      { label: "B", content: "80 meter di sebelah timur", scoreWeight: 0 },
      { label: "C", content: "60 meter di sebelah timur", scoreWeight: 5 },
      { label: "D", content: "100 meter di sebelah timur laut", scoreWeight: 0 },
      { label: "E", content: "20 meter di sebelah selatan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Susunan Laci Arsip",
    content:
      "Sebuah lemari memiliki 5 laci vertikal dari nomor 1 (paling bawah) hingga nomor 5 (paling atas), masing-masing menyimpan satu jenis berkas: SK, Cuti, Gaji, Pensiun, dan Diklat. Berkas Diklat berada di laci nomor 5. Berkas Gaji berada tepat di bawah berkas SK. Berkas Cuti berada di antara berkas Pensiun dan berkas Gaji, dengan posisi Pensiun lebih rendah daripada Cuti. Berkas apakah yang disimpan di laci nomor 3?",
    explanation:
      "Laci 5 = Diklat. Untuk laci 1 sampai 4, urutan dari bawah ke atas adalah Pensiun < Cuti < Gaji < SK (karena Gaji tepat di bawah SK). Sehingga laci 1 = Pensiun, laci 2 = Cuti, laci 3 = Gaji, dan laci 4 = SK.",
    options: [
      { label: "A", content: "Berkas Gaji", scoreWeight: 5 },
      { label: "B", content: "Berkas SK", scoreWeight: 0 },
      { label: "C", content: "Berkas Cuti", scoreWeight: 0 },
      { label: "D", content: "Berkas Pensiun", scoreWeight: 0 },
      { label: "E", content: "Berkas Diklat", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Urutan Kedatangan",
    content:
      "Lima pegawai (Bayu, Candra, Desi, Erwin, dan Farah) tiba di kantor pada waktu berbeda. Bayu tiba lebih awal daripada Erwin, tetapi lebih lambat daripada Desi. Farah tiba lebih awal daripada Desi. Candra tiba tepat setelah Bayu dan sebelum Erwin. Siapakah yang tiba pada urutan keempat?",
    explanation:
      "Urutan dari paling awal ke paling lambat: Farah < Desi < Bayu < Candra < Erwin. Dengan demikian urutan kedatangan adalah 1. Farah, 2. Desi, 3. Bayu, 4. Candra, 5. Erwin. Pegawai urutan keempat adalah Candra.",
    options: [
      { label: "A", content: "Farah", scoreWeight: 0 },
      { label: "B", content: "Desi", scoreWeight: 0 },
      { label: "C", content: "Bayu", scoreWeight: 0 },
      { label: "D", content: "Erwin", scoreWeight: 0 },
      { label: "E", content: "Candra", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Pencocokan Kategori",
    content:
      "Tiga peserta diklat (Lia, Miko, dan Nando) berasal dari tiga kota berbeda (Bandung, Semarang, dan Surabaya) serta mengikuti tiga kelas berbeda (Data, Hukum, dan Keuangan). Peserta dari Bandung mengikuti kelas Keuangan. Miko berasal dari Surabaya dan mengikuti kelas Data. Lia tidak berasal dari Bandung. Dari kota manakah Lia berasal dan kelas apa yang diikutinya?",
    explanation:
      "Miko = Surabaya, kelas Data. Karena Miko dan Lia bukan dari Bandung, maka Nando berasal dari Bandung sekaligus mengikuti kelas Keuangan. Tersisa kota Semarang dan kelas Hukum untuk Lia.",
    options: [
      { label: "A", content: "Bandung, kelas Hukum", scoreWeight: 0 },
      { label: "B", content: "Semarang, kelas Keuangan", scoreWeight: 0 },
      { label: "C", content: "Surabaya, kelas Hukum", scoreWeight: 0 },
      { label: "D", content: "Semarang, kelas Hukum", scoreWeight: 5 },
      { label: "E", content: "Bandung, kelas Data", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Giliran Presentasi",
    content:
      "Enam peserta (U, V, W, X, Y, dan Z) dijadwalkan presentasi secara berurutan dari ke-1 hingga ke-6. U presentasi pada urutan ke-1 dan Z pada urutan ke-6. W presentasi tepat sebelum Y, sedangkan X presentasi tepat setelah V. Jika V presentasi lebih awal daripada W, siapakah yang presentasi pada urutan ke-4?",
    explanation:
      "Urutan 1 = U dan urutan 6 = Z. Tersisa urutan 2, 3, 4, 5 untuk dua pasangan berurutan (V, X) dan (W, Y). Karena V lebih awal daripada W, maka pasangan (V, X) menempati urutan (2, 3) dan (W, Y) menempati urutan (4, 5). Jadi urutan ke-4 adalah W.",
    options: [
      { label: "A", content: "X", scoreWeight: 0 },
      { label: "B", content: "W", scoreWeight: 5 },
      { label: "C", content: "V", scoreWeight: 0 },
      { label: "D", content: "Y", scoreWeight: 0 },
      { label: "E", content: "Z", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Jarak Garis Lurus",
    content:
      "Lima kota (K, L, M, N, dan O) terletak pada satu garis lurus dari barat ke timur. Kota L terletak 12 km di sebelah timur kota K. Kota M terletak tepat di tengah antara K dan L. Kota N terletak 10 km di sebelah timur L, sedangkan kota O terletak 4 km di sebelah barat N. Berapakah jarak antara kota M dan kota O?",
    explanation:
      "Tetapkan posisi K = 0 km ke arah timur. Maka L = 12 km, M = 6 km (tengah antara 0 dan 12), N = 12 + 10 = 22 km, dan O = 22 - 4 = 18 km. Jarak M ke O adalah 18 - 6 = 12 km.",
    options: [
      { label: "A", content: "8 km", scoreWeight: 0 },
      { label: "B", content: "10 km", scoreWeight: 0 },
      { label: "C", content: "12 km", scoreWeight: 5 },
      { label: "D", content: "14 km", scoreWeight: 0 },
      { label: "E", content: "16 km", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Penempatan Jabatan",
    content:
      "Empat posisi panitia (Ketua, Sekretaris, Bendahara, dan Humas) akan diisi masing-masing satu orang oleh Tono, Uci, Vera, dan Wawan. Tono hanya bersedia menjadi Ketua atau Bendahara. Uci tidak bersedia menjadi Sekretaris maupun Humas. Vera menolak menjadi Ketua. Wawan tidak bersedia menjadi Bendahara maupun Sekretaris. Posisi apakah yang PASTI diisi oleh Wawan?",
    explanation:
      "Tono hanya mau Ketua atau Bendahara. Uci tidak mau Sekretaris maupun Humas, sehingga Uci juga hanya bisa mengisi Ketua atau Bendahara. Akibatnya, dua posisi (Ketua dan Bendahara) pasti terisi oleh Tono dan Uci. Tersisa Sekretaris dan Humas untuk Vera dan Wawan. Karena Wawan menolak Sekretaris, maka Wawan pasti mengisi posisi Humas.",
    options: [
      { label: "A", content: "Ketua", scoreWeight: 0 },
      { label: "B", content: "Sekretaris", scoreWeight: 0 },
      { label: "C", content: "Bendahara", scoreWeight: 0 },
      { label: "D", content: "Ketua atau Humas", scoreWeight: 0 },
      { label: "E", content: "Humas", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-analitis",
    sourceNote: "Kisi-kisi TIU BKN: Penalaran Analitis Urutan Usia",
    content:
      "Empat saudara (Alif, Bima, Cici, dan Doni) memiliki usia berbeda. Usia Alif 4 tahun lebih tua daripada Bima. Usia Doni 1 tahun lebih muda daripada Alif. Usia Cici 2 tahun lebih muda daripada Doni. Urutan keempat saudara tersebut dari yang PALING TUA ke yang paling muda adalah...",
    explanation:
      "Misalkan usia Bima = B. Maka Alif = B + 4, Doni = (B + 4) - 1 = B + 3, dan Cici = (B + 3) - 2 = B + 1. Urutan dari paling tua ke paling muda adalah Alif (B+4), Doni (B+3), Cici (B+1), Bima (B).",
    options: [
      { label: "A", content: "Alif, Doni, Cici, Bima", scoreWeight: 5 },
      { label: "B", content: "Alif, Cici, Doni, Bima", scoreWeight: 0 },
      { label: "C", content: "Doni, Alif, Cici, Bima", scoreWeight: 0 },
      { label: "D", content: "Alif, Doni, Bima, Cici", scoreWeight: 0 },
      { label: "E", content: "Bima, Cici, Doni, Alif", scoreWeight: 0 },
    ],
  },

  // ================= TIU DERET & BERHITUNG (20 SOAL) =================
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Deret Aritmetika",
    content: "Tentukan bilangan selanjutnya pada deret berikut: 7, 13, 19, 25, 31, ...",
    explanation:
      "Deret aritmetika dengan beda tetap +6: 7+6=13, 13+6=19, 19+6=25, 25+6=31. Suku berikutnya adalah 31 + 6 = 37.",
    options: [
      { label: "A", content: "35", scoreWeight: 0 },
      { label: "B", content: "37", scoreWeight: 5 },
      { label: "C", content: "38", scoreWeight: 0 },
      { label: "D", content: "39", scoreWeight: 0 },
      { label: "E", content: "41", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Deret Geometri",
    content: "Tentukan bilangan selanjutnya pada deret berikut: 5, 15, 45, 135, ...",
    explanation:
      "Deret geometri dengan rasio tetap x3: 5x3=15, 15x3=45, 45x3=135. Suku berikutnya adalah 135 x 3 = 405.",
    options: [
      { label: "A", content: "270", scoreWeight: 0 },
      { label: "B", content: "315", scoreWeight: 0 },
      { label: "C", content: "395", scoreWeight: 0 },
      { label: "D", content: "405", scoreWeight: 5 },
      { label: "E", content: "435", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Deret Tingkat Dua",
    content: "Tentukan bilangan berikutnya pada barisan: 2, 5, 11, 20, 32, 47, ...",
    explanation:
      "Selisih antar suku berurutan membentuk kelipatan 3: +3, +6, +9, +12, +15. Maka selisih berikutnya adalah +18, sehingga 47 + 18 = 65.",
    options: [
      { label: "A", content: "65", scoreWeight: 5 },
      { label: "B", content: "62", scoreWeight: 0 },
      { label: "C", content: "64", scoreWeight: 0 },
      { label: "D", content: "66", scoreWeight: 0 },
      { label: "E", content: "68", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Deret Dua Larik",
    content: "Tentukan dua bilangan selanjutnya pada deret: 4, 30, 8, 26, 12, 22, 16, ...",
    explanation:
      "Deret terdiri dari dua larik berselang-seling. Larik ganjil (pos 1, 3, 5, 7, 9): 4, 8, 12, 16, 20 (pola +4). Larik genap (pos 2, 4, 6, 8): 30, 26, 22, 18 (pola -4). Maka dua suku selanjutnya adalah 18 dan 20.",
    options: [
      { label: "A", content: "20 dan 18", scoreWeight: 0 },
      { label: "B", content: "18 dan 22", scoreWeight: 0 },
      { label: "C", content: "16 dan 20", scoreWeight: 0 },
      { label: "D", content: "20 dan 14", scoreWeight: 0 },
      { label: "E", content: "18 dan 20", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Deret Fibonacci",
    content: "Tentukan bilangan selanjutnya pada deret berikut: 2, 3, 5, 8, 13, 21, 34, ...",
    explanation:
      "Pola Fibonacci di mana setiap suku adalah jumlah dua suku sebelumnya: 2+3=5, 3+5=8, 5+8=13, 8+13=21, 13+21=34. Maka suku berikutnya adalah 21 + 34 = 55.",
    options: [
      { label: "A", content: "47", scoreWeight: 0 },
      { label: "B", content: "52", scoreWeight: 0 },
      { label: "C", content: "55", scoreWeight: 5 },
      { label: "D", content: "56", scoreWeight: 0 },
      { label: "E", content: "60", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Deret Kubik",
    content: "Tentukan bilangan selanjutnya pada deret berikut: 1, 8, 27, 64, 125, ...",
    explanation:
      "Barisan bilangan pangkat tiga (kubik): 1^3=1, 2^3=8, 3^3=27, 4^3=64, 5^3=125. Suku berikutnya adalah 6^3 = 216.",
    options: [
      { label: "A", content: "196", scoreWeight: 0 },
      { label: "B", content: "216", scoreWeight: 5 },
      { label: "C", content: "225", scoreWeight: 0 },
      { label: "D", content: "243", scoreWeight: 0 },
      { label: "E", content: "256", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Deret Operasi Selang-seling",
    content: "Tentukan bilangan selanjutnya pada deret: 5, 10, 7, 14, 11, 22, 19, ...",
    explanation:
      "Pola operasi bergantian x2 lalu -3: 5x2=10, 10-3=7, 7x2=14, 14-3=11, 11x2=22, 22-3=19. Langkah berikutnya adalah x2, yaitu 19 x 2 = 38.",
    options: [
      { label: "A", content: "16", scoreWeight: 0 },
      { label: "B", content: "28", scoreWeight: 0 },
      { label: "C", content: "35", scoreWeight: 0 },
      { label: "D", content: "38", scoreWeight: 5 },
      { label: "E", content: "42", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Deret Pola Perkalian Berurutan",
    content: "Tentukan bilangan selanjutnya pada barisan: 2, 6, 12, 20, 30, 42, ...",
    explanation:
      "Setiap suku mengikuti rumus n(n+1): 1x2=2, 2x3=6, 3x4=12, 4x5=20, 5x6=30, 6x7=42 (atau selisih +4, +6, +8, +10, +12). Suku berikutnya adalah 7 x 8 = 56 (atau 42 + 14 = 56).",
    options: [
      { label: "A", content: "56", scoreWeight: 5 },
      { label: "B", content: "52", scoreWeight: 0 },
      { label: "C", content: "54", scoreWeight: 0 },
      { label: "D", content: "58", scoreWeight: 0 },
      { label: "E", content: "60", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Numerik Deret Operasi Turun Selang-seling",
    content: "Tentukan bilangan selanjutnya pada deret: 92, 88, 44, 40, 20, 16, 8, ...",
    explanation:
      "Pola operasi bergantian -4 lalu dibagi 2: 92-4=88, 88/2=44, 44-4=40, 40/2=20, 20-4=16, 16/2=8. Langkah berikutnya adalah -4, sehingga 8 - 4 = 4.",
    options: [
      { label: "A", content: "2", scoreWeight: 0 },
      { label: "B", content: "3", scoreWeight: 0 },
      { label: "C", content: "6", scoreWeight: 0 },
      { label: "D", content: "12", scoreWeight: 0 },
      { label: "E", content: "4", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Deret Huruf Bertingkat",
    content: "Tentukan huruf selanjutnya pada barisan berikut: A, B, D, G, K, ...",
    explanation:
      "Ubah huruf menjadi urutan angka alfabet: A(1), B(2), D(4), G(7), K(11). Selisih antar posisi bertambah satu setiap langkah: +1, +2, +3, +4. Langkah berikutnya +5: 11 + 5 = 16, yaitu huruf P.",
    options: [
      { label: "A", content: "N", scoreWeight: 0 },
      { label: "B", content: "O", scoreWeight: 0 },
      { label: "C", content: "P", scoreWeight: 5 },
      { label: "D", content: "Q", scoreWeight: 0 },
      { label: "E", content: "R", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Deret Huruf Pola Selang-seling",
    content: "Tentukan huruf selanjutnya pada barisan berikut: B, D, G, I, L, N, ...",
    explanation:
      "Ubah huruf menjadi nomor urut alfabet: B(2), D(4), G(7), I(9), L(12), N(14). Pola lompatan bergantian +2 lalu +3: 2+2=4, 4+3=7, 7+2=9, 9+3=12, 12+2=14. Langkah berikutnya +3: 14 + 3 = 17, yaitu huruf Q.",
    options: [
      { label: "A", content: "P", scoreWeight: 0 },
      { label: "B", content: "Q", scoreWeight: 5 },
      { label: "C", content: "R", scoreWeight: 0 },
      { label: "D", content: "S", scoreWeight: 0 },
      { label: "E", content: "T", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Berhitung Cepat Pecahan Istimewa",
    content: "Hasil dari 87,5% x 240 - 37,5% x 160 adalah...",
    explanation:
      "Gunakan konversi pecahan istimewa: 87,5% = 7/8 dan 37,5% = 3/8. Hitung masing-masing: (7/8) x 240 = 7 x 30 = 210, dan (3/8) x 160 = 3 x 20 = 60. Maka 210 - 60 = 150.",
    options: [
      { label: "A", content: "120", scoreWeight: 0 },
      { label: "B", content: "130", scoreWeight: 0 },
      { label: "C", content: "140", scoreWeight: 0 },
      { label: "D", content: "150", scoreWeight: 5 },
      { label: "E", content: "160", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Berhitung Cepat Selisih Kuadrat",
    content: "Nilai dari 67^2 - 33^2 adalah...",
    explanation:
      "Gunakan identitas aljabar a^2 - b^2 = (a - b)(a + b). Maka 67^2 - 33^2 = (67 - 33)(67 + 33) = 34 x 100 = 3.400.",
    options: [
      { label: "A", content: "3.400", scoreWeight: 5 },
      { label: "B", content: "3.200", scoreWeight: 0 },
      { label: "C", content: "3.340", scoreWeight: 0 },
      { label: "D", content: "3.500", scoreWeight: 0 },
      { label: "E", content: "3.600", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Berhitung Cepat Aljabar Pecahan",
    content: "Nilai dari (125^2 - 75^2) / 50 adalah...",
    explanation:
      "Faktorkan pembilang dengan a^2 - b^2 = (a - b)(a + b): (125 - 75)(125 + 75) / 50 = (50 x 200) / 50 = 200.",
    options: [
      { label: "A", content: "100", scoreWeight: 0 },
      { label: "B", content: "150", scoreWeight: 0 },
      { label: "C", content: "175", scoreWeight: 0 },
      { label: "D", content: "250", scoreWeight: 0 },
      { label: "E", content: "200", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Berhitung Cepat Sifat Distributif",
    content: "Nilai dari (36 x 48) + (36 x 52) - (36 x 25) adalah...",
    explanation:
      "Keluarkan faktor persekutuan 36 dengan sifat distributif: 36 x (48 + 52 - 25) = 36 x (100 - 25) = 36 x 75 = 9 x (4 x 75) = 9 x 300 = 2.700.",
    options: [
      { label: "A", content: "2.400", scoreWeight: 0 },
      { label: "B", content: "2.600", scoreWeight: 0 },
      { label: "C", content: "2.700", scoreWeight: 5 },
      { label: "D", content: "2.800", scoreWeight: 0 },
      { label: "E", content: "3.600", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Berhitung Cepat Akar Kuadrat",
    content: "Nilai dari akar(169) + akar(289) - akar(121) adalah...",
    explanation:
      "Hitung tiap akar kuadrat: akar(169) = 13, akar(289) = 17, dan akar(121) = 11. Jadi 13 + 17 - 11 = 30 - 11 = 19.",
    options: [
      { label: "A", content: "17", scoreWeight: 0 },
      { label: "B", content: "19", scoreWeight: 5 },
      { label: "C", content: "21", scoreWeight: 0 },
      { label: "D", content: "23", scoreWeight: 0 },
      { label: "E", content: "25", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Berhitung Cepat Pangkat dan Akar Kubik",
    content: "Nilai dari 2^5 + 3^3 - akar pangkat tiga dari 64 adalah...",
    explanation:
      "Hitung tiap suku: 2^5 = 32, 3^3 = 27, dan akar pangkat tiga dari 64 = 4 (karena 4^3 = 64). Maka 32 + 27 - 4 = 55.",
    options: [
      { label: "A", content: "49", scoreWeight: 0 },
      { label: "B", content: "51", scoreWeight: 0 },
      { label: "C", content: "53", scoreWeight: 0 },
      { label: "D", content: "55", scoreWeight: 5 },
      { label: "E", content: "59", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Berhitung Cepat Operasi Pecahan",
    content: "Hasil dari 2/3 + 5/6 - 1/4 adalah...",
    explanation:
      "Samakan penyebut dengan KPK dari 3, 6, dan 4 yaitu 12: 8/12 + 10/12 - 3/12 = 15/12. Disederhanakan dengan membagi 3 menjadi 5/4.",
    options: [
      { label: "A", content: "5/4", scoreWeight: 5 },
      { label: "B", content: "3/4", scoreWeight: 0 },
      { label: "C", content: "7/6", scoreWeight: 0 },
      { label: "D", content: "4/3", scoreWeight: 0 },
      { label: "E", content: "3/2", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Berhitung Cepat Desimal",
    content: "Hasil dari (0,45 x 200) / 0,3 adalah...",
    explanation:
      "Hitung pembilang terlebih dahulu: 0,45 x 200 = 45 x 2 = 90. Kemudian bagi dengan 0,3: 90 / 0,3 = 900 / 3 = 300.",
    options: [
      { label: "A", content: "27", scoreWeight: 0 },
      { label: "B", content: "30", scoreWeight: 0 },
      { label: "C", content: "150", scoreWeight: 0 },
      { label: "D", content: "270", scoreWeight: 0 },
      { label: "E", content: "300", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-deret-berhitung",
    sourceNote: "Kisi-kisi TIU BKN: Berhitung Cepat Identitas Aljabar",
    content: "Jika a + b = 15 dan a - b = 7, maka nilai dari a^2 - b^2 adalah...",
    explanation:
      "Gunakan identitas a^2 - b^2 = (a + b)(a - b). Substitusikan nilai yang diketahui: 15 x 7 = 105.",
    options: [
      { label: "A", content: "84", scoreWeight: 0 },
      { label: "B", content: "95", scoreWeight: 0 },
      { label: "C", content: "105", scoreWeight: 5 },
      { label: "D", content: "112", scoreWeight: 0 },
      { label: "E", content: "120", scoreWeight: 0 },
    ],
  },

  // ================= TIU SOAL CERITA (20 SOAL) =================
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Senilai",
    content:
      "Sebuah mobil memerlukan 8 liter bensin untuk menempuh jarak 96 km. Jika mobil tersebut akan menempuh jarak 156 km dengan kondisi jalan yang sama, berapa liter bensin yang dibutuhkan?",
    explanation:
      "Ini perbandingan senilai. Konsumsi bahan bakar = 96 km / 8 liter = 12 km/liter. Untuk jarak 156 km dibutuhkan 156 / 12 = 13 liter bensin.",
    options: [
      { label: "A", content: "12 liter", scoreWeight: 0 },
      { label: "B", content: "13 liter", scoreWeight: 5 },
      { label: "C", content: "14 liter", scoreWeight: 0 },
      { label: "D", content: "15 liter", scoreWeight: 0 },
      { label: "E", content: "16 liter", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Senilai Produksi",
    content:
      "Sebuah mesin fotokopi mampu mencetak 450 lembar dokumen dalam waktu 15 menit. Berapa lembar dokumen yang dapat dicetak mesin tersebut dalam waktu 40 menit dengan kecepatan yang sama?",
    explanation:
      "Kecepatan cetak = 450 lembar / 15 menit = 30 lembar per menit. Dalam 40 menit jumlah dokumen yang tercetak adalah 30 x 40 = 1.200 lembar.",
    options: [
      { label: "A", content: "900 lembar", scoreWeight: 0 },
      { label: "B", content: "1.050 lembar", scoreWeight: 0 },
      { label: "C", content: "1.150 lembar", scoreWeight: 0 },
      { label: "D", content: "1.200 lembar", scoreWeight: 5 },
      { label: "E", content: "1.350 lembar", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Berbalik Nilai (Tambahan Pekerja)",
    content:
      "Pembangunan saluran drainase direncanakan selesai dalam 30 hari oleh 12 pekerja. Jika proyek tersebut ditargetkan selesai dalam 20 hari, berapa orang TAMBAHAN pekerja yang diperlukan?",
    explanation:
      "Perbandingan berbalik nilai: total beban kerja = 30 x 12 = 360 orang-hari. Untuk selesai dalam 20 hari dibutuhkan 360 / 20 = 18 pekerja. Karena yang ditanyakan adalah TAMBAHAN pekerja, maka 18 - 12 = 6 orang.",
    options: [
      { label: "A", content: "6 orang", scoreWeight: 5 },
      { label: "B", content: "8 orang", scoreWeight: 0 },
      { label: "C", content: "10 orang", scoreWeight: 0 },
      { label: "D", content: "16 orang", scoreWeight: 0 },
      { label: "E", content: "18 orang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Berbalik Nilai (Proyek Terhenti)",
    content:
      "Suatu proyek dijadwalkan selesai dalam 20 hari oleh 15 pekerja. Setelah dikerjakan selama 8 hari, pekerjaan terhenti selama 2 hari karena cuaca buruk. Agar proyek tetap selesai tepat waktu, berapa orang TAMBAHAN pekerja yang dibutuhkan?",
    explanation:
      "Setelah 8 hari, sisa jadwal normal adalah 12 hari dengan beban 12 x 15 = 180 orang-hari. Karena terhenti 2 hari, sisa waktu efektif menjadi 12 - 2 = 10 hari. Pekerja yang dibutuhkan = 180 / 10 = 18 orang. Tambahan pekerja = 18 - 15 = 3 orang.",
    options: [
      { label: "A", content: "2 orang", scoreWeight: 0 },
      { label: "B", content: "4 orang", scoreWeight: 0 },
      { label: "C", content: "3 orang", scoreWeight: 5 },
      { label: "D", content: "5 orang", scoreWeight: 0 },
      { label: "E", content: "18 orang", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Berbalik Nilai Persediaan Pakan",
    content:
      "Seorang peternak memiliki persediaan pakan yang cukup untuk 36 ekor sapi selama 15 hari. Jika ia membeli lagi 9 ekor sapi sehingga totalnya menjadi 45 ekor, berapa hari persediaan pakan tersebut akan habis?",
    explanation:
      "Perbandingan berbalik nilai: total porsi pakan = 36 x 15 = 540 ekor-hari. Untuk 45 ekor sapi, pakan habis dalam 540 / 45 = 12 hari.",
    options: [
      { label: "A", content: "9 hari", scoreWeight: 0 },
      { label: "B", content: "10 hari", scoreWeight: 0 },
      { label: "C", content: "11 hari", scoreWeight: 0 },
      { label: "D", content: "13 hari", scoreWeight: 0 },
      { label: "E", content: "12 hari", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Kecepatan Jarak Waktu (Berpapasan Beda Jam)",
    content:
      "Jarak Kota P dan Kota Q adalah 260 km. Bus A berangkat dari Kota P menuju Kota Q pukul 07.00 dengan kecepatan 60 km/jam. Pada pukul 08.00, Bus B berangkat dari Kota Q menuju Kota P melalui jalur yang sama dengan kecepatan 40 km/jam. Pada pukul berapa kedua bus berpapasan?",
    explanation:
      "Dari pukul 07.00 ke 08.00 (1 jam), Bus A sudah menempuh 60 km. Sisa jarak pada pukul 08.00 adalah 260 - 60 = 200 km. Kecepatan gabungan = 60 + 40 = 100 km/jam. Waktu berpapasan sejak pukul 08.00 = 200 / 100 = 2 jam, yaitu pukul 08.00 + 2 jam = 10.00.",
    options: [
      { label: "A", content: "09.30", scoreWeight: 0 },
      { label: "B", content: "10.00", scoreWeight: 5 },
      { label: "C", content: "10.30", scoreWeight: 0 },
      { label: "D", content: "11.00", scoreWeight: 0 },
      { label: "E", content: "11.30", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Kecepatan Jarak Waktu (Menyusul)",
    content:
      "Rina berangkat mengendarai sepeda motor dari kantor pukul 08.00 dengan kecepatan 45 km/jam. Pukul 08.40, Doni berangkat menyusul Rina melalui rute yang sama dengan kecepatan 60 km/jam. Pada pukul berapa Doni berhasil menyusul Rina?",
    explanation:
      "Selisih waktu keberangkatan = 40 menit = 2/3 jam. Jarak yang sudah ditempuh Rina saat Doni berangkat = 45 x (2/3) = 30 km. Selisih kecepatan = 60 - 45 = 15 km/jam. Waktu menyusul = 30 / 15 = 2 jam. Jadi Doni menyusul pukul 08.40 + 2 jam = 10.40.",
    options: [
      { label: "A", content: "09.40", scoreWeight: 0 },
      { label: "B", content: "10.00", scoreWeight: 0 },
      { label: "C", content: "10.20", scoreWeight: 0 },
      { label: "D", content: "10.40", scoreWeight: 5 },
      { label: "E", content: "11.00", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Kecepatan Rata-rata Pulang Pergi",
    content:
      "Sebuah mobil menempuh perjalanan dari Kota X ke Kota Y sejauh 120 km dengan kecepatan 60 km/jam, lalu kembali ke Kota X melalui rute yang sama dengan kecepatan 40 km/jam. Berapakah kecepatan rata-rata mobil tersebut untuk seluruh perjalanan pulang-pergi?",
    explanation:
      "Total jarak pulang-pergi = 120 + 120 = 240 km. Waktu pergi = 120 / 60 = 2 jam, dan waktu pulang = 120 / 40 = 3 jam, sehingga total waktu = 5 jam. Kecepatan rata-rata = 240 / 5 = 48 km/jam (bukan rata-rata biasa dari 60 dan 40).",
    options: [
      { label: "A", content: "48 km/jam", scoreWeight: 5 },
      { label: "B", content: "50 km/jam", scoreWeight: 0 },
      { label: "C", content: "52 km/jam", scoreWeight: 0 },
      { label: "D", content: "45 km/jam", scoreWeight: 0 },
      { label: "E", content: "54 km/jam", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Aritmetika Sosial Diskon Ganda",
    content:
      "Sebuah toko memberikan diskon bertingkat sebesar 20% + 10% untuk sebuah jaket berharga Rp400.000. Berapakah harga akhir yang harus dibayar pembeli?",
    explanation:
      "Diskon 20% + 10% dihitung bertahap (bukan langsung 30%). Setelah diskon pertama 20%: 80% x Rp400.000 = Rp320.000. Setelah diskon kedua 10% dari Rp320.000: 90% x Rp320.000 = Rp288.000.",
    options: [
      { label: "A", content: "Rp280.000", scoreWeight: 0 },
      { label: "B", content: "Rp284.000", scoreWeight: 0 },
      { label: "C", content: "Rp288.000", scoreWeight: 5 },
      { label: "D", content: "Rp292.000", scoreWeight: 0 },
      { label: "E", content: "Rp300.000", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Aritmetika Sosial Keuntungan",
    content:
      "Seorang pedagang menjual sebuah printer seharga Rp1.840.000 dan memperoleh keuntungan sebesar 15% dari harga beli. Berapakah harga beli printer tersebut?",
    explanation:
      "Harga jual = 100% + 15% = 115% dari harga beli. Maka harga beli = Rp1.840.000 x (100 / 115) = Rp1.600.000. Verifikasi: 15% x Rp1.600.000 = Rp240.000, dan Rp1.600.000 + Rp240.000 = Rp1.840.000.",
    options: [
      { label: "A", content: "Rp1.500.000", scoreWeight: 0 },
      { label: "B", content: "Rp1.540.000", scoreWeight: 0 },
      { label: "C", content: "Rp1.564.000", scoreWeight: 0 },
      { label: "D", content: "Rp1.650.000", scoreWeight: 0 },
      { label: "E", content: "Rp1.600.000", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Aritmetika Sosial Kerugian",
    content:
      "Bu Sari membeli 1 kuintal beras seharga Rp1.200.000. Karena sebagian karung rusak, ia menjual seluruh beras tersebut dan mengalami kerugian sebesar 10%. Berapakah total uang hasil penjualan beras Bu Sari?",
    explanation:
      "Kerugian 10% berarti harga jual adalah 90% dari harga beli: 90% x Rp1.200.000 = Rp1.080.000.",
    options: [
      { label: "A", content: "Rp1.050.000", scoreWeight: 0 },
      { label: "B", content: "Rp1.080.000", scoreWeight: 5 },
      { label: "C", content: "Rp1.100.000", scoreWeight: 0 },
      { label: "D", content: "Rp1.120.000", scoreWeight: 0 },
      { label: "E", content: "Rp1.140.000", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Aritmetika Sosial Bunga Tunggal",
    content:
      "Pak Budi menabung uang sebesar Rp6.000.000 di koperasi dengan suku bunga tunggal 8% per tahun. Berapakah total saldo tabungan Pak Budi setelah 9 bulan?",
    explanation:
      "Bunga selama 9 bulan = (9/12) x 8% x Rp6.000.000 = (3/4) x 8% x Rp6.000.000 = 6% x Rp6.000.000 = Rp360.000. Total saldo = Rp6.000.000 + Rp360.000 = Rp6.360.000.",
    options: [
      { label: "A", content: "Rp6.240.000", scoreWeight: 0 },
      { label: "B", content: "Rp6.300.000", scoreWeight: 0 },
      { label: "C", content: "Rp6.320.000", scoreWeight: 0 },
      { label: "D", content: "Rp6.360.000", scoreWeight: 5 },
      { label: "E", content: "Rp6.480.000", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Statistika Rata-rata Gabungan",
    content:
      "Rata-rata nilai TIU dari 20 peserta kelompok A adalah 110, sedangkan rata-rata nilai TIU dari 30 peserta kelompok B adalah 120. Berapakah rata-rata nilai gabungan seluruh peserta tersebut?",
    explanation:
      "Total nilai kelompok A = 20 x 110 = 2.200. Total nilai kelompok B = 30 x 120 = 3.600. Total nilai gabungan = 2.200 + 3.600 = 5.800 untuk 50 peserta. Rata-rata gabungan = 5.800 / 50 = 116.",
    options: [
      { label: "A", content: "114", scoreWeight: 0 },
      { label: "B", content: "115", scoreWeight: 0 },
      { label: "C", content: "116", scoreWeight: 5 },
      { label: "D", content: "117", scoreWeight: 0 },
      { label: "E", content: "118", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Statistika Penambahan Data Rata-rata",
    content:
      "Nilai rata-rata ujian 9 siswa adalah 78. Ketika nilai seorang siswa susulan digabungkan, nilai rata-ratanya meningkat menjadi 80. Berapakah nilai siswa susulan tersebut?",
    explanation:
      "Jumlah nilai awal (9 siswa) = 9 x 78 = 702. Jumlah nilai baru (10 siswa) = 10 x 80 = 800. Nilai siswa susulan = 800 - 702 = 98.",
    options: [
      { label: "A", content: "98", scoreWeight: 5 },
      { label: "B", content: "96", scoreWeight: 0 },
      { label: "C", content: "94", scoreWeight: 0 },
      { label: "D", content: "92", scoreWeight: 0 },
      { label: "E", content: "90", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Soal Cerita Perbandingan Usia",
    content:
      "Lima tahun yang lalu, usia ayah adalah 4 kali usia anaknya. Saat ini, jumlah usia ayah dan anaknya adalah 55 tahun. Berapakah usia ayah saat ini?",
    explanation:
      "Jumlah usia saat ini A + B = 55, maka 5 tahun yang lalu jumlah usia mereka adalah (A - 5) + (B - 5) = 45. Karena (A - 5) = 4(B - 5), diperoleh 5(B - 5) = 45 sehingga B - 5 = 9. Maka A - 5 = 4 x 9 = 36, sehingga usia ayah saat ini A = 36 + 5 = 41 tahun.",
    options: [
      { label: "A", content: "36 tahun", scoreWeight: 0 },
      { label: "B", content: "38 tahun", scoreWeight: 0 },
      { label: "C", content: "39 tahun", scoreWeight: 0 },
      { label: "D", content: "40 tahun", scoreWeight: 0 },
      { label: "E", content: "41 tahun", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Usia dengan Selisih",
    content:
      "Perbandingan usia Dewi dan Tari saat ini adalah 4 : 7. Jika selisih usia mereka adalah 12 tahun, berapakah jumlah usia mereka berdua 3 tahun yang akan datang?",
    explanation:
      "Selisih rasio = 7 - 4 = 3 bagian = 12 tahun, sehingga 1 bagian = 4 tahun. Usia sekarang: Dewi = 16 tahun dan Tari = 28 tahun (jumlah 44 tahun). Tiga tahun lagi masing-masing bertambah 3 tahun, sehingga jumlahnya = 44 + 6 = 50 tahun.",
    options: [
      { label: "A", content: "47 tahun", scoreWeight: 0 },
      { label: "B", content: "50 tahun", scoreWeight: 5 },
      { label: "C", content: "44 tahun", scoreWeight: 0 },
      { label: "D", content: "52 tahun", scoreWeight: 0 },
      { label: "E", content: "56 tahun", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Kuantitatif",
    content:
      "Diketahui X = 5/8 + 0,25 dan Y = 90% - 1/10. Hubungan yang tepat antara X dan Y adalah...",
    explanation:
      "Ubah ke bentuk desimal: X = 0,625 + 0,25 = 0,875. Y = 0,90 - 0,10 = 0,80. Karena 0,875 lebih besar dari 0,80, maka hubungan yang tepat adalah X > Y.",
    options: [
      { label: "A", content: "X > Y", scoreWeight: 5 },
      { label: "B", content: "X < Y", scoreWeight: 0 },
      { label: "C", content: "X = Y", scoreWeight: 0 },
      { label: "D", content: "X = 2Y", scoreWeight: 0 },
      { label: "E", content: "Hubungan X dan Y tidak dapat ditentukan", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Perbandingan Kuantitatif Variabel",
    content:
      "Diketahui a adalah bilangan real tidak nol, dengan X = a^2 dan Y = 2a. Hubungan yang tepat antara X dan Y adalah...",
    explanation:
      "Uji beberapa nilai a bukan nol: jika a = 1, maka X = 1 dan Y = 2 (X < Y). Jika a = 3, maka X = 9 dan Y = 6 (X > Y). Jika a = 2, maka X = 4 dan Y = 4 (X = Y). Karena hasilnya berubah-ubah bergantung nilai a, hubungan X dan Y tidak dapat ditentukan.",
    options: [
      { label: "A", content: "X > Y", scoreWeight: 0 },
      { label: "B", content: "X < Y", scoreWeight: 0 },
      { label: "C", content: "X = Y", scoreWeight: 0 },
      { label: "D", content: "X = 2Y", scoreWeight: 0 },
      { label: "E", content: "Hubungan X dan Y tidak dapat ditentukan", scoreWeight: 5 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Peluang Kejadian",
    content:
      "Sebuah dadu bersisi enam dilempar satu kali secara acak. Peluang munculnya mata dadu bilangan prima atau bilangan kelipatan 4 adalah...",
    explanation:
      "Ruang sampel S = {1, 2, 3, 4, 5, 6} dengan n(S) = 6. Bilangan prima = {2, 3, 5} (angka 1 bukan bilangan prima) dan kelipatan 4 = {4}. Gabungannya = {2, 3, 4, 5} sebanyak 4 kejadian. Maka peluangnya = 4/6 = 2/3.",
    options: [
      { label: "A", content: "1/3", scoreWeight: 0 },
      { label: "B", content: "1/2", scoreWeight: 0 },
      { label: "C", content: "2/3", scoreWeight: 5 },
      { label: "D", content: "5/6", scoreWeight: 0 },
      { label: "E", content: "1/6", scoreWeight: 0 },
    ],
  },
  {
    topicSlug: "tiu-soal-cerita",
    sourceNote: "Kisi-kisi TIU BKN: Kombinatorika Sederhana",
    content:
      "Dari 6 orang calon pengurus koperasi, akan dipilih 2 orang secara acak untuk menjadi anggota tim verifikasi tanpa memperhatikan urutan jabatan. Berapa banyak cara pemilihan yang mungkin dilakukan?",
    explanation:
      "Karena urutan pemilihan tidak diperhatikan, gunakan kombinasi C(6, 2) = 6! / (2! x 4!) = (6 x 5) / (2 x 1) = 15 cara.",
    options: [
      { label: "A", content: "12 cara", scoreWeight: 0 },
      { label: "B", content: "18 cara", scoreWeight: 0 },
      { label: "C", content: "30 cara", scoreWeight: 0 },
      { label: "D", content: "15 cara", scoreWeight: 5 },
      { label: "E", content: "36 cara", scoreWeight: 0 },
    ],
  },
];
