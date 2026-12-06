export interface LandingFaqItem {
  id: string;
  question: string;
  answer: string;
}

export function buildLandingFaqItems(stats: {
  questionCount: number;
  packageCount: number;
  materialCount: number;
  formasiCount: number;
}): LandingFaqItem[] {
  const qFmt = stats.questionCount.toLocaleString("id-ID");

  return [
    {
      id: "gratis-dan-pembahasan",
      question: "Apakah CPNSbisa! benar-benar 100% gratis sampai lihat pembahasan?",
      answer: `Ya, seluruh fitur CPNSbisa! gratis tanpa biaya langganan, tanpa paywall pembahasan, dan tanpa paket VIP tersembunyi. Kamu bisa mengerjakan ${qFmt}+ soal di ${stats.packageCount} paket CAT, membaca pembahasan lengkap per nomor, mengakses ${stats.materialCount} modul kisi-kisi, hingga memakai AI Tutor secara gratis.`,
    },
    {
      id: "privasi-kamera-mode-ketat",
      question: "Di Mode Ujian Ketat BKN yang pakai kamera, apakah video saya direkam ke server?",
      answer:
        "Tidak pernah direkam dan tidak pernah diunggah ke server. Pengecekan kamera di Mode Ujian Ketat berjalan 100% lokal di browser perangkatmu hanya untuk memastikan kamera tetap aktif (bukan layar gelap atau ditutup selama 1 menit). Selain kamera, mode ini membatasi kuota 3 kali per minggu per paket dan otomatis mengumpulkan ujian jika peserta berpindah tab.",
    },
    {
      id: "update-bank-soal-standar-bkn",
      question: "Seberapa sering bank soal diperbarui, dan apakah sudah sesuai standar BKN?",
      answer:
        "Bank soal bertambah otomatis setiap pukul 07.00 WIB: Senin sampai Sabtu ada tambahan paket +100 soal baru (rotasi TWK, TIU, TKP), dan khusus hari Minggu dirilis Tryout Akbar penuh 110 soal. Kurikulum, durasi (100 menit reguler dan opsi akomodasi 130 menit disabilitas sensorik netra), dan penilaian mengikuti naskah resmi KepmenPANRB 674/2026: TWK (termasuk Empat Konsensus Kebangsaan & Bahasa Indonesia), Tes Intelegensia Umum / TIU (Silogisme, Penalaran Induktif, Analitis, Berhitung, Deret Angka, Perbandingan Kuantitatif 2-3 data, Soal Cerita, Serial, Analogi, dan Penalaran Matriks plus variasi HOTS Kecukupan Data & Tabel Pernyataan), serta TKP (termasuk Adaptasi terhadap Perkembangan TIK yang etis) dengan bobot 5-4-3-2-1.",
    },
    {
      id: "tanpa-login-vs-member",
      question: "Apa saja yang bisa dipakai tanpa login, dan apa bedanya setelah daftar akun?",
      answer:
        "Tanpa login, kamu sudah bisa membuka Pencari Formasi CASN 2026, Cek Peluang Jurusan, Rangkuman Kisi-kisi Resmi, Jadwal Resmi BKN, dan Leaderboard Nasional. Setelah daftar akun gratis, kamu mendapat akses penuh ke ruang simulasi CAT ber-timer, pembahasan per nomor, Radar Kelemahan topik, Kuis Harian 5 soal, Flashcard, Bookmark, AI Tutor, dan Chat Komunitas khusus member.",
    },
    {
      id: "keadilan-leaderboard",
      question: "Apakah ranking di Leaderboard bisa diakali dengan mengulang paket yang sama?",
      answer:
        "Tidak bisa. Leaderboard Nasional hanya menghitung skor dari percobaan pertama (Attempt #1) pada setiap paket agar adil bagi semua peserta. Jika ada dua peserta dengan total skor SKD sama, peringkat ditentukan menggunakan urutan tie-breaker resmi BKN: skor TKP tertinggi, lalu TIU, lalu TWK.",
    },
    {
      id: "request-skb-dan-lapor-soal",
      question: "Bagaimana jika formasi SKB saya belum tersedia atau saya menemukan soal yang keliru?",
      answer: `Saat ini tersedia latihan SKB untuk ${stats.formasiCount} formasi populer. Jika formasi kamu belum ada, kamu bisa langsung mengajukan lewat menu Request Soal SKB di halaman Latihan SKB. Jika menemukan typo atau kunci jawaban yang perlu ditinjau, klik tombol Lapor Soal langsung di halaman pembahasan atau kirim pesan melalui tombol Contact Us.`,
    },
  ];
}
