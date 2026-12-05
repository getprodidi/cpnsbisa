// Curated SKB BKN 2026 Expansion - Batch 3 (4 Formasi, 40 Soal HOTS, 4 Modul Kisi-kisi)
// Covers: SDM Aparatur (ASDMA), Koperasi/Perdagangan/Bea Cukai, Pertanian/Perikanan/Veteriner, Penyuluh KB & Sosial

export const BKN_SKB_BATCH_3 = [
  {
    formasi: {
      name: "Analis & Pranata SDM Aparatur (ASDMA)",
      slug: "sdm-aparatur",
      description:
        "Kompetensi teknis UU No. 20 Tahun 2023 tentang ASN, Sistem Merit, Manajemen PNS & PPPK, PP Disiplin PNS, pengelolaan kinerja (SKP), manajemen talenta, dan jabatan fungsional.",
      iconKey: "briefcase",
    },
    topic: {
      name: "SKB SDM Aparatur (ASDMA)",
      slug: "skb-sdm-aparatur",
    },
    pkg: {
      title: "Latihan SKB Analis & Pranata SDM Aparatur (ASDMA)",
      slug: "skb-sdm-aparatur-paket-1",
      description:
        "10 soal kompetensi teknis kepegawaian ASN: UU 20/2023 ASN, Sistem Merit, PP 94/2021 Disiplin PNS, PermenPANRB 1/2023 Jabatan Fungsional, SKP PermenPANRB 6/2022, dan Manajemen Talenta.",
      durationMinutes: 15,
    },
    material: {
      title: "Kisi-kisi & Rangkuman SKB Analis & Pranata SDM Aparatur (ASDMA)",
      slug: "skb-sdm-aparatur-kisi-kisi",
      summary:
        "Rangkuman UU No. 20 Tahun 2023 tentang ASN, prinsip Sistem Merit, tingkat hukuman disiplin PP No. 94/2021, konversi predikat kinerja ke angka kredit (PermenPANRB 1/2023), dan manajemen talenta ASN.",
      estimatedReadMin: 6,
      orderNumber: 40,
      contentMarkdown: `Rumpun ini mencakup **Pranata SDM Aparatur Terampil**, **Analis SDM Aparatur Ahli Pertama**, **Asesor SDM Aparatur**, serta pengelola kepegawaian di instansi pusat maupun daerah.

## 1. UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara
Menggantikan UU No. 5 Tahun 2014 dengan 7 agenda transformasi utama:
- **Transformasi Rekrutmen & Jabatan:** fleksibilitas penetapan kebutuhan dan kesetaraan hak pengembangan bagi PNS dan PPPK.
- **Kemudahan Mobilitas Talenta Nasional:** mengisi kesenjangan talenta antarinstansi dan antardaerah (termasuk wilayah 3T).
- **Percepatan Pengembangan Kompetensi:** pergeseran dari pendekatan klasikal menjadi pembelajaran terintegrasi (*corporate university* dan *experiential learning*).
- **Penataan Tenaga Non-ASN** serta **Digitalisasi Manajemen ASN** terintegrasi secara nasional.
- **Core Values ASN BerAKHLAK:** Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif.

## 2. Sistem Merit & Manajemen Talenta
- **Sistem Merit:** kebijakan dan manajemen ASN berdasarkan **kualifikasi, kompetensi, dan kinerja** secara adil dan wajar tanpa membedakan latar belakang politik, ras, warna kulit, agama, asal-usul, jenis kelamin, status pernikahan, umur, atau kondisi kecacatan.
- **Kotak Manajemen Talenta (9-Box Grid):** memetakan pegawai berdasarkan sumbu **Kinerja** dan **Potensi**; kotak 9 merupakan kelompok rencana suksesi prioritas.

## 3. Pengelolaan Kinerja & Jabatan Fungsional Terbaru
- **PermenPANRB No. 6 Tahun 2022:** penilaian kinerja pegawai terdiri atas **Hasil Kerja** (ekspektasi pimpinan) dan **Perilaku Kerja** (BerAKHLAK), menghasilkan predikat *Sangat Baik, Baik, Butuh Perbaikan, Kurang, Sangat Kurang*.
- **PermenPANRB No. 1 Tahun 2023 tentang Jabatan Fungsional:** menghapus penghitungan DUPAK berbasis butir kegiatan administratif; **Angka Kredit (AK)** kini diperoleh langsung melalui konversi **Predikat Kinerja Tahunan** (misalnya Sangat Baik = 150%, Baik = 100%, Butuh Perbaikan = 75%, Kurang = 50%, Sangat Kurang = 25% dari koefisien tahunan).

## 4. Disiplin PNS (PP No. 94 Tahun 2021)
| Tingkat Hukuman | Jenis Hukuman | Contoh Pelanggaran Masuk Kerja Tanpa Alasan Sah (Kumulatif 1 Tahun) |
| :--- | :--- | :--- |
| **Ringan** | Teguran lisan, teguran tertulis, pernyataan tidak puas secara tertulis | 3 hari (lisan), 4-6 hari (tertulis), 7-10 hari (tidak puas tertulis) |
| **Sedang** | Pemotongan tunjangan kinerja 25% (6, 9, atau 12 bulan) | 11-13 hari (6 bln), 14-16 hari (9 bln), 17-20 hari (12 bln) |
| **Berat** | Penurunan jabatan setingkat lebih rendah 12 bln, pembebasan dari jabatan ke pelaksana 12 bln, pemberhentian dengan hormat tidak atas permintaan sendiri (PDHTAPS) | 21-24 hari (turun jabatan), 25-27 hari (bebas jabatan), >= 28 hari kumulatif atau 10 hari kerja berturut-turut (PDHTAPS) |`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Menurut UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara, manajemen ASN diselenggarakan berdasarkan Sistem Merit yang menilai dan menetapkan kebijakan kepegawaian berdasarkan tiga pilar utama, yaitu...",
        options: [
          { label: "A", content: "Senioritas, masa kerja golongan, dan kedekatan struktural", scoreWeight: 0 },
          { label: "B", content: "Kualifikasi, kompetensi, dan kinerja secara adil tanpa diskriminasi", scoreWeight: 5 },
          { label: "C", content: "Usia produktif, asal daerah, dan tingkat pendidikan formal semata", scoreWeight: 0 },
          { label: "D", content: "Loyalitas politik, rekomendasi atasan, dan golongan ruang", scoreWeight: 0 },
          { label: "E", content: "Hasil wawancara akhir, kelengkapan berkas, dan status kepegawaian", scoreWeight: 0 },
        ],
        explanation:
          "Sistem Merit dalam UU No. 20 Tahun 2023 menegaskan pengelolaan ASN berbasis kualifikasi, kompetensi, dan kinerja secara objektif, adil, dan nondiskriminatif.",
        sourceNote: "UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara",
      },
      {
        orderNumber: 2,
        content:
          "Perubahan fundamental dalam PermenPANRB No. 1 Tahun 2023 tentang Jabatan Fungsional dibanding regulasi lama terkait perolehan Angka Kredit (AK) pejabat fungsional adalah...",
        options: [
          { label: "A", content: "Pejabat fungsional wajib menyusun DUPAK per butir kegiatan setiap 6 bulan secara manual", scoreWeight: 0 },
          { label: "B", content: "Angka Kredit diperoleh langsung dari konversi Predikat Kinerja tahunan (SKP) tanpa menyusun DUPAK berbasis butir kegiatan", scoreWeight: 5 },
          { label: "C", content: "Kenaikan pangkat pejabat fungsional tidak lagi membutuhkan evaluasi kinerja sama sekali", scoreWeight: 0 },
          { label: "D", content: "Seluruh pejabat fungsional otomatis disetarakan menjadi pejabat struktural eselon IV", scoreWeight: 0 },
          { label: "E", content: "Penilaian angka kredit hanya dapat dilakukan oleh BKN Pusat di Jakarta", scoreWeight: 0 },
        ],
        explanation:
          "PermenPANRB No. 1 Tahun 2023 mentransformasi pengelolaan jabatan fungsional: penyusunan DUPAK butir kegiatan dihapus dan diganti konversi langsung dari Predikat Kinerja tahunan ke Angka Kredit.",
        sourceNote: "PermenPANRB No. 1 Tahun 2023 tentang Jabatan Fungsional",
      },
      {
        orderNumber: 3,
        content:
          "Berdasarkan PP No. 94 Tahun 2021 tentang Disiplin PNS, seorang PNS yang tidak masuk kerja tanpa alasan yang sah secara terus-menerus selama 10 hari kerja berturut-turut dijatuhi hukuman disiplin berupa...",
        options: [
          { label: "A", content: "Teguran tertulis dari atasan langsung", scoreWeight: 0 },
          { label: "B", content: "Pemotongan tunjangan kinerja sebesar 25% selama 6 bulan", scoreWeight: 0 },
          { label: "C", content: "Penurunan jabatan setingkat lebih rendah selama 12 bulan", scoreWeight: 0 },
          { label: "D", content: "Pemberhentian dengan hormat tidak atas permintaan sendiri sebagai PNS", scoreWeight: 5 },
          { label: "E", content: "Penundaan kenaikan gaji berkala selama 1 tahun", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 11 ayat (2) huruf d angka 4 PP No. 94 Tahun 2021 menetapkan bahwa tidak masuk kerja tanpa alasan sah secara terus-menerus selama 10 hari kerja (atau 28 hari kerja kumulatif dalam 1 tahun) berakibat pemberhentian dengan hormat tidak atas permintaan sendiri.",
        sourceNote: "PP No. 94 Tahun 2021 tentang Disiplin PNS",
      },
      {
        orderNumber: 4,
        content:
          "Dalam PermenPANRB No. 6 Tahun 2022 tentang Pengelolaan Kinerja Pegawai ASN, penetapan Predikat Kinerja Pegawai dihasilkan dari pemetaan kuadran dua komponen utama, yaitu...",
        options: [
          { label: "A", content: "Kehadiran fisik di kantor dan jumlah sertifikat diklat", scoreWeight: 0 },
          { label: "B", content: "Hasil Kerja terhadap ekspektasi pimpinan dan Perilaku Kerja berbasis BerAKHLAK", scoreWeight: 5 },
          { label: "C", content: "Realisasi serapan anggaran dan skor tes psikologi tahunan", scoreWeight: 0 },
          { label: "D", content: "Nilai SKD saat rekrutmen dan lama masa kerja golongan", scoreWeight: 0 },
          { label: "E", content: "Penilaian rekan sejawat semata tanpa keterlibatan atasan langsung", scoreWeight: 0 },
        ],
        explanation:
          "PermenPANRB No. 6 Tahun 2022 menilai kinerja pegawai berdasarkan Hasil Kerja (di atas/sesuai/di bawah ekspektasi) dan Perilaku Kerja (Core Values BerAKHLAK) untuk menentukan predikat kinerja.",
        sourceNote: "PermenPANRB No. 6 Tahun 2022 tentang Pengelolaan Kinerja ASN",
      },
      {
        orderNumber: 5,
        content:
          "Jika seorang Pranata SDM Aparatur Terampil (koefisien Angka Kredit tahunan 5) memperoleh Predikat Kinerja 'Sangat Baik' pada evaluasi kinerja tahunan, persentase pengali konversi Angka Kredit sesuai PermenPANRB No. 1 Tahun 2023 adalah...",
        options: [
          { label: "A", content: "75% dari koefisien tahunan", scoreWeight: 0 },
          { label: "B", content: "100% dari koefisien tahunan", scoreWeight: 0 },
          { label: "C", content: "125% dari koefisien tahunan", scoreWeight: 0 },
          { label: "D", content: "150% dari koefisien tahunan", scoreWeight: 5 },
          { label: "E", content: "200% dari koefisien tahunan", scoreWeight: 0 },
        ],
        explanation:
          "Konversi Predikat Kinerja ke Angka Kredit menurut PermenPANRB No. 1 Tahun 2023: Sangat Baik = 150%, Baik = 100%, Butuh Perbaikan = 75%, Kurang = 50%, dan Sangat Kurang = 25%.",
        sourceNote: "PermenPANRB No. 1 Tahun 2023 & Peraturan BKN No. 3 Tahun 2023",
      },
      {
        orderNumber: 6,
        content:
          "Dalam penerapan Manajemen Talenta ASN menggunakan matriks 9 kotak (9-box talent grid), dua sumbu yang dipakai untuk memetakan pegawai adalah...",
        options: [
          { label: "A", content: "Sumbu Pangkat/Golongan dan Sumbu Usia", scoreWeight: 0 },
          { label: "B", content: "Sumbu Kinerja dan Sumbu Potensi", scoreWeight: 5 },
          { label: "C", content: "Sumbu Masa Kerja dan Sumbu Tingkat Pendidikan", scoreWeight: 0 },
          { label: "D", content: "Sumbu Gaji Pokok dan Sumbu Tunjangan Kinerja", scoreWeight: 0 },
          { label: "E", content: "Sumbu Jumlah Diklat dan Sumbu Jumlah Penghargaan", scoreWeight: 0 },
        ],
        explanation:
          "Pemetaan talenta ASN (PermenPANRB No. 3 Tahun 2020) menggunakan sumbu Kinerja dan sumbu Potensi; pegawai pada kotak 9 (kinerja di atas ekspektasi dan potensi tinggi) masuk kelompok rencana suksesi utama.",
        sourceNote: "PermenPANRB No. 3 Tahun 2020 tentang Manajemen Talenta ASN",
      },
      {
        orderNumber: 7,
        content:
          "Sebelum menyusun formasi kebutuhan pegawai ASN suatu instansi, Analis SDM Aparatur terlebih dahulu menyusun Analisis Jabatan (Anjab) dan Analisis Beban Kerja (ABK). Keluaran langsung dari Anjab yang merangkum uraian tugas, bahan kerja, perangkat kerja, serta syarat jabatan disebut...",
        options: [
          { label: "A", content: "Peta Proses Bisnis Instansi", scoreWeight: 0 },
          { label: "B", content: "Informasi Jabatan (Infojab)", scoreWeight: 5 },
          { label: "C", content: "Daftar Urut Kepangkatan (DUK)", scoreWeight: 0 },
          { label: "D", content: "Perjanjian Kinerja (PK)", scoreWeight: 0 },
          { label: "E", content: "Berita Acara Pelantikan", scoreWeight: 0 },
        ],
        explanation:
          "Sesuai PermenPANRB No. 1 Tahun 2020, keluaran Analisis Jabatan adalah Informasi Jabatan (Infojab) dan Peta Jabatan, sedangkan ABK menghitung jumlah kebutuhan pegawai secara objektif berdasarkan beban kerja riil.",
        sourceNote: "PermenPANRB No. 1 Tahun 2020 tentang Pedoman Anjab dan ABK",
      },
      {
        orderNumber: 8,
        content:
          "Dalam manajemen PNS (PP No. 11 Tahun 2017 jo. PP No. 17 Tahun 2020), PNS yang ingin menduduki Jabatan Pimpinan Tinggi (JPT) Pratama wajib mengikuti mekanisme...",
        options: [
          { label: "A", content: "Penunjukan langsung oleh pejabat eselon III tanpa seleksi", scoreWeight: 0 },
          { label: "B", content: "Seleksi terbuka dan kompetitif atau melalui manajemen talenta instansi yang telah mendapat persetujuan penerapan sistem merit", scoreWeight: 5 },
          { label: "C", content: "Pemilihan suara oleh seluruh pegawai pelaksana di unit kerja", scoreWeight: 0 },
          { label: "D", content: "Ujian dinas tingkat I khusus pegawai golongan II", scoreWeight: 0 },
          { label: "E", content: "Mutasi otomatis berdasarkan urutan nomor induk pegawai terkecil", scoreWeight: 0 },
        ],
        explanation:
          "Pengisian JPT dilakukan secara terbuka dan kompetitif di kalangan PNS yang memenuhi syarat, atau melalui kelompok rencana suksesi dari manajemen talenta pada instansi berpredikat sistem merit baik/sangat baik.",
        sourceNote: "UU No. 20 Tahun 2023 & PP No. 17 Tahun 2020",
      },
      {
        orderNumber: 9,
        content:
          "Perbedaan penting jenis hukuman disiplin tingkat sedang pada PP No. 94 Tahun 2021 dibanding PP No. 53 Tahun 2010 yang lama adalah...",
        options: [
          { label: "A", content: "Hukuman sedang berupa penundaan gaji berkala diganti menjadi pemotongan tunjangan kinerja sebesar 25% selama 6, 9, atau 12 bulan", scoreWeight: 5 },
          { label: "B", content: "Hukuman sedang dihapus seluruhnya sehingga langsung masuk hukuman berat", scoreWeight: 0 },
          { label: "C", content: "Hukuman sedang hanya berupa teguran lisan dari kepala bagian", scoreWeight: 0 },
          { label: "D", content: "Hukuman sedang mewajibkan mutasi ke luar pulau selama 5 tahun", scoreWeight: 0 },
          { label: "E", content: "Hukuman sedang dijatuhkan oleh Pengadilan Tata Usaha Negara", scoreWeight: 0 },
        ],
        explanation:
          "PP No. 94 Tahun 2021 mengubah hukuman disiplin tingkat sedang menjadi pemotongan tunjangan kinerja sebesar 25% selama 6 bulan, 9 bulan, atau 12 bulan (menggantikan penundaan KGB/KP pada PP 53/2010).",
        sourceNote: "PP No. 94 Tahun 2021 tentang Disiplin PNS",
      },
      {
        orderNumber: 10,
        content:
          "Ketika menghadapi masa kampanye Pemilu/Pilkada, seorang ASN mengunggah foto di media sosial sambil berpose simbol jari yang identik dengan nomor urut pasangan calon tertentu dan menuliskan ajakan memilih. Sebagai Pranata SDM Aparatur, analisis paling tepat atas tindakan tersebut adalah...",
        options: [
          { label: "A", content: "Diperbolehkan asalkan diunggah menggunakan akun pribadi di luar jam kerja", scoreWeight: 0 },
          { label: "B", content: "Melanggar asas netralitas ASN dalam UU ASN serta SKB Netralitas ASN dan dapat dikenai sanksi kode etik maupun hukuman disiplin", scoreWeight: 5 },
          { label: "C", content: "Hanya dilarang bagi pejabat eselon I dan II, sedangkan staf pelaksana bebas berkampanye", scoreWeight: 0 },
          { label: "D", content: "Dianggap sah selama tidak mengenakan seragam Korpri pada foto tersebut", scoreWeight: 0 },
          { label: "E", content: "Tidak memiliki konsekuensi apa pun karena termasuk kebebasan berekspresi mutlak", scoreWeight: 0 },
        ],
        explanation:
          "Pegawai ASN wajib menjaga netralitas dan dilarang memberikan dukungan kepada peserta Pemilu/Pilkada baik langsung maupun lewat media sosial (posting, like, comment, share, atau pose simbol pasangan calon).",
        sourceNote: "UU No. 20 Tahun 2023 & SKB Netralitas Pegawai ASN",
      },
    ],
  },

  {
    formasi: {
      name: "Pengawas Koperasi, Perdagangan & Bea Cukai",
      slug: "koperasi-perdagangan-cukai",
      description:
        "Kompetensi teknis perkoperasian (UU 25/1992, RAT, SHU, KSP), pengawasan perdagangan & metrologi legal (UU 7/2014, UU 2/1981, perlindungan konsumen), serta kepabeanan dan cukai (DJBC).",
      iconKey: "scale",
    },
    topic: {
      name: "SKB Koperasi, Perdagangan & Bea Cukai",
      slug: "skb-koperasi-perdagangan-cukai",
    },
    pkg: {
      title: "Latihan SKB Pengawas Koperasi, Perdagangan & Bea Cukai",
      slug: "skb-koperasi-perdagangan-cukai-paket-1",
      description:
        "10 soal kompetensi teknis ekonomi-regulasi: UU 25/1992 Perkoperasian, pemeriksaan kesehatan KSP, UU 7/2014 Perdagangan, metrologi legal/tera ulang, perlindungan konsumen, kepabeanan & cukai.",
      durationMinutes: 15,
    },
    material: {
      title: "Kisi-kisi & Rangkuman SKB Pengawas Koperasi, Perdagangan & Bea Cukai",
      slug: "skb-koperasi-perdagangan-cukai-kisi-kisi",
      summary:
        "Rangkuman perangkat organisasi & pengawasan Koperasi (UU 25/1992), pengawasan barang beredar, SNI & metrologi legal (UU 7/2014 & UU 2/1981), serta 4 peran DJBC, jalur kepabeanan, dan Barang Kena Cukai (BKC).",
      estimatedReadMin: 6,
      orderNumber: 41,
      contentMarkdown: `Rumpun ini mencakup **Pengawas Koperasi**, **Pengawas Perdagangan**, **Penera**, **Penguji Mutu Barang**, **Analis Perdagangan**, serta **Petugas & Pemeriksa Bea dan Cukai**.

## 1. Pengawasan Koperasi (UU No. 25 Tahun 1992 & PermenkopUKM)
- **Perangkat Organisasi Koperasi:** (1) **Rapat Anggota** (pemegang kekuasaan tertinggi), (2) **Pengurus** (pengelola), dan (3) **Pengawas** (pengawas internal).
- **Prinsip Utama Koperasi:** keanggotaan sukarela & terbuka, pengelolaan demokratis (*one member one vote*), pembagian **Sisa Hasil Usaha (SHU)** secara adil sebanding besarnya jasa usaha masing-masing anggota, pemberian balas jasa terbatas terhadap modal, dan kemandirian.
- **Pemeriksaan Kesehatan KSP/USP:** mencakup 4 aspek utama (Tata Kelola, Profil Risiko, Kinerja Keuangan, dan Permodalan) dengan predikat *Sehat, Cukup Sehat, Dalam Pengawasan, Dalam Pengawasan Khusus*.

## 2. Pengawasan Perdagangan, SNI & Metrologi Legal
- **UU No. 7 Tahun 2014 tentang Perdagangan:** mengatur perdagangan dalam negeri, luar negeri, standardisasi (**SNI wajib**), pengawasan barang beredar & jasa, serta stabilisasi harga barang kebutuhan pokok.
- **UU No. 2 Tahun 1981 tentang Metrologi Legal:** mewajibkan **tera** dan **tera ulang** atas Alat Ukur, Takar, Timbang, dan Perlengkapannya (UTTP) yang dipakai dalam transaksi perdagangan demi kebenaran pengukuran dan perlindungan konsumen.
- **UU No. 8 Tahun 1999 tentang Perlindungan Konsumen:** melindungi hak konsumen atas keamanan, informasi benar/jujur (label bahasa Indonesia, tanggal kedaluwarsa, izin edar), dan ganti rugi.

## 3. Kepabeanan & Cukai (UU No. 17/2006 & UU No. 39/2007)
- **4 Fungsi Utama Bea Cukai (DJBC):**
  1. *Revenue Collector* (penerimaan negara dari bea masuk, bea keluar, dan cukai)
  2. *Trade Facilitator* (kelancaran arus barang ekspor-impor)
  3. *Industrial Assistance* (dukungan industri dalam negeri, mis. fasilitas Kawasan Berikat / KITE)
  4. *Community Protector* (melindungi masyarakat dari barang ilegal/berbahaya seperti narkotika, rokok ilegal, barang lartas)
- **Barang Kena Cukai (BKC) di Indonesia:** Etil Alkohol (EA), Minuman Mengandung Etil Alkohol (MMEA), dan Hasil Tembakau (rokok, cerutu, vape/HPTL).
- **Jalur Pengeluaran Barang Impor:** Jalur Hijau (tanpa pemeriksaan fisik/dokumen sebelum SPPB), Jalur Kuning (penelitian dokumen sebelum SPPB), Jalur Merah (pemeriksaan fisik dan penelitian dokumen sebelum SPPB).`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Menurut UU No. 25 Tahun 1992 tentang Perkoperasian, pemegang kekuasaan tertinggi dalam tata kelola organisasi koperasi adalah...",
        options: [
          { label: "A", content: "Ketua Pengurus Koperasi", scoreWeight: 0 },
          { label: "B", content: "Dewan Pengawas Internal", scoreWeight: 0 },
          { label: "C", content: "Rapat Anggota", scoreWeight: 5 },
          { label: "D", content: "Dinas Koperasi Provinsi setempat", scoreWeight: 0 },
          { label: "E", content: "Anggota dengan simpanan sukarela terbesar", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 22 UU No. 25 Tahun 1992 menegaskan bahwa Rapat Anggota merupakan pemegang kekuasaan tertinggi dalam koperasi dengan prinsip demokrasi satu anggota satu suara.",
        sourceNote: "UU No. 25 Tahun 1992 tentang Perkoperasian",
      },
      {
        orderNumber: 2,
        content:
          "Dalam pemeriksaan oleh Pengawas Koperasi, sebuah Koperasi Simpan Pinjam (KSP) ditemukan menghimpun dana dari masyarakat umum non-anggota dalam skala besar tanpa izin usaha perbankan. Temuan tersebut merupakan pelanggaran serius terhadap prinsip koperasi karena...",
        options: [
          { label: "A", content: "KSP hanya diperbolehkan melayani pinjaman bagi pegawai negeri", scoreWeight: 0 },
          { label: "B", content: "KSP pada prinsipnya bersifat closed-loop (dari, oleh, dan untuk anggota), bukan menghimpun dana masyarakat umum layaknya bank", scoreWeight: 5 },
          { label: "C", content: "KSP dilarang memiliki simpanan wajib dari anggotanya sendiri", scoreWeight: 0 },
          { label: "D", content: "KSP hanya boleh membagikan SHU kepada pengurus", scoreWeight: 0 },
          { label: "E", content: "KSP tidak boleh melakukan pembukuan akuntansi tahunan", scoreWeight: 0 },
        ],
        explanation:
          "Usaha simpan pinjam koperasi menganut prinsip closed-loop (dari anggota, oleh anggota, dan untuk anggota). Menghimpun dana dari masyarakat luas non-anggota melanggar UU Perkoperasian dan UU P2SK (open-loop masuk ranah OJK).",
        sourceNote: "UU No. 25/1992, UU P2SK & PermenkopUKM Pengawasan Koperasi",
      },
      {
        orderNumber: 3,
        content:
          "Pembagian Sisa Hasil Usaha (SHU) koperasi yang adil sesuai prinsip perkoperasian dilakukan berdasarkan...",
        options: [
          { label: "A", content: "Dibagi sama rata mutlak tanpa memperhatikan transaksi maupun simpanan", scoreWeight: 0 },
          { label: "B", content: "Sebanding dengan besarnya jasa usaha (transaksi) dan partisipasi modal masing-masing anggota", scoreWeight: 5 },
          { label: "C", content: "Sepenuhnya diberikan kepada pemilik modal awal pendiri koperasi", scoreWeight: 0 },
          { label: "D", content: "Ditentukan secara subjektif oleh ketua pengurus di luar Rapat Anggota", scoreWeight: 0 },
          { label: "E", content: "Diambil seluruhnya sebagai bonus manajer profesional", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 5 ayat (1) huruf c UU No. 25 Tahun 1992 menyatakan pembagian SHU dilakukan secara adil sebanding dengan besarnya jasa usaha masing-masing anggota, serta balas jasa modal yang terbatas.",
        sourceNote: "UU No. 25 Tahun 1992 tentang Perkoperasian",
      },
      {
        orderNumber: 4,
        content:
          "Seorang Penera/Pengawas Kemetrologian menemukan pompa ukur BBM di SPBU yang segel tera-nya rusak dan hasil pengujian takaran menyimpang jauh melebihi Batas Kesalahan yang Diizinkan (BKD) sehingga merugikan pembeli. Landasan hukum utama pengawasan tera dan tera ulang alat ukur tersebut adalah...",
        options: [
          { label: "A", content: "UU No. 2 Tahun 1981 tentang Metrologi Legal", scoreWeight: 5 },
          { label: "B", content: "UU No. 41 Tahun 1999 tentang Kehutanan", scoreWeight: 0 },
          { label: "C", content: "UU No. 17 Tahun 2006 tentang Kepabeanan", scoreWeight: 0 },
          { label: "D", content: "UU No. 43 Tahun 2009 tentang Kearsipan", scoreWeight: 0 },
          { label: "E", content: "UU No. 28 Tahun 2014 tentang Hak Cipta", scoreWeight: 0 },
        ],
        explanation:
          "UU No. 2 Tahun 1981 tentang Metrologi Legal mengatur kewajiban tera, tera ulang, pengawasan UTTP, serta sanksi pidana/administratif atas kecurangan ukuran/takaran dalam perdagangan.",
        sourceNote: "UU No. 2 Tahun 1981 tentang Metrologi Legal",
      },
      {
        orderNumber: 5,
        content:
          "Dalam pengawasan barang beredar oleh Pengawas Perdagangan, produk helm pengendara motor impor yang dijual di pasaran wajib memenuhi persyaratan Standar Nasional Indonesia (SNI) secara wajib dan mencantumkan label berbahasa Indonesia. Tujuan utama kewajiban SNI wajib tersebut adalah...",
        options: [
          { label: "A", content: "Melarang seluruh produk impor masuk ke Indonesia secara permanen", scoreWeight: 0 },
          { label: "B", content: "Melindungi keselamatan, keamanan, dan kesehatan konsumen (K3L) serta menciptakan persaingan usaha yang sehat", scoreWeight: 5 },
          { label: "C", content: "Menaikkan harga jual eceran agar keuntungan distributor bertambah", scoreWeight: 0 },
          { label: "D", content: "Menggantikan kewajiban pembayaran pajak pertambahan nilai", scoreWeight: 0 },
          { label: "E", content: "Menghapus kewajiban garansi purnajual produsen", scoreWeight: 0 },
        ],
        explanation:
          "Sesuai UU No. 7 Tahun 2014 tentang Perdagangan dan UU No. 20 Tahun 2014 tentang Standardisasi, pemberlakuan SNI wajib ditujukan untuk aspek K3L (Keamanan, Keselamatan, Kesehatan, dan Kelestarian Fungsi Lingkungan Hidup).",
        sourceNote: "UU No. 7 Tahun 2014 tentang Perdagangan",
      },
      {
        orderNumber: 6,
        content:
          "Dalam empat peran strategis Direktorat Jenderal Bea dan Cukai (DJBC), tindakan petugas menggagalkan penyelundupan narkotika di bandara internasional dan menindak peredaran rokok ilegal tanpa pita cukai merupakan wujud nyata peran...",
        options: [
          { label: "A", content: "Trade Facilitator", scoreWeight: 0 },
          { label: "B", content: "Industrial Assistance", scoreWeight: 0 },
          { label: "C", content: "Community Protector", scoreWeight: 5 },
          { label: "D", content: "Monetary Stabilizer", scoreWeight: 0 },
          { label: "E", content: "Market Regulator", scoreWeight: 0 },
        ],
        explanation:
          "Peran Community Protector dilaksanakan DJBC untuk melindungi masyarakat Indonesia dari masuknya barang ilegal, berbahaya, terlarang, dan tidak memenuhi ketentuan kepabeanan/cukai.",
        sourceNote: "UU No. 17 Tahun 2006 tentang Kepabeanan & Profil Tugas DJBC",
      },
      {
        orderNumber: 7,
        content:
          "Berdasarkan UU No. 11 Tahun 1995 jo. UU No. 39 Tahun 2007 tentang Cukai, tiga kelompok barang yang saat ini ditetapkan sebagai Barang Kena Cukai (BKC) di Indonesia adalah...",
        options: [
          { label: "A", content: "Bahan bakar minyak, kendaraan mewah, dan emas batangan", scoreWeight: 0 },
          { label: "B", content: "Etil alkohol (etanol), minuman yang mengandung etil alkohol (MMEA), dan hasil tembakau", scoreWeight: 5 },
          { label: "C", content: "Gula pasir, beras impor, dan minyak goreng sawit", scoreWeight: 0 },
          { label: "D", content: "Perangkat elektronik impor, kosmetik, dan tekstil", scoreWeight: 0 },
          { label: "E", content: "Batu bara, nikel olahan, dan kayu gelondongan", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 4 ayat (1) UU Cukai menetapkan 3 jenis Barang Kena Cukai: etil alkohol/etanol, minuman mengandung etil alkohol (MMEA), dan hasil tembakau (sigaret, cerutu, rokok daun, tembakau iris, hasil pengolahan tembakau lainnya).",
        sourceNote: "UU No. 39 Tahun 2007 tentang Cukai",
      },
      {
        orderNumber: 8,
        content:
          "Dalam prosedur impor kepabeanan berbasis manajemen risiko, barang impor milik importir berisiko tinggi atau komoditas berisiko tinggi yang ditetapkan masuk 'Jalur Merah' mengharuskan petugas Bea Cukai melakukan...",
        options: [
          { label: "A", content: "Penerbitan SPPB secara otomatis tanpa pemeriksaan apa pun", scoreWeight: 0 },
          { label: "B", content: "Penelitian dokumen saja tanpa membuka kontainer", scoreWeight: 0 },
          { label: "C", content: "Pemeriksaan fisik barang dan penelitian dokumen sebelum penerbitan Surat Persetujuan Pengeluaran Barang (SPPB)", scoreWeight: 5 },
          { label: "D", content: "Pemusnahan langsung seluruh barang impor di pelabuhan", scoreWeight: 0 },
          { label: "E", content: "Pembebasan bea masuk sebesar 100% secara otomatis", scoreWeight: 0 },
        ],
        explanation:
          "Pada Jalur Merah, barang impor wajib menjalani pemeriksaan fisik dan penelitian dokumen sebelum SPPB diterbitkan, sedangkan Jalur Kuning hanya penelitian dokumen, dan Jalur Hijau langsung SPPB tanpa pemeriksaan fisik awal.",
        sourceNote: "UU Kepabeanan & PMK Tata Laksana Kepabeanan di Bidang Impor",
      },
      {
        orderNumber: 9,
        content:
          "Fasilitas kepabeanan berupa penangguhan bea masuk dan tidak dipungut pajak dalam rangka impor (PDRI) atas bahan baku impor yang diolah di kawasan khusus untuk kemudian hasil produksinya terutama diekspor disebut...",
        options: [
          { label: "A", content: "Jalur Prioritas Domestik", scoreWeight: 0 },
          { label: "B", content: "Kawasan Berikat (Bonded Zone)", scoreWeight: 5 },
          { label: "C", content: "Zona Perdagangan Bebas Ritel", scoreWeight: 0 },
          { label: "D", content: "Gudang Lelang Negara", scoreWeight: 0 },
          { label: "E", content: "Cukai Berbasis Tarif Advalorum", scoreWeight: 0 },
        ],
        explanation:
          "Kawasan Berikat adalah Tempat Penimbunan Berikat untuk menimbun barang impor dan/atau barang lokal guna diolah atau digabungkan sebelum diekspor/diimpor untuk dipakai, sebagai wujud peran Industrial Assistance DJBC.",
        sourceNote: "UU No. 17 Tahun 2006 & PMK tentang Kawasan Berikat",
      },
      {
        orderNumber: 10,
        content:
          "Menurut UU No. 8 Tahun 1999 tentang Perlindungan Konsumen, pencantuman klausula baku oleh pelaku usaha pada struk belanja bertuliskan 'Barang yang sudah dibeli tidak dapat ditukar atau dikembalikan meskipun cacat produksi' bersifat...",
        options: [
          { label: "A", content: "Sah dan mengikat penuh selama dicetak dengan huruf tebal", scoreWeight: 0 },
          { label: "B", content: "Dilarang dan batal demi hukum karena mengalihkan tanggung jawab pelaku usaha atas barang cacat", scoreWeight: 5 },
          { label: "C", content: "Hanya berlaku untuk pembelian secara tunai", scoreWeight: 0 },
          { label: "D", content: "Diperbolehkan khusus bagi usaha mikro dan ritel modern", scoreWeight: 0 },
          { label: "E", content: "Menghapus hak konsumen untuk melapor ke BPSK", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 18 UU No. 8 Tahun 1999 melarang pelaku usaha mencantumkan klausula baku yang menyatakan pengalihan tanggung jawab atau penolakan penyerahan kembali barang cacat; klausula tersebut dinyatakan batal demi hukum.",
        sourceNote: "UU No. 8 Tahun 1999 tentang Perlindungan Konsumen",
      },
    ],
  },

  {
    formasi: {
      name: "Penyuluh Pertanian, Perikanan & Medik Veteriner",
      slug: "pertanian-perikanan-veteriner",
      description:
        "Kompetensi teknis penyuluhan (UU 16/2006 SP3K), budi daya & Pengendalian Hama Terpadu (PHT), perikanan berkelanjutan (UU 45/2009), kesehatan hewan/zoonosis (Medik Veteriner), serta karantina.",
      iconKey: "briefcase",
    },
    topic: {
      name: "SKB Pertanian, Perikanan & Veteriner",
      slug: "skb-pertanian-perikanan-veteriner",
    },
    pkg: {
      title: "Latihan SKB Penyuluh Pertanian, Perikanan & Medik Veteriner",
      slug: "skb-pertanian-perikanan-veteriner-paket-1",
      description:
        "10 soal kompetensi teknis pangan & hayati: UU 16/2006 SP3K, metode penyuluhan, PHT, pupuk berimbang, IUU Fishing, biosekuriti/zoonosis, NKV, One Health, dan Karantina (UU 21/2019).",
      durationMinutes: 15,
    },
    material: {
      title: "Kisi-kisi & Rangkuman SKB Penyuluh Pertanian, Perikanan & Medik Veteriner",
      slug: "skb-pertanian-perikanan-veteriner-kisi-kisi",
      summary:
        "Rangkuman sistem penyuluhan SP3K (UU 16/2006), prinsip Pengendalian Hama Terpadu (PHT), pengelolaan perikanan & penanggulangan IUU Fishing, kesehatan hewan/zoonosis/One Health, serta tindakan karantina 8P (UU 21/2019).",
      estimatedReadMin: 6,
      orderNumber: 42,
      contentMarkdown: `Rumpun ini melayani formasi **Penyuluh Pertanian**, **Pengendali OPT**, **Penyuluh Perikanan**, **Pengawas Perikanan**, **Medik & Paramedik Veteriner**, serta **Analis & Pemeriksa Karantina Hewan, Ikan, dan Tumbuhan**.

## 1. Sistem Penyuluhan (UU No. 16 Tahun 2006 tentang SP3K)
- **Tujuan Penyuluhan:** memberdayakan pelaku utama (petani, pekebun, peternak, nelayan, pembudi daya ikan) dan pelaku usaha agar mau dan mampu menolong dirinya sendiri (perubahan pengetahuan, sikap, dan keterampilan).
- **Metode Penyuluhan Berdasarkan Sasaran:**
  - *Perorangan:* anjangsana/kunjungan rumah & lahan.
  - *Kelompok:* kursus tani, **demonstrasi plot (demplot)**, sekolah lapang (SL-PHT), diskusi kelompok tani (Poktan/Gapoktan).
  - *Massal:* siaran radio/TV, pameran, media digital/leaflet.
- **RDKK (Rencana Definitif Kebutuhan Kelompok):** dokumen kebutuhan sarana produksi (benih, pupuk bersubsidi) yang disusun Poktan didampingi penyuluh.

## 2. Budi Daya Berkelanjutan & PHT (UU No. 22 Tahun 2019)
- **4 Prinsip Pengendalian Hama Terpadu (PHT):** (1) Budi daya tanaman sehat, (2) Pelestarian dan pemanfaatan musuh alami, (3) Pengamatan agroekosistem secara rutin, dan (4) Petani sebagai ahli PHT. Pestisida kimia adalah **pilihan terakhir** bila serangan melewati ambang ekonomi.

## 3. Perikanan Berkelanjutan (UU No. 45 Tahun 2009)
- **IUU Fishing:** *Illegal, Unreported, and Unregulated Fishing* (penangkapan ikan tanpa izin, tidak dilaporkan, atau melanggar aturan alat tangkap seperti bom ikan, potasium, pukat harimau).
- **CBIB (Cara Budi Daya Ikan yang Baik):** standar keamanan pangan, mutu, biosekuriti kolam, dan kelestarian lingkungan budi daya.

## 4. Medik Veteriner, Zoonosis & Karantina (UU 41/2014 & UU 21/2019)
- **Zoonosis:** penyakit yang dapat menular dari hewan ke manusia atau sebaliknya (contoh: **Rabies**, **Antraks**, **Avian Influenza / Flu Burung**, **Brucellosis**, **Leptospirosis**). Catatan: PMK (Penyakit Mulut dan Kuku) sangat menular antarhewan berkuku belah, tetapi **bukan zoonosis**.
- **One Health:** pendekatan kolaboratif lintas sektor yang mengintegrasikan kesehatan manusia, kesehatan hewan, dan kesehatan lingkungan.
- **NKV (Nomor Kontrol Veteriner):** sertifikat bukti tertulis terpenuhinya persyaratan higiene-sanitasi pada unit usaha produk hewan (ASUH: Aman, Sehat, Utuh, Halal).
- **8 Tindakan Karantina (8P - UU 21/2019):** Pemeriksaan, Pengasingan, Pengamatan, Perlakuan, Penahanan, Penolakan, Pemusnahan, dan Pembebasan.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Menurut UU No. 16 Tahun 2006 tentang Sistem Penyuluhan Pertanian, Perikanan, dan Kehutanan (SP3K), esensi utama tugas seorang penyuluh di lapangan adalah...",
        options: [
          { label: "A", content: "Mengambil alih pengelolaan lahan milik petani agar produksi meningkat cepat", scoreWeight: 0 },
          { label: "B", content: "Melakukan proses pembelajaran untuk memberdayakan pelaku utama agar mampu memecahkan masalah dan mengembangkan usahanya secara mandiri", scoreWeight: 5 },
          { label: "C", content: "Menyalurkan bantuan tunai tanpa pendampingan teknis budi daya", scoreWeight: 0 },
          { label: "D", content: "Menetapkan harga jual komoditas pangan di pasar tradisional", scoreWeight: 0 },
          { label: "E", content: "Menjatuhkan sanksi pidana kepada petani yang gagal panen", scoreWeight: 0 },
        ],
        explanation:
          "Penyuluhan adalah proses pembelajaran bagi pelaku utama serta pelaku usaha agar mereka mau dan mampu menolong dan mengorganisasikan dirinya dalam mengakses informasi pasar, teknologi, permodalan, dan sumber daya lain.",
        sourceNote: "UU No. 16 Tahun 2006 tentang SP3K",
      },
      {
        orderNumber: 2,
        content:
          "Untuk meyakinkan anggota Kelompok Tani yang masih ragu mengadopsi varietas padi unggul tahan wereng baru, metode penyuluhan kelompok paling efektif yang menunjukkan bukti nyata di lahan petani sendiri adalah...",
        options: [
          { label: "A", content: "Membagikan brosur teks panjang tanpa diskusi", scoreWeight: 0 },
          { label: "B", content: "Demonstrasi Plot (Demplot) bersama kelompok tani sehingga petani melihat dan membuktikan hasilnya langsung", scoreWeight: 5 },
          { label: "C", content: "Mengirim surat edaran resmi dari dinas kabupaten", scoreWeight: 0 },
          { label: "D", content: "Ceramah satu arah di balai desa selama 3 jam tanpa alat peraga", scoreWeight: 0 },
          { label: "E", content: "Memaksa ketua kelompok menandatangani surat pernyataan wajib tanam", scoreWeight: 0 },
        ],
        explanation:
          "Demonstrasi plot (demplot) menerapkan prinsip 'melihat dan membuktikan sendiri' (seeing is believing), sehingga sangat efektif untuk mendorong adopsi inovasi pertanian.",
        sourceNote: "Pedoman Metode Penyuluhan Pertanian Kementan",
      },
      {
        orderNumber: 3,
        content:
          "Dalam penerapan Pengendalian Hama Terpadu (PHT) sesuai UU No. 22 Tahun 2019, posisi penggunaan pestisida kimia sintetis yang tepat adalah...",
        options: [
          { label: "A", content: "Disemprotkan terjadwal setiap 3 hari sekali meskipun tidak ada hama", scoreWeight: 0 },
          { label: "B", content: "Digunakan sebagai alternatif terakhir secara bijaksana apabila populasi hama telah melampaui ambang ekonomi", scoreWeight: 5 },
          { label: "C", content: "Dicampur dengan dosis dua kali lipat anjuran agar musuh alami ikut hilang", scoreWeight: 0 },
          { label: "D", content: "Menjadi satu-satunya cara pengendalian organisme pengganggu tumbuhan", scoreWeight: 0 },
          { label: "E", content: "Dilarang mutlak dalam kondisi wabah berat sekalipun", scoreWeight: 0 },
        ],
        explanation:
          "PHT mengutamakan budi daya tanaman sehat, pemanfaatan musuh alami, dan pengamatan rutin; pestisida kimia digunakan sebagai pilihan terakhir secara selektif jika populasi OPT melewati ambang ekonomi.",
        sourceNote: "UU No. 22 Tahun 2019 tentang Sistem Budi Daya Pertanian Berkelanjutan",
      },
      {
        orderNumber: 4,
        content:
          "Istilah IUU Fishing yang menjadi fokus pengawasan sumber daya kelautan dan perikanan sesuai UU No. 45 Tahun 2009 merupakan singkatan dari...",
        options: [
          { label: "A", content: "International Underwater Utilization Fishing", scoreWeight: 0 },
          { label: "B", content: "Illegal, Unreported, and Unregulated Fishing", scoreWeight: 5 },
          { label: "C", content: "Industrial, Urban, and Unlimited Fishing", scoreWeight: 0 },
          { label: "D", content: "Inland, Unlicensed, and Unprotected Fishing", scoreWeight: 0 },
          { label: "E", content: "Integrated, Unified, and Universal Fishing", scoreWeight: 0 },
        ],
        explanation:
          "IUU Fishing adalah kegiatan perikanan yang tidak sah (Illegal), tidak dilaporkan kepada otoritas berwenang (Unreported), dan tidak diatur/melanggar kaidah konservasi (Unregulated).",
        sourceNote: "UU No. 45 Tahun 2009 tentang Perikanan & FAO IPOA-IUU",
      },
      {
        orderNumber: 5,
        content:
          "Seorang nelayan menggunakan bom ikan (bahan peledak) dan potasium sianida di sekitar terumbu karang. Dampak ekologis paling merusak yang menjadi alasan praktik ini dipidana berat dalam UU Perikanan adalah...",
        options: [
          { label: "A", content: "Mengurangi kadar garam air laut di samudra lepas", scoreWeight: 0 },
          { label: "B", content: "Menghancurkan ekosistem terumbu karang sebagai tempat pemijahan dan asuhan ikan secara tidak selektif", scoreWeight: 5 },
          { label: "C", content: "Membuat kapal nelayan tradisional sulit bersandar di pelabuhan", scoreWeight: 0 },
          { label: "D", content: "Menambah populasi alga hijau secara permanen di sungai", scoreWeight: 0 },
          { label: "E", content: "Hanya berdampak pada ikan dewasa berukuran besar", scoreWeight: 0 },
        ],
        explanation:
          "Destructive fishing (bom ikan dan racun sianida) memusnahkan seluruh organisme secara tidak selektif termasuk juvenil dan merusak terumbu karang yang butuh puluhan tahun untuk pulih.",
        sourceNote: "Pasal 8 & Pasal 84 UU No. 45 Tahun 2009 tentang Perikanan",
      },
      {
        orderNumber: 6,
        content:
          "Manakah di antara penyakit hewan berikut yang BUKAN termasuk zoonosis (tidak menular ke manusia), meskipun sangat cepat menular antarhewan ternak berkuku belah dan berdampak ekonomi besar?",
        options: [
          { label: "A", content: "Rabies", scoreWeight: 0 },
          { label: "B", content: "Antraks", scoreWeight: 0 },
          { label: "C", content: "Penyakit Mulut dan Kuku (PMK)", scoreWeight: 5 },
          { label: "D", content: "Flu Burung (Avian Influenza H5N1)", scoreWeight: 0 },
          { label: "E", content: "Brucellosis", scoreWeight: 0 },
        ],
        explanation:
          "PMK (Foot and Mouth Disease) disebabkan Aphthovirus yang sangat menular pada ternak berkuku belah (sapi, kerbau, kambing, domba, babi), namun bukan zoonosis bagi manusia. Rabies, Antraks, H5N1, dan Brucellosis adalah zoonosis.",
        sourceNote: "Pedoman Kesehatan Hewan & Medik Veteriner Kementan / WOAH",
      },
      {
        orderNumber: 7,
        content:
          "Pada pemeriksaan bangkai sapi yang diduga mati mendadak akibat Antraks dengan tanda khas keluarnya darah hitam tidak membeku dari lubang kumlah, tindakan paling tepat Medik Veteriner di lapangan adalah...",
        options: [
          { label: "A", content: "Segera membedah bangkai (nekropsi terbuka) di kandang untuk memeriksa limpa", scoreWeight: 0 },
          { label: "B", content: "Dilarang membuka/membedah bangkai agar spora Bacillus anthracis tidak terbentuk saat terpapar oksigen; lakukan isolasi lokasi dan pemusnahan sesuai SOP", scoreWeight: 5 },
          { label: "C", content: "Membolehkan pemilik menyembelih paksa dan membagikan dagingnya ke warga", scoreWeight: 0 },
          { label: "D", content: "Membuang bangkai ke aliran sungai terdekat agar cepat terurai", scoreWeight: 0 },
          { label: "E", content: "Menyimpan kulit sapi untuk diolah di industri penyamakan", scoreWeight: 0 },
        ],
        explanation:
          "Bakteri Bacillus anthracis membentuk spora yang sangat tahan puluhan tahun di tanah jika terpapar udara (oksigen). Oleh karena itu, bangkai suspek Antraks dilarang keras dibedah; cukup ambil ulas darah perifer secara aseptis lalu bakar/kubur dalam sesuai SOP.",
        sourceNote: "Manual Penyakit Hewan Mamalia Kementan (Antraks)",
      },
      {
        orderNumber: 8,
        content:
          "Dalam jaminan keamanan produk pangan asal hewan (ASUH: Aman, Sehat, Utuh, Halal), sertifikat resmi yang membuktikan unit usaha produk hewan (seperti RPH atau cold storage daging) telah memenuhi persyaratan higiene dan sanitasi disebut...",
        options: [
          { label: "A", content: "Nomor Kontrol Veteriner (NKV)", scoreWeight: 5 },
          { label: "B", content: "Surat Izin Penangkapan Ikan (SIPI)", scoreWeight: 0 },
          { label: "C", content: "Rencana Definitif Kebutuhan Kelompok (RDKK)", scoreWeight: 0 },
          { label: "D", content: "Sertifikat Laik Fungsi Bangunan (SLF)", scoreWeight: 0 },
          { label: "E", content: "Surat Keterangan Asal Kayu (SVLK)", scoreWeight: 0 },
        ],
        explanation:
          "Sesuai Permentan tentang Sertifikasi Veteriner, Nomor Kontrol Veteriner (NKV) adalah sertifikat sebagai bukti tertulis sah telah dipenuhinya persyaratan higiene dan sanitasi pada unit usaha produk hewan.",
        sourceNote: "UU No. 41 Tahun 2014 & Permentan No. 11 Tahun 2020 tentang NKV",
      },
      {
        orderNumber: 9,
        content:
          "Konsep 'One Health' yang menjadi pendekatan global dalam pencegahan pandemi dan pengendalian zoonosis menekankan keterkaitan erat antara tiga komponen, yaitu...",
        options: [
          { label: "A", content: "Kesehatan manusia, kesehatan hewan, dan kesehatan lingkungan/ekosistem", scoreWeight: 5 },
          { label: "B", content: "Produksi benih, distribusi pupuk, dan harga pasar", scoreWeight: 0 },
          { label: "C", content: "Kesehatan rumah sakit, industri farmasi, dan asuransi kesehatan", scoreWeight: 0 },
          { label: "D", content: "Pengobatan tradisional, suplemen vitamin, dan olahraga rutin", scoreWeight: 0 },
          { label: "E", content: "Impor ternak, kuota daging, dan subsidi pakan", scoreWeight: 0 },
        ],
        explanation:
          "One Health mengintegrasikan kolaborasi lintas disiplin kesehatan manusia, kesehatan hewan, dan lingkungan untuk mencegah penyakit menular zoonotik serta resistensi antimikroba (AMR).",
        sourceNote: "Inpres No. 4 Tahun 2019 & Pedoman One Health WHO-WOAH-FAO",
      },
      {
        orderNumber: 10,
        content:
          "Berdasarkan UU No. 21 Tahun 2019 tentang Karantina Hewan, Ikan, dan Tumbuhan, apabila media pembawa yang dimasukkan dari luar negeri terbukti tertular Hama Penyakit Hewan Karantina (HPHK) berbahaya dan tidak dapat disembuhkan dengan perlakuan, tindakan karantina yang wajib diambil adalah...",
        options: [
          { label: "A", content: "Pembebasan bersyarat ke pasar tradisional", scoreWeight: 0 },
          { label: "B", content: "Penolakan atau Pemusnahan sesuai ketentuan karantina", scoreWeight: 5 },
          { label: "C", content: "Pemberian label lokal tanpa pemeriksaan ulang", scoreWeight: 0 },
          { label: "D", content: "Pelelangannya kepada peternak terdekat", scoreWeight: 0 },
          { label: "E", content: "Penyimpanan permanen di gudang pelabuhan tanpa perlakuan", scoreWeight: 0 },
        ],
        explanation:
          "Dalam 8 tindakan karantina (8P: Pemeriksaan, Pengasingan, Pengamatan, Perlakuan, Penahanan, Penolakan, Pemusnahan, Pembebasan), media pembawa tertular HPHK/HPIK/OPTK yang tidak dapat dibebaskan lewat perlakuan wajib ditolak atau dimusnahkan.",
        sourceNote: "UU No. 21 Tahun 2019 tentang Karantina Hewan, Ikan, dan Tumbuhan",
      },
    ],
  },

  {
    formasi: {
      name: "Penyuluh KB (PLKB), Kependudukan & Sosial",
      slug: "penyuluh-kb-sosial",
      description:
        "Kompetensi teknis Program Bangga Kencana (UU 52/2009), indikator kependudukan (TFR, CPR, unmet need), Perpres 72/2021 Percepatan Penurunan Stunting, konseling MKJP, serta pekerjaan & penyuluhan sosial.",
      iconKey: "chat",
    },
    topic: {
      name: "SKB Penyuluh KB, Kependudukan & Sosial",
      slug: "skb-penyuluh-kb-sosial",
    },
    pkg: {
      title: "Latihan SKB Penyuluh KB (PLKB), Kependudukan & Sosial",
      slug: "skb-penyuluh-kb-sosial-paket-1",
      description:
        "10 soal kompetensi teknis kependudukan & sosial: UU 52/2009, TFR & bonus demografi, 1000 HPK & Perpres 72/2021 Stunting, MKJP, 8 fungsi keluarga, KIE/konseling, dan rehabilitasi sosial.",
      durationMinutes: 15,
    },
    material: {
      title: "Kisi-kisi & Rangkuman SKB Penyuluh KB (PLKB), Kependudukan & Sosial",
      slug: "skb-penyuluh-kb-sosial-kisi-kisi",
      summary:
        "Rangkuman UU No. 52 Tahun 2009 tentang Kependudukan & Pembangunan Keluarga, indikator demografi (TFR, CPR, ASFR, unmet need), Perpres No. 72/2021 Penurunan Stunting (1000 HPK & TPK), MKJP, dan kesejahteraan sosial.",
      estimatedReadMin: 6,
      orderNumber: 43,
      contentMarkdown: `Rumpun ini melayani formasi **Penata Kependudukan dan Keluarga Berencana**, **Penyuluh KB (PLKB)**, **Penyuluh Sosial**, **Pekerja Sosial**, serta **Penggerak Swadaya Masyarakat**.

## 1. UU No. 52 Tahun 2009 & Program Bangga Kencana
- **Bangga Kencana:** Pembangunan Keluarga, Kependudukan, dan Keluarga Berencana.
- **Indikator Kependudukan Penting:**
  - **TFR (*Total Fertility Rate*):** rata-rata jumlah anak yang dilahirkan seorang wanita selama masa reproduksi (15-49 tahun); angka ideal *replacement level* adalah **2,1**.
  - **CPR (*Contraceptive Prevalence Rate*):** persentase pasangan usia subur (PUS) yang sedang memakai alat/cara kontrasepsi.
  - **Unmet Need:** persentase PUS yang ingin menunda atau membatasi kelahiran tetapi belum menggunakan kontrasepsi.
  - **Bonus Demografi:** kondisi proporsi penduduk usia produktif (15-64 tahun) jauh lebih besar dibandingkan usia nonproduktif (<15 dan >=65 tahun), ditandai rasio ketergantungan (*dependency ratio*) rendah.

## 2. Metode Kontrasepsi Jangka Panjang (MKJP) & 4 Terlalu
- **MKJP:** **IUD/AKDR**, **Implan/Susuk**, **MOW (Tubektomi)**, dan **MOP (Vasektomi)**. Keunggulannya: efektivitas sangat tinggi, jangka waktu lama, dan risiko lupa pakai rendah.
- **Non-MKJP:** Pil, Suntik, Kondom.
- **4 Terlalu (4T)** yang berisiko pada ibu dan janin: *Terlalu Muda (<20 th)*, *Terlalu Tua (>35 th)*, *Terlalu Dekat (<2 th)*, dan *Terlalu Banyak (>2 anak)*.

## 3. Percepatan Penurunan Stunting (Perpres No. 72 Tahun 2021)
- **Periode Emas 1000 HPK (Hari Pertama Kehidupan):** dimulai sejak awal kehamilan (270 hari di kandungan) hingga anak berusia 2 tahun (730 hari).
- **Intervensi Spesifik** (sektor kesehatan: TTD remaja/ibu hamil, PMT, ASI eksklusif, imunisasi) vs **Intervensi Sensitif** (luar kesehatan: air bersih, sanitasi layak, ketahanan pangan, edukasi pengasuhan, pendampingan catin melalui **ELSIMIL**).
- **Tim Pendamping Keluarga (TPK):** terdiri atas **Bidan**, **Kader TP-PKK**, dan **Kader KB** di tingkat desa/kelurahan.
- **8 Fungsi Keluarga:** Keagamaan, Sosial Budaya, Cinta Kasih, Perlindungan, Reproduksi, Sosialisasi & Pendidikan, Ekonomi, serta Pembinaan Lingkungan.

## 4. Kesejahteraan Sosial (UU No. 11/2009 & UU No. 14/2019)
- Empat pilar penyelenggaraan kesejahteraan sosial: **Rehabilitasi Sosial**, **Jaminan Sosial**, **Pemberdayaan Sosial**, dan **Perlindungan Sosial**.
- **Pendekatan Pekerjaan Sosial:** menghormati martabat klien, kerahasiaan (*confidentiality*), non-diskriminasi, dan pemberdayaan berbasis potensi klien (*strengths-based perspective*).`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Dalam demografi dan program Bangga Kencana (UU No. 52 Tahun 2009), nilai Total Fertility Rate (TFR) ideal agar penduduk tumbuh seimbang pada tingkat penggantian (replacement level) adalah sekitar...",
        options: [
          { label: "A", content: "1,0 anak per wanita", scoreWeight: 0 },
          { label: "B", content: "2,1 anak per wanita", scoreWeight: 5 },
          { label: "C", content: "3,5 anak per wanita", scoreWeight: 0 },
          { label: "D", content: "4,0 anak per wanita", scoreWeight: 0 },
          { label: "E", content: "5,2 anak per wanita", scoreWeight: 0 },
        ],
        explanation:
          "TFR 2,1 anak per wanita merupakan tingkat fertilitas penggantian (replacement level) yang menjaga pertumbuhan penduduk tetap seimbang tanpa penyusutan drastis maupun ledakan penduduk.",
        sourceNote: "UU No. 52 Tahun 2009 & Pedoman Indikator Bangga Kencana BKKBN",
      },
      {
        orderNumber: 2,
        content:
          "Kelompok pasangan usia subur (PUS) yang sebenarnya ingin menunda kehamilan atau tidak ingin menambah anak lagi, tetapi saat ini belum menggunakan metode kontrasepsi apa pun disebut...",
        options: [
          { label: "A", content: "Contraceptive Prevalence Rate (CPR)", scoreWeight: 0 },
          { label: "B", content: "Unmet Need KB", scoreWeight: 5 },
          { label: "C", content: "Drop Out Permanen", scoreWeight: 0 },
          { label: "D", content: "Dependency Ratio", scoreWeight: 0 },
          { label: "E", content: "Age Specific Fertility Rate (ASFR)", scoreWeight: 0 },
        ],
        explanation:
          "Unmet Need adalah kebutuhan ber-KB yang belum terpenuhi, yakni PUS yang ingin menjarangkan atau membatasi kelahiran namun belum memakai alat/cara kontrasepsi.",
        sourceNote: "Kamus Indikator Kependudukan & KB BKKBN",
      },
      {
        orderNumber: 3,
        content:
          "Manakah kombinasi metode kontrasepsi berikut yang seluruhnya termasuk kategori Metode Kontrasepsi Jangka Panjang (MKJP)?",
        options: [
          { label: "A", content: "Pil KB, Suntik 1 bulan, dan Kondom", scoreWeight: 0 },
          { label: "B", content: "IUD (AKDR), Implan (Susuk), MOW (Tubektomi), dan MOP (Vasektomi)", scoreWeight: 5 },
          { label: "C", content: "Suntik 3 bulan, Pil progestin, dan Metode Kalender", scoreWeight: 0 },
          { label: "D", content: "Kondom, IUD, dan Pil kombinasi", scoreWeight: 0 },
          { label: "E", content: "Metode Amenorea Laktasi (MAL), Suntik, dan Implan", scoreWeight: 0 },
        ],
        explanation:
          "MKJP terdiri atas IUD/AKDR, Implan, MOW (tubektomi), dan MOP (vasektomi) yang memiliki efektivitas sangat tinggi dan masa perlindungan jangka panjang.",
        sourceNote: "Pedoman Pelayanan Kontrasepsi Kemenkes & BKKBN",
      },
      {
        orderNumber: 4,
        content:
          "Sesuai Perpres No. 72 Tahun 2021 tentang Percepatan Penurunan Stunting, rentang periode emas '1000 Hari Pertama Kehidupan (1000 HPK)' yang paling krusial mencegah stunting dihitung sejak...",
        options: [
          { label: "A", content: "Bayi lahir hingga masuk Sekolah Dasar usia 6 tahun", scoreWeight: 0 },
          { label: "B", content: "Terjadinya konsepsi/awal kehamilan (270 hari) hingga anak berusia 2 tahun (730 hari)", scoreWeight: 5 },
          { label: "C", content: "Anak berusia 6 bulan saat mulai MPASI hingga usia 5 tahun", scoreWeight: 0 },
          { label: "D", content: "Remaja putri memasuki usia 15 tahun hingga menikah", scoreWeight: 0 },
          { label: "E", content: "Trimester ketiga kehamilan hingga anak berusia 3 tahun", scoreWeight: 0 },
        ],
        explanation:
          "1000 HPK mencakup 270 hari masa kehamilan ditambah 730 hari (2 tahun pertama kehidupan anak), periode paling kritis pertumbuhan otak dan fisik untuk mencegah stunting.",
        sourceNote: "Perpres No. 72 Tahun 2021 tentang Percepatan Penurunan Stunting",
      },
      {
        orderNumber: 5,
        content:
          "Dalam strategi penurunan stunting di tingkat desa/kelurahan sesuai Perpres No. 72 Tahun 2021, unsur pelaksana yang tergabung dalam Tim Pendamping Keluarga (TPK) terdiri atas tiga komponen, yaitu...",
        options: [
          { label: "A", content: "Kepala Desa, Babinsa, dan Bhabinkamtibmas", scoreWeight: 0 },
          { label: "B", content: "Bidan, Kader TP-PKK, dan Kader KB", scoreWeight: 5 },
          { label: "C", content: "Dokter Spesialis Anak, Ahli Gizi RS, dan Apoteker", scoreWeight: 0 },
          { label: "D", content: "Guru PAUD, Ketua RW, dan Relawan Karang Taruna", scoreWeight: 0 },
          { label: "E", content: "Camat, Penyuluh Pertanian, dan Pendamping PKH", scoreWeight: 0 },
        ],
        explanation:
          "Tim Pendamping Keluarga (TPK) di desa/kelurahan terdiri atas 3 unsur: Bidan, Kader TP-PKK, dan Kader KB yang mendampingi calon pengantin, ibu hamil, ibu pascapersalinan, dan baduta.",
        sourceNote: "Perpres No. 72 Tahun 2021 & Panduan TPK BKKBN",
      },
      {
        orderNumber: 6,
        content:
          "Perbedaan mendasar antara Intervensi Spesifik dan Intervensi Sensitif dalam percepatan penurunan stunting adalah...",
        options: [
          { label: "A", content: "Intervensi spesifik dilakukan sektor kesehatan langsung pada penyebab stunting (gizi & infeksi), sedangkan intervensi sensitif menyasar penyebab tidak langsung seperti air bersih, sanitasi, dan ketahanan pangan", scoreWeight: 5 },
          { label: "B", content: "Intervensi spesifik hanya berlaku di perkotaan, sedangkan intervensi sensitif di pedesaan", scoreWeight: 0 },
          { label: "C", content: "Intervensi spesifik bersifat opsional, sedangkan intervensi sensitif hanya dilakukan rumah sakit", scoreWeight: 0 },
          { label: "D", content: "Intervensi spesifik menyasar anak usia SMA, sedangkan intervensi sensitif menyasar lansia", scoreWeight: 0 },
          { label: "E", content: "Intervensi spesifik berupa pembangunan jalan, sedangkan intervensi sensitif berupa imunisasi", scoreWeight: 0 },
        ],
        explanation:
          "Intervensi spesifik menangani penyebab langsung (tablet tambah darah, ASI eksklusif, MPASI, imunisasi), sementara intervensi sensitif menangani faktor lingkungan dan sosial (sanitasi, air minum layak, pendampingan keluarga, jaminan sosial).",
        sourceNote: "Perpres No. 72 Tahun 2021 (RAN PASTI)",
      },
      {
        orderNumber: 7,
        content:
          "Bonus demografi hanya akan menghasilkan pertumbuhan ekonomi tinggi apabila negara memenuhi prasyarat utamanya, yaitu...",
        options: [
          { label: "A", content: "Jumlah kelahiran dinaikkan terus agar penduduk usia balita mendominasi", scoreWeight: 0 },
          { label: "B", content: "Penduduk usia produktif (15-64 tahun) yang melimpah berkualitas (sehat, berpendidikan, terampil) dan terserap lapangan kerja produktif", scoreWeight: 5 },
          { label: "C", content: "Seluruh penduduk usia produktif bekerja di sektor pemerintahan saja", scoreWeight: 0 },
          { label: "D", content: "Usia pensiun dipercepat menjadi 40 tahun di semua sektor", scoreWeight: 0 },
          { label: "E", content: "Rasio ketergantungan (dependency ratio) dipertahankan di atas 90%", scoreWeight: 0 },
        ],
        explanation:
          "Bonus demografi ditandai rendahnya dependency ratio (penduduk usia produktif 15-64 tahun dominan). Tanpa peningkatan kualitas SDM, kesehatan, dan penciptaan lapangan kerja, bonus demografi justru berisiko berubah menjadi beban pengangguran.",
        sourceNote: "Grand Design Pembangunan Kependudukan (GDPK)",
      },
      {
        orderNumber: 8,
        content:
          "Dalam kegiatan KIE (Komunikasi, Informasi, dan Edukasi) dan konseling KB kepada calon akseptor, sikap Penyuluh KB yang paling sesuai dengan prinsip hak reproduksi dan kode etik konseling adalah...",
        options: [
          { label: "A", content: "Memaksa calon akseptor memilih satu merek kontrasepsi tertentu demi mengejar target capaian desa", scoreWeight: 0 },
          { label: "B", content: "Memberikan informasi objektif tentang manfaat, cara kerja, dan efek samping tiap metode sehingga pasangan mengambil keputusan secara sukarela (informed choice)", scoreWeight: 5 },
          { label: "C", content: "Menyembunyikan kemungkinan efek samping ringan agar calon akseptor cepat setuju", scoreWeight: 0 },
          { label: "D", content: "Membahas kondisi kesehatan reproduksi klien secara terbuka di depan tetangga", scoreWeight: 0 },
          { label: "E", content: "Menolak memberikan penjelasan kepada pasangan yang ingin menunda kehamilan anak pertama", scoreWeight: 0 },
        ],
        explanation:
          "Konseling KB yang etis menerapkan prinsip informed choice (pilihan sadar & sukarela setelah memperoleh informasi lengkap dan jujur) serta menjaga kerahasiaan klien.",
        sourceNote: "UU No. 52 Tahun 2009 & Pedoman Konseling KIE KB",
      },
      {
        orderNumber: 9,
        content:
          "Menurut UU No. 11 Tahun 2009 tentang Kesejahteraan Sosial, upaya terpadu untuk memulihkan dan mengembangkan kemampuan seseorang yang mengalami disfungsi sosial agar dapat melaksanakan fungsi sosialnya secara wajar disebut...",
        options: [
          { label: "A", content: "Rehabilitasi Sosial", scoreWeight: 5 },
          { label: "B", content: "Sanksi Sosial", scoreWeight: 0 },
          { label: "C", content: "Transmigrasi Terpadu", scoreWeight: 0 },
          { label: "D", content: "Retribusi Kesejahteraan", scoreWeight: 0 },
          { label: "E", content: "Sensus Ekonomi", scoreWeight: 0 },
        ],
        explanation:
          "Pasal 7 UU No. 11 Tahun 2009 mendefinisikan Rehabilitasi Sosial sebagai proses refungsionalisasi dan pengembangan agar seseorang mampu melaksanakan fungsi sosialnya secara wajar dalam kehidupan masyarakat.",
        sourceNote: "UU No. 11 Tahun 2009 tentang Kesejahteraan Sosial",
      },
      {
        orderNumber: 10,
        content:
          "Dalam pendampingan masyarakat oleh Pekerja Sosial/Penyuluh Sosial terhadap keluarga rentan miskin, pendekatan pemberdayaan berbasis kekuatan (strengths-based perspective) berarti...",
        options: [
          { label: "A", content: "Membuat keluarga bergantung selamanya pada bantuan sembako bulanan", scoreWeight: 0 },
          { label: "B", content: "Menggali dan menguatkan potensi, keterampilan, serta jejaring sumber daya yang dimiliki klien agar mampu mencapai kemandirian sosial ekonomi", scoreWeight: 5 },
          { label: "C", content: "Hanya mencatat kekurangan dan kelemahan klien tanpa menyusun rencana aksi", scoreWeight: 0 },
          { label: "D", content: "Memindahkan seluruh tanggung jawab penyelesaian masalah kepada pendamping sosial", scoreWeight: 0 },
          { label: "E", content: "Menghentikan seluruh pendampingan sejak hari pertama asesmen", scoreWeight: 0 },
        ],
        explanation:
          "Perspektif berbasis kekuatan (strengths-based) memandang klien sebagai subjek yang memiliki potensi dan kapasitas untuk berkembang menuju kemandirian, bukan sekadar objek pasif penerima belas kasihan.",
        sourceNote: "UU No. 14 Tahun 2019 tentang Pekerja Sosial",
      },
    ],
  },
];
