// Idempotent seed runner for SKB Penyuluh Hukum Ahli Pertama (Kementerian Hukum)
// Fulfills open user SkbRequest ("Penyuluh Hukum") and serves top target instansi Kemenkum.
// Usage: node prisma/seed-skb-penyuluh-hukum.mjs

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const ITEM = {
  formasi: {
    name: "Penyuluh Hukum Ahli Pertama",
    slug: "penyuluh-hukum",
    description:
      "Kompetensi teknis penyuluhan hukum (BPHN Kemenkum), Desa/Kelurahan Sadar Hukum (Kadarkum), UU No. 16 Tahun 2011 tentang Bantuan Hukum, Paralegal & Posbankum, UU Pembentukan Peraturan Perundang-undangan, KUHP Baru (UU No. 1 Tahun 2023), dan Keadilan Restoratif (UU SPPA).",
    iconKey: "scale",
  },
  topic: {
    name: "SKB Penyuluh Hukum (Kemenkum)",
    slug: "skb-penyuluh-hukum",
  },
  pkg: {
    title: "Latihan SKB Penyuluh Hukum Ahli Pertama (Kemenkum)",
    slug: "skb-penyuluh-hukum-paket-1",
    description:
      "15 soal HOTS kompetensi teknis Jabatan Fungsional Penyuluh Hukum: BPHN, metode penyuluhan langsung/tidak langsung, Kadarkum & Desa Sadar Hukum, UU 16/2011 Bantuan Hukum, Paralegal, UU 12/2011 jo. UU 13/2022, KUHP Baru (UU 1/2023), dan Diversi UU 11/2012 SPPA.",
    durationMinutes: 20,
  },
  material: {
    title: "Kisi-kisi & Rangkuman SKB Penyuluh Hukum Ahli Pertama (Kemenkum)",
    slug: "skb-penyuluh-hukum-kisi-kisi",
    summary:
      "Rangkuman kompetensi teknis Penyuluh Hukum Ahli Pertama: peran BPHN, metode penyuluhan hukum, kriteria Desa/Kelurahan Sadar Hukum, UU 16/2011 Bantuan Hukum, paralegal, hierarki peraturan perundang-undangan, KUHP Baru UU 1/2023, dan diversi SPPA.",
    estimatedReadMin: 7,
    orderNumber: 48,
    contentMarkdown: `Jabatan Fungsional **Penyuluh Hukum** dibina oleh **Badan Pembinaan Hukum Nasional (BPHN)** Kementerian Hukum dan berfokus membangun budaya hukum serta kesadaran hukum masyarakat.

## 1. Hakikat & Metode Penyuluhan Hukum
- **Tujuan Penyuluhan Hukum:** mewujudkan budaya hukum masyarakat agar mengetahui, memahami, menaati, dan berperilaku sesuai norma hukum (mencapai *legal awareness* hingga *legal behavior*).
- **Metode Langsung:** tatap muka interaktif seperti ceramah hukum, diskusi kelompok terarah (FGD), konsultasi hukum, simulasi/bermain peran, dan pembinaan Kelompok Keluarga Sadar Hukum (**Kadarkum**).
- **Metode Tidak Langsung:** diseminasi norma melalui media cetak, elektronik, podcast, infografis digital, media sosial resmi, dan layanan informasi hukum daring.
- **Tahapan Kerja Penyuluh Hukum:** pengumpulan & identifikasi masalah hukum di masyarakat, penyusunan peta permasalahan hukum, pelaksanaan penyuluhan, evaluasi dampak kesadaran hukum, dan pelaporan rekomendasi kebijakan.

## 2. Kadarkum & Desa/Kelurahan Sadar Hukum
- **Kadarkum (Keluarga Sadar Hukum):** wadah warga desa/kelurahan yang dibina secara berkelanjutan untuk meningkatkan pemahaman hukum dan menjadi cikal bakal pembentukan **Desa/Kelurahan Sadar Hukum (DSH/KSH)**.
- **4 Dimensi Penilaian Indeks Desa/Kelurahan Sadar Hukum (BPHN):**
  1. Dimensi **Akses Informasi Hukum** (keberadaan Kadarkum, Posbankum, penyuluhan rutin).
  2. Dimensi **Implementasi Hukum** (kepatuhan pajak/PBB, rendahnya kriminalitas, nol perkawinan anak/narkoba, pelestarian lingkungan).
  3. Dimensi **Akses Keadilan** (penyelesaian sengketa non-litigasi, akses bantuan hukum & paralegal).
  4. Dimensi **Demokrasi dan Regulasi** (partisipasi masyarakat dalam peraturan desa/daerah).

## 3. Bantuan Hukum Gratis (UU No. 16 Tahun 2011) & Paralegal
- **Penerima Bantuan Hukum:** orang atau kelompok orang miskin yang tidak dapat memenuhi hak dasar secara layak dan mandiri (dibuktikan dengan SKTM, kartu jaminan sosial/Bansos, atau surat pernyataan sesuai ketentuan).
- **Pemberi Bantuan Hukum (PBH):** lembaga bantuan hukum atau organisasi kemasyarakatan yang **terverifikasi dan terakreditasi** oleh Menteri Hukum setiap 3 tahun.
- **Ruang Lingkup:** meliputi perkara **litigasi** (pidana, perdata, TUN di pengadilan) dan **non-litigasi** (penyuluhan hukum, konsultasi, investigasi perkara, penelitian hukum, mediasi, negosiasi, pemberdayaan masyarakat, pendampingan di luar pengadilan, dan drafting dokumen hukum).
- **Larangan Mutlak (Pasal 20 UU 16/2011):** PBH dilarang menerima atau meminta pembayaran dari penerima bantuan hukum dan/atau pihak lain yang terkait dengan perkara yang sedang ditangani.
- **Paralegal (Permenkumham No. 3 Tahun 2021):** anggota masyarakat terlatih yang memberi layanan non-litigasi di bawah supervisi PBH terakreditasi (termasuk di Posbankum Desa/Kelurahan).

## 4. Pembentukan Peraturan Perundang-undangan (UU 12/2011 jo. UU 13/2022)
- **Hierarki Pasal 7 ayat (1):** (1) UUD NRI 1945, (2) Ketetapan MPR, (3) UU / Perppu, (4) Peraturan Pemerintah, (5) Peraturan Presiden, (6) Perda Provinsi, (7) Perda Kabupaten/Kota.
- **Asas Materi Muatan & Pembentukan:** kejelasan tujuan, kelembagaan tepat, kesesuaian jenis-hierarki-materi, dapat dilaksanakan, kedayagunaan, kejelasan rumusan, dan keterbukaan (partisipasi bermakna / *meaningful participation*: hak didengar, dipertimbangkan, dan mendapat penjelasan).
- **Pembaruan UU 13/2022:** mengakui secara resmi **metode omnibus** dalam penyusunan peraturan serta pembentukan peraturan berbasis elektronik.

## 5. KUHP Baru (UU No. 1 Tahun 2023) & Keadilan Restoratif
- **Berlaku Efektif:** 3 tahun sejak diundangkan (mulai berlaku **2 Januari 2026**), menggantikan *Wetboek van Strafrecht* warisan kolonial.
- **Asas Legalitas & Hukum yang Hidup (*Living Law*):** Pasal 1 menegaskan asas legalitas, sementara Pasal 2 mengakui berlakunya hukum yang hidup dalam masyarakat sepanjang sesuai Pancasila, UUD 1945, HAM, dan asas hukum umum (diatur dalam Perda).
- **Pidana Pokok (Pasal 65 KUHP Baru):** pidana penjara, pidana tutupan, **pidana pengawasan**, pidana denda, dan **pidana kerja sosial** (alternatif inovatif non-pemenjaraan untuk tindak pidana ringan).
- **Sistem Peradilan Pidana Anak (UU No. 11 Tahun 2012):** **Diversi** wajib diupayakan pada setiap tingkat pemeriksaan (penyidikan, penuntutan, persidangan) untuk tindak pidana anak dengan ancaman penjara di bawah 7 tahun dan bukan pengulangan tindak pidana.`,
  },
  questions: [
    {
      orderNumber: 1,
      content:
        "Instansi pembina Jabatan Fungsional Penyuluh Hukum yang merumuskan standar kompetensi, akreditasi organisasi bantuan hukum, serta pembinaan Desa/Kelurahan Sadar Hukum secara nasional adalah...",
      options: [
        { label: "A", content: "Mahkamah Agung melalui Badan Penelitian dan Pengembangan", scoreWeight: 0 },
        { label: "B", content: "Badan Pembinaan Hukum Nasional (BPHN) pada Kementerian Hukum", scoreWeight: 5 },
        { label: "C", content: "Komisi Yudisial Republik Indonesia", scoreWeight: 0 },
        { label: "D", content: "Ombudsman Republik Indonesia", scoreWeight: 0 },
        { label: "E", content: "Badan Kepegawaian Negara (BKN)", scoreWeight: 0 },
      ],
      explanation:
        "Badan Pembinaan Hukum Nasional (BPHN) Kementerian Hukum merupakan instansi pembina resmi Jabatan Fungsional Penyuluh Hukum sekaligus penyelenggara verifikasi/akreditasi Pemberi Bantuan Hukum dan program Desa/Kelurahan Sadar Hukum.",
      sourceNote: "PermenPANRB tentang JF Penyuluh Hukum & Mandat BPHN Kemenkum",
    },
    {
      orderNumber: 2,
      content:
        "Dalam menilai tingkat kesadaran hukum masyarakat, seorang Penyuluh Hukum tidak hanya mengukur apakah warga mengetahui aturan lalu lintas, tetapi apakah warga tetap berhenti di lampu merah meskipun tidak ada petugas. Indikator tertinggi kesadaran hukum yang ditunjukkan tersebut adalah...",
      options: [
        { label: "A", content: "Pengetahuan hukum (legal knowledge)", scoreWeight: 0 },
        { label: "B", content: "Pemahaman hukum (legal comprehension)", scoreWeight: 0 },
        { label: "C", content: "Sikap hukum (legal attitude)", scoreWeight: 0 },
        { label: "D", content: "Pola perilaku hukum (legal behavior)", scoreWeight: 5 },
        { label: "E", content: "Akses informasi hukum (legal access)", scoreWeight: 0 },
      ],
      explanation:
        "Menurut teori kesadaran hukum (Soerjono Soekanto) yang menjadi rujukan BPHN, empat indikator berjenjang adalah pengetahuan hukum, pemahaman hukum, sikap hukum, dan yang tertinggi adalah pola perilaku hukum (ketaatan nyata tanpa paksaan).",
      sourceNote: "Pedoman Indeks Kesadaran Hukum BPHN",
    },
    {
      orderNumber: 3,
      content:
        "Sebuah Lembaga Bantuan Hukum (PBH) terakreditasi telah mendampingi warga miskin dalam perkara perdata secara cuma-cuma dari dana APBN. Setelah perkara dimenangkan, pengurus PBH meminta 'uang ucapan terima kasih' sebesar 5% dari nilai objek sengketa. Berdasarkan UU No. 16 Tahun 2011 tentang Bantuan Hukum, tindakan tersebut...",
      options: [
        { label: "A", content: "Diperbolehkan sepanjang disetujui secara tertulis oleh penerima bantuan hukum", scoreWeight: 0 },
        { label: "B", content: "Diperbolehkan jika biaya operasional negara belum dicairkan penuh", scoreWeight: 0 },
        { label: "C", content: "Dilarang secara tegas oleh Pasal 20 dan dapat dikenai sanksi pidana serta pencabutan akreditasi", scoreWeight: 5 },
        { label: "D", content: "Hanya dilarang pada perkara pidana, sedangkan perkara perdata boleh memakai skema success fee", scoreWeight: 0 },
        { label: "E", content: "Menjadi kewenangan penuh organisasi advokat tanpa konsekuensi pada status PBH", scoreWeight: 0 },
      ],
      explanation:
        "Pasal 20 UU No. 16 Tahun 2011 melarang keras Pemberi Bantuan Hukum menerima atau meminta pembayaran dari penerima bantuan hukum maupun pihak lain terkait perkara yang ditangani; pelanggaran diancam sanksi pidana (Pasal 21) dan administratif.",
      sourceNote: "UU No. 16 Tahun 2011 tentang Bantuan Hukum, Pasal 20-21",
    },
    {
      orderNumber: 4,
      content:
        "Kegiatan bantuan hukum non-litigasi yang dapat dilaksanakan oleh Pemberi Bantuan Hukum terakreditasi bersama paralegal dan Penyuluh Hukum mencakup seluruh aktivitas berikut, KECUALI...",
      options: [
        { label: "A", content: "Penyuluhan hukum dan konsultasi hukum bagi kelompok rentan", scoreWeight: 0 },
        { label: "B", content: "Mediasi dan negosiasi sengketa warga di luar pengadilan", scoreWeight: 0 },
        { label: "C", content: "Investigasi perkara dan drafting dokumen hukum", scoreWeight: 0 },
        { label: "D", content: "Pemberdayaan masyarakat sadar hukum di desa/kelurahan", scoreWeight: 0 },
        { label: "E", content: "Memutus perkara pidana dan menjatuhkan sanksi perampasan kemerdekaan", scoreWeight: 5 },
      ],
      explanation:
        "Bantuan hukum non-litigasi meliputi penyuluhan, konsultasi, investigasi perkara, penelitian hukum, mediasi, negosiasi, pemberdayaan masyarakat, pendampingan di luar pengadilan, dan drafting dokumen. Kewenangan memutus perkara pidana hanya dimiliki kekuasaan kehakiman.",
      sourceNote: "PP No. 42 Tahun 2013 tentang Syarat dan Tata Cara Pemberian Bantuan Hukum",
    },
    {
      orderNumber: 5,
      content:
        "Sesuai UU No. 16 Tahun 2011, masa berlaku akreditasi bagi Lembaga Bantuan Hukum atau Organisasi Kemasyarakatan sebagai Pemberi Bantuan Hukum (PBH) yang berhak mengakses anggaran negara adalah setiap...",
      options: [
        { label: "A", content: "1 tahun sekali", scoreWeight: 0 },
        { label: "B", content: "2 tahun sekali", scoreWeight: 0 },
        { label: "C", content: "3 tahun sekali", scoreWeight: 5 },
        { label: "D", content: "5 tahun sekali", scoreWeight: 0 },
        { label: "E", content: "Seumur hidup sepanjang organisasi aktif", scoreWeight: 0 },
      ],
      explanation:
        "Pasal 7 ayat (2) UU No. 16 Tahun 2011 menetapkan verifikasi dan akreditasi Pemberi Bantuan Hukum dilakukan setiap 3 (tiga) tahun sekali oleh Menteri.",
      sourceNote: "UU No. 16 Tahun 2011 tentang Bantuan Hukum, Pasal 7 ayat (2)",
    },
    {
      orderNumber: 6,
      content:
        "Seorang Penyuluh Hukum mendampingi perangkat desa membentuk wadah pembinaan hukum berbasis komunitas yang beranggotakan warga setempat guna memenuhi syarat awal menuju predikat Desa Sadar Hukum. Kelompok binaan resmi tersebut disebut...",
      options: [
        { label: "A", content: "Forum Komunikasi Advokat Daerah", scoreWeight: 0 },
        { label: "B", content: "Kelompok Keluarga Sadar Hukum (Kadarkum)", scoreWeight: 5 },
        { label: "C", content: "Satgas Pengawas Perundang-undangan Desa", scoreWeight: 0 },
        { label: "D", content: "Majelis Pertimbangan Hukum Adat", scoreWeight: 0 },
        { label: "E", content: "Tim Harmonisasi Legislasi Kecamatan", scoreWeight: 0 },
      ],
      explanation:
        "Kelompok Keluarga Sadar Hukum (Kadarkum) adalah wadah berhimpunnya warga masyarakat yang dengan kemauannya sendiri berusaha meningkatkan kesadaran hukum bagi dirinya dan lingkungan, menjadi prasyarat pembinaan Desa/Kelurahan Sadar Hukum.",
      sourceNote: "Pedoman Pembentukan & Pembinaan Desa/Kelurahan Sadar Hukum BPHN",
    },
    {
      orderNumber: 7,
      content:
        "Dalam evaluasi Indeks Desa/Kelurahan Sadar Hukum oleh BPHN, keberadaan Pos Bantuan Hukum (Posbankum), layanan paralegal, serta penyelesaian sengketa warga secara damai di tingkat desa dinilai terutama pada dimensi...",
      options: [
        { label: "A", content: "Dimensi Demokrasi dan Regulasi", scoreWeight: 0 },
        { label: "B", content: "Dimensi Akses Keadilan", scoreWeight: 5 },
        { label: "C", content: "Dimensi Ketertiban Fiskal Daerah", scoreWeight: 0 },
        { label: "D", content: "Dimensi Harmonisasi Anggaran Desa", scoreWeight: 0 },
        { label: "E", content: "Dimensi Pengawasan Aparatur", scoreWeight: 0 },
      ],
      explanation:
        "Empat dimensi Indeks Desa/Kelurahan Sadar Hukum BPHN adalah Akses Informasi Hukum, Implementasi Hukum, Akses Keadilan (termasuk Posbankum, paralegal, dan mediasi non-litigasi), serta Demokrasi dan Regulasi.",
      sourceNote: "Pedoman Penilaian Indeks Desa/Kelurahan Sadar Hukum BPHN",
    },
    {
      orderNumber: 8,
      content:
        "Berdasarkan Permenkumham tentang Standar Layanan Bantuan Hukum dan Paralegal, syarat utama agar seorang anggota masyarakat yang bukan advokat dapat memberikan layanan paralegal secara sah adalah...",
      options: [
        { label: "A", content: "Memiliki gelar minimal S-2 Hukum dan lulus ujian profesi advokat", scoreWeight: 0 },
        { label: "B", content: "Berusia minimal 35 tahun dan merupakan pejabat struktural kelurahan", scoreWeight: 0 },
        { label: "C", content: "Mengikuti pendidikan dan pelatihan paralegal yang diselenggarakan PBH terakreditasi/BPHN serta berada di bawah supervisi PBH", scoreWeight: 5 },
        { label: "D", content: "Terdaftar sebagai pegawai tetap pengadilan negeri setempat", scoreWeight: 0 },
        { label: "E", content: "Boleh beracara mandiri di persidangan pidana tingkat kasasi tanpa advokat", scoreWeight: 0 },
      ],
      explanation:
        "Paralegal adalah warga yang memperoleh pendidikan/pelatihan paralegal sesuai standar BPHN dan memberikan bantuan hukum non-litigasi di bawah penugasan serta supervisi Pemberi Bantuan Hukum (PBH) terakreditasi.",
      sourceNote: "Permenkumham No. 3 Tahun 2021 tentang Paralegal dalam Pemberian Bantuan Hukum",
    },
    {
      orderNumber: 9,
      content:
        "Saat melakukan penyuluhan di wilayah dengan angka perkawinan usia anak yang tinggi dan mayoritas warga bekerja di ladang pada siang hari, strategi perencanaan penyuluhan hukum yang paling tepat dan efektif dilakukan Penyuluh Hukum adalah...",
      options: [
        { label: "A", content: "Mengirimkan naskah lengkap UU Perkawinan setebal 60 halaman ke kantor kecamatan tanpa pertemuan warga", scoreWeight: 0 },
        { label: "B", content: "Mewajibkan seluruh warga hadir di aula kabupaten pukul 10.00 WIB dengan format kuliah satu arah", scoreWeight: 0 },
        { label: "C", content: "Melakukan pemetaan masalah hukum terlebih dahulu, melibatkan tokoh agama/adat setempat, menjadwalkan dialog interaktif sore/malam hari di desa, dan memadukannya dengan media visual berbahasa sederhana", scoreWeight: 5 },
        { label: "D", content: "Menyerahkan langsung seluruh proses penyuluhan kepada aparat kepolisian agar warga merasa takut", scoreWeight: 0 },
        { label: "E", content: "Menunda penyuluhan sampai seluruh warga memiliki akses internet berkecepatan tinggi", scoreWeight: 0 },
      ],
      explanation:
        "Penyuluhan hukum efektif diawali analisis kebutuhan/peta masalah hukum sasaran, menyesuaikan waktu dan bahasa audiens, menggandeng tokoh lokal (*opinion leader*), serta menggabungkan metode langsung interaktif dan media tidak langsung yang mudah dicerna.",
      sourceNote: "Standar Kompetensi Teknis Penyuluh Hukum BPHN",
    },
    {
      orderNumber: 10,
      content:
        "Dalam hierarki peraturan perundang-undangan menurut Pasal 7 ayat (1) UU No. 12 Tahun 2011 sebagaimana diubah dengan UU No. 13 Tahun 2022, urutan tiga tingkat teratas yang tepat adalah...",
      options: [
        { label: "A", content: "UUD NRI 1945, Undang-Undang/Perppu, Peraturan Presiden", scoreWeight: 0 },
        { label: "B", content: "UUD NRI 1945, Ketetapan MPR, Undang-Undang/Perppu", scoreWeight: 5 },
        { label: "C", content: "Pancasila, UUD NRI 1945, Peraturan Pemerintah", scoreWeight: 0 },
        { label: "D", content: "UUD NRI 1945, Peraturan Pemerintah, Ketetapan MPR", scoreWeight: 0 },
        { label: "E", content: "Ketetapan MPR, UUD NRI 1945, Undang-Undang", scoreWeight: 0 },
      ],
      explanation:
        "Pasal 7 ayat (1) UU No. 12 Tahun 2011 menetapkan hierarki: (1) UUD NRI 1945, (2) Ketetapan MPR, (3) UU/Perppu, (4) Peraturan Pemerintah, (5) Peraturan Presiden, (6) Perda Provinsi, (7) Perda Kabupaten/Kota. Pancasila adalah sumber segala sumber hukum (Pasal 2), bukan jenis peraturan dalam Pasal 7.",
      sourceNote: "UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022, Pasal 2 & Pasal 7 ayat (1)",
    },
    {
      orderNumber: 11,
      content:
        "Konsep partisipasi masyarakat yang bermakna (meaningful participation) yang diadopsi dalam pembaruan UU No. 13 Tahun 2022 tentang Pembentukan Peraturan Perundang-undangan menjamin tiga hak pokok masyarakat, yaitu...",
      options: [
        { label: "A", content: "Hak memveto rancangan undang-undang, hak menentukan anggaran DPR, dan hak memilih hakim konstitusi", scoreWeight: 0 },
        { label: "B", content: "Hak untuk didengarkan pendapatnya, hak untuk dipertimbangkan pendapatnya, dan hak untuk mendapatkan penjelasan atau jawaban atas pendapat yang diberikan", scoreWeight: 5 },
        { label: "C", content: "Hak melakukan aksi mogok nasional, hak menunda pengundangan, dan hak mengubah naskah akademik secara sepihak", scoreWeight: 0 },
        { label: "D", content: "Hak mendapatkan kompensasi finansial, hak hadir dalam rapat tertutup kabinet, dan hak menguji Perda di MK", scoreWeight: 0 },
        { label: "E", content: "Hak memilih metode omnibus, hak menghapus tahap harmonisasi, dan hak membatalkan Perppu", scoreWeight: 0 },
      ],
      explanation:
        "Pasal 96 UU No. 13 Tahun 2022 (sejalan dengan Putusan MK No. 91/PUU-XVIII/2020) menegaskan partisipasi bermakna meliputi hak didengarkan pendapatnya (*right to be heard*), dipertimbangkan (*right to be considered*), dan mendapat penjelasan (*right to be explained*).",
      sourceNote: "UU No. 13 Tahun 2022, Pasal 96",
    },
    {
      orderNumber: 12,
      content:
        "KUHP Nasional baru (UU No. 1 Tahun 2023) yang mulai berlaku efektif pada Januari 2026 memperkenalkan jenis pidana pokok baru sebagai alternatif pemenjaraan jangka pendek demi pemasyarakatan yang lebih restoratif, yaitu...",
      options: [
        { label: "A", content: "Pidana pengasingan dan pidana cambuk nasional", scoreWeight: 0 },
        { label: "B", content: "Pidana pengawasan dan pidana kerja sosial", scoreWeight: 5 },
        { label: "C", content: "Pidana pencabutan kewarganegaraan dan pidana pengumuman putusan hakim", scoreWeight: 0 },
        { label: "D", content: "Pidana kurungan pengganti dan pidana perampasan seluruh harta keluarga", scoreWeight: 0 },
        { label: "E", content: "Pidana denda adat tanpa putusan pengadilan", scoreWeight: 0 },
      ],
      explanation:
        "Pasal 65 ayat (1) UU No. 1 Tahun 2023 menetapkan lima jenis pidana pokok: pidana penjara, pidana tutupan, pidana pengawasan, pidana denda, dan pidana kerja sosial. Pidana pengawasan dan pidana kerja sosial merupakan terobosan alternatif pemenjaraan.",
      sourceNote: "UU No. 1 Tahun 2023 (KUHP Nasional), Pasal 65 ayat (1)",
    },
    {
      orderNumber: 13,
      content:
        "Dalam sosialisasi KUHP Nasional (UU No. 1 Tahun 2023) kepada masyarakat adat, Penyuluh Hukum menjelaskan pengakuan terhadap 'hukum yang hidup dalam masyarakat' (living law) pada Pasal 2. Syarat konstitusional berlakunya hukum yang hidup tersebut adalah...",
      options: [
        { label: "A", content: "Berlaku otomatis di seluruh provinsi meskipun bertentangan dengan hak asasi manusia", scoreWeight: 0 },
        { label: "B", content: "Sesuai dengan nilai Pancasila, UUD NRI 1945, hak asasi manusia, asas hukum umum yang diakui masyarakat bangsa-bangsa, dan diatur lebih lanjut dalam Peraturan Daerah", scoreWeight: 5 },
        { label: "C", content: "Hanya berlaku untuk warga negara asing yang berkunjung ke desa wisata", scoreWeight: 0 },
        { label: "D", content: "Menghapus sepenuhnya asas legalitas dalam Pasal 1 KUHP Nasional", scoreWeight: 0 },
        { label: "E", content: "Ditetapkan cukup melalui keputusan lisan kepala dusun tanpa peraturan tertulis", scoreWeight: 0 },
      ],
      explanation:
        "Pasal 2 ayat (2) dan (3) UU No. 1 Tahun 2023 mengatur bahwa hukum yang hidup dalam masyarakat berlaku di tempat hukum itu hidup sepanjang tidak diatur dalam UU ini, sesuai nilai Pancasila, UUD 1945, HAM, asas hukum umum, dan tata cara/kriterianya ditetapkan melalui PP serta diatur dalam Perda.",
      sourceNote: "UU No. 1 Tahun 2023 (KUHP Nasional), Pasal 2",
    },
    {
      orderNumber: 14,
      content:
        "Seorang remaja berusia 16 tahun diduga melakukan tindak pidana pencurian pertama kali dengan ancaman pidana penjara maksimal 5 tahun. Berdasarkan UU No. 11 Tahun 2012 tentang Sistem Peradilan Pidana Anak (SPPA), langkah penyelesaian yang WAJIB diupayakan pada tingkat penyidikan, penuntutan, dan pemeriksaan pengadilan adalah...",
      options: [
        { label: "A", content: "Penahanan langsung bersama narapidana dewasa untuk efek jera", scoreWeight: 0 },
        { label: "B", content: "Publikasi identitas lengkap anak pelaku ke media massa sebagai sanksi sosial", scoreWeight: 0 },
        { label: "C", content: "Diversi, yakni pengalihan penyelesaian perkara anak dari proses peradilan pidana ke proses di luar peradilan pidana melalui musyawarah keadilan restoratif", scoreWeight: 5 },
        { label: "D", content: "Pemecatan anak dari sekolah sebelum adanya putusan berkekuatan hukum tetap", scoreWeight: 0 },
        { label: "E", content: "Pengalihan perkara langsung ke peradilan tata usaha negara", scoreWeight: 0 },
      ],
      explanation:
        "Pasal 7 UU No. 11 Tahun 2012 tentang SPPA mewajibkan upaya Diversi pada tingkat penyidikan, penuntutan, dan pemeriksaan di pengadilan negeri apabila tindak pidana diancam pidana penjara di bawah 7 tahun dan bukan merupakan pengulangan tindak pidana.",
      sourceNote: "UU No. 11 Tahun 2012 tentang Sistem Peradilan Pidana Anak, Pasal 7",
    },
    {
      orderNumber: 15,
      content:
        "Dalam melaksanakan layanan Jaringan Dokumentasi dan Informasi Hukum Nasional (JDIHN) yang terhubung dengan kerja penyuluhan hukum di daerah, manfaat utama portal JDIHN bagi masyarakat dan Penyuluh Hukum adalah...",
      options: [
        { label: "A", content: "Menggantikan fungsi pengadilan negeri dalam menerbitkan salinan putusan eksekusi", scoreWeight: 0 },
        { label: "B", content: "Menyediakan akses satu pintu yang cepat, akurat, lengkap, dan terpercaya terhadap dokumen peraturan perundang-undangan pusat maupun daerah secara terbuka", scoreWeight: 5 },
        { label: "C", content: "Membatasi akses naskah peraturan daerah hanya bagi pejabat eselon II ke atas", scoreWeight: 0 },
        { label: "D", content: "Menjadi portal pendaftaran pengangkatan advokat dan notaris baru", scoreWeight: 0 },
        { label: "E", content: "Menghapus kewajiban instansi menyosialisasikan peraturan baru kepada publik", scoreWeight: 0 },
      ],
      explanation:
        "Berdasarkan Perpres No. 33 Tahun 2012 tentang JDIHN (dengan BPHN sebagai Pusat JDIHN), sistem ini menjamin ketersediaan dokumentasi dan informasi hukum yang lengkap, akurat, mudah, dan cepat diakses oleh seluruh masyarakat maupun aparatur.",
      sourceNote: "Perpres No. 33 Tahun 2012 tentang Jaringan Dokumentasi dan Informasi Hukum Nasional",
    },
  ],
};

async function main() {
  const skbSubtest = await prisma.subtest.findUnique({ where: { code: "SKB" } });
  if (!skbSubtest) {
    throw new Error('Subtest "SKB" tidak ditemukan di database.');
  }

  const formasi = await prisma.formasi.upsert({
    where: { slug: ITEM.formasi.slug },
    update: {
      name: ITEM.formasi.name,
      description: ITEM.formasi.description,
      iconKey: ITEM.formasi.iconKey,
    },
    create: {
      name: ITEM.formasi.name,
      slug: ITEM.formasi.slug,
      description: ITEM.formasi.description,
      iconKey: ITEM.formasi.iconKey,
    },
  });

  const topic = await prisma.topic.upsert({
    where: { slug: ITEM.topic.slug },
    update: {
      name: ITEM.topic.name,
      subtestId: skbSubtest.id,
    },
    create: {
      name: ITEM.topic.name,
      slug: ITEM.topic.slug,
      subtestId: skbSubtest.id,
    },
  });

  await prisma.studyMaterial.upsert({
    where: { slug: ITEM.material.slug },
    update: {
      topicId: topic.id,
      title: ITEM.material.title,
      summary: ITEM.material.summary,
      contentMarkdown: ITEM.material.contentMarkdown,
      estimatedReadMin: ITEM.material.estimatedReadMin,
      orderNumber: ITEM.material.orderNumber,
      isPublished: true,
    },
    create: {
      topicId: topic.id,
      title: ITEM.material.title,
      slug: ITEM.material.slug,
      summary: ITEM.material.summary,
      contentMarkdown: ITEM.material.contentMarkdown,
      estimatedReadMin: ITEM.material.estimatedReadMin,
      orderNumber: ITEM.material.orderNumber,
      isPublished: true,
    },
  });

  const pkg = await prisma.examPackage.upsert({
    where: { slug: ITEM.pkg.slug },
    update: {
      title: ITEM.pkg.title,
      description: ITEM.pkg.description,
      type: "SKB",
      formasiId: formasi.id,
      durationMinutes: ITEM.pkg.durationMinutes,
      passingGradeJson: JSON.stringify({ SKB: 50 }),
      isPublished: true,
    },
    create: {
      title: ITEM.pkg.title,
      slug: ITEM.pkg.slug,
      description: ITEM.pkg.description,
      type: "SKB",
      formasiId: formasi.id,
      durationMinutes: ITEM.pkg.durationMinutes,
      passingGradeJson: JSON.stringify({ SKB: 50 }),
      isPublished: true,
    },
  });

  const existingQuestionCount = await prisma.question.count({
    where: { packageId: pkg.id },
  });

  let createdQuestions = 0;
  if (existingQuestionCount === 0) {
    for (const q of ITEM.questions) {
      await prisma.question.create({
        data: {
          packageId: pkg.id,
          topicId: topic.id,
          orderNumber: q.orderNumber,
          content: q.content,
          explanation: q.explanation,
          sourceNote: q.sourceNote,
          options: {
            create: q.options.map((opt) => ({
              label: opt.label,
              content: opt.content,
              scoreWeight: opt.scoreWeight,
            })),
          },
        },
      });
      createdQuestions += 1;
    }
  }

  // Mark matching user SkbRequest ("Penyuluh Hukum") as DONE
  const openReqs = await prisma.skbRequest.findMany({
    where: { status: { not: "DONE" } },
  });
  let fulfilledRequests = 0;
  for (const req of openReqs) {
    if (req.title.toLowerCase().includes("penyuluh hukum")) {
      await prisma.skbRequest.update({
        where: { id: req.id },
        data: { status: "DONE" },
      });
      fulfilledRequests += 1;
    }
  }

  const [totalFormasi, totalSkbPackages, totalSkbQuestions, totalMaterials] = await Promise.all([
    prisma.formasi.count(),
    prisma.examPackage.count({ where: { type: "SKB", isPublished: true } }),
    prisma.question.count({ where: { package: { type: "SKB" } } }),
    prisma.studyMaterial.count({ where: { isPublished: true } }),
  ]);

  console.log(
    JSON.stringify(
      {
        status: "OK",
        formasi: formasi.slug,
        package: pkg.slug,
        createdQuestions,
        fulfilledRequests,
        dbTotals: { totalFormasi, totalSkbPackages, totalSkbQuestions, totalMaterials },
      },
      null,
      2
    )
  );
}

main()
  .catch((err) => {
    console.error("Seed SKB Penyuluh Hukum gagal:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
