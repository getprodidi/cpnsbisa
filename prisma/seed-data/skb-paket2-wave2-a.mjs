// Curated SKB CPNS 2026 Paket 2 - Wave 2A (5 Formasi, 50 Soal HOTS Studi Kasus, 5 Modul Pendalaman)
// Covers: Bidan, Dokter & Kesehatan Masyarakat, Analis Hukum, Pranata Humas, Arsiparis

export const SKB_WAVE2_A = [
  // =========================================================================
  // 1. SKB BIDAN - PAKET 2
  // =========================================================================
  {
    formasiSlug: "bidan",
    topicSlug: "skb-bidan",
    pkg: {
      slug: "skb-bidan-paket-2",
      title: "Latihan SKB Bidan (Paket 2: Kegawatdaruratan Obstetri-Neonatal, MTBS & Regulasi)",
      description:
        "10 soal HOTS studi kasus SKB Bidan 2026: tata laksana intoksikasi MgSO4, algoritma atonia uteri dan laserasi jalan lahir, distosia bahu, resusitasi neonatus, MTBS pneumonia-diare, KB pascapersalinan WHO, PPI, dan UU 17/2023 Kesehatan.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-bidan-pendalaman-kegawatdaruratan",
      title: "Pendalaman SKB Bidan: Kegawatdaruratan Obstetri-Neonatal, MTBS, KB & UU 17/2023",
      summary:
        "Panduan pendalaman kompetensi klinis bidan untuk menghadapi soal studi kasus SKB CPNS 2026 tentang kegawatdaruratan maternal-neonatal, bagan MTBS Kemenkes, dan kelayakan medis KB pascapersalinan. Dilengkapi tabel dosis MgSO4, protokol 4T perdarahan postpartum, pencegahan infeksi, serta regulasi STR-SIP terbaru dalam UU 17/2023.",
      estimatedReadMin: 8,
      orderNumber: 50,
      contentMarkdown: `Soal SKB CPNS formasi Bidan tingkat lanjut menuntut ketepatan pengambilan keputusan klinis pada situasi gawat darurat maternal-neonatal, penerapan bagan Manajemen Terpadu Balita Sakit (MTBS), konseling kontrasepsi berbasis bukti, serta penguasaan regulasi praktik kebidanan terbaru.

## 1. Kegawatdaruratan Obstetri: Preeklamsia Berat, HPP, dan Distosia Bahu
Penanganan stabilisasi pra-rujukan yang cepat menjadi penentu keselamatan ibu di Puskesmas PONED maupun Praktik Mandiri Bidan (PMB):
- **Preeklamsia Berat (PEB) dan Eklamsia:** Dosis awal (*loading dose*) **MgSO4 4 gram IV** (10 mL larutan 40% diencerkan akuades menjadi 20 mL, diberikan pelan 10-20 menit), dilanjutkan dosis pemeliharaan **6 gram MgSO4 dalam 500 mL RL** (28 tetes/menit atau 1 gram/jam) hingga 24 jam pascapersalinan atau kejang terakhir. Syarat mutlak pemberian: refleks patela (+), frekuensi napas >= 16 kali/menit, produksi urine >= 0,5 mL/kgBB/jam (minimal 30 mL/jam), dan tersedia antidotum **Kalsium Glukonas 10% 10 mL (1 gram) IV pelan**.
- **Perdarahan Postpartum (HPP) - Prinsip 4T:** Evaluasi segera *Tone* (atonia uteri: uterus lembek), *Tissue* (retensio/sisa plasenta), *Trauma* (laserasi serviks/vagina meski kontraksi uterus keras), dan *Thrombin* (gangguan pembekuan darah). Pada atonia uteri setelah masase 15 detik gagal, segera lakukan **Kompresi Bimanual Interna (KBI) 5 menit**, lanjutkan Kompresi Bimanual Eksterna (KBE), berikan uterotonika (ergometrin 0,2 mg IM bila tidak hipertensi atau misoprostol 600-1000 mcg rektal), infus RL + oksitosin 20 IU, dan siapkan tampon kondom kateter untuk rujukan.
- **Distosia Bahu:** Ditandai *turtle sign* (kepala bayi tertarik kembali ke perineum). Terapkan urutan **manuver McRoberts** (hiperfleksi paha ibu ke perut) ditambah **tekanan suprapubik** oleh asisten. Dorongan fundus (*Kristeller*) dilarang keras karena memperberat impaksi bahu dan berisiko ruptur uteri.

## 2. Resusitasi Neonatus dan Stabilisasi Bayi Baru Lahir
Mengacu pada pedoman Kemenkes dan IDAI, periode 60 detik pertama (*golden minute*) menentukan luaran neurologis neonatus:

| Tahap Evaluasi | Indikator Klinis | Tindakan Prioritas |
| :--- | :--- | :--- |
| **Langkah Awal (30 detik)** | Bayi tidak menangis / tonus lemah | Hangatkan, atur posisi setengah ekstensi, bersihkan jalan napas (mulut lalu hidung bila perlu), keringkan, rangsang taktil, reposisi |
| **VTP (30 detik)** | Apneu, megap-megap, atau DJJ < 100 kali/menit | Ventilasi Tekanan Positif (balon sungkup) 20-30 kali dalam 30 detik (40-60 kali/menit) dengan udara ruang (O2 21%) untuk bayi cukup bulan |
| **VTP + Kompresi Dada** | DJJ < 60 kali/menit setelah VTP efektif 30 detik | Kompresi dada dan VTP terkoordinasi dengan rasio **3:1** (90 kompresi dan 30 ventilasi per menit) sambil pertimbangkan peningkatan O2 dan rujukan |

## 3. Manajemen Terpadu Balita Sakit (MTBS) Kemenkes
Bidan di layanan primer wajib menguasai klasifikasi silang gejala balita usia 2 bulan sampai 5 tahun sesuai Buku Bagan MTBS Kemenkes 2022:
- **Pneumonia:** Batas napas cepat adalah >= 50 kali/menit (usia 2-<12 bulan) dan >= 40 kali/menit (usia 12 bulan-5 tahun). Napas cepat dan/atau **tarikan dinding dada ke dalam (TDDK)** tanpa tanda bahaya umum diklasifikasikan sebagai **Pneumonia** (diberi Amoksisilin oral sesuai berat badan selama 3-5 hari dan kunjungan ulang 2 hari). Bila disertai tanda bahaya umum, stridor saat tenang, atau saturasi O2 < 90%, klasifikasinya **Pneumonia Berat** (dosis pertama antibiotik + oksigen + rujuk segera).
- **Diare:** Dehidrasi berat (letargis, mata cekung, malas minum, cubitan kulit kembali >= 2 detik) ditangani dengan **Rencana Terapi C** (rehidrasi IV). Dehidrasi ringan/sedang (rewel, haus, cubitan kembali lambat) ditangani dengan **Rencana Terapi B** (Oralit **75 mL/kgBB dalam 3 jam**). Seluruh balita diare wajib diberi **Zinc selama 10 hari** (10 mg/hari untuk < 6 bulan; 20 mg/hari untuk >= 6 bulan).

## 4. KB Pascapersalinan (MKJP) dan Pencegahan Infeksi (PPI)
Pemilihan kontrasepsi pascapersalinan merujuk pada **Roda KLOP (Kriteria Kelayakan Medis Kontrasepsi) WHO/Kemenkes**:
- **AKDR (IUD) Pascaplasenta:** Aman dipasang dalam **10 menit hingga 48 jam** pascapersalinan (Kategori 1-2). Rentang waktu **> 48 jam sampai < 4 minggu** termasuk Kategori 3 (risiko perforasi dan ekspulsi tinggi), sehingga pemasangan harus ditunda sampai >= 4 minggu pascapersalinan.
- **Ibu Menyusui Eksklusif:** Kontrasepsi kombinasi estrogen-progestin dikontraindikasikan pada < 6 minggu pascapersalinan (Kategori 4) karena menekan laktasi dan meningkatkan risiko tromboemboli vena. Pilihan aman meliputi Metode Amenore Laktasi (MAL: ASI eksklusif, belum haid, bayi < 6 bulan), AKDR, implan, atau progestin tunggal.
- **PPI (Permenkes No. 27 Tahun 2017):** Terapkan 5 momen kebersihan tangan WHO, buang benda tajam ke *safety box* maksimal 3/4 penuh tanpa menutup ulang jarum (*no recapping*). Bila terjadi pajanan tertusuk jarum (*needle-stick injury*), segera cuci di bawah air mengalir dengan sabun **tanpa memencet atau mengisap luka**, tutup kasa steril, lalu lapor Tim PPI untuk evaluasi profilaksis pascapajanan.

## 5. Regulasi Praktik Kebidanan dalam UU No. 17 Tahun 2023
Pasca berlakunya **UU Nomor 17 Tahun 2023 tentang Kesehatan** (menggantikan UU Kebidanan lama) dan **PP Nomor 28 Tahun 2024**, terdapat perubahan mendasar administrasi profesi:
1. **STR Berlaku Seumur Hidup (Pasal 260):** Surat Tanda Registrasi diterbitkan oleh Konsil Kesehatan Indonesia dan tidak lagi memerlukan perpanjangan tiap 5 tahun.
2. **SIP Berlaku 5 Tahun (Pasal 264):** Perpanjangan Surat Izin Praktik memerlukan STR aktif, keterangan tempat praktik, dan pemenuhan kecukupan **Satuan Kredit Profesi (SKP)** dari pembelajaran terakreditasi Kementerian Kesehatan tanpa lagi mensyaratkan surat rekomendasi organisasi profesi.
3. **Kewenangan Gawat Darurat:** Dalam kondisi gawat darurat obstetri-neonatal untuk menyelamatkan nyawa pasien sebelum rujukan, bidan berwenang melakukan tindakan pertolongan pertama dan stabilisasi sesuai standar pelayanan dan kompetensi kegawatdaruratan.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Seorang ibu G2P1A0 usia kehamilan 35 minggu dengan diagnosis Preeklamsia Berat sedang menjalani terapi dosis pemeliharaan MgSO4 di ruang PONED Puskesmas. Pada evaluasi klinis, bidan menemukan frekuensi napas ibu turun menjadi 12 kali/menit, refleks patela menghilang (-), dan produksi urine hanya 20 mL dalam 2 jam terakhir. Tindakan segera yang paling tepat dilakukan bidan adalah...",
        options: [
          {
            label: "A",
            content: "Menurunkan kecepatan tetesan infus MgSO4 menjadi setengah dosis dan mengobservasi 1 jam lagi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Memberikan tambahan furosemid 40 mg IV untuk memicu diuresis sambil melanjutkan MgSO4",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Menghentikan pemberian MgSO4 segera, menjaga patensi jalan napas/oksigen, dan menyuntikkan antidotum Kalsium Glukonas 10% 10 mL IV perlahan",
            scoreWeight: 5,
          },
          {
            label: "D",
            content: "Memberikan injeksi diazepam 10 mg IV sebagai pengganti antikonvulsan sambil menunggu dokter spesialis",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Melakukan terminasi kehamilan segera dengan induksi oksitosin dosis tinggi sebelum menghentikan infus",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Frekuensi napas < 16 kali/menit, hilangnya refleks patela, dan oliguria (< 30 mL/jam) merupakan tanda klasik intoksikasi Magnesium Sulfat (MgSO4). Protokol kegawatdaruratan obstetri mewajibkan penghentian MgSO4 seketika, dukungan jalan napas/oksigen, dan pemberian antidotum Kalsium Glukonas 10% 10 mL (1 gram) IV perlahan dalam 3 menit.",
        sourceNote: "Pedoman Pelayanan Kesehatan Ibu Kemenkes & POGI (PNPK Preeklamsia)",
      },
      {
        orderNumber: 2,
        content:
          "Lima belas menit setelah plasenta lahir lengkap pada ibu P4A0 di Puskesmas, terjadi perdarahan pervaginam aktif diperkirakan lebih dari 600 mL. Pemeriksaan menunjukkan fundus uteri setinggi pusat dan teraba lembek, kandung kemih kosong, serta tidak ditemukan robekan pada perineum maupun serviks. Masase fundus uteri selama 15 detik tidak menghasilkan kontraksi. Tindakan prioritas sesuai algoritma penanganan atonia uteri adalah...",
        options: [
          {
            label: "A",
            content: "Segera melakukan Kompresi Bimanual Interna (KBI) selama 5 menit sambil mengevaluasi kontraksi uterus",
            scoreWeight: 5,
          },
          {
            label: "B",
            content: "Memasang kasa tampon vagina padat lalu mengobservasi jumlah perdarahan selama 2 jam",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Memberikan kompres dingin pada abdomen dan meminta ibu menyusui bayi tanpa intervensi manual",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Melakukan kuretase tajam langsung di ruang bersalin untuk memastikan kavum uteri bersih",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Menunggu respons infus cairan fisiologis 1.000 mL habis terlebih dahulu sebelum melakukan tindakan mekanik",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pada perdarahan pascapersalinan akibat atonia uteri (uterus lembek setelah plasenta lahir lengkap) yang gagal merespons masase fundus 15 detik, langkah klinis pertama dalam algoritma APN/PPGDON adalah Kompresi Bimanual Interna (KBI) hingga 5 menit. Bila uterus tetap tidak berkontraksi, dilanjutkan KBE oleh asisten, pemberian uterotonika tambahan (ergometrin/misoprostol), infus RL + oksitosin 20 IU, dan persiapan rujukan.",
        sourceNote: "Buku Acuan Asuhan Persalinan Normal (APN) & Pedoman PPGDON Kemenkes RI",
      },
      {
        orderNumber: 3,
        content:
          "Saat menolong persalinan Kala II pada ibu dengan riwayat diabetes melitus gestasional dan taksiran berat janin 4.100 gram, kepala bayi telah lahir namun tampak tertarik kembali erat ke perineum (turtle sign) dan bahu anterior tidak berhasil lahir dengan tarikan lembut ke bawah. Kombinasi tindakan awal yang paling tepat beserta larangan klinisnya adalah...",
        options: [
          {
            label: "A",
            content: "Melakukan tarikan kuat pada kepala bayi ke arah bawah disertai dorongan kuat pada fundus uteri",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Mendorong kepala bayi kembali masuk ke jalan lahir (manuver Zavanelli) sebagai langkah pertama di PMB",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Meminta ibu mengedan sekuat tenaga dalam posisi terlentang lurus sambil melakukan dorongan Kristeller",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Memasang vakum ekstraktor pada bahu janin dan menyuntikkan oksitosin bolus intravena",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Menerapkan manuver McRoberts (hiperfleksi paha ke abdomen) disertai tekanan suprapubik oleh asisten, serta melarang dorongan fundus",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Turtle sign merupakan tanda khas distosia bahu. Penanganan awal sesuai protokol HELPERR adalah manuver McRoberts untuk meratakan sudut sakrum dan memperluas diameter pintu panggul dikombinasikan dengan tekanan suprapubik untuk mengadduksi bahu anterior; dorongan fundus (Kristeller) dilarang keras karena memperparah impaksi bahu dan berisiko ruptur uteri serta cedera pleksus brakialis.",
        sourceNote: "Buku Saku Pelayanan Kesehatan Ibu di Fasilitas Kesehatan Dasar dan Rujukan Kemenkes RI",
      },
      {
        orderNumber: 4,
        content:
          "Bayi cukup bulan lahir spontan dengan air ketuban jernih, namun tidak menangis dan tonus otot lemah. Bidan segera melakukan langkah awal resusitasi selama 30 detik (jaga hangat, atur posisi, bersihkan jalan napas, keringkan, rangsang taktil, dan reposisi). Evaluasi pasca langkah awal menunjukkan bayi masih bernapas megap-megap dengan denyut jantung 80 kali/menit. Tindakan selanjutnya yang paling tepat adalah...",
        options: [
          {
            label: "A",
            content: "Mengulangi rangsangan taktil di punggung dan telapak kaki selama 60 detik tambahan",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Segera melakukan Ventilasi Tekanan Positif (VTP) dengan udara ruang (O2 21%) sebanyak 20-30 kali dalam 30 detik",
            scoreWeight: 5,
          },
          {
            label: "C",
            content: "Langsung memulai kompresi dada dengan rasio 3:1 bersama oksigen 100% sebelum mencoba ventilasi",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Memberikan injeksi epinefrin intravena melalui vena umbilikalis terlebih dahulu",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Melakukan Inisiasi Menyusu Dini (IMD) di dada ibu agar pernapasan terangsang secara alami",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Sesuai alur resusitasi neonatus IDAI dan Kemenkes, apabila setelah 30 detik langkah awal bayi masih apneu, megap-megap, atau frekuensi jantung < 100 kali/menit, tindakan krusial adalah segera memulai Ventilasi Tekanan Positif (VTP) 20-30 kali dalam 30 detik (kecepatan 40-60 kali/menit) menggunakan udara ruang (21%) untuk bayi cukup bulan. Kompresi dada baru dimulai jika DJJ tetap < 60 kali/menit setelah 30 detik VTP yang efektif.",
        sourceNote: "Pedoman Resusitasi Neonatus IDAI & Kementerian Kesehatan RI",
      },
      {
        orderNumber: 5,
        content:
          "Seorang ibu P1A0 baru saja melahirkan bayi seberat 4.000 gram secara spontan di Puskesmas. Plasenta lahir lengkap 10 menit kemudian, kontraksi uterus teraba keras dan bulat setinggi 2 jari di bawah pusat, namun masih tampak perdarahan berwarna merah segar mengalir terus-menerus dari introitus vagina. Analisis penyebab utama berdasarkan konsep 4T dan tindakan awal bidan yang paling tepat adalah...",
        options: [
          {
            label: "A",
            content: "Atonia uteri (Tone); segera lakukan Kompresi Bimanual Interna ulang",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Retensio plasenta (Tissue); berikan injeksi oksitosin kedua 10 IU IM",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Koagulopati bawaan (Thrombin); tunda semua pemeriksaan fisik dan observasi tanda vital",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Trauma atau laserasi jalan lahir; segera lakukan eksplorasi jalan lahir (vagina, perineum, dan serviks) dengan pencahayaan baik untuk hemostasis dan penjahitan",
            scoreWeight: 5,
          },
          {
            label: "E",
            content: "Inversio uteri akut; berikan ergometrin 0,2 mg IM agar kontraksi makin kuat",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Perdarahan merah segar yang mengalir terus-menerus padahal plasenta sudah lahir lengkap dan kontraksi uterus keras-bulat mengarah kuat pada penyebab Trauma (laserasi serviks, dinding vagina, atau perineum), apalagi dengan faktor risiko makrosomia (4.000 gram). Langkah tepat adalah inspeksi dan eksplorasi menyeluruh jalan lahir untuk menemukan titik perdarahan dan segera melakukan penjahitan atau rujukan bila robekan luas.",
        sourceNote: "Pedoman Pelayanan Kegawatdaruratan Maternal Neonatal (PONED) Kemenkes RI",
      },
      {
        orderNumber: 6,
        content:
          "Seorang balita usia 14 bulan dibawa ke Puskesmas dengan keluhan batuk sejak 4 hari disertai demam 38,2 derajat Celsius. Hasil pemeriksaan: anak sadar aktif, mau minum, tidak kejang, frekuensi napas 48 kali/menit, tidak ada stridor saat tenang, saturasi oksigen 97%, namun terlihat tarikan dinding dada bagian bawah ke dalam (TDDK) saat inspirasi. Berdasarkan Buku Bagan MTBS Kemenkes, klasifikasi dan tata laksana yang paling tepat adalah...",
        options: [
          {
            label: "A",
            content: "Klasifikasi Pneumonia; berikan Amoksisilin oral sesuai dosis berat badan selama 5 hari, edukasi perawatan rumah serta tanda bahaya, dan jadwalkan kunjungan ulang 2 hari",
            scoreWeight: 5,
          },
          {
            label: "B",
            content: "Klasifikasi Batuk Bukan Pneumonia; cukup berikan pelega tenggorokan aman tanpa antibiotik dan kunjungan ulang 5 hari",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Klasifikasi Pneumonia Berat; segera pasang oksigen 5 L/menit dan rujuk darurat ke ICU rumah sakit",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Klasifikasi Asma Akut Berat; berikan antibiotik injeksi gentamisin lalu pulangkan pasien tanpa kontrol",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Klasifikasi Infeksi Bakteri Berat; berikan antitusif penekan batuk dosis tinggi dan tunda pemberian makan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Sesuai pembaruan Buku Bagan MTBS Kemenkes (2022), pada anak usia 12 bulan sampai 5 tahun batas napas cepat adalah >= 40 kali/menit; adanya napas cepat dan/atau tarikan dinding dada ke dalam (TDDK) tanpa tanda bahaya umum serta saturasi oksigen >= 90% diklasifikasikan sebagai Pneumonia (bukan Pneumonia Berat). Tata laksana bakunya adalah pemberian Amoksisilin oral 2 kali sehari (5 hari bila ada TDDK), edukasi tanda bahaya, dan kontrol ulang 2 hari.",
        sourceNote: "Buku Bagan Manajemen Terpadu Balita Sakit (MTBS) Kemenkes RI 2022",
      },
      {
        orderNumber: 7,
        content:
          "Balita usia 18 bulan dengan berat badan 10 kg datang ke poli KIA karena diare cair 7 kali sehari sejak 2 hari tanpa lendir maupun darah. Pemeriksaan menunjukkan anak gelisah dan rewel, mata tampak cekung, minum dengan sangat lahap, dan cubitan kulit perut kembali lambat (sekitar 1 detik). Rencana terapi rehidrasi dan suplementasi Zinc yang paling tepat sesuai pedoman MTBS adalah...",
        options: [
          {
            label: "A",
            content: "Rencana Terapi A di rumah dengan cairan rumah tangga saja dan tablet Zinc 10 mg selama 3 hari",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Rencana Terapi C dengan infus Ringer Laktat 100 mL/kgBB cepat dan hentikan pemberian ASI sementara",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Rencana Terapi B berupa pemberian Oralit 750 mL (75 mL/kgBB) dalam 3 jam di fasilitas kesehatan, lanjutkan ASI/makan, dan tablet Zinc 20 mg sekali sehari selama 10 hari berturut-turut",
            scoreWeight: 5,
          },
          {
            label: "D",
            content: "Pemberian antibiotik kotrimoksazol empiris, obat antidiare loperamid, serta Zinc 20 mg selama 2 hari hingga diare berhenti",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Rencana Terapi B dengan Oralit 300 mL dalam 6 jam dan Zinc 10 mg diberikan hanya saat anak masih mencret",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Anak memiliki lebih dari dua tanda Dehidrasi Ringan/Sedang (gelisah/rewel, mata cekung, minum lahap/haus, cubitan kulit kembali lambat), sehingga diklasifikasikan untuk Rencana Terapi B: Oralit 75 mL/kgBB (75 x 10 = 750 mL) dalam 3 jam di faskes. Suplementasi Zinc untuk anak usia >= 6 bulan adalah 20 mg (1 tablet) sekali sehari wajib dihabiskan selama 10 hari berturut-turut untuk regenerasi mukosa usus dan mencegah kekambuhan.",
        sourceNote: "Buku Bagan MTBS Kemenkes RI & Pedoman Lintas Diare",
      },
      {
        orderNumber: 8,
        content:
          "Seorang ibu nifas hari ke-5 pascapersalinan spontan normal datang ke Puskesmas bersama bayinya. Ibu menyusui secara eksklusif dan meminta agar bidan langsung memasangkan AKDR (IUD) Copper T hari ini karena khawatir tidak sempat kembali pada minggu berikutnya. Mengacu pada Roda KLOP (Kriteria Kelayakan Medis Kontrasepsi) WHO dan Kemenkes, keputusan klinis bidan yang paling tepat adalah...",
        options: [
          {
            label: "A",
            content: "Langsung memasang AKDR Copper T hari ini karena masih dalam masa nifas minggu pertama",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Memberikan pil KB kombinasi estrogen-progestin dosis rendah agar segera terlindungi sejak hari ke-5",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Menyuntikkan KB kombinasi bulanan (suntik 1 bulan) karena lebih praktis dibandingkan AKDR",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Menolak seluruh metode kontrasepsi dan meminta ibu baru datang kembali setelah anak berusia 1 tahun",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Menunda pemasangan AKDR hingga minimal 4 minggu pascapersalinan karena rentang > 48 jam hingga < 4 minggu termasuk Kategori 3 (risiko perforasi dan ekspulsi tinggi), serta memberikan konseling MAL atau metode progestin/kondom sementara",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Menurut Roda KLOP WHO/Kemenkes, pemasangan AKDR pascapersalinan aman dilakukan dalam 48 jam pertama (pascaplasenta) atau setelah >= 4 minggu pascapersalinan. Pemasangan pada rentang > 48 jam sampai < 4 minggu masuk Kategori 3 karena involusi uterus masih aktif sehingga risiko perforasi dan ekspulsi meningkat, sedangkan pil/suntik kombinasi termasuk Kategori 4 pada ibu menyusui < 6 minggu.",
        sourceNote: "Roda KLOP (Kriteria Kelayakan Medis Penggunaan Kontrasepsi) WHO & Kemenkes RI",
      },
      {
        orderNumber: 9,
        content:
          "Saat melakukan penjahitan luka perineum derajat II pada ibu bersalin dengan hasil skrining HBsAg reaktif, jari telunjuk kiri bidan secara tidak sengaja tertusuk jarum jahit bekas pakai hingga menembus sarung tangan dan mengeluarkan sedikit darah. Langkah pertama tata laksana pajanan yang paling benar sesuai pedoman Pencegahan dan Pengendalian Infeksi (PPI) adalah...",
        options: [
          {
            label: "A",
            content: "Memencet kuat-kuat luka tusukan agar seluruh darah yang terkontaminasi keluar lalu mengoleskan alkohol 96%",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Segera melepas sarung tangan, mencuci area tusukan di bawah air mengalir dengan sabun/antiseptik tanpa memencet atau mengisap luka, menutup dengan kasa steril, lalu melapor ke Tim PPI untuk evaluasi profilaksis pascapajanan",
            scoreWeight: 5,
          },
          {
            label: "C",
            content: "Melanjutkan penjahitan sampai selesai terlebih dahulu dengan sarung tangan ganda agar tindakan tidak terputus",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Merendam jari dalam larutan klorin 0,5% selama 10 menit untuk membunuh virus Hepatitis B secara langsung",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Mengisap luka tusukan dan menunggu hasil tes darah 3 bulan kemudian tanpa perlu melapor ke Tim PPI",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Sesuai Permenkes Nomor 27 Tahun 2017 tentang Pedoman PPI, penanganan segera luka tusuk jarum (needle-stick injury) adalah mencuci di bawah air mengalir dengan sabun tanpa memencet atau mengisap luka (memencet justru dapat memperluas trauma jaringan dan absorpsi patogen), tidak menggunakan bahan kaustik seperti klorin pada kulit, menutup luka, serta segera melapor untuk penilaian status imunisasi Hepatitis B dan pemberian HBIG/vaksinasi profilaksis.",
        sourceNote: "Permenkes Nomor 27 Tahun 2017 tentang Pedoman Pencegahan dan Pengendalian Infeksi di Fasyankes",
      },
      {
        orderNumber: 10,
        content:
          "Seorang bidan lulusan pendidikan profesi yang bertugas di Puskesmas berencana mengurus perpanjangan Surat Izin Praktik (SIP) pada tahun 2026 dan menanyakan ketentuan administrasi terbaru pasca berlakunya UU Nomor 17 Tahun 2023 tentang Kesehatan serta PP Nomor 28 Tahun 2024. Pernyataan hukum yang paling akurat adalah...",
        options: [
          {
            label: "A",
            content: "STR dan SIP sama-sama wajib diperpanjang setiap 5 tahun dengan surat rekomendasi wajib dari pengurus cabang organisasi profesi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "SIP kini berlaku seumur hidup sejak lulus uji kompetensi sehingga bidan tidak perlu lagi mengumpulkan SKP",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Bidan tidak memerlukan SIP selama bertugas di Puskesmas pemerintah dan cukup menunjukkan ijazah profesi",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "STR berlaku seumur hidup, sedangkan perpanjangan SIP setiap 5 tahun mensyaratkan STR aktif, tempat praktik, dan pemenuhan kecukupan SKP tanpa lagi membutuhkan surat rekomendasi organisasi profesi",
            scoreWeight: 5,
          },
          {
            label: "E",
            content: "Perpanjangan SIP hanya dapat diterbitkan oleh pengurus pusat organisasi profesi dengan masa berlaku 2 tahun",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan Pasal 260 dan Pasal 264 UU Nomor 17 Tahun 2023 tentang Kesehatan jo. PP Nomor 28 Tahun 2024, STR tenaga medis dan tenaga kesehatan berlaku seumur hidup. Sementara itu, SIP berlaku selama 5 tahun dan perpanjangannya dilakukan oleh Pemerintah Daerah/Menteri berdasarkan STR, tempat praktik, serta pemenuhan kecukupan SKP tanpa lagi mensyaratkan rekomendasi organisasi profesi.",
        sourceNote: "UU Nomor 17 Tahun 2023 tentang Kesehatan & PP Nomor 28 Tahun 2024",
      },
    ],
  },

  // =========================================================================
  // 2. SKB DOKTER & KESEHATAN MASYARAKAT - PAKET 2
  // =========================================================================
  {
    formasiSlug: "dokter-kesmas",
    topicSlug: "skb-dokter-kesmas",
    pkg: {
      slug: "skb-dokter-kesmas-paket-2",
      title: "Latihan SKB Dokter & Kesehatan Masyarakat (Paket 2: Surveilans KLB, ILP & JKN)",
      description:
        "10 soal HOTS studi kasus SKB Dokter & Kesmas 2026: hitung Attack Rate-CFR-Odds Ratio KLB, sinyal SKDR, 5 klaster ILP Puskesmas, PRECEDE-PROCEED & Ottawa Charter, SBMKL air minum Permenkes 2/2023, limbah B3 medis, dan KBK-JKN.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-dokter-kesmas-pendalaman-surveilans-ilp",
      title: "Pendalaman SKB Dokter & Kesmas: Surveilans KLB, ILP Kemenkes, Promkes & JKN",
      summary:
        "Materi pendalaman strategis SKB CPNS 2026 rumpun Dokter dan Kesehatan Masyarakat mencakup kalkulasi penyelidikan KLB, mekanisme SKDR, serta transformasi Integrasi Layanan Primer (ILP). Dilengkapi kerangka promosi kesehatan, baku mutu kesehatan lingkungan terbaru, pengelolaan limbah B3 medis, dan tata kelola pembiayaan JKN.",
      estimatedReadMin: 8,
      orderNumber: 51,
      contentMarkdown: `Transformasi sistem kesehatan nasional dalam UU Nomor 17 Tahun 2023 mendorong pengujian SKB Dokter dan Kesehatan Masyarakat ke arah analisis data epidemiologi lapangan, penerapan Integrasi Layanan Primer (ILP), intervensi perilaku berbasis teori, kesehatan lingkungan, dan pengendalian mutu pembiayaan JKN.

## 1. Surveilans Epidemiologi, SKDR, dan Kalkulasi Penyelidikan KLB
Sistem Kewaspadaan Dini dan Respons (**SKDR**) Kemenkes memantau mingguan 24 penyakit/sindrom potensial KLB. Setiap munculnya sinyal kewaspadaan (*alert*) di SKDR wajib diverifikasi lapangan dalam waktu **< 24 jam**. Berdasarkan **Permenkes No. 1501 Tahun 2010**, suatu daerah ditetapkan KLB antara lain jika muncul penyakit menular tertentu yang sebelumnya nihil, peningkatan kasus >= 2 kali dibanding periode sebelumnya, atau kenaikan **CFR >= 50%** dibanding periode sebelumnya.

| Ukuran Epidemiologi | Rumus Utama | Fungsi dalam Investigasi KLB |
| :--- | :--- | :--- |
| **Attack Rate (AR)** | (Jumlah kasus baru / Populasi berisiko) x 100% | Mengukur kecepatan dan luas serangan wabah pada kelompok terpapar |
| **Case Fatality Rate (CFR)** | (Jumlah kematian akibat penyakit / Total kasus penyakit) x 100% | Mengukur tingkat keparahan/virulensi penyakit dan mutu tata laksana |
| **Odds Ratio (OR)** | (a x d) / (b x c) pada tabel 2x2 Kasus-Kontrol | Mengidentifikasi sumber pangan/paparan penyebab KLB secara retrospektif |
| **Relative Risk (RR)** | Insidensi terpapar / Insidensi tidak terpapar | Mengukur besar risiko paparan pada desain studi kohort |

## 2. Integrasi Layanan Primer (ILP) Kemenkes
Berdasarkan **KMK No. HK.01.07/MENKES/2015/2023**, pelayanan Puskesmas ditata berbasis siklus hidup dari pendekatan program terfragmentasi menjadi **5 Klaster Terintegrasi**:
1. **Klaster 1 (Manajemen):** ketatausahaan, manajemen sumber daya, manajemen mutu, dan manajemen jaringan Puskesmas.
2. **Klaster 2 (Ibu dan Anak):** layanan kesehatan ibu hamil, bersalin, nifas, bayi, balita, anak prasekolah, hingga remaja.
3. **Klaster 3 (Usia Dewasa dan Lanjut Usia):** skrining penyakit tidak menular (PTM), kesehatan kerja, reproduksi dewasa, dan geriatri.
4. **Klaster 4 (Penanggulangan Penyakit Menular):** surveilans, pencegahan, pengendalian vektor, dan respons cepat KLB.
5. **Lintas Klaster:** layanan kegawatdaruratan, rawat inap, kefarmasian, dan laboratorium kesehatan masyarakat yang melayani seluruh klaster.

Di tingkat desa/kelurahan, ILP memperkuat **Puskesmas Pembantu (Pustu)** dengan minimal 1 perawat, 1 bidan, dan 2 kader, terhubung dengan Posyandu siklus hidup dan Pemantauan Wilayah Setempat (PWS) digital.

## 3. Promosi Kesehatan: Ottawa Charter dan Model PRECEDE-PROCEED
- **Ottawa Charter (1986)** merumuskan 5 area aksi promosi kesehatan: (1) *Build Healthy Public Policy* (kebijakan publik berwawasan kesehatan, misalnya Perda KTR), (2) *Create Supportive Environments*, (3) *Strengthen Community Action*, (4) *Develop Personal Skills*, dan (5) *Reorient Health Services*.
- **Model PRECEDE-PROCEED (Lawrence Green)** mengurai determinan perilaku kesehatan menjadi tiga kelompok faktor: **Predisposing** (pengetahuan, sikap, kepercayaan, nilai), **Enabling** (ketersediaan fasilitas, akses layanan, biaya, keterampilan teknis), dan **Reinforcing** (dukungan keluarga, tokoh masyarakat/agama, teman sebaya, serta teladan petugas kesehatan).

## 4. Kesehatan Lingkungan dan Pengelolaan Limbah B3 Medis
- **SBMKL Air Minum (Permenkes No. 2 Tahun 2023):** Menetapkan *E. coli* dan Total Coliform wajib **0 CFU/100 mL**, pH **6,5-8,5**, kekeruhan maksimal **< 3 NTU** (lebih ketat dari aturan lama 5 NTU), serta sisa klor bebas pada sistem perpipaan di titik terjauh sebesar **0,2-0,5 mg/L**.
- **5 Pilar STBM (Permenkes No. 3 Tahun 2014):** Stop BABS (ODF), Cuci Tangan Pakai Sabun (CTPS), Pengelolaan Air Minum dan Makanan Rumah Tangga (PAMM-RT), Pengamanan Sampah RT, serta Pengamanan Limbah Cair RT.
- **Limbah Medis B3 (PermenLHK No. P.56/2015):** Pemilahan kantong wajib mengikuti kode warna: **kuning** (infeksius/patologis), **ungu** (sitotoksik), **cokelat** (farmasi/kimia), **merah** (radioaktif), dan **hitam** (domestik non-medis). Batas penyimpanan sementara di TPS B3 pada suhu ruang adalah **maksimal 2 hari (48 jam)**; pada suhu 3-8 derajat Celsius maksimal 7 hari; dan pada suhu <= 0 derajat Celsius maksimal 90 hari.

## 5. Sistem JKN dan Pembiayaan Kesehatan (UU No. 17 Tahun 2023)
Pembiayaan Faskes Tingkat Pertama (FKTP) menggunakan sistem **Kapitasi Berbasis Kinerja (KBK)** yang dinilai dari tiga indikator: **Angka Kontak**, **Rasio Rujukan Non-Spesialistik (RRNS)** untuk 144 diagnosis kompetensi tuntas FKTP, dan **Rasio Peserta Prolanis Terkendali (RPPT)**. FKRTL dibayar menggunakan paket **INA-CBGs**. Dalam kondisi gawat darurat, seluruh faskes termasuk yang belum bekerja sama dengan BPJS Kesehatan wajib memberikan pertolongan penyelamatan nyawa tanpa meminta uang muka dan tetap dijamin JKN hingga pasien stabil untuk dirujuk.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Pada sebuah acara syukuran desa yang dihadiri 200 tamu undangan, sebanyak 50 orang mengalami gejala keracunan pangan akut (muntah hebat dan diare cair) dalam 12 jam setelah menyantap hidangan. Dari 50 kasus tersebut, 2 orang meninggal dunia akibat dehidrasi berat di rumah sakit. Berdasarkan data investigasi KLB tersebut, nilai Attack Rate (AR) dan Case Fatality Rate (CFR) berturut-turut adalah...",
        options: [
          { label: "A", content: "AR = 20% dan CFR = 1%", scoreWeight: 0 },
          { label: "B", content: "AR = 25% dan CFR = 4%", scoreWeight: 5 },
          { label: "C", content: "AR = 25% dan CFR = 1%", scoreWeight: 0 },
          { label: "D", content: "AR = 4% dan CFR = 25%", scoreWeight: 0 },
          { label: "E", content: "AR = 50% dan CFR = 2%", scoreWeight: 0 },
        ],
        explanation:
          "Attack Rate (AR) dihitung dari jumlah kasus dibagi populasi berisiko: (50 / 200) x 100% = 25%. Sementara itu, Case Fatality Rate (CFR) dihitung dari jumlah kematian akibat penyakit dibagi total kasus penyakit tersebut: (2 / 50) x 100% = 4%.",
        sourceNote: "Pedoman Penyelidikan dan Penanggulangan KLB Penyakit Menular & Keracunan Pangan Kemenkes RI",
      },
      {
        orderNumber: 2,
        content:
          "Tim Gerak Cepat (TGC) Dinas Kesehatan menyelidiki KLB gastroenteritis di asrama sekolah menggunakan desain studi kasus-kontrol untuk menguji dugaan sumber penularan dari menu es buah. Data tabel 2x2 menunjukkan: 30 kasus mengonsumsi es buah dan 10 kasus tidak mengonsumsi; sedangkan pada kelompok kontrol terdapat 15 orang mengonsumsi es buah dan 45 orang tidak mengonsumsi. Nilai Odds Ratio (OR) dan kesimpulan epidemiologisnya adalah...",
        options: [
          {
            label: "A",
            content: "OR = 0,11; konsumsi es buah bersifat protektif kuat terhadap kejadian gastroenteritis",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "OR = 2,00; tidak ada hubungan bermakna antara konsumsi es buah dan kejadian KLB",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "OR = 4,50; es buah hanya menyebabkan gejala ringan pada kelompok kontrol",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "OR = 9,00; individu yang mengonsumsi es buah memiliki odds 9 kali lebih besar mengalami gastroenteritis dibanding yang tidak mengonsumsi",
            scoreWeight: 5,
          },
          {
            label: "E",
            content: "OR = 13,50; seluruh kasus pasti disebabkan oleh kontaminasi air minum utama asrama",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pada studi kasus-kontrol, Odds Ratio (OR) dihitung dengan rumus (a x d) / (b x c) = (30 x 45) / (15 x 10) = 1.350 / 150 = 9,00. Nilai OR > 1 yang tinggi menunjukkan hubungan asosiasi positif kuat bahwa konsumsi es buah merupakan faktor risiko utama sumber KLB.",
        sourceNote: "Prinsip Epidemiologi Lapangan (FETP) & Pedoman Investigasi KLB Kemenkes RI",
      },
      {
        orderNumber: 3,
        content:
          "Pada minggu epidemiologi ke-18, dashboard SKDR Dinas Kesehatan Kabupaten memunculkan dua sinyal kewaspadaan (alert): munculnya 2 kasus suspek Campak di kecamatan yang selama 2 tahun terakhir nihil kasus, serta lonjakan CFR Demam Berdarah dari 1,0% bulan lalu menjadi 1,8% bulan ini (meningkat 80%). Langkah respons surveilans yang paling tepat sesuai regulasi adalah...",
        options: [
          {
            label: "A",
            content: "Melakukan verifikasi sinyal ke lapangan dalam waktu kurang dari 24 jam karena munculnya penyakit potensial KLB yang sebelumnya tidak ada dan kenaikan CFR >= 50% memenuhi kriteria KLB Permenkes 1501/2010",
            scoreWeight: 5,
          },
          {
            label: "B",
            content: "Menunggu laporan minggu epidemiologi ke-19 hingga jumlah kasus Campak mencapai minimal 20 orang agar efisien",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Mengabaikan sinyal kenaikan CFR Demam Berdarah karena angka kematiannya masih berada di bawah 5%",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Langsung mengumumkan status kedaruratan kesehatan masyarakat nasional tanpa perlu verifikasi klinis maupun laboratorium",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Menyerahkan sepenuhnya penanganan sinyal SKDR kepada kader Posyandu tanpa melibatkan Tim Gerak Cepat Puskesmas",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Sesuai pedoman SKDR Kemenkes, setiap sinyal alert wajib diverifikasi dalam < 24 jam. Selain itu, Pasal 6 Permenkes Nomor 1501 Tahun 2010 menetapkan timbulnya penyakit menular tertentu yang sebelumnya tidak ada dan peningkatan angka kematian (CFR) sebesar >= 50% dibanding periode sebelumnya sebagai kriteria penetapan KLB.",
        sourceNote: "Permenkes Nomor 1501/MENKES/PER/X/2010 & Pedoman SKDR Kemenkes RI",
      },
      {
        orderNumber: 4,
        content:
          "Sebuah Puskesmas menerapkan penataan pelayanan berbasis siklus hidup sesuai Integrasi Layanan Primer (ILP) Kemenkes. Seorang pasien pria berusia 58 tahun berkunjung untuk menjalani skrining hipertensi serta diabetes melitus rutin, lalu dirujuk internal untuk pemeriksaan profil lipid dan gula darah puasa di laboratorium Puskesmas. Penempatan kedua layanan tersebut dalam struktur klaster ILP adalah...",
        options: [
          {
            label: "A",
            content: "Klaster 1 (Manajemen) untuk skrining PTM dan Klaster 2 untuk pemeriksaan laboratorium",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Klaster 2 (Ibu dan Anak) untuk skrining PTM dan Klaster 4 untuk pemeriksaan laboratorium",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Klaster 4 (Penanggulangan Penyakit Menular) untuk keduanya karena skrining bersifat massal",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Klaster 3 untuk pemeriksaan laboratorium dan Klaster 1 untuk pelayanan skrining dokter",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Klaster 3 (Pelayanan Kesehatan Usia Dewasa dan Lanjut Usia) untuk skrining PTM serta Lintas Klaster untuk pelayanan laboratorium",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Berdasarkan KMK Nomor HK.01.07/MENKES/2015/2023 tentang Petunjuk Teknis ILP, layanan skrining dan tata laksana PTM bagi penduduk usia dewasa serta lansia berada pada Klaster 3, sementara layanan penunjang seperti laboratorium, kefarmasian, kegawatdaruratan, dan rawat inap berada pada unit Lintas Klaster.",
        sourceNote: "KMK Nomor HK.01.07/MENKES/2015/2023 tentang Petunjuk Teknis Integrasi Pelayanan Kesehatan Primer",
      },
      {
        orderNumber: 5,
        content:
          "Survei cepat di wilayah kerja Puskesmas menunjukkan 85% ibu balita telah berpengetahuan baik mengenai manfaat imunisasi dasar lengkap, jarak ke Posyandu dekat, dan stok vaksin selalu tersedia gratis. Namun, cakupan imunisasi dasar lengkap hanya mencapai 55% karena mayoritas suami melarang istrinya membawa anak imunisasi akibat takut demam pascaimunisasi dan belum adanya dukungan terbuka dari tokoh agama setempat. Menurut teori PRECEDE-PROCEED Lawrence Green, akar hambatan utama dan intervensi prioritasnya adalah...",
        options: [
          {
            label: "A",
            content: "Faktor Predisposisi (Predisposing); intervensi utama berupa penambahan poster edukasi bagi ibu balita saja",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Faktor Pemungkin (Enabling); intervensi utama berupa pembangunan gedung Posyandu baru di setiap RT",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Faktor Penguat (Reinforcing); intervensi prioritas berupa advokasi dan pelibatan tokoh agama, kader, serta edukasi kelas ayah/keluarga",
            scoreWeight: 5,
          },
          {
            label: "D",
            content: "Faktor Genetik dan Lingkungan; intervensi prioritas berupa penggantian merek vaksin secara menyeluruh",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Faktor Pemungkin (Enabling); intervensi prioritas berupa penerapan denda pidana bagi ibu yang tidak hadir",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Dalam model PRECEDE-PROCEED Lawrence Green, pengetahuan dan sikap ibu termasuk faktor Predisposing (sudah baik), sedangkan ketersediaan vaksin dan akses Posyandu termasuk faktor Enabling (sudah terpenuhi). Sikap suami dan dukungan tokoh masyarakat/agama merupakan faktor Penguat (Reinforcing Factors) sehingga strategi intervensi harus menyasar pengambil keputusan keluarga dan tokoh panutan lokal.",
        sourceNote: "Teori Perilaku Kesehatan PRECEDE-PROCEED (Lawrence Green) & Pedoman Promosi Kesehatan Kemenkes",
      },
      {
        orderNumber: 6,
        content:
          "Untuk menekan prevalensi perokok pemula dan paparan asap rokok pasif, Pemerintah Kabupaten menerbitkan Peraturan Daerah tentang Kawasan Tanpa Rokok (KTR) di sekolah, fasyankes, dan angkutan umum disertai sanksi administratif yang tegas bagi pelanggar. Dalam lima area aksi Piagam Ottawa (Ottawa Charter 1986), langkah penerbitan regulasi KTR tersebut paling tepat merepresentasikan pilar...",
        options: [
          { label: "A", content: "Develop Personal Skills (Mengembangkan Keterampilan Individu)", scoreWeight: 0 },
          { label: "B", content: "Reorient Health Services (Reorientasi Layanan Kesehatan)", scoreWeight: 0 },
          { label: "C", content: "Strengthen Community Action (Memperkuat Gerakan Masyarakat)", scoreWeight: 0 },
          { label: "D", content: "Build Healthy Public Policy (Membangun Kebijakan Publik Berwawasan Kesehatan)", scoreWeight: 5 },
          { label: "E", content: "Tertiary Clinical Rehabilitation (Rehabilitasi Klinis Tersier)", scoreWeight: 0 },
        ],
        explanation:
          "Penerbitan peraturan daerah yang mengatur lingkungan sehat dan melindungi populasi dari faktor risiko lintas sektor merupakan wujud langsung pilar Build Healthy Public Policy dalam Ottawa Charter (1986). Sementara penyediaan layanan klinik berhenti merokok di Puskesmas masuk pilar Reorient Health Services.",
        sourceNote: "WHO Ottawa Charter for Health Promotion (1986) & Pedoman KTR Kemenkes RI",
      },
      {
        orderNumber: 7,
        content:
          "Hasil inspeksi kesehatan lingkungan dan uji laboratorium kualitas air minum perpipaan PDAM di titik keran pelanggan terjauh menunjukkan: E. coli 0 CFU/100 mL, pH 7,2, tingkat kekeruhan 4,5 NTU, dan sisa klor bebas 0,05 mg/L. Berdasarkan Standar Baku Mutu Kesehatan Lingkungan (SBMKL) air minum dalam Permenkes Nomor 2 Tahun 2023, evaluasi teknis yang paling tepat adalah...",
        options: [
          {
            label: "A",
            content: "Memenuhi seluruh syarat layak konsumsi karena E. coli sudah nol dan kekeruhan masih di bawah 5 NTU",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Tidak memenuhi syarat karena kekeruhan melampaui batas maksimum (< 3 NTU) dan sisa klor bebas berada di bawah rentang standar desinfeksi (0,2-0,5 mg/L)",
            scoreWeight: 5,
          },
          {
            label: "C",
            content: "Tidak memenuhi syarat hanya pada parameter pH karena standar air minum mensyaratkan pH di atas 8,5",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Memenuhi syarat karena sisa klor bebas pada titik distribusi terjauh memang idealnya mendekati nol",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Tidak memenuhi syarat karena E. coli seharusnya berada di antara 1 sampai 5 CFU/100 mL",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Permenkes Nomor 2 Tahun 2023 (pelaksanaan PP 66/2014 tentang Kesehatan Lingkungan) memperketat SBMKL kekeruhan air minum menjadi < 3 NTU serta mewajibkan sisa klor bebas pada jaringan perpipaan di titik terjauh sebesar 0,2-0,5 mg/L untuk mencegah kontaminasi ulang mikroba di pipa distribusi. Nilai 4,5 NTU dan 0,05 mg/L dinyatakan tidak memenuhi syarat.",
        sourceNote: "Permenkes Nomor 2 Tahun 2023 tentang Peraturan Pelaksanaan PP Nomor 66 Tahun 2014 tentang Kesehatan Lingkungan",
      },
      {
        orderNumber: 8,
        content:
          "Sebuah Puskesmas rawat inap menghasilkan limbah kasa berdarah dari ruang tindakan serta sisa vial obat sitotoksik milik pasien rujuk balik kanker. Puskesmas belum memiliki insinerator mandiri dan TPS limbah B3 yang tersedia beroperasi pada suhu ruang tanpa mesin pendingin (cold storage). Ketentuan pemilahan warna kantong dan batas waktu penyimpanan sementara maksimal di TPS sesuai PermenLHK Nomor P.56 Tahun 2015 adalah...",
        options: [
          {
            label: "A",
            content: "Limbah infeksius masuk kantong kuning, limbah sitotoksik masuk kantong ungu, dan penyimpanan sementara pada suhu ruang maksimal 2 hari (48 jam)",
            scoreWeight: 5,
          },
          {
            label: "B",
            content: "Seluruh limbah medis digabung dalam kantong merah dan dapat disimpan pada suhu ruang hingga 90 hari",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Limbah infeksius masuk kantong hitam, limbah sitotoksik masuk kantong cokelat, dan penyimpanan maksimal 30 hari",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Limbah infeksius masuk kantong kuning, limbah sitotoksik masuk kantong ungu, dan penyimpanan pada suhu ruang boleh sampai 14 hari",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Limbah sitotoksik cukup dibuang ke saluran IPAL Puskesmas setelah diencerkan air mengalir",
            scoreWeight: 0,
          },
        ],
        explanation:
          "PermenLHK Nomor P.56/Menlhk-Setjen/2015 menetapkan kode warna kantong kuning untuk limbah infeksius/patologis dan ungu untuk limbah sitotoksik. Penyimpanan limbah infeksius pada suhu ruang (tanpa pendingin <= 0 derajat Celsius) dibatasi maksimal 2 hari (48 jam) sejak dihasilkan sebelum diolah atau diangkut pengelola B3 berizin.",
        sourceNote: "PermenLHK Nomor P.56/Menlhk-Setjen/2015 tentang Tata Cara dan Persyaratan Teknis Pengelolaan Limbah B3 dari Fasyankes",
      },
      {
        orderNumber: 9,
        content:
          "Sebuah Puskesmas mengalami penyesuaian turun (pemotongan) besaran tarif kapitasi JKN selama dua bulan berturut-turut meskipun Angka Kontak peserta melampaui target dan rasio peserta Prolanis terkendali sangat baik. Hasil audit internal menemukan banyak pasien dengan diagnosis hipertensi esensial tanpa komplikasi, ISPA non-pneumonia, dan dermatitis kontak langsung diberi surat rujukan ke RSUD atas desakan pasien. Indikator Kapitasi Berbasis Kinerja (KBK) yang gagal dipenuhi FKTP tersebut adalah...",
        options: [
          { label: "A", content: "Angka Kontak (AK) peserta terdaftar per mil", scoreWeight: 0 },
          { label: "B", content: "Rasio Peserta Prolanis Terkendali (RPPT)", scoreWeight: 0 },
          { label: "C", content: "Rasio Rujukan Rawat Jalan Kasus Non-Spesialistik (RRNS)", scoreWeight: 5 },
          { label: "D", content: "Bed Occupancy Rate (BOR) rawat inap rujukan", scoreWeight: 0 },
          { label: "E", content: "Tarif paket INA-CBGs rawat jalan tingkat lanjutan", scoreWeight: 0 },
        ],
        explanation:
          "Kapitasi Berbasis Kinerja (KBK) di FKTP menilai tiga indikator: Angka Kontak, Rasio Rujukan Non-Spesialistik (RRNS), dan Rasio Peserta Prolanis Terkendali (RPPT). Hipertensi tanpa komplikasi, ISPA non-pneumonia, dan dermatitis kontak termasuk 144 diagnosis kompetensi tuntas FKTP (kompetensi 4A SKDI), sehingga merujuknya menaikkan RRNS melebihi ambang (< 2%) dan memicu penyesuaian turun kapitasi.",
        sourceNote: "Peraturan BPJS Kesehatan Nomor 7 Tahun 2019 tentang Petunjuk Pelaksanaan Pembayaran Kapitasi Berbasis Kinerja pada FKTP",
      },
      {
        orderNumber: 10,
        content:
          "Seorang peserta JKN aktif mengalami kecelakaan tunggal sepeda motor (bukan kecelakaan ganda yang dijamin Jasa Raharja) dengan perdarahan masif sehingga langsung dilarikan warga ke IGD rumah sakit swasta terdekat yang belum bekerja sama dengan BPJS Kesehatan. Mengacu pada UU Nomor 17 Tahun 2023 tentang Kesehatan dan ketentuan JKN, kewajiban hukum rumah sakit dan status penjaminan pasien adalah...",
        options: [
          {
            label: "A",
            content: "Rumah sakit berhak menolak pasien dan langsung mengarahkan ambulans ke RSUD kerja sama BPJS tanpa stabilisasi awal",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Rumah sakit wajib menolong hanya setelah keluarga pasien melunasi uang muka (deposit) tindakan IGD secara tunai",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Seluruh biaya kecelakaan lalu lintas tunggal dikecualikan secara mutlak dari manfaat JKN meskipun kondisi gawat darurat",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Pasien harus mengurus surat rujukan berjenjang dari FKTP terlebih dahulu sebelum mendapat transfusi darah di IGD",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Rumah sakit wajib segera memberikan pelayanan penyelamatan nyawa tanpa meminta uang muka, dan biaya pelayanan gawat darurat tersebut tetap dijamin BPJS Kesehatan sampai pasien stabil untuk dirujuk ke faskes kerja sama",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Pasal 174 dan 275 UU Nomor 17 Tahun 2023 menegaskan fasyankes wajib mendahulukan pelayanan penyelamatan nyawa pada kondisi gawat darurat dan dilarang menolak pasien atau meminta uang muka. Sesuai Perpres JKN (Perpres 82/2018 jo. Perpres 59/2024), pelayanan gawat darurat termasuk di faskes non-kerja sama tetap dijamin BPJS Kesehatan hingga kondisi gawat darurat teratasi dan pasien dapat dipindahkan ke faskes mitra.",
        sourceNote: "UU Nomor 17 Tahun 2023 tentang Kesehatan & Perpres Nomor 82 Tahun 2018 jo. Perpres Nomor 59 Tahun 2024 tentang JKN",
      },
    ],
  },

  // =========================================================================
  // 3. SKB ANALIS HUKUM - PAKET 2
  // =========================================================================
  {
    formasiSlug: "analis-hukum",
    topicSlug: "skb-analis-hukum",
    pkg: {
      slug: "skb-analis-hukum-paket-2",
      title: "Latihan SKB Analis Hukum (Paket 2: Evaluasi PUU, Sengketa TUN & UU PDP)",
      description:
        "10 soal HOTS studi kasus SKB Analis Hukum 2026: 6 Dimensi evaluasi PUU BPHN, metode omnibus & meaningful participation UU 13/2022, upaya administratif & AUPB UU 30/2014, data breach & DPO UU PDP 27/2022, KI, serta kontrak pemerintah.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-analis-hukum-pendalaman-evaluasi-puu",
      title: "Pendalaman SKB Analis Hukum: Evaluasi PUU 6 Dimensi, Omnibus, Sengketa TUN & UU PDP",
      summary:
        "Modul pendalaman kompetensi teknis SKB CPNS 2026 bagi formasi Analis Hukum yang mengupas pedoman 6 Dimensi Evaluasi PUU BPHN, teknik omnibus serta partisipasi bermakna UU 13/2022. Membahas pula hukum acara upaya administratif pra-PTUN, klasifikasi penyalahgunaan wewenang, kepatuhan UU PDP, kekayaan intelektual, dan adendum kontrak pemerintah.",
      estimatedReadMin: 8,
      orderNumber: 52,
      contentMarkdown: `Jabatan Fungsional Analis Hukum (PermenPANRB No. 51 Tahun 2020) menuntut penguasaan tajam dalam menganalisis dan mengevaluasi peraturan perundang-undangan, menilai legalitas tindakan administrasi pemerintahan, mengawal kepatuhan pelindungan data pribadi, serta menelaah perlindungan kekayaan intelektual dan kontrak pemerintah.

## 1. Metode Analisis dan Evaluasi PUU (Pedoman 6 Dimensi BPHN)
Badan Pembinaan Hukum Nasional (BPHN) menetapkan **Pedoman 6 Dimensi Evaluasi Peraturan Perundang-undangan** sebagai instrumen baku audit regulasi untuk mencegah obesitas regulasi (*hyper-regulation*) dan konflik norma:

| No. | Dimensi Evaluasi BPHN | Fokus Utama Pemeriksaan Analis Hukum |
| :--- | :--- | :--- |
| **1** | **Dimensi Pancasila** | Keselarasan norma dengan nilai ketuhanan, kemanusiaan, persatuan, kerakyatan, dan keadilan sosial |
| **2** | **Ketepatan Jenis PUU** | Kesesuaian materi muatan dengan hierarki (UU, PP, Perpres, Perda) dan kewenangan delegasi |
| **3** | **Potensi Disharmoni Pengaturan** | Deteksi tumpang tindih atau konflik norma secara vertikal maupun horizontal antarregulasi |
| **4** | **Kejelasan Rumusan** | Ketepatan sistematika, pilihan kata, dan bahasa hukum agar bebas dari kalimat multitafsir |
| **5** | **Kesesuaian Asas Bidang Hukum** | Kepatuhan terhadap asas spesifik sektor (misal *lex specialis*, non-retroaktif, kepastian usaha) |
| **6** | **Efektivitas Pelaksanaan PUU** | Kesiapan struktur pelaksana, biaya kepatuhan, serta dampak nyata regulasi di masyarakat |

Selain 6 Dimensi, Analis Hukum juga menggunakan **RIA (*Regulatory Impact Analysis*)** untuk menghitung biaya-manfaat regulasi serta **ROCCIPI** (*Rule, Opportunity, Capacity, Communication, Interest, Process, Ideology*) untuk membedah perilaku problematis penyebab kegagalan regulasi.

## 2. Harmonisasi dan Metode Omnibus dalam UU No. 13 Tahun 2022
Perubahan kedua atas UU No. 12 Tahun 2011 melalui **UU Nomor 13 Tahun 2022** menghadirkan tiga norma penting yang kerap diujikan dalam studi kasus:
- **Metode Omnibus (Pasal 64 ayat 1a-1b & Pasal 97A):** Penyusunan satu PUU untuk memuat materi muatan baru, mengubah materi terkait, dan/atau mencabut beberapa PUU sekaligus. Materi muatan yang diatur dengan metode omnibus hanya dapat diubah atau dicabut dengan mengubah atau mencabut UU omnibus tersebut.
- **Partisipasi Masyarakat yang Bermakna (*Meaningful Participation*, Pasal 96):** Wajib memenuhi tiga prasyarat kumulatif, yakni hak untuk didengarkan pendapatnya (*right to be heard*), hak untuk dipertimbangkan pendapatnya (*right to be considered*), dan hak untuk mendapatkan penjelasan atau jawaban atas pendapat yang diberikan (*right to be explained*).
- **Pengharmonisasian Raperda (Pasal 58 & 63):** Pengharmonisasian, pembulatan, dan pemantapan konsepsi Rancangan Perda Provinsi maupun Kabupaten/Kota wajib dilaksanakan oleh kementerian/lembaga yang menyelenggarakan urusan pemerintahan di bidang pembentukan peraturan perundang-undangan (Kanwil Kementerian Hukum).

## 3. Sengketa TUN, Upaya Administratif, dan AUPB (UU No. 30 Tahun 2014)
- **Upaya Administratif Wajib (Pasal 75-78 UU 30/2014 & PERMA No. 6 Tahun 2018):** Warga yang dirugikan oleh Keputusan Tata Usaha Negara (KTUN) wajib terlebih dahulu menempuh keberatan kepada pejabat penerbit (paling lama 21 hari kerja) dan banding administratif kepada atasan pejabat (paling lama 10 hari kerja) sebelum menggugat ke PTUN. Gugatan langsung tanpa upaya administratif akan dinyatakan tidak dapat diterima (*NO*).
- **Larangan Penyalahgunaan Wewenang (Pasal 17-18 UU 30/2014):** Dibedakan atas: (a) **Melampaui wewenang** (melampaui masa jabatan, batas wilayah, atau ketentuan peraturan), (b) **Mencampuradukkan wewenang** (*detournement de pouvoir*, menggunakan wewenang di luar tujuan pemberian wewenang), dan (c) **Bertindak sewenang-wenang** (tanpa dasar kewenangan atau bertentangan dengan putusan berkekuatan hukum tetap).
- **AUPB (Pasal 10 UU 30/2014):** Delapan asas baku mencakup kepastian hukum, kemanfaatan, ketidakberpihakan, kecermatan, tidak menyalahgunakan kewenangan, keterbukaan, kepentingan umum, dan pelayanan yang baik.

## 4. Kepatuhan Pelindungan Data Pribadi (UU No. 27 Tahun 2022)
- **Notifikasi Kegagalan Pelindungan Data (*Data Breach*, Pasal 46):** Pengendali Data Pribadi wajib memberitahukan secara tertulis paling lambat **3 x 24 jam** kepada Subjek Data Pribadi dan lembaga PDP, memuat data yang terungkap, waktu/cara terungkapnya, serta upaya penanganan dan pemulihan.
- **Pejabat Pelindungan Data Pribadi / DPO (Pasal 53):** Wajib ditunjuk jika pemrosesan untuk kepentingan pelayanan publik, pemantauan sistematis skala besar, atau pemrosesan data pribadi spesifik/tindak pidana skala besar. Pelanggaran kewajiban pemrosesan dapat dikenai denda administratif maksimal **2% dari pendapatan atau penerimaan tahunan** (Pasal 57).

## 5. Kekayaan Intelektual dan Perjanjian Pengadaan Pemerintah
- **Deklaratif vs Konstitutif:** **Hak Cipta** (UU 28/2014) menganut prinsip **deklaratif** (perlindungan otomatis sejak ciptaan diwujudkan dalam bentuk nyata). Sebaliknya, **Merek** (UU 20/2016) dan **Paten** (UU 13/2016 jo. UU 65/2024) menganut prinsip **konstitutif (*first to file*)**, sehingga hak eksklusif lahir dari pendaftaran di DJKI.
- **Kontrak Pemerintah (Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021):** Perubahan kontrak (*addendum*) pada kontrak harga satuan/gabungan untuk pekerjaan tambah dibatasi maksimal **10% dari nilai kontrak awal** dengan ketersediaan anggaran. Bila terjadi **Keadaan Kahar (*force majeure*)** yang sah, penyedia tidak dikenai sanksi keterlambatan dan diberikan perpanjangan waktu atau penghentian kontrak.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Seorang Analis Hukum melakukan evaluasi terhadap Peraturan Daerah tentang Retribusi Jasa Usaha. Hasil telaah menunjukkan substansi Perda sudah sejalan dengan Pancasila dan UU HKPD, namun Pasal 12 mengenai tata cara pengenaan tarif menggunakan frasa yang rancu sehingga petugas pemungut dan pelaku usaha memiliki penafsiran tarif yang saling bertolak belakang. Berdasarkan Pedoman 6 Dimensi Analisis dan Evaluasi PUU BPHN, temuan pokok tersebut diklasifikasikan pada dimensi...",
        options: [
          { label: "A", content: "Dimensi Pancasila", scoreWeight: 0 },
          { label: "B", content: "Dimensi Ketepatan Jenis Peraturan Perundang-undangan", scoreWeight: 0 },
          { label: "C", content: "Dimensi Potensi Disharmoni Pengaturan", scoreWeight: 0 },
          { label: "D", content: "Dimensi Kejelasan Rumusan", scoreWeight: 5 },
          { label: "E", content: "Dimensi Kesesuaian Asas Bidang Hukum", scoreWeight: 0 },
        ],
        explanation:
          "Dalam Pedoman 6 Dimensi Analisis dan Evaluasi PUU BPHN, ketidaktepatan pilihan kata, struktur kalimat hukum, dan istilah yang memicu multitafsir di lapangan merupakan fokus utama Dimensi Kejelasan Rumusan. Dimensi Disharmoni berfokus pada pertentangan atau tumpang tindih norma antarperaturan.",
        sourceNote: "Pedoman Analisis dan Evaluasi Peraturan Perundang-undangan (6 Dimensi) BPHN Kemenkumham",
      },
      {
        orderNumber: 2,
        content:
          "Dalam penyusunan sebuah Rancangan Undang-Undang menggunakan metode omnibus, kementerian pemrakarsa telah membuka ruang konsultasi publik dan mendengarkan secara langsung masukan asosiasi profesi serta akademisi. Namun hingga naskah dibawa ke rapat pengesahan, pemrakarsa tidak pernah memublikasikan dokumen tanggapan mengenai alasan diterima atau ditolaknya masukan masyarakat tersebut. Mengacu pada Pasal 96 UU Nomor 13 Tahun 2022, unsur partisipasi bermakna (meaningful participation) yang belum terpenuhi adalah...",
        options: [
          { label: "A", content: "Hak untuk didengarkan pendapatnya (right to be heard)", scoreWeight: 0 },
          { label: "B", content: "Hak untuk mendapatkan penjelasan atau jawaban atas pendapat yang diberikan (right to be explained)", scoreWeight: 5 },
          { label: "C", content: "Hak untuk mengajukan uji materiil ke Mahkamah Agung sebelum RUU disahkan", scoreWeight: 0 },
          { label: "D", content: "Hak untuk memveto secara mutlak setiap pasal dalam rancangan undang-undang", scoreWeight: 0 },
          { label: "E", content: "Hak untuk merumuskan sendiri batang tubuh pasal di luar mekanisme legislasi DPR", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 96 ayat (1) UU Nomor 13 Tahun 2022 (mengadopsi Putusan MK No. 91/PUU-XVIII/2020) mewajibkan tiga prasyarat partisipasi bermakna: right to be heard, right to be considered, dan right to be explained. Tidak adanya umpan balik atau penjelasan tertulis atas alasan penerimaan maupun penolakan masukan publik melanggar unsur right to be explained.",
        sourceNote: "UU Nomor 13 Tahun 2022 tentang Perubahan Kedua atas UU Nomor 12 Tahun 2011 tentang Pembentukan PUU",
      },
      {
        orderNumber: 3,
        content:
          "Pemerintah Kabupaten menyusun Rancangan Peraturan Daerah tentang Kemudahan Berusaha yang langsung diserahkan ke DPRD untuk dibahas dan disetujui tanpa terlebih dahulu melalui tahapan pengharmonisasian, pembulatan, dan pemantapan konsepsi oleh instansi vertikal di bidang hukum. Berdasarkan Pasal 58 UU Nomor 13 Tahun 2022, penilaian hukum yang paling tepat atas proses tersebut adalah...",
        options: [
          {
            label: "A",
            content: "Sah sepenuhnya karena pengharmonisasian Raperda cukup dilakukan secara internal oleh Bagian Hukum Setda tanpa melibatkan pihak lain",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Sah sepanjang telah mendapatkan persetujuan lisan dari pimpinan fraksi mayoritas di DPRD Kabupaten",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Cacat prosedur karena pengharmonisasian Raperda Kabupaten merupakan kewenangan eksklusif Mahkamah Konstitusi",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Hanya wajib diharmonisasi jika Raperda tersebut mengatur tentang Anggaran Pendapatan dan Belanja Daerah (APBD)",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Cacat prosedural karena pengharmonisasian, pembulatan, dan pemantapan konsepsi Raperda wajib dilaksanakan oleh kementerian/lembaga yang menyelenggarakan urusan pembentukan PUU (Kanwil Kementerian Hukum)",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Pasal 58 ayat (2) dan Pasal 63 UU Nomor 13 Tahun 2022 secara tegas mengamanatkan bahwa pengharmonisasian, pembulatan, dan pemantapan konsepsi Raperda Provinsi maupun Kabupaten/Kota dilaksanakan oleh kementerian atau lembaga yang menyelenggarakan urusan pemerintahan di bidang pembentukan peraturan perundang-undangan (melalui Kantor Wilayah di daerah).",
        sourceNote: "Pasal 58 & Pasal 63 UU Nomor 13 Tahun 2022 tentang Pembentukan Peraturan Perundang-undangan",
      },
      {
        orderNumber: 4,
        content:
          "Seorang PNS menerima Surat Keputusan mutasi dan penjatuhan hukuman disiplin dari Kepala Dinas pada 10 Maret yang dinilainya melanggar prosedur pemeriksaan. Tanpa pernah mengajukan surat keberatan kepada Kepala Dinas maupun banding administratif kepada Bupati, PNS tersebut langsung mendaftarkan gugatan pembatalan SK ke PTUN pada 5 April. Sikap hukum majelis hakim PTUN yang paling tepat sesuai UU Nomor 30 Tahun 2014 dan PERMA Nomor 6 Tahun 2018 adalah...",
        options: [
          {
            label: "A",
            content: "Menyatakan gugatan tidak dapat diterima (niet ontvankelijk verklaard) karena penggugat belum menempuh upaya administratif yang bersifat wajib sebelum berperkara di PTUN",
            scoreWeight: 5,
          },
          {
            label: "B",
            content: "Langsung mengabulkan gugatan karena diajukan masih dalam tenggang waktu 90 hari sejak SK diterima",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Melimpahkan berkas gugatan tersebut ke Pengadilan Negeri untuk diperiksa sebagai sengketa perdata biasa",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Menghapuskan kewajiban upaya administratif karena penggugat berstatus aparatur sipil negara aktif",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Menjatuhkan sanksi pidana langsung kepada Kepala Dinas tanpa memeriksa pemenuhan syarat formal gugatan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan Pasal 75-78 UU Nomor 30 Tahun 2014 tentang Administrasi Pemerintahan jo. Pasal 2 ayat (1) PERMA Nomor 6 Tahun 2018, Pengadilan TUN baru berwenang menerima, memeriksa, memutus, dan menyelesaikan sengketa administrasi pemerintahan setelah penggugat menempuh seluruh upaya administratif (keberatan dan/atau banding administratif).",
        sourceNote: "UU Nomor 30 Tahun 2014 tentang Administrasi Pemerintahan & PERMA Nomor 6 Tahun 2018",
      },
      {
        orderNumber: 5,
        content:
          "Seorang pejabat penerbit izin pertambangan daerah memanfaatkan kewenangan diskresinya untuk mempercepat penerbitan izin eksplorasi pada kawasan penyangga bukan untuk kepentingan pembangunan daerah sebagaimana mandat regulasi, melainkan secara diam-diam demi menguntungkan perusahaan milik kerabat dekatnya. Menurut Pasal 18 UU Nomor 30 Tahun 2014 tentang Administrasi Pemerintahan, perbuatan pejabat tersebut dikualifikasikan sebagai...",
        options: [
          { label: "A", content: "Melampaui wewenang karena berakhirnya masa jabatan", scoreWeight: 0 },
          { label: "B", content: "Bertindak sewenang-wenang karena melanggar putusan kasasi", scoreWeight: 0 },
          { label: "C", content: "Mencampuradukkan wewenang (detournement de pouvoir) karena wewenang dipakai di luar tujuan yang ditetapkan peraturan", scoreWeight: 5 },
          { label: "D", content: "Fiktif positif karena keputusan diterbitkan melebihi batas waktu", scoreWeight: 0 },
          { label: "E", content: "Diskresi sah sepanjang mendapat persetujuan tertulis dari pihak pemohon izin", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 18 ayat (2) UU Nomor 30 Tahun 2014 mengkategorikan tindakan badan/pejabat pemerintahan yang menggunakan wewenang di luar cakupan bidang atau bertentangan dengan tujuan wewenang yang diberikan sebagai Mencampuradukkan Wewenang (detournement de pouvoir). Melampaui wewenang berkaitan dengan batas waktu, wilayah, atau ketentuan hukum, sedangkan sewenang-wenang dilakukan tanpa dasar kewenangan.",
        sourceNote: "Pasal 17 & Pasal 18 UU Nomor 30 Tahun 2014 tentang Administrasi Pemerintahan",
      },
      {
        orderNumber: 6,
        content:
          "Dinas Kesehatan menerbitkan SK pencabutan izin operasional sebuah klinik swasta hanya dengan berbekal satu video keluhan yang viral di media sosial, tanpa terlebih dahulu melakukan inspeksi lapangan, meneliti dokumen akreditasi, atau meminta klarifikasi resmi dari penanggung jawab klinik. Dalam telaah sengketa TUN, asas dalam AUPB Pasal 10 UU Nomor 30 Tahun 2014 yang paling nyata dilanggar oleh pejabat penerbit SK adalah...",
        options: [
          { label: "A", content: "Asas Kemanfaatan ekonomi semata", scoreWeight: 0 },
          { label: "B", content: "Asas Kebebasan berkontrak perdata", scoreWeight: 0 },
          { label: "C", content: "Asas Lex specialis derogat legi generali", scoreWeight: 0 },
          { label: "D", content: "Asas Praduga tidak bersalah dalam hukum acara pidana", scoreWeight: 0 },
          { label: "E", content: "Asas Kecermatan, karena keputusan diterbitkan tanpa informasi dan dokumen lengkap yang menopang legalitasnya", scoreWeight: 5 },
        ],
        explanation:
          "Penjelasan Pasal 10 ayat (1) huruf d UU Nomor 30 Tahun 2014 mendefinisikan Asas Kecermatan sebagai asas yang mengandung arti bahwa suatu keputusan dan/atau tindakan harus didasarkan pada informasi dan dokumen yang lengkap untuk mendukung legalitas penetapannya sehingga dipersiapkan secara cermat sebelum ditetapkan.",
        sourceNote: "Pasal 10 UU Nomor 30 Tahun 2014 tentang Administrasi Pemerintahan (AUPB)",
      },
      {
        orderNumber: 7,
        content:
          "Aplikasi layanan digital milik sebuah instansi pemerintah mengalami insiden kebocoran basis data yang mengekspos 120.000 data NIK, alamat, dan sidik jari biometrik warga. Mengacu pada Pasal 46 UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), kewajiban notifikasi kegagalan pelindungan data pribadi yang harus segera dipatuhi Pengendali Data Pribadi adalah...",
        options: [
          {
            label: "A",
            content: "Menyampaikan pemberitahuan tertulis paling lambat 3 x 24 jam kepada Subjek Data Pribadi dan lembaga PDP yang memuat data terungkap, waktu/cara terungkapnya, serta upaya penanganan dan pemulihan",
            scoreWeight: 5,
          },
          {
            label: "B",
            content: "Menunggu proses penyidikan kepolisian selesai selama 30 hari kerja sebelum memberitahukan pemilik data agar tidak menimbulkan kepanikan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Cukup melaporkan secara lisan kepada inspektorat internal tanpa kewajiban memberi tahu Subjek Data Pribadi",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Menyampaikan pemberitahuan tertulis paling lambat 14 hari kerja hanya apabila jumlah data yang bocor melampaui 1 juta akun",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Dibebaskan dari kewajiban notifikasi karena instansi pemerintah merupakan badan publik non-komersial",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 46 ayat (1) dan (2) UU Nomor 27 Tahun 2022 mewajibkan Pengendali Data Pribadi (termasuk badan publik) menyampaikan pemberitahuan tertulis paling lambat 3 x 24 jam kepada Subjek Data Pribadi dan lembaga penyelenggara PDP sejak diketahui kegagalan pelindungan data, mencakup data yang terungkap, kapan dan bagaimana data terungkap, serta upaya penanganan dan pemulihan.",
        sourceNote: "Pasal 46 UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)",
      },
      {
        orderNumber: 8,
        content:
          "Sebuah Rumah Sakit Umum Daerah (RSUD) mengelola sistem rekam medis elektronik terintegrasi bagi lebih dari 400.000 pasien per tahun yang menyimpan riwayat penyakit kronis, data genetika, dan biometrik. Sebagai Analis Hukum, rekomendasi kepatuhan tata kelola yang paling tepat berdasarkan Pasal 53 UU Nomor 27 Tahun 2022 adalah...",
        options: [
          {
            label: "A",
            content: "RSUD tidak wajib menunjuk petugas pelindungan data karena sudah memiliki unit rekam medis dan humas",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Penunjukan petugas pelindungan data hanya diwajibkan bagi perusahaan rintisan swasta berbasis keuangan digital",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "RSUD cukup menghapus seluruh riwayat rekam medis pasien setelah 30 hari berobat agar bebas dari ketentuan UU PDP",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "RSUD wajib menunjuk Pejabat atau Petugas Pelindungan Data Pribadi (DPO) karena memproses data pribadi untuk kepentingan pelayanan publik sekaligus memproses data pribadi spesifik dalam skala besar",
            scoreWeight: 5,
          },
          {
            label: "E",
            content: "RSUD wajib menyerahkan seluruh hak pengelolaan data pasien kepada vendor penyedia server luar negeri tanpa perjanjian pemrosesan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 53 ayat (1) UU Nomor 27 Tahun 2022 mewajibkan Pengendali dan Prosesor Data Pribadi menunjuk pejabat/petugas yang melaksanakan fungsi pelindungan data pribadi (DPO) apabila pemrosesan dilakukan untuk kepentingan pelayanan publik, kegiatan inti berupa pemantauan sistematis skala besar, atau pemrosesan data pribadi spesifik/tindak pidana skala besar. RSUD memenuhi dua kriteria sekaligus.",
        sourceNote: "Pasal 53 UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi",
      },
      {
        orderNumber: 9,
        content:
          "Sebuah UMKM binaan pemerintah daerah telah memproduksi kemasan batik bermerek dagang 'SuryaLoka' dengan ilustrasi motif grafis orisinal sejak 2023, namun belum pernah mendaftarkan mereknya ke DJKI. Pada 2025, kompetitor lebih dahulu mendaftarkan merek 'SuryaLoka' di kelas barang yang sama hingga terbit sertifikat merek. Analisis hukum yang paling tepat terkait perbedaan rezim perlindungan kedua objek Kekayaan Intelektual tersebut adalah...",
        options: [
          {
            label: "A",
            content: "Baik merek maupun hak cipta motif grafis sama-sama tidak memiliki perlindungan hukum apa pun sebelum sertifikat DJKI terbit",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Merek menganut sistem konstitutif (first to file) sehingga hak eksklusif melekat pada pendaftar pertama (kecuali dibatalkan lewat gugatan itikad tidak baik), sedangkan motif grafis orisinal sebagai Hak Cipta menganut sistem deklaratif yang dilindungi otomatis sejak diwujudkan",
            scoreWeight: 5,
          },
          {
            label: "C",
            content: "Merek menganut sistem deklaratif sehingga UMKM otomatis berhak membatalkan sertifikat kompetitor cukup dengan surat teguran Dinas Koperasi",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Hak Cipta motif grafis otomatis gugur dan berpindah tangan kepada kompetitor begitu sertifikat merek diterbitkan",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Sengketa pembatalan merek terdaftar diselesaikan melalui Pengadilan Tata Usaha Negara tanpa perlu pembuktian di Pengadilan Niaga",
            scoreWeight: 0,
          },
        ],
        explanation:
          "UU Nomor 20 Tahun 2016 tentang Merek menganut prinsip konstitutif (first to file), yakni hak eksklusif lahir karena pendaftaran; pihak yang dirugikan dapat menempuh gugatan pembatalan di Pengadilan Niaga dengan membuktikan itikad tidak baik. Sebaliknya, UU Nomor 28 Tahun 2014 tentang Hak Cipta menganut prinsip deklaratif yang melindungi karya seni/motif orisinal secara otomatis sejak diwujudkan.",
        sourceNote: "UU Nomor 20 Tahun 2016 tentang Merek & Indikasi Geografis serta UU Nomor 28 Tahun 2014 tentang Hak Cipta",
      },
      {
        orderNumber: 10,
        content:
          "Dalam pelaksanaan kontrak harga satuan pembangunan jalan kabupaten, terjadi tanah longsor ekstrem yang ditetapkan status tanggap darurat bencana oleh Bupati sehingga pekerjaan terhenti 20 hari dan membutuhkan pekerjaan tambah talud pengaman senilai 8% dari nilai kontrak awal (anggaran tersedia). Pendapat hukum Analis Hukum kepada Pejabat Pembuat Komitmen (PPK) sesuai Perpres Pengadaan Barang/Jasa Pemerintah adalah...",
        options: [
          {
            label: "A",
            content: "PPK wajib memutus kontrak sepihak dan memasukkan penyedia ke Daftar Hitam karena pekerjaan terlambat 20 hari",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Penyedia tetap dikenai denda keterlambatan 1 per mil per hari selama 20 hari karena risiko cuaca sepenuhnya tanggung jawab penyedia",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Kondisi tersebut memenuhi unsur Keadaan Kahar sehingga penyedia dibebaskan dari denda keterlambatan lewat perpanjangan waktu, dan pekerjaan tambah 8% sah dituangkan dalam adendum karena tidak melebihi batas maksimal 10% nilai kontrak awal",
            scoreWeight: 5,
          },
          {
            label: "D",
            content: "Pekerjaan tambah pada kontrak harga satuan dilarang dalam persentase berapa pun sehingga wajib dilakukan tender ulang untuk talud pengaman",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Adendum pekerjaan tambah boleh disetujui secara lisan tanpa mengubah dokumen kontrak sepanjang nilai tambahannya di bawah 25%",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan Pasal 54 dan Pasal 55 Perpres Nomor 16 Tahun 2018 jo. Perpres Nomor 12 Tahun 2021 tentang Pengadaan Barang/Jasa Pemerintah, bencana alam berstatus resmi merupakan Keadaan Kahar (force majeure) sehingga keterlambatan tidak dikenai sanksi dan kontrak dapat diperpanjang. Selain itu, perubahan kontrak berupa pekerjaan tambah diperbolehkan paling tinggi 10% dari harga kontrak awal sepanjang tersedia anggaran.",
        sourceNote: "Perpres Nomor 16 Tahun 2018 jo. Perpres Nomor 12 Tahun 2021 tentang Pengadaan Barang/Jasa Pemerintah",
      },
    ],
  },

  // =========================================================================
  // 4. SKB PRANATA HUMAS - PAKET 2
  // =========================================================================
  {
    formasiSlug: "pranata-humas",
    topicSlug: "skb-pranata-humas",
    pkg: {
      slug: "skb-pranata-humas-paket-2",
      title: "Latihan SKB Pranata Humas (Paket 2: Manajemen Krisis, Uji Konsekuensi KIP & Protokol)",
      description:
        "10 soal HOTS studi kasus SKB Pranata Humas 2026: strategi krisis SCCT Coombs, Holding Statement, Uji Konsekuensi & blacking out PPID (UU 14/2008 & Perki 1/2021), tata tempat & protokol UU 9/2010, evaluasi AMEC, media monitoring, dan Truth Sandwich.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-pranata-humas-pendalaman-krisis-kip",
      title: "Pendalaman SKB Pranata Humas: Manajemen Krisis SCCT, Sengketa KIP, Protokol & Evaluasi",
      summary:
        "Materi pendalaman komprehensif SKB CPNS 2026 Pranata Humas yang membahas kerangka manajemen krisis SCCT, penyusunan holding statement, serta prosedur uji konsekuensi dan sengketa informasi publik UU KIP. Dilengkapi pula aturan tata tempat keprotokolan UU 9/2010, standar evaluasi komunikasi AMEC, dan taktik komunikasi risiko pemerintah.",
      estimatedReadMin: 8,
      orderNumber: 53,
      contentMarkdown: `Pranata Humas modern berperan sebagai penasihat komunikasi strategis pimpinan yang mengendalikan reputasi di masa krisis, menjamin kepatuhan keterbukaan informasi publik (PPID), menata tata tempat acara resmi kenegaraan, serta mengukur dampak komunikasi berbasis data.

## 1. Manajemen Krisis Komunikasi Publik (SCCT, Holding Statement, Spokesperson)
**Situational Crisis Communication Theory (SCCT)** dari W. Timothy Coombs memetakan strategi respons berdasarkan tingkat atribusi tanggung jawab publik terhadap organisasi:

| Klaster Krisis SCCT | Karakteristik & Contoh | Strategi Respons Komunikasi Utama |
| :--- | :--- | :--- |
| **Victim Cluster** | Tanggung jawab sangat lemah (bencana alam, rumor hoaks, sabotase eksternal) | *Instructing & Adjusting Information*, klarifikasi fakta, *Bolstering* |
| **Accidental Cluster** | Tanggung jawab minimal (kegagalan teknis tidak terduga, kecelakaan peralatan) | Informasi keselamatan, empati, *Diminish* (penjelasan teknis tanpa menyalahkan korban) |
| **Preventable Cluster** | Tanggung jawab tinggi (kelalaian SOP internal, maladministrasi, korupsi, kecurangan) | **Rebuild**: permohonan maaf tulus, pengakuan tanggung jawab, kompensasi/perbaikan sistem nyata |

Pada *golden hour* krisis (1-2 jam pertama ketika investigasi belum tuntas), humas wajib menerbitkan **Holding Statement** melalui **satu pintu juru bicara (*spokesperson / one-gate policy*)** yang memuat empat unsur: pengakuan kejadian, ekspresi empati, langkah darurat yang sedang berjalan, serta komitmen waktu pembaruan informasi tanpa berspekulasi.

## 2. Uji Konsekuensi dan Sengketa Informasi Publik (UU 14/2008 & Perki 1/2021)
Sesuai **UU Nomor 14 Tahun 2008 tentang KIP** dan **Peraturan Komisi Informasi (Perki) Nomor 1 Tahun 2021 tentang SLIP**, prinsip dasarnya seluruh informasi publik bersifat terbuka kecuali yang dikecualikan secara ketat dan terbatas (Pasal 17):
- **Uji Konsekuensi (Pasal 19):** PPID dilarang menolak permohonan secara sepihak tanpa terlebih dahulu melakukan pengujian konsekuensi tertulis (menimbang kerugian bila dibuka dibanding kepentingan publik lebih besar) yang disahkan Atasan PPID.
- **Penghitaman (*Blacking Out*):** Jika satu dokumen memuat informasi terbuka sekaligus bagian yang dikecualikan (seperti NIK atau nomor rekening pribadi dalam dokumen kontrak proyek), PPID wajib mengaburkan bagian yang dikecualikan saja dan tetap menyerahkan informasi terbukanya.
- **Alur Tenggat Waktu Layanan & Sengketa:** PPID memberi pemberitahuan tertulis maksimal **10 hari kerja** (dapat diperpanjang maksimal **7 hari kerja** dengan alasan tertulis). Pemohon dapat mengajukan **Keberatan ke Atasan PPID** dalam **30 hari kerja**; Atasan PPID menanggapi maksimal **30 hari kerja**; bila tidak puas, pemohon dapat mengajukan **Sengketa Informasi ke Komisi Informasi** maksimal **14 hari kerja** setelah tanggapan diterima.

## 3. Keprotokolan Acara Kenegaraan dan Resmi (UU No. 9 Tahun 2010)
Pengaturan keprotokolan mencakup Tata Tempat (*preseance*), Tata Upacara, dan Tata Penghormatan:
- **Aturan Tata Tempat Duduk Berjajar:** Pejabat paling utama (No. 1) menempati posisi tengah/terhormat. Dari sudut pandang pejabat yang duduk menghadap hadirin, **sebelah kanan lebih terhormat daripada sebelah kiri** (No. 2 di kanan No. 1, No. 3 di kiri No. 1, No. 4 di kanan No. 2, No. 5 di kiri No. 3). Jika dilihat dari arah hadirin (kiri ke kanan), susunan 5 pejabat VIP berurutan menjadi **4 - 2 - 1 - 3 - 5**.
- **Aturan Kendaraan dan Beriringan:** Pada pesawat terbang, kapal laut, atau kereta api, pejabat paling utama **naik paling akhir dan turun paling awal**. Pada mobil dinas resmi, tempat paling terhormat adalah **kursi belakang sebelah kanan** (jika menghadap arah jalan).

## 4. Pengukuran Kinerja Humas (AMEC) dan Media Monitoring
**Barcelona Principles 3.0** dan **AMEC Integrated Evaluation Framework** secara tegas **menolak penggunaan AVE (*Advertising Value Equivalency*)** karena tidak mencerminkan nilai komunikasi dan kepercayaan publik. Evaluasi modern mengikuti jenjang: **Inputs -> Activities -> Outputs** (jangkauan/pemberitaan) **-> Out-takes** (pemahaman dan ingatan audiens) **-> Outcomes** (perubahan sikap dan perilaku nyata) **-> Impact** (dampak kebijakan). Dalam *media monitoring*, analis wajib membedakan sentimen organik dari lonjakan terkoordinasi akun tidak autentik (*bot/buzzer*) agar tidak terjebak reaksi kontraproduktif.

## 5. Strategi Komunikasi Risiko Pemerintah (CERC & Truth Sandwich)
Dalam menangani krisis kesehatan, bencana, maupun disinformasi kebijakan, Pranata Humas menerapkan prinsip **CERC** (*Be First, Be Right, Be Credible, Express Empathy, Promote Action, Show Respect*). Untuk meluruskan hoaks tanpa memperkuat efek pengulangan mitos (*illusory truth effect*), gunakan teknik **Truth Sandwich**: (1) awali dengan fakta benar secara lugas, (2) sebutkan klaim keliru secara singkat tanpa mengulang narasi provokatifnya dan jelaskan letak kesalahannya, lalu (3) tutup kembali dengan fakta terverifikasi beserta rujukan resmi.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Audit internal mengungkap bahwa kebocoran data bantuan sosial yang ramai diberitakan media nasional terjadi akibat kelalaian berulang pegawai internal yang mengabaikan standar keamanan siber instansi. Berdasarkan Situational Crisis Communication Theory (SCCT) W. Timothy Coombs, klasifikasi klaster krisis dan strategi respons komunikasi yang paling tepat adalah...",
        options: [
          {
            label: "A",
            content: "Preventable Cluster; terapkan strategi Rebuild berupa permohonan maaf tulus secara terbuka, pemaparan langkah korektif sistemik, serta kompensasi atau pendampingan pemulihan bagi warga terdampak",
            scoreWeight: 5,
          },
          {
            label: "B",
            content: "Victim Cluster; terapkan strategi Denial penuh dengan menyatakan instansi adalah korban fitnah media",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Accidental Cluster; cukup terbitkan siaran pers singkat yang menyalahkan penyedia jaringan internet tanpa permintaan maaf",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Victim Cluster; terapkan strategi Bolstering dengan hanya menonjolkan daftar penghargaan instansi tahun lalu",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Preventable Cluster; terapkan strategi Silence dengan menutup seluruh komentar dan menunda klarifikasi selama satu bulan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Dalam teori SCCT (Coombs), krisis akibat kelalaian manusia atau pelanggaran SOP internal masuk ke Preventable Cluster dengan tingkat atribusi tanggung jawab organisasi yang tinggi. Strategi komunikasi yang paling efektif memulihkan kepercayaan publik adalah Rebuild (permintaan maaf tulus, transparansi tindakan perbaikan, dan langkah pemulihan nyata bagi pihak terdampak).",
        sourceNote: "Situational Crisis Communication Theory (W. Timothy Coombs) & Pedoman Komunikasi Krisis Pemerintah",
      },
      {
        orderNumber: 2,
        content:
          "Baru 45 menit setelah sistem antrean layanan daring nasional mengalami gangguan massal yang memicu penumpukan ribuan warga di kantor pelayanan, puluhan jurnalis langsung menghubungi humas sementara tim teknis masih menyelidiki akar kerusakan server. Tindakan komunikasi awal yang paling tepat dilakukan Pranata Humas dalam golden hour krisis adalah...",
        options: [
          {
            label: "A",
            content: "Menolak berbicara sama sekali kepada media hingga seluruh laporan audit forensik selesai dua minggu lagi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Menyebutkan dugaan sementara bahwa telah terjadi serangan peretas asing meskipun belum diverifikasi tim IT",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Menerbitkan Holding Statement resmi melalui satu juru bicara yang mengakui adanya gangguan, menyampaikan empati kepada warga, menjelaskan skema layanan darurat di loket, dan menjanjikan jadwal pembaruan informasi berikutnya",
            scoreWeight: 5,
          },
          {
            label: "D",
            content: "Meminta setiap kepala kantor cabang daerah memberikan keterangan bebas sesuai perkiraan masing-masing",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Menghapus unggahan media sosial instansi dan mengklaim gangguan disebabkan perangkat ponsel milik masyarakat sendiri",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Saat krisis baru terjadi dan investigasi teknis masih berlangsung, Holding Statement adalah instrumen wajib pada golden hour untuk mencegah kekosongan informasi dan spekulasi liar. Pernyataan harus memuat empat unsur: pengakuan fakta yang sudah pasti, empati, tindakan penanganan langsung, dan komitmen waktu pembaruan tanpa berspekulasi soal penyebab.",
        sourceNote: "Pedoman Pengelolaan Komunikasi Krisis Kementerian Komunikasi dan Digital (Komdigi)",
      },
      {
        orderNumber: 3,
        content:
          "Seorang jurnalis mengajukan permohonan informasi publik berupa salinan dokumen kontrak proyek pembangunan jembatan daerah yang memuat nilai pagu, spesifikasi teknis, jadwal pelaksanaan, serta lampiran fotokopi KTP dan nomor rekening pribadi direktur perusahaan penyedia. Berdasarkan UU Nomor 14 Tahun 2008 tentang KIP dan Perki Nomor 1 Tahun 2021 tentang SLIP, tindakan PPID yang paling tepat adalah...",
        options: [
          {
            label: "A",
            content: "Menolak seluruh permohonan salinan kontrak karena di dalamnya terdapat satu halaman data pribadi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Memberikan salinan kontrak yang memuat informasi terbuka dengan melakukan penghitaman (blacking out) pada bagian KTP dan nomor rekening pribadi yang dikecualikan berdasarkan Uji Konsekuensi tertulis",
            scoreWeight: 5,
          },
          {
            label: "C",
            content: "Menyerahkan seluruh dokumen secara utuh termasuk fotokopi KTP dan rekening pribadi tanpa penyensoran apa pun",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Meminta jurnalis menandatangani perjanjian larangan pemberitaan sebelum menerima dokumen kontrak",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Menyatakan dokumen pengadaan barang/jasa pemerintah otomatis berstatus rahasia negara selama 25 tahun",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 18 UU KIP dan Perki Nomor 1 Tahun 2021 tentang Standar Layanan Informasi Publik (SLIP) menegaskan bahwa pengecualian bersifat ketat dan terbatas. Apabila dalam satu dokumen terdapat informasi terbuka (nilai dan spesifikasi kontrak publik) bercampur dengan informasi dikecualikan (data pribadi KTP/rekening), PPID wajib menghitamkan/mengaburkan (blacking out) bagian yang dikecualikan dan tetap memberikan informasi terbukanya.",
        sourceNote: "UU Nomor 14 Tahun 2008 tentang KIP & Perki Nomor 1 Tahun 2021 tentang SLIP",
      },
      {
        orderNumber: 4,
        content:
          "Seorang warga menyampaikan permohonan informasi publik secara tertulis dan dinyatakan lengkap oleh petugas meja layanan PPID pada tanggal 2 Maret. Karena data yang diminta memerlukan kompilasi dari tiga direktorat teknis, PPID memerlukan tambahan waktu penyediaan dokumen. Mengacu pada Pasal 22 UU Nomor 14 Tahun 2008 tentang KIP, batas waktu jawaban normal dan perpanjangan maksimal yang sah adalah...",
        options: [
          { label: "A", content: "3 hari kerja normal dan dapat diperpanjang maksimal 3 hari kerja secara lisan", scoreWeight: 0 },
          { label: "B", content: "7 hari kerja normal dan dapat diperpanjang maksimal 14 hari kerja tanpa pemberitahuan", scoreWeight: 0 },
          { label: "C", content: "14 hari kerja normal dan dapat diperpanjang maksimal 30 hari kerja", scoreWeight: 0 },
          { label: "D", content: "10 hari kerja sejak permohonan diterima, dan dapat diperpanjang paling lama 7 hari kerja berikutnya disertai alasan tertulis", scoreWeight: 5 },
          { label: "E", content: "30 hari kerja normal dan tidak dapat diperpanjang dengan alasan apa pun", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 22 ayat (7) dan (8) UU Nomor 14 Tahun 2008 mengatur bahwa Badan Publik wajib menyampaikan pemberitahuan tertulis paling lambat 10 hari kerja sejak diterimanya permintaan informasi, dan dapat memperpanjang waktu pengiriman paling lambat 7 hari kerja berikutnya dengan memberikan alasan secara tertulis kepada pemohon.",
        sourceNote: "Pasal 22 UU Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik",
      },
      {
        orderNumber: 5,
        content:
          "Seorang pemohon informasi publik sebelumnya telah mengajukan keberatan resmi kepada Atasan PPID karena permohonannya ditolak tanpa disertai Lembar Pengujian Konsekuensi. Setelah 30 hari kerja, Atasan PPID mengeluarkan tanggapan tertulis yang tetap menguatkan penolakan tersebut. Langkah hukum lanjutan beserta tenggat waktu pengajuan sengketa yang tersedia bagi pemohon sesuai Pasal 37 UU KIP adalah...",
        options: [
          {
            label: "A",
            content: "Mengajukan banding ulang kepada PPID Pelaksana dalam waktu maksimal 7 hari kerja",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Mengajukan gugatan langsung ke Mahkamah Konstitusi paling lambat 60 hari kalender",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Mengajukan permohonan penyelesaian sengketa ke Ombudsman dalam waktu 90 hari kerja",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Tidak ada upaya hukum lanjutan karena keputusan Atasan PPID bersifat final dan mengikat",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Mengajukan permohonan penyelesaian sengketa informasi publik kepada Komisi Informasi paling lambat 14 hari kerja setelah diterimanya tanggapan tertulis dari Atasan PPID",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Berdasarkan Pasal 37 ayat (2) UU Nomor 14 Tahun 2008 tentang KIP, upaya penyelesaian Sengketa Informasi Publik diajukan kepada Komisi Informasi dalam waktu paling lambat 14 hari kerja setelah diterimanya tanggapan tertulis dari Atasan PPID (atau setelah berakhirnya batas waktu 30 hari kerja tanggapan Atasan PPID).",
        sourceNote: "Pasal 35-37 UU Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik",
      },
      {
        orderNumber: 6,
        content:
          "Dalam acara resmi pembukaan forum nasional di aula kementerian, terdapat 5 pejabat VIP yang duduk sejajar di baris depan panggung menghadap hadirin dengan urutan prioritas Tata Tempat berturut-turut: Pejabat 1 (paling utama), Pejabat 2, Pejabat 3, Pejabat 4, dan Pejabat 5. Berdasarkan asas tata tempat (preseance) UU Nomor 9 Tahun 2010 tentang Keprotokolan, susunan tempat duduk kelima pejabat tersebut dari KIRI ke KANAN menurut sudut pandang HADIRIN yang menghadap ke panggung adalah...",
        options: [
          { label: "A", content: "1 - 2 - 3 - 4 - 5", scoreWeight: 0 },
          { label: "B", content: "5 - 3 - 1 - 2 - 4", scoreWeight: 0 },
          { label: "C", content: "4 - 2 - 1 - 3 - 5", scoreWeight: 5 },
          { label: "D", content: "2 - 4 - 1 - 5 - 3", scoreWeight: 0 },
          { label: "E", content: "3 - 2 - 1 - 4 - 5", scoreWeight: 0 },
        ],
        explanation:
          "Sesuai aturan tata tempat UU Nomor 9 Tahun 2010, pejabat paling utama (1) duduk di tengah, dan dari sudut pandang pejabat yang duduk menghadap hadirin posisi sebelah kanan lebih utama daripada sebelah kiri (urutan 2 di kanan 1, urutan 3 di kiri 1, urutan 4 di kanan 2, urutan 5 di kiri 3). Bila dilihat dari kiri ke kanan menurut sudut pandang hadirin yang menghadap ke panggung, susunannya menjadi 4 - 2 - 1 - 3 - 5.",
        sourceNote: "UU Nomor 9 Tahun 2010 tentang Keprotokolan & Pedoman Tata Tempat Kemensetneg",
      },
      {
        orderNumber: 7,
        content:
          "Tim keprotokolan pemerintah daerah bertugas menjemput tamu VVIP (Menteri) yang tiba menggunakan pesawat terbang resmi di bandara untuk selanjutnya menaiki mobil dinas menuju lokasi upacara resmi. Tata urutan naik-turun pesawat serta penempatan tempat duduk di dalam mobil dinas yang paling sesuai dengan kaidah keprotokolan UU Nomor 9 Tahun 2010 adalah...",
        options: [
          {
            label: "A",
            content: "Di pesawat pejabat paling utama naik paling awal dan turun paling akhir; di mobil duduk di kursi depan samping pengemudi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Di pesawat pejabat paling utama naik paling awal dan turun paling awal; di mobil duduk di kursi belakang sebelah kiri",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Di pesawat pejabat paling utama naik paling akhir dan turun paling akhir; di mobil duduk di kursi belakang tengah",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Di pesawat urutan naik-turun bebas sesuai nomor kursi; di mobil pejabat paling utama duduk di belakang kiri agar dekat pintu trotoar",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Di pesawat udara pejabat paling utama naik paling akhir dan turun paling awal; sedangkan di mobil dinas pejabat paling utama duduk di kursi belakang sebelah kanan",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Dalam kaidah keprotokolan tata tempat kendaraan (UU 9/2010 dan pedoman protokol resmi), pada pesawat terbang, kapal laut, dan kereta api, pejabat paling utama naik paling akhir dan turun paling awal (meminimalkan waktu tunggu). Pada mobil dinas resmi, tempat duduk paling terhormat adalah kursi belakang sebelah kanan searah laju kendaraan.",
        sourceNote: "UU Nomor 9 Tahun 2010 tentang Keprotokolan & Buku Pedoman Keprotokolan Kemensetneg",
      },
      {
        orderNumber: 8,
        content:
          "Pada rapat evaluasi tahunan kampanye digital sosialisasi layanan perizinan daring, seorang staf mengusulkan laporan capaian kehumasan cukup menampilkan nilai Advertising Value Equivalency (AVE) dan total tayangan (impressions) media sosial. Sebagai Pranata Humas yang menerapkan Barcelona Principles 3.0 dan AMEC Integrated Evaluation Framework, koreksi metodologis yang paling tepat adalah...",
        options: [
          {
            label: "A",
            content: "Menyetujui penggunaan AVE dengan mengalikan nilai ruang berita sebesar tiga kali lipat (PR multiplier)",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Menolak penggunaan AVE karena tidak valid mengukur nilai komunikasi, lalu melengkapi pengukuran dengan indikator Out-takes (pemahaman audiens) dan Outcomes (perubahan sikap serta kenaikan jumlah warga yang memanfaatkan layanan daring)",
            scoreWeight: 5,
          },
          {
            label: "C",
            content: "Hanya menghitung jumlah siaran pers yang dikirimkan (Outputs) tanpa perlu meneliti pemahaman maupun perilaku masyarakat",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Menghapus seluruh pengukuran kuantitatif digital karena evaluasi kehumasan hanya boleh menggunakan kliping koran cetak",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Mengukur keberhasilan kampanye semata-mata dari besarnya realisasi serapan anggaran belanja iklan media",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Barcelona Principles 3.0 (AMEC) secara tegas menyatakan bahwa AVE bukanlah ukuran nilai komunikasi yang valid. Evaluasi kehumasan berbasis AMEC menuntut pengukuran holistik melampaui Outputs (jumlah rilis/impressions) hingga Out-takes (tingkat pemahaman audiens), Outcomes (perubahan perilaku/pendaftaran layanan), dan Impact terhadap tujuan organisasi.",
        sourceNote: "AMEC Barcelona Principles 3.0 & AMEC Integrated Evaluation Framework",
      },
      {
        orderNumber: 9,
        content:
          "Dashboard media monitoring kementerian mendadak mencatat lonjakan 15.000 unggahan media sosial bersentimen negatif dalam 2 jam terakhir menolak kebijakan baru. Namun analisis jejaring percakapan (social network analysis) menemukan bahwa 82% unggahan berasal dari akun anonim berumur kurang dari 30 hari dengan pola kalimat seragam yang diunggah pada detik berdekatan, sementara media arus utama masih memberitakan secara netral. Rekomendasi taktis Pranata Humas kepada pimpinan adalah...",
        options: [
          {
            label: "A",
            content: "Segera membatalkan kebijakan publik hari itu juga karena menyimpulkan seluruh rakyat menolak kebijakan tersebut",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Membalas satu per satu ribuan akun anonim tersebut dengan nada debat defensif dari akun resmi kementerian",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Menyewa jaringan akun anonim tandingan untuk menyerang balik akun-akun pengkritik secara personal",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Melaporkan indikasi amplifikasi tidak organik (coordinated inauthentic behavior), menghindari respons reaktif ke akun bot, dan memprioritaskan edukasi faktual proaktif melalui media arus utama serta pemangku kepentingan kredibel",
            scoreWeight: 5,
          },
          {
            label: "E",
            content: "Menonaktifkan seluruh akun media sosial resmi instansi selama satu minggu hingga percakapan mereda sendiri",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Analisis media monitoring modern tidak berhenti pada volume sentimen mentah, melainkan memverifikasi keaslian percakapan. Pola akun baru dengan teks seragam dalam jeda detik identik menunjukkan coordinated inauthentic behavior (bot/buzzer); respons tepat adalah memberi analisis jernih ke pimpinan, tidak terjebak meladeni bot yang justru memperluas algoritma mereka, dan memperkuat narasi berbasis fakta di kanal kredibel.",
        sourceNote: "Pedoman Pemantauan Media & Analisis Isu Publik Pranata Humas (PermenPANRB No. 6/2014)",
      },
      {
        orderNumber: 10,
        content:
          "Beredar pesan berantai hoaks yang mengklaim program vaksinasi baru pemerintah mengandung zat berbahaya penyebab kemandulan, sehingga tingkat kehadiran warga di pos vaksinasi anjlok drastis. Berdasarkan prinsip komunikasi risiko (CERC) dan teknik Truth Sandwich dalam klarifikasi publik, struktur naskah klarifikasi yang paling efektif untuk meredam disinformasi adalah...",
        options: [
          {
            label: "A",
            content: "Membuka pernyataan dengan fakta ilmiah keamanan vaksin yang lugas, menyebut klaim keliru secara ringkas beserta alasan kekeliruannya tanpa mengulang narasi menakutkan secara berlebihan, lalu menutup kembali dengan fakta resmi dan sumber rujukan terpercaya",
            scoreWeight: 5,
          },
          {
            label: "B",
            content: "Memasang tangkapan layar pesan hoaks berukuran besar di judul dan paragraf pembuka tanpa memberi konteks fakta ilmiah hingga akhir naskah",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Menggunakan bahasa teknis medis yang rumit agar masyarakat tidak banyak bertanya dan langsung patuh pada imbauan",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Membiarkan hoaks beredar tanpa klarifikasi karena menganggap masyarakat akan menyadari sendiri kesalahannya",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Menyampaikan ancaman sanksi pidana terlebih dahulu di awal rilis tanpa menjelaskan manfaat maupun bukti uji klinis vaksin",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Teknik Truth Sandwich dalam komunikasi risiko (WHO/CDC CERC) mencegah illusory truth effect (efek psikologis ketika pengulangan mitos di awal justru membuat audiens mengingat mitosnya). Narasi klarifikasi terbaik selalu mengapit klaim keliru dengan fakta benar di pembuka dan penutup, disertai empati dan rujukan sumber ilmiah kredibel.",
        sourceNote: "CDC/WHO Crisis and Emergency Risk Communication (CERC) & Pedoman Komunikasi Risiko Pemerintah",
      },
    ],
  },

  // =========================================================================
  // 5. SKB ARSIPARIS - PAKET 2
  // =========================================================================
  {
    formasiSlug: "arsiparis",
    topicSlug: "skb-arsiparis",
    pkg: {
      slug: "skb-arsiparis-paket-2",
      title: "Latihan SKB Arsiparis (Paket 2: Arsip Elektronik SRIKANDI, Penyusutan & Preservasi)",
      description:
        "10 soal HOTS studi kasus SKB Arsiparis 2026: arsip elektronik & TTE SRIKANDI (PerANRI 6/2021), status arsip asli pasca alih media (PP 28/2012), format preservasi digital, pemusnahan & persetujuan ANRI, Original Order, Inventaris Arsip, preservasi depot, arsip vital, dan arsip terjaga.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-arsiparis-pendalaman-arsip-elektronik-srikandi",
      title: "Pendalaman SKB Arsiparis: Arsip Elektronik SRIKANDI, Alih Media, Penyusutan & Preservasi",
      summary:
        "Panduan pendalaman kompetensi teknis SKB CPNS 2026 formasi Arsiparis yang membahas pengelolaan arsip elektronik pada aplikasi SRIKANDI, legalitas alih media, dan prosedur penyusutan-pemusnahan sesuai PP 28/2012. Dilengkapi standar akuisisi dan pengolahan arsip statis, iklim depot preservasi, penyelamatan arsip vital, serta pengelolaan arsip terjaga.",
      estimatedReadMin: 8,
      orderNumber: 54,
      contentMarkdown: `Digitalisasi pemerintahan melalui Sistem Pemerintahan Berbasis Elektronik (Perpres No. 95 Tahun 2018) menuntut Arsiparis menguasai tata kelola arsip elektronik dalam aplikasi umum SRIKANDI sekaligus mematuhi prosedur hukum penyusutan, akuisisi arsip statis, dan preservasi fisik maupun digital sesuai UU Nomor 43 Tahun 2009 dan PP Nomor 28 Tahun 2012.

## 1. Pengelolaan Arsip Elektronik dan Aplikasi Umum SRIKANDI
Berdasarkan **Peraturan ANRI Nomor 6 Tahun 2021 tentang Pengelolaan Arsip Elektronik** dan **Peraturan ANRI Nomor 4 Tahun 2021 tentang Pedoman Penerapan SRIKANDI**, setiap arsip elektronik wajib memenuhi empat karakteristik baku (mengacu ISO 15489): **Autentik** (*Authentic*), **Utuh** (*Integrity*), **Andal** (*Reliable*), dan **Dapat Digunakan** (*Useable*).
- **Tanda Tangan Elektronik (TTE) Tersertifikasi:** Naskah dinas elektronik pada SRIKANDI terintegrasi dengan sertifikat elektronik Balai Sertifikasi Elektronik (BSrE-BSSN) berbasis kriptografi asimetris. TTE tersertifikasi menjamin autentisitas penanda tangan, keutuhan isi dokumen, dan nir-penyangkalan (*non-repudiation*), jauh berbeda dari sekadar menempelkan gambar pindaian tanda tangan basah.
- **Metadata Arsip Elektronik:** Penciptaan dan pemberkasan wajib merekam metadata **struktur, isi, dan konteks** yang langsung tertaut dengan Kode Klasifikasi Arsip, Jadwal Retensi Arsip (JRA), serta Sistem Klasifikasi Keamanan dan Akses Arsip Dinamis (SKKAAD).

## 2. Alih Media, Autentikasi, dan Format Preservasi Digital
Ketentuan alih media diatur tegas pada **Pasal 49 PP Nomor 28 Tahun 2012**:
- Pelaksanaan alih media wajib disertai **Berita Acara Alih Media**, **Daftar Arsip yang Dialihmediakan**, dan **autentikasi oleh pimpinan pencipta arsip**.
- **Status Arsip Asli:** Arsip kertas yang telah dialihmediakan **tetap wajib disimpan apabila masih memiliki kepentingan hukum** (seperti arsip vital, bukti hak atas tanah/aset, perjanjian strategis, atau calon arsip statis). Pemusnahan arsip fisik hanya boleh dilakukan sesuai JRA setelah kepentingan hukumnya berakhir.
- **Standar Format Preservasi:** Gunakan format terbuka tanpa degradasi (*lossless*) seperti **PDF/A (ISO 19005)** untuk dokumen teks, **TIFF tidak terkompresi** untuk citra/foto, dan **WAV** untuk audio, disertai pencatatan nilai *checksum* (misalnya SHA-256) secara berkala (*fixity check*) untuk mendeteksi kerusakan bit (*bit rot*).

## 3. Penyusutan dan Prosedur Hukum Pemusnahan Arsip (PP No. 28 Tahun 2012)
Prosedur pemusnahan arsip (Pasal 65-72 PP 28/2012) mengikuti tahapan berjenjang yang ketat:
1. Pembentukan **Panitia Penilai Arsip** (minimal pimpinan unit kearsipan sebagai ketua, pimpinan unit pengolah sebagai anggota, dan arsiparis sebagai anggota).
2. Penyeleksian arsip dengan **empat syarat kumulatif**: tidak memiliki nilai guna lagi, telah habis masa retensi dan berketerangan dimusnahkan pada JRA, tidak ada peraturan perundang-undangan yang melarang, serta **tidak berkaitan dengan penyelesaian proses suatu perkara**.
3. Permintaan persetujuan: arsip dengan jangka retensi **sekurang-kurangnya 10 tahun** di lembaga negara, Pemda, PTN, maupun BUMN/BUMD **wajib memperoleh persetujuan tertulis Kepala ANRI**; sedangkan arsip retensi di bawah 10 tahun cukup ditetapkan pimpinan pencipta arsip setelah pertimbangan tertulis panitia penilai.
4. Pelaksanaan pemusnahan total (dicacah/dibubur hingga fisik dan informasi tidak dapat dikenali lagi), wajib disaksikan sekurang-kurangnya **2 pejabat dari unit hukum dan/atau unit pengawasan (Inspektorat)**, serta dituangkan dalam Berita Acara dan Daftar Arsip Dimusnahkan yang disimpan permanen.

## 4. Akuisisi, Prinsip Pengolahan, dan Sarana Bantu Arsip Statis
Pengolahan arsip statis di lembaga kearsipan (ANRI/LKD) berpegang pada dua asas pokok: **Asas Asal Usul (*Principle of Provenance*)** dan **Asas Aturan Asli (*Principle of Original Order*)**, yakni mempertahankan struktur dan urutan pemberkasan asli pencipta arsip agar konteks administratifnya tidak hilang.

| Sarana Bantu (*Finding Aids*) | Tingkat Deskripsi & Fungsi Utama |
| :--- | :--- |
| **Guide Arsip** | Gambaran umum seluruh khazanah arsip statis pada suatu lembaga kearsipan |
| **Daftar Arsip Statis** | Senarai terstruktur tingkat berkas/item untuk penelusuran cepat oleh pengguna |
| **Inventaris Arsip** | Sarana bantu paling komprehensif: memuat pendahuluan, sejarah lembaga pencipta, riwayat arsip, skema pengaturan, deskripsi rinci, dan indeks |

## 5. Preservasi Preventif-Kuratif, Arsip Vital, dan Arsip Terjaga
- **Standar Depot Arsip Kertas (Preventif):** Suhu ruang ideal **20 derajat Celsius +- 2 derajat Celsius (18-22 C)** dan kelembapan relatif (RH) **50% +- 5% (45%-55%)**, bebas paparan sinar UV langsung.
- **Restorasi Kertas (Kuratif):** Penetralan keasaman kertas dilakukan melalui **deasidifikasi**; perlindungan kertas rapuh menggunakan **enkapsulasi plastik poliester (*mylar*)** berperekat tepi bebas asam yang bersifat *reversible* (bukan laminasi panas permanen). Untuk arsip basah pascabanjir, penyelamatan terbaik dalam 48 jam pertama adalah **pembekuan dan pengeringan beku vakum (*vacuum freeze drying*)**.
- **Arsip Vital dan Arsip Terjaga:** Perlindungan arsip vital (Perka ANRI 6/2005) memakai metode **duplikasi dan pemencaran (*dispersal*)** serta penyimpanan pada lemari/ruang tahan api-air (**vaulting**). Sementara **Arsip Terjaga** (Pasal 43 UU 43/2009: kependudukan, kewilayahan, kepulauan, perbatasan, perjanjian internasional, kontrak karya, masalah pemerintahan strategis) wajib diberkaskan, dilaporkan daftarnya, dan **diserahkan salinan autentiknya kepada ANRI paling lambat 1 tahun** setelah kegiatan.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Dalam penerapan aplikasi umum SRIKANDI, sebuah unit kerja masih mencetak surat dinas, menandatanganinya secara basah, memindainya sebagai file JPEG, atau menempelkan gambar potongan tanda tangan pimpinan pada dokumen pengolah kata tanpa sertifikat elektronik BSrE. Berdasarkan Peraturan ANRI Nomor 6 Tahun 2021 tentang Pengelolaan Arsip Elektronik, kelemahan mendasar praktik tersebut terhadap karakteristik arsip elektronik adalah...",
        options: [
          {
            label: "A",
            content: "Ukuran berkas gambar menjadi terlalu kecil sehingga sulit dibuka pada komputer spesifikasi rendah",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Dokumen tidak lagi memiliki nomor surat keluar secara otomatis di buku agenda manual",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Penggunaan gambar tanda tangan hanya dilarang untuk surat eksternal dan sah sepenuhnya untuk surat keputusan internal",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Sertifikat elektronik BSrE hanya berfungsi memperindah tata letak surat tanpa memengaruhi kekuatan pembuktian",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Tidak menjamin autentisitas, keutuhan (integrity), dan nir-penyangkalan (non-repudiation) karena tidak menggunakan Tanda Tangan Elektronik tersertifikasi dan metadata terkunci dalam sistem",
            scoreWeight: 5,
          },
        ],
        explanation:
          "PerANRI Nomor 6 Tahun 2021 dan UU ITE menegaskan bahwa gambar pindaian tanda tangan mudah disalin atau dimanipulasi tanpa terdeteksi. Hanya Tanda Tangan Elektronik (TTE) tersertifikasi (BSrE-BSSN) yang terintegrasi dengan metadata dalam SRIKANDI yang mampu membuktikan autentisitas penanda tangan, integritas dokumen terhadap perubahan, serta nir-penyangkalan secara hukum.",
        sourceNote: "Peraturan ANRI Nomor 6 Tahun 2021 tentang Pengelolaan Arsip Elektronik & PerANRI Nomor 4 Tahun 2021 (SRIKANDI)",
      },
      {
        orderNumber: 2,
        content:
          "Unit kearsipan suatu kementerian telah merampungkan kegiatan alih media berkas sertifikat aset tanah negara dan kontrak karya strategis ke format PDF/A lengkap dengan Berita Acara Alih Media, Daftar Arsip Alih Media, serta autentikasi pimpinan. Seorang staf mengusulkan agar seluruh bundel arsip kertas aslinya segera dicacah demi menghemat kapasitas rak depot. Keputusan Arsiparis Ahli Pertama yang paling tepat sesuai Pasal 49 PP Nomor 28 Tahun 2012 adalah...",
        options: [
          {
            label: "A",
            content: "Menolak pemusnahan dan tetap menyimpan arsip kertas asli karena arsip yang dialihmediakan wajib tetap disimpan apabila masih memiliki kepentingan hukum",
            scoreWeight: 5,
          },
          {
            label: "B",
            content: "Langsung mencacah arsip kertas asli hari itu juga karena autentikasi alih media otomatis menghapus fungsi hukum dokumen fisik",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Menyerahkan sertifikat kertas asli ke pihak ketiga pengelola limbah kertas tanpa persetujuan ANRI",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Membakar dokumen fisik cukup dengan disaksikan dua orang staf pengelola pemindaian",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Menyimpan salinan digital saja di penyimpanan awan publik dan melelang dokumen kertas asli sebagai koleksi",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 49 ayat (2) PP Nomor 28 Tahun 2012 secara tegas menyatakan bahwa dalam melakukan alih media, pencipta arsip wajib memperhatikan kondisi arsip dan nilai informasi; arsip yang dialihmediakan tetap disimpan untuk kepentingan hukum berdasarkan ketentuan peraturan perundang-undangan (terutama arsip vital seperti sertifikat aset dan kontrak strategis).",
        sourceNote: "Pasal 49 PP Nomor 28 Tahun 2012 tentang Pelaksanaan UU Nomor 43 Tahun 2009 tentang Kearsipan",
      },
      {
        orderNumber: 3,
        content:
          "Dalam proyek digitalisasi khazanah arsip statis foto dan naskah bersejarah agar tetap dapat dibaca secara akurat lintas dekade tanpa degradasi kompresi maupun perubahan tata letak huruf, standar format file preservasi digital dan metode pengawasan integritas bit (fixity) yang paling tepat diterapkan Arsiparis adalah...",
        options: [
          {
            label: "A",
            content: "Format DOCX untuk naskah dan JPEG terkompresi rendah untuk foto, tanpa perlu pencatatan nilai hash",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Format PPTX untuk seluruh dokumen dengan penyimpanan tunggal di flashdisk kantor",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Format GIF dan PNG terkompresi maksimal agar kapasitas penyimpanan server seminimal mungkin",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Format PDF/A (ISO 19005) untuk dokumen tekstual dan TIFF tidak terkompresi (lossless) untuk citra/foto, disertai verifikasi checksum (seperti SHA-256) berkala",
            scoreWeight: 5,
          },
          {
            label: "E",
            content: "Format PDF terproteksi kata sandi pribadi staf pengolah agar tidak dapat dibuka oleh sistem migrasi masa depan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Standar preservasi digital kearsipan (PerANRI 6/2021 & ISO 19005) mensyaratkan format mandiri dan lossless seperti PDF/A (mengunci font dan tata letak) untuk arsip tekstual serta TIFF tidak terkompresi untuk master citra/foto. Pencatatan dan audit berkala checksum (SHA-256) memastikan keutuhan bit (fixity) terhadap kerusakan media simpan.",
        sourceNote: "Peraturan ANRI Nomor 6 Tahun 2021 & Standar Preservasi Arsip Elektronik ANRI",
      },
      {
        orderNumber: 4,
        content:
          "Berdasarkan Jadwal Retensi Arsip (JRA) instansi, berkas pertanggungjawaban pengadaan konstruksi gedung tahun 2014 memiliki masa retensi 10 tahun dengan nasib akhir 'Musnah' sehingga secara kalender telah melewati masa retensi pada 2025. Namun saat penyeleksian usul musnah, diketahui proyek tersebut sedang menjadi objek audit investigatif dan sengketa perkara hukum yang belum berkekuatan hukum tetap di pengadilan. Tindakan Arsiparis yang paling tepat sesuai PP Nomor 28 Tahun 2012 adalah...",
        options: [
          {
            label: "A",
            content: "Tetap memusnahkan arsip tersebut karena batas waktu retensi 10 tahun pada JRA bersifat mutlak tanpa pengecualian",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Memusnahkan dokumen aslinya dan cukup menyisakan ringkasan berita acara rapat terakhir saja",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Menunda pemusnahan berkas tersebut hingga proses perkara hukum selesai dan berkekuatan hukum tetap, karena salah satu syarat mutlak pemusnahan arsip adalah tidak berkaitan dengan penyelesaian suatu perkara",
            scoreWeight: 5,
          },
          {
            label: "D",
            content: "Menyerahkan langsung seluruh berkas aktif sengketa ke gudang arsip statis agar bebas dari pemeriksaan aparat hukum",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Mengubah kolom nasib akhir JRA secara sepihak tanpa persetujuan pimpinan instansi maupun ANRI",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 65 ayat (2) PP Nomor 28 Tahun 2012 menetapkan empat syarat kumulatif arsip yang boleh dimusnahkan: tidak memiliki nilai guna, telah habis retensi dan berketerangan dimusnahkan berdasarkan JRA, tidak ada peraturan perundang-undangan yang melarang, dan tidak berkaitan dengan penyelesaian proses suatu perkara. Adanya sengketa hukum mewajibkan penundaan pemusnahan (legal hold).",
        sourceNote: "Pasal 65 PP Nomor 28 Tahun 2012 tentang Pelaksanaan UU Nomor 43 Tahun 2009 tentang Kearsipan",
      },
      {
        orderNumber: 5,
        content:
          "Sebuah Dinas Kabupaten akan memusnahkan 150 boks arsip pertanggungjawaban keuangan yang memiliki jangka waktu retensi 10 tahun sesuai JRA dan telah melalui penilaian Panitia Penilai Arsip. Agar pelaksanaan pemusnahan tersebut sah secara hukum berdasarkan Pasal 66-70 PP Nomor 28 Tahun 2012, persyaratan persetujuan dan saksi pemusnahan yang wajib dipenuhi adalah...",
        options: [
          {
            label: "A",
            content: "Cukup ditetapkan oleh Kepala Dinas tanpa persetujuan Kepala ANRI dan disaksikan dua petugas kebersihan gudang",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Wajib memperoleh persetujuan tertulis dari Kepala ANRI (karena retensi sekurang-kurangnya 10 tahun), dimusnahkan total hingga fisik dan informasi tidak dapat dikenali, serta disaksikan sekurang-kurangnya 2 pejabat dari unit hukum dan/atau unit pengawasan (Inspektorat)",
            scoreWeight: 5,
          },
          {
            label: "C",
            content: "Memerlukan persetujuan Ketua DPRD Kabupaten saja dan boleh dijual utuh dalam karung kepada pengepul kertas bekas",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Cukup disetujui Sekretaris Daerah tanpa persetujuan ANRI dan Berita Acara Pemusnahan dimusnahkan bersama arsipnya",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Hanya perlu melampirkan foto dokumentasi pembakaran tanpa menyusun Daftar Arsip yang Dimusnahkan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan Pasal 66 ayat (2) dan Pasal 70 PP Nomor 28 Tahun 2012, pemusnahan arsip yang memiliki retensi sekurang-kurangnya 10 tahun di lingkungan lembaga negara, Pemda, PTN, maupun BUMN/BUMD wajib mendapat persetujuan tertulis Kepala ANRI. Pemusnahan harus dilakukan secara total dan disaksikan minimal 2 pejabat dari unit hukum dan/atau pengawasan, dengan Berita Acara dan Daftar Arsip Dimusnahkan disimpan permanen.",
        sourceNote: "Pasal 66-70 PP Nomor 28 Tahun 2012 & Perka ANRI Nomor 37 Tahun 2016 tentang Pedoman Penyusutan Arsip",
      },
      {
        orderNumber: 6,
        content:
          "Saat mengolah khazanah arsip statis hasil akuisisi dari sebuah badan pemerintah yang telah dibubarkan, seorang staf teknis mengusulkan membongkar seluruh pengelompokan berkas berdasarkan unit kerja dan klasifikasi aslinya, lalu menyusunnya ulang secara kronologis tunggal dari tahun 1970 sampai 2015 agar mudah ditemukan. Alasan profesional Arsiparis menolak usulan tersebut adalah...",
        options: [
          {
            label: "A",
            content: "Menyusun arsip secara kronologis melanggar ketentuan format digitalisasi PDF/A",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Melanggar Asas Aturan Asli (Principle of Original Order), yang mewajibkan pemeliharaan susunan pemberkasan asli pencipta arsip guna menjaga konteks administratif dan keterkaitan fungsi antarberkas",
            scoreWeight: 5,
          },
          {
            label: "C",
            content: "Arsip statis dilarang diurutkan berdasarkan tahun penciptaan meskipun pada level dalam satu berkas",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Pengolahan arsip statis hanya boleh dilakukan berdasarkan abjad nama pejabat penanda tangan",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Khazanah arsip dari badan yang sudah dibubarkan wajib langsung dimusnahkan bukan diolah",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pengolahan arsip statis bertumpu pada dua prinsip kembar: Principle of Provenance (Asas Asal Usul) dan Principle of Original Order (Asas Aturan Asli). Membongkar tata susunan asli yang mencerminkan proses bisnis dan struktur unit pencipta arsip akan menghancurkan konteks pembuktian (evidential value) dari khazanah arsip tersebut.",
        sourceNote: "Peraturan Kepala ANRI Nomor 27 Tahun 2011 tentang Pedoman Penyusunan Sarana Bantu Penemuan Kembali Arsip Statis",
      },
      {
        orderNumber: 7,
        content:
          "Lembaga Kearsipan Daerah (LKD) Provinsi ingin menerbitkan sarana bantu penemuan kembali (finding aids) yang paling mendalam dan lengkap untuk satu khazanah arsip statis bersejarah, memuat pendahuluan, sejarah administratif lembaga pencipta, riwayat pengelolaan arsip, skema pengaturan, uraian deskripsi rinci berkas, serta indeks penelusuran bagi peneliti. Jenis sarana bantu yang sedang disusun tersebut adalah...",
        options: [
          { label: "A", content: "Kartu Kendali Surat Masuk", scoreWeight: 0 },
          { label: "B", content: "Jadwal Retensi Arsip (JRA) Fasilitatif", scoreWeight: 0 },
          { label: "C", content: "Buku Ekspedisi Pemindahan Arsip", scoreWeight: 0 },
          { label: "D", content: "Inventaris Arsip", scoreWeight: 5 },
          { label: "E", content: "Daftar Pencarian Arsip (DPA) Hilang", scoreWeight: 0 },
        ],
        explanation:
          "Dalam pengolahan arsip statis (Perka ANRI No. 27 Tahun 2011), Inventaris Arsip adalah sarana bantu penemuan kembali yang paling komprehensif untuk satu khazanah arsip statis, mencakup sejarah pencipta, riwayat arsip, skema pengaturan, deskripsi isi berkas secara detail, dan lampiran indeks. Guide Arsip bersifat lebih umum pada level lembaga.",
        sourceNote: "Peraturan Kepala ANRI Nomor 27 Tahun 2011 tentang Penyusunan Sarana Bantu Penemuan Kembali Arsip Statis",
      },
      {
        orderNumber: 8,
        content:
          "Hasil inspeksi ruang depot arsip statis kertas menunjukkan suhu ruangan mencapai 31 derajat Celsius dengan kelembapan relatif (RH) 78%, serta beberapa lembar peta kertas bersejarah tampak menguning dan sangat rapuh akibat tingkat keasaman tinggi. Rangkaian tindakan preservasi preventif dan kuratif yang paling tepat sesuai standar ANRI adalah...",
        options: [
          {
            label: "A",
            content: "Membuka seluruh jendela depot agar sinar matahari langsung masuk dan melaminasi panas peta rapuh dengan plastik PVC",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Menyemprotkan cairan pemutih klorin pada peta menguning dan merekatkan robekan dengan selotip bening kantor",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Mengembalikan iklim depot ke standar ideal (suhu 20 C +- 2 C dan RH 50% +- 5%), melakukan deasidifikasi untuk menetralkan asam kertas, lalu melindungi peta rapuh melalui enkapsulasi plastik poliester (mylar) yang bersifat reversible",
            scoreWeight: 5,
          },
          {
            label: "D",
            content: "Menjaga suhu depot tetap 30 derajat Celsius dengan kelembapan di atas 75% agar kertas tidak kering",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Menyetrika kertas peta dengan suhu tinggi lalu menjilidnya menggunakan lem perekat berbahan asam kuat",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Standar preservasi preventif ANRI untuk depot arsip kertas adalah suhu 20 derajat Celsius +- 2 derajat Celsius (18-22 C) dan RH 50% +- 5% (45%-55%) guna mencegah pertumbuhan jamur dan degradasi kimiawi. Secara kuratif, kertas asam dinetralkan lewat deasidifikasi dan dilindungi dengan enkapsulasi poliester (mylar) yang dapat dilepas kembali (reversible), bukan laminasi plastik panas atau selotip yang merusak kertas permanen.",
        sourceNote: "Peraturan Kepala ANRI Nomor 23 Tahun 2011 tentang Pedoman Preservasi Arsip Statis",
      },
      {
        orderNumber: 9,
        content:
          "Banjir bandang merendam ruang simpan arsip dinamis pemerintah daerah sehingga puluhan bundel sertifikat aset tanah dan naskah perjanjian vital basah kuyup. Tindakan darurat penyelamatan fisik yang paling tepat dalam 48 jam pertama sekaligus langkah pencegahan Program Arsip Vital ke depan sesuai Perka ANRI Nomor 6 Tahun 2005 adalah...",
        options: [
          {
            label: "A",
            content: "Segera membekukan arsip basah guna mencegah jamur dan lengketnya tinta untuk dikeringkan melalui metode vacuum freeze drying, serta ke depan menerapkan metode duplikasi-pemencaran (dispersal) dan penyimpanan di ruang/lemari tahan api dan air (vaulting)",
            scoreWeight: 5,
          },
          {
            label: "B",
            content: "Menjemur seluruh arsip vital basah secara langsung di bawah terik matahari dan menumpuknya di gudang lantai dasar yang sama",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Memisahkan paksa halaman kertas basah yang lengket lalu mengeringkannya dengan pengering rambut bersuhu panas maksimal",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Menunggu satu minggu hingga air surut sepenuhnya sebelum mengecek arsip basah di dalam boks karton tertutup",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Langsung memusnahkan seluruh arsip vital basah tanpa inventarisasi kerusakan dan menyimpannya hanya pada satu lokasi kantor",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Dalam 48 jam pertama pascabanjir, jamur tumbuh sangat cepat pada kertas basah; pembekuan cepat dan pengeringan beku vakum (vacuum freeze drying) adalah teknik penyelamatan terbaik tanpa merusak serat maupun melunturkan tinta (berbeda dari penjemuran matahari langsung). Program Arsip Vital (Perka ANRI 6/2005) mewajibkan perlindungan proaktif melalui duplikasi dan pemencaran (dispersal) di lokasi terpisah serta peralatan khusus tahan api/air (vaulting).",
        sourceNote: "Peraturan Kepala ANRI Nomor 6 Tahun 2005 tentang Pedoman Perlindungan, Pengamanan, dan Penyelamatan Dokumen/Arsip Vital Negara",
      },
      {
        orderNumber: 10,
        content:
          "Sebuah kementerian baru saja merampungkan naskah perjanjian kerja sama batas maritim internasional beserta peta koordinat pulau-pulau kecil terluar Indonesia. Berdasarkan Pasal 43 UU Nomor 43 Tahun 2009 tentang Kearsipan dan PP Nomor 28 Tahun 2012, kategori khusus arsip tersebut beserta kewajiban pencipta arsip kepada ANRI adalah...",
        options: [
          {
            label: "A",
            content: "Arsip Inaktif biasa; cukup disimpan di unit pengolah selama 5 tahun lalu diusulkan musnah",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Arsip Umum terbuka; wajib langsung diunggah secara utuh ke media sosial kementerian pada hari yang sama",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Arsip Fasilitatif; tidak perlu diberkaskan maupun dilaporkan ke lembaga kearsipan pusat",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Arsip Statis swasta; pencipta arsip dibebaskan dari kewajiban pelaporan daftar arsip ke ANRI",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Arsip Terjaga; pencipta arsip wajib memberkaskan, melaporkan daftar arsip terjaga, dan menyerahkan salinan autentik dari naskah asli arsip terjaga kepada ANRI paling lambat 1 tahun setelah pelaporan/pelaksanaan kegiatan",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Pasal 43 UU Nomor 43 Tahun 2009 jo. Pasal 33-34 PP Nomor 28 Tahun 2012 mendefinisikan Arsip Terjaga sebagai arsip negara yang berkaitan dengan keberadaan dan kelangsungan hidup bangsa dan negara (kependudukan, kewilayahan, kepulauan, perbatasan, perjanjian internasional, kontrak karya, masalah pemerintahan strategis). Pencipta arsip wajib melaporkan daftarnya dan menyerahkan salinan autentik ke ANRI paling lama 1 tahun.",
        sourceNote: "Pasal 43 UU Nomor 43 Tahun 2009 tentang Kearsipan & PP Nomor 28 Tahun 2012",
      },
    ],
  },
];
