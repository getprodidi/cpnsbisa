// CPNS 2026 SKB Paket 2 - Wave 2C (5 Formasi, 50 Soal HOTS Studi Kasus, 5 Modul Pendalaman)
// Covers: Keimigrasian & HAM, Peradilan & Kejaksaan, Penunjang Medis, SDM Aparatur, Koperasi/Perdagangan/Bea Cukai

export const SKB_WAVE2_C = [
  {
    formasiSlug: "keimigrasian-ham",
    topicSlug: "skb-keimigrasian-ham",
    pkg: {
      slug: "skb-keimigrasian-ham-paket-2",
      title: "Latihan SKB Pemeriksa Keimigrasian & Analis HAM (Paket 2: Pengawasan, Cekal & P5HAM)",
      description:
        "10 soal studi kasus HOTS pendalaman UU Keimigrasian (UU 6/2011 jo. UU 63/2024), pemeriksaan TPI, pencegahan-penangkalan, TAK, Rudenim, TIMPORA, P5HAM, RANHAM, dan Pengadilan HAM.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-keimigrasian-ham-pendalaman-pengawasan-p5ham",
      title: "Pendalaman SKB Keimigrasian & HAM: Pengawasan Orang Asing, Cekal (UU 63/2024) dan P5HAM",
      summary:
        "Materi pendalaman pengawasan keimigrasian berdasarkan UU No. 6/2011 jo. UU No. 63/2024 meliputi pemeriksaan TPI, batas waktu pencegahan-penangkalan terbaru, overstay, TAK, Rudenim, dan TIMPORA. Dilengkapi kerangka operasional P5HAM, empat sasaran prioritas RANHAM (Perpres 53/2021), pembatasan hak menurut Pasal 28J UUD 1945, serta mekanisme penanganan pelanggaran HAM berat.",
      estimatedReadMin: 8,
      orderNumber: 60,
      contentMarkdown: `Pendalaman kompetensi teknis bagi Pemeriksa Keimigrasian, Analis Keimigrasian, dan Analis HAM pada seleksi CPNS 2026 menuntut penguasaan operasional atas pembaruan regulasi keimigrasian serta penerapan standar hak asasi manusia secara proporsional.

## 1. Pembaruan Kunci UU No. 63 Tahun 2024 tentang Keimigrasian
UU No. 63 Tahun 2024 (Perubahan Ketiga atas UU No. 6 Tahun 2011) memperkuat efektivitas penegakan hukum dan keamanan negara melalui beberapa revisi strategis:
- **Jangka Waktu Pencegahan (Pasal 97):** Berlaku paling lama **6 bulan** dan setiap kali dapat diperpanjang paling lama **6 bulan** sesuai kebutuhan penegakan hukum (menghapus batas maksimal hanya satu kali perpanjangan pada aturan lama).
- **Jangka Waktu Penangkalan (Pasal 102):** Diperpanjang dari sebelumnya 6 bulan menjadi paling lama **10 tahun** dan setiap kali dapat diperpanjang paling lama **10 tahun**, serta dapat dikenakan **seumur hidup** bagi Orang Asing yang dianggap mengancam keamanan dan ketertiban umum.
- **Keadaan Mendesak Pencegahan (Pasal 91 & 94):** Pejabat berwenang (Jaksa Agung, Kapolri, Ketua KPK, Kepala BNN, Menkeu) dapat langsung meminta Pejabat Imigrasi tertentu melakukan pencegahan sementara paling lama **20 hari** sebelum Keputusan Menteri terbit.
- **Izin Masuk Kembali (IMK) & Perlengkapan:** Masa berlaku IMK diselaraskan dengan masa berlaku ITAS/ITAP, dan Pejabat Imigrasi tertentu dapat dilengkapi senjata api sesuai ketentuan Peraturan Pemerintah.

## 2. Pemeriksaan TPI, Penolakan Masuk, dan Sanksi Overstay
Di Tempat Pemeriksaan Imigrasi (TPI), Pejabat Imigrasi berwenang melakukan **penolakan masuk (*refusal of entry*)** berdasarkan Pasal 13 UU 6/2011 apabila Orang Asing tidak memiliki dokumen perjalanan sah yang berlaku minimal **6 bulan**, tidak memiliki visa sah, masuk daftar penangkalan, atau diduga menggunakan dokumen palsu. Berdasarkan Pasal 18-19, **penanggung jawab alat angkut (maskapai/kapal)** wajib membawa kembali Orang Asing yang ditolak masuk keluar wilayah Indonesia atas biaya sendiri.

| Kategori Pelanggaran Izin Tinggal | Dasar Hukum | Tindakan Hukum Keimigrasian |
| :--- | :--- | :--- |
| **Overstay <= 60 hari** | Pasal 78 ayat (1)-(2) UU 6/2011 | Dikenai **biaya beban** per hari (PNBP). Bila menolak membayar, dikenai TAK Deportasi & Penangkalan. |
| **Overstay > 60 hari** | Pasal 78 ayat (3) UU 6/2011 | Langsung dikenai **TAK berupa Deportasi dan Penangkalan** (tidak cukup dengan biaya beban). |
| **Penyalahgunaan Izin Tinggal** | Pasal 75 & Pasal 122 UU 6/2011 | TAK (pembatalan izin, pendetensian, deportasi, penangkalan) atau penyidikan pro justitia oleh PPNS Imigrasi. |
| **Masuk Tidak Melalui TPI** | Pasal 113 UU 6/2011 | Tindak pidana keimigrasian: pidana penjara paling lama 1 tahun dan/atau denda paling banyak Rp100 juta. |

## 3. Pengawasan Orang Asing, TIMPORA, dan Tata Kelola Rudenim
Pengawasan keimigrasian dilaksanakan secara administratif dan lapangan. **Penjamin (Sponsor)** berdasarkan Pasal 63 bertanggung jawab penuh atas keberadaan, kegiatan, pelaporan perubahan status/alamat, hingga biaya pemulangan Orang Asing yang dijaminnya. Selain itu, Pasal 72 ayat (2) mewajibkan pemilik atau pengurus tempat penginapan (hotel, vila, rumah sewa) memberikan data tamu asing saat diminta Pejabat Imigrasi; penolakan diancam pidana kurungan atau denda (Pasal 117).

- **TIMPORA (Pasal 69):** Forum koordinasi pertukaran informasi dan operasi gabungan lintas instansi (Imigrasi, Polri, TNI, Kejaksaan, BIN, Pemda). Eksekusi TAK maupun penyidikan pidana keimigrasian tetap berada pada kewenangan Pejabat/PPNS Imigrasi.
- **Rudenim & Batas 10 Tahun (Pasal 83-85):** Orang Asing yang dikenai TAK dan menunggu deportasi ditempatkan di Rumah Detensi Imigrasi (Rudenim). Jika Deteni telah didetensi hingga **10 tahun** namun belum dapat dideportasi (misalnya berstatus *stateless*), Menteri dapat mengeluarkannya agar berada di luar Rudenim dengan kewajiban melapor periodik.
- **Pengungsi dari Luar Negeri (Perpres No. 125/2016):** Penanganan pengungsi dan pencari suaka wajib menjunjung prinsip ***non-refoulement*** (tidak memulangkan paksa ke wilayah ancaman persekusi), melalui pendataan biometrik dan koordinasi dengan Pemda, UNHCR, serta IOM.

## 4. Kerangka P5HAM dan Sasaran Prioritas RANHAM
Berdasarkan Pasal 28I ayat (4) UUD 1945 dan UU No. 39 Tahun 1999 tentang HAM, tanggung jawab pemerintah dirumuskan dalam **P5HAM**:
1. **Penghormatan (*Respect*):** Aparatur negara tidak mengintervensi atau melanggar hak warga.
2. **Pelindungan (*Protect*):** Negara mencegah pelanggaran HAM oleh pihak ketiga (aktor non-negara/korporasi).
3. **Pemenuhan (*Fulfill*):** Langkah aktif penyediaan anggaran, regulasi, dan layanan aksesibel (seperti Pelayanan Publik Berbasis HAM / P2HAM).
4. **Penegakan (*Enforce*):** Investigasi, penindakan hukum, serta layanan komunikasi masyarakat (Yankomas HAM) dan pemulihan korban.
5. **Pemajuan (*Promote*):** Edukasi, diseminasi, serta penilaian Kabupaten/Kota Peduli HAM (KKP HAM).

Dalam **Perpres No. 53 Tahun 2021 tentang RANHAM**, fokus aksi nasional diarahkan pada **4 kelompok sasaran rentan**, yaitu: **Perempuan, Anak, Penyandang Disabilitas, dan Kelompok Masyarakat Adat**.

## 5. Pembatasan HAM dan Mekanisme Pelanggaran HAM Berat
Berbeda dari *non-derogable rights* (Pasal 28I ayat 1 UUD 1945), hak yang dapat dibatasi (*derogable rights*, seperti kebebasan berkumpul dan berekspresi) tunduk pada syarat kumulatif **Pasal 28J ayat (2) UUD 1945**: wajib ditetapkan dengan **Undang-Undang** (bukan sekadar peraturan kepala daerah), bertujuan menghormati hak orang lain serta memenuhi tuntutan keadilan sesuai moral, nilai agama, keamanan, dan ketertiban umum secara proporsional.

Sementara itu, **Pelanggaran HAM Berat** berdasarkan **UU No. 26 Tahun 2000 tentang Pengadilan HAM** terdiri atas **Kejahatan Genosida** dan **Kejahatan terhadap Kemanusiaan**. Alur penanganannya bersifat khusus: **penyelidikan pro justitia** hanya dilakukan oleh **Komnas HAM**, sedangkan **penyidikan dan penuntutan** dilaksanakan oleh **Jaksa Agung** untuk diadili di Pengadilan HAM (atau Pengadilan HAM Ad Hoc yang dibentuk dengan Keputusan Presiden atas usul DPR RI bagi peristiwa sebelum berlakunya UU 26/2000).`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Seorang Warga Negara Asing pemegang Izin Tinggal Kunjungan (ITK) melapor ke Tempat Pemeriksaan Imigrasi (TPI) bandara saat hendak pulang ke negaranya. Setelah diperiksa sistem perlintasan, izin tinggalnya telah berakhir selama 72 hari (overstay 72 hari). WNA tersebut menyatakan siap membayar biaya beban keterlambatan sebesar Rp72 juta secara tunai di tempat agar langsung diizinkan terbang tanpa sanksi lain. Tindakan hukum yang paling tepat dilakukan Pejabat Imigrasi sesuai UU No. 6 Tahun 2011 adalah...",
        options: [
          {
            label: "A",
            content:
              "Menerima pembayaran biaya beban Rp72 juta di loket PNBP lalu membubuhkan cap tanda keluar seperti penumpang biasa",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Memperpanjang ITK secara mundur (backdate) di TPI agar masa overstay menjadi di bawah 60 hari",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Menolak penyelesaian hanya dengan biaya beban dan mengenakan Tindakan Administratif Keimigrasian (TAK) berupa Deportasi dan Penangkalan karena overstay telah melampaui 60 hari",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Menahan paspor WNA tersebut selama 1 tahun sambil memintanya mengajukan alih status menjadi ITAS",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Melepaskan WNA tersebut dengan surat peringatan tertulis tanpa biaya beban maupun penangkalan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan Pasal 78 ayat (1)-(3) UU No. 6 Tahun 2011, penyelesaian dengan biaya beban hanya berlaku bagi Orang Asing yang overstay paling lama 60 hari. Apabila overstay telah lebih dari 60 hari (dalam kasus ini 72 hari), Pejabat Imigrasi wajib langsung mengenakan TAK berupa Deportasi dan Penangkalan.",
        sourceNote: "Pasal 78 UU No. 6 Tahun 2011 tentang Keimigrasian",
      },
      {
        orderNumber: 2,
        content:
          "Direktorat Jenderal Imigrasi menangani kasus seorang WNA koordinator sindikat penipuan siber lintas negara yang telah selesai menjalani proses hukum dan segera dideportasi. Untuk melindungi keamanan publik dalam jangka panjang, Analis Keimigrasian mengusulkan pencantuman WNA tersebut dalam daftar penangkalan. Berdasarkan perubahan terbaru dalam UU No. 63 Tahun 2024 tentang Perubahan Ketiga atas UU Keimigrasian, ketentuan jangka waktu penangkalan yang kini berlaku adalah...",
        options: [
          {
            label: "A",
            content:
              "Berlaku paling lama 10 tahun dan setiap kali dapat diperpanjang paling lama 10 tahun, atau seumur hidup bagi Orang Asing yang dianggap mengganggu keamanan dan ketertiban umum",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Maksimal 6 bulan dan hanya boleh diperpanjang satu kali selama 6 bulan tanpa pengecualian",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Berlaku otomatis 30 hari kerja dan langsung hapus tanpa evaluasi setelah deportasi selesai",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Paling lama 2 tahun dan tidak dapat diperpanjang kembali dengan alasan apa pun",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Hanya dapat ditetapkan oleh Pengadilan Tata Usaha Negara dengan masa berlaku maksimal 1 tahun",
            scoreWeight: 0,
          },
        ],
        explanation:
          "UU No. 63 Tahun 2024 mengubah Pasal 102 UU Keimigrasian dengan memperpanjang jangka waktu penangkalan dari semula 6 bulan menjadi paling lama 10 tahun dan dapat diperpanjang lagi paling lama 10 tahun setiap kali. Selain itu, penangkalan seumur hidup tetap dapat dikenakan terhadap Orang Asing yang mengancam keamanan dan ketertiban umum.",
        sourceNote: "Pasal 102 UU No. 63 Tahun 2024 tentang Perubahan Ketiga UU Keimigrasian",
      },
      {
        orderNumber: 3,
        content:
          "Pada Jumat malam pukul 21.00 WIB, Penyidik KPK mendapat informasi valid bahwa seorang tersangka kasus suap pengadaan telah melakukan check-in penerbangan internasional di TPI Bandara Soekarno-Hatta, padahal surat Keputusan Pencegahan resmi dari Menteri belum sempat diterbitkan. Ketua KPK segera mengirim permintaan pencegahan dalam keadaan mendesak kepada Pejabat Imigrasi tertentu di bandara. Langkah hukum yang sah dilakukan Pejabat Imigrasi sesuai UU Keimigrasian adalah...",
        options: [
          {
            label: "A",
            content:
              "Tetap meloloskan tersangka terbang karena belum ada surat Keputusan Menteri berbentuk fisik",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Meminta KPK terlebih dahulu memperoleh putusan praperadilan dari Pengadilan Negeri sebelum menolak keberangkatan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Mencabut kewarganegaraan tersangka di konter TPI agar yang bersangkutan tidak dapat memakai paspor RI",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Memindahkan tersangka ke Rumah Detensi Imigrasi (Rudenim) untuk menjalani penahanan selama 6 bulan",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Langsung melaksanakan pencegahan sementara paling lama 20 hari sejak permintaan mendesak diterima sambil menunggu penerbitan Keputusan Pencegahan dari Menteri",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Pasal 91 ayat (2) jo. Pasal 94 UU No. 6 Tahun 2011 mengatur bahwa dalam keadaan mendesak, pejabat berwenang (termasuk pimpinan KPK, Kapolri, dan Jaksa Agung) dapat meminta langsung kepada Pejabat Imigrasi tertentu untuk melakukan pencegahan. Pencegahan mendesak tersebut berlaku paling lama 20 hari dan segera dikukuhkan dengan Keputusan Menteri.",
        sourceNote: "Pasal 91 & Pasal 94 UU No. 6 Tahun 2011 tentang Keimigrasian",
      },
      {
        orderNumber: 4,
        content:
          "Dalam operasi gabungan Tim Pengawasan Orang Asing (TIMPORA) di sebuah kawasan wisata pesisir, tim menemukan empat WNA pemegang Visa on Arrival (VoA) aktif bekerja memungut bayaran sebagai instruktur selam. Saat diminta menunjukkan daftar tamu asing yang menginap, pengelola vila menolak memberikan keterangan dengan dalih privasi pelanggan. Analisis hukum yang paling tepat atas kewenangan penindakan dalam kasus tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Pengelola vila berhak menolak memberikan data tamu karena TIMPORA tidak memiliki wewenang meminta informasi dari pihak swasta",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Eksekusi TAK atau penyidikan pidana terhadap keempat WNA dilaksanakan oleh Pejabat/PPNS Imigrasi, sedangkan pengelola vila yang menolak memberi data tamu asing dapat diancam sanksi pidana sesuai Pasal 72 ayat (2) jo. Pasal 117 UU Keimigrasian",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Seluruh anggota TIMPORA dari Pemda berwenang langsung menerbitkan surat deportasi dan penangkalan tanpa melalui Kantor Imigrasi",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Keempat WNA dibebaskan dari sanksi keimigrasian selama pemilik vila bersedia membayar pajak pariwisata daerah",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Pemegang VoA diperbolehkan bekerja paruh waktu di sektor pariwisata selama masa tinggal belum melebihi 30 hari",
            scoreWeight: 0,
          },
        ],
        explanation:
          "TIMPORA (Pasal 69) adalah wadah koordinasi lintas instansi, sementara kewenangan penindakan keimigrasian (TAK/PPNS) tetap berada pada Pejabat Imigrasi. Selain itu, Pasal 72 ayat (2) jo. Pasal 117 UU 6/2011 mewajibkan pemilik atau pengurus penginapan memberikan keterangan mengenai Orang Asing yang menginap apabila diminta Pejabat Imigrasi, dengan ancaman pidana kurungan atau denda bagi yang melanggar.",
        sourceNote: "Pasal 69, 72 ayat (2), & 117 UU No. 6 Tahun 2011",
      },
      {
        orderNumber: 5,
        content:
          "Seorang Deteni berstatus tanpa kewarganegaraan (stateless) telah ditempatkan di Rumah Detensi Imigrasi (Rudenim) selama tepat 10 tahun karena proses pendeportasiannya selalu menemui jalan buntu akibat tidak ada negara asal maupun negara ketiga yang bersedia menerimanya. Berdasarkan UU No. 6 Tahun 2011 tentang Keimigrasian, langkah kebijakan hukum yang dapat ditempuh oleh Menteri atas kondisi Deteni tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Otomatis menganugerahkan kewarganegaraan Indonesia kepada Deteni tanpa prosedur naturalisasi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Memindahkan Deteni ke Lembaga Pemasyarakatan (Lapas) sebagai narapidana seumur hidup",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Memperpanjang penahanan di dalam sel Rudenim tanpa batas waktu hingga negara asal mengakui statusnya",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Mengeluarkan Deteni dari Rudenim agar berada di luar Rudenim dengan menetapkan kewajiban melapor secara periodik sambil tetap mengupayakan pendeportasian",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Menerbitkan paspor biasa Republik Indonesia agar Deteni dapat bepergian ke negara tetangga",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 85 ayat (2) UU No. 6 Tahun 2011 mengatur bahwa dalam hal Orang Asing yang didetensi belum dapat dideportasi setelah melampaui waktu paling lama 10 tahun, Menteri dapat mengeluarkan Deteni dari Rudenim untuk berada di luar Rudenim dengan kewajiban melapor secara periodik dan pembatasan tempat tinggal tertentu.",
        sourceNote: "Pasal 85 ayat (2) UU No. 6 Tahun 2011 tentang Keimigrasian",
      },
      {
        orderNumber: 6,
        content:
          "Sebuah perahu kayu yang membawa 38 pencari suaka, termasuk anak-anak dan ibu hamil, mendarat darurat di perairan pesisir Aceh tanpa membawa paspor maupun visa. Mereka mengaku melarikan diri dari persekusi etnis di negara asalnya. Berdasarkan Perpres No. 125 Tahun 2016 tentang Penanganan Pengungsi dari Luar Negeri serta prinsip hukum HAM internasional, prosedur penanganan paling tepat yang dilakukan Imigrasi bersama Satgas Daerah adalah...",
        options: [
          {
            label: "A",
            content:
              "Langsung mendorong kembali perahu tersebut ke laut lepas menuju negara asal pada hari yang sama",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menjunjung prinsip non-refoulement, melakukan pertolongan kemanusiaan, pendataan biometrik dan identifikasi, serta berkoordinasi dengan Pemda, UNHCR, dan IOM untuk penempatan di tempat penampungan sementara",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Langsung memproses pidana seluruh penumpang termasuk anak-anak atas dakwaan masuk tanpa melalui TPI",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Membebaskan seluruh penumpang menyebar tanpa pencatatan agar tidak membebani anggaran daerah",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menerbitkan Izin Tinggal Tetap (ITAP) sekaligus izin bekerja formal bagi seluruh penumpang di hari pertama",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Perpres No. 125 Tahun 2016 mengatur tahapan penemuan, penampungan, pengamanan, dan pengawasan pengungsi dari luar negeri melalui koordinasi lintas instansi bersama UNHCR dan IOM. Tindakan pemulangan paksa ke wilayah tempat pengungsi terancam persekusi melanggar prinsip non-refoulement dalam hukum HAM internasional.",
        sourceNote: "Perpres No. 125 Tahun 2016 tentang Penanganan Pengungsi dari Luar Negeri",
      },
      {
        orderNumber: 7,
        content:
          "Di konter pemeriksaan TPI bandara internasional, Pemeriksa Keimigrasian mendapati seorang WNA penumpang maskapai asing memegang paspor yang sah namun sisa masa berlakunya hanya tinggal 4 bulan (kurang dari 6 bulan) serta tidak memiliki tiket pulang. Pejabat Imigrasi memutuskan penolakan masuk (refusal of entry), namun perwakilan maskapai menolak menanggung biaya penerbangan kembali penumpang tersebut. Ketentuan hukum yang tepat berdasarkan UU Keimigrasian adalah...",
        options: [
          {
            label: "A",
            content:
              "Penolakan masuk sudah sah karena syarat dokumen perjalanan berlaku minimal 6 bulan, dan penanggung jawab alat angkut (maskapai) wajib membawa kembali WNA tersebut keluar wilayah Indonesia atas biaya sendiri",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Penumpang tetap harus diberi izin masuk darurat 14 hari karena kesalahan pengecekan ada pada maskapai",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Biaya tiket pemulangan penumpang sepenuhnya dibebankan pada anggaran APBN Kantor Imigrasi TPI setempat",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Penolakan masuk tidak sah karena syarat minimal masa berlaku paspor WNA untuk masuk Indonesia hanya 30 hari",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "WNA tersebut cukup menandatangani surat pernyataan akan memperpanjang paspor di kedutaan setelah masuk Indonesia",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan Pasal 13 jo. Pasal 18-19 UU No. 6 Tahun 2011 dan peraturan pelaksananya, Orang Asing wajib memiliki paspor dengan masa berlaku minimal 6 bulan untuk masuk wilayah RI. Apabila ditolak masuk di TPI, penanggung jawab alat angkut yang membawanya wajib mengangkut kembali Orang Asing tersebut keluar wilayah Indonesia dengan biaya sendiri.",
        sourceNote: "Pasal 13, 18, & 19 UU No. 6 Tahun 2011 tentang Keimigrasian",
      },
      {
        orderNumber: 8,
        content:
          "Seorang Analis HAM melakukan evaluasi implementasi kebijakan daerah di Kota X. Pemerintah Kota X menerbitkan regulasi dan mengalokasikan APBD khusus untuk membangun jalur pemandu (guiding block), ram kursi roda, layanan huruf Braille, serta menghadirkan juru bahasa isyarat di seluruh puskesmas dan kantor dinas kependudukan. Dalam kerangka kewajiban negara P5HAM dan RANHAM (Perpres No. 53/2021), kebijakan tersebut terutama mencerminkan unsur...",
        options: [
          {
            label: "A",
            content:
              "Penghormatan (respect) semata karena pemerintah cukup menahan diri untuk tidak merusak fasilitas swasta",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Penegakan (enforce) melalui pemidanaan aparat yang tidak ramah pelayanan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Pembatasan hak (derogation) guna menyeimbangkan ketersediaan anggaran daerah",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Pemenuhan (fulfill) melalui tindakan aktif penyediaan anggaran dan layanan publik aksesibel bagi kelompok sasaran penyandang disabilitas dalam RANHAM",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Pemulihan non-yudisial khusus bagi korban pelanggaran HAM berat masa lalu",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Unsur Pemenuhan (to fulfill) dalam P5HAM menuntut negara mengambil langkah positif dan aktif berupa kebijakan, anggaran, dan infrastruktur layanan publik agar hak warga terwujud nyata. Penyandang disabilitas sendiri merupakan salah satu dari empat kelompok sasaran prioritas dalam RANHAM (Perpres No. 53/2021) bersama perempuan, anak, dan masyarakat adat.",
        sourceNote: "UU No. 39 Tahun 1999 & Perpres No. 53 Tahun 2021 tentang RANHAM",
      },
      {
        orderNumber: 9,
        content:
          "Terjadi peristiwa kekerasan terstruktur berupa pembunuhan massal dan pengusiran paksa terhadap penduduk sipil di suatu wilayah yang diduga kuat memenuhi unsur Kejahatan terhadap Kemanusiaan. Seorang Analis HAM diminta menyusun telaah alur penegakan hukum nasional yang sah berdasarkan UU No. 26 Tahun 2000 tentang Pengadilan HAM. Pembagian kewenangan antarlembaga yang tepat adalah...",
        options: [
          {
            label: "A",
            content:
              "Penyelidikan dan penyidikan dilakukan sepenuhnya oleh Polri, sedangkan Komnas HAM bertindak sebagai penuntut umum",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Komnas HAM langsung menyidangkan dan menjatuhkan vonis pidana kepada pelaku di kantor pusatnya",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Penyidikan dilakukan oleh Kementerian HAM, sedangkan penyelidikan pro justitia menjadi wewenang Pengadilan TUN",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Pengadilan HAM Ad Hoc dapat dibentuk secara sepihak oleh Kejaksaan Tinggi setempat tanpa keterlibatan DPR dan Presiden",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Penyelidikan pro justitia dilakukan secara eksklusif oleh Komnas HAM, penyidikan dan penuntutan dilakukan oleh Jaksa Agung, lalu diadili di Pengadilan HAM (atau Pengadilan HAM Ad Hoc atas usul DPR dengan Keppres bila terjadi sebelum UU 26/2000)",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Menurut Pasal 18, 21, 23, dan 43 UU No. 26 Tahun 2000 tentang Pengadilan HAM, penyelidikan pelanggaran HAM berat hanya dilakukan oleh Komnas HAM, sedangkan penyidikan dan penuntutan berada di tangan Jaksa Agung. Perkara yang terjadi sebelum UU 26/2000 diadili oleh Pengadilan HAM Ad Hoc yang dibentuk melalui Keputusan Presiden atas usul DPR RI.",
        sourceNote: "UU No. 26 Tahun 2000 tentang Pengadilan HAM",
      },
      {
        orderNumber: 10,
        content:
          "Pemerintah Kota Y menyusun rancangan Peraturan Wali Kota (Perwali) yang melarang secara total seluruh kegiatan penyampaian pendapat di muka umum di seluruh wilayah kota selama 6 bulan penuh dengan alasan menjaga ketenangan festival pariwisata. Sebagai Analis HAM yang melakukan pengharmonisasian regulasi berbasis HAM, penilaian yuridis paling tepat berdasarkan Pasal 28J ayat (2) UUD 1945 adalah...",
        options: [
          {
            label: "A",
            content:
              "Rancangan Perwali tersebut sah penuh karena kebebasan berkumpul adalah derogable right yang bebas dilarang kepala daerah kapan saja",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Rancangan tersebut dapat disahkan selama diberi sanksi pidana penjara maksimal 3 bulan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Rancangan tersebut bertentangan dengan standar HAM karena pembatasan derogable rights wajib ditetapkan melalui Undang-Undang serta harus proporsional, bukan larangan total melalui Perwali",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Kebebasan menyampaikan pendapat termasuk non-derogable rights sehingga tidak pernah boleh diatur waktu atau lokasinya oleh undang-undang sekalipun",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Perwali tersebut sah selama memperoleh persetujuan tertulis dari asosiasi perhotelan setempat",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 28J ayat (2) UUD 1945 dan prinsip pembatasan HAM mensyaratkan bahwa pembatasan hak asasi (derogable rights) hanya boleh dilakukan dengan Undang-Undang (prescribed by law), bukan melalui peraturan kepala daerah setingkat Perwali. Selain itu, pelarangan total selama 6 bulan tidak memenuhi asas kebutuhan mendesak dan proporsionalitas dalam masyarakat demokratis.",
        sourceNote: "Pasal 28J ayat (2) UUD 1945 & Prinsip Siracusa tentang Pembatasan HAM",
      },
    ],
  },

  {
    formasiSlug: "peradilan-kejaksaan",
    topicSlug: "skb-peradilan-kejaksaan",
    pkg: {
      slug: "skb-peradilan-kejaksaan-paket-2",
      title: "Latihan SKB Analis Perkara Peradilan & Jaksa (Paket 2: Hukum Acara, e-Court & Restorative Justice)",
      description:
        "10 soal studi kasus HOTS pendalaman KUHAP (praperadilan, batas penahanan, syarat dakwaan), Hukum Acara Perdata (forum rei sitae, mediasi Perma 1/2016, aanmaning), e-Berpadu, Restorative Justice (Perja 15/2020), dan kode etik hakim-jaksa.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-peradilan-kejaksaan-pendalaman-acara-rj",
      title: "Pendalaman SKB Peradilan & Kejaksaan: Hukum Acara Pidana-Perdata, e-Berpadu, dan Keadilan Restoratif",
      summary:
        "Materi pendalaman hukum acara untuk formasi Analis Perkara Peradilan dan Jaksa meliputi batas penahanan KUHAP, gugurnya praperadilan, syarat materiil dakwaan, kompetensi relatif dan mediasi wajib Perma 1/2016, serta eksekusi aanmaning. Mengulas juga transformasi e-Court dan e-Berpadu, syarat kumulatif serta pengecualian Restorative Justice (Perja 15/2020), dan pengawasan etik hakim serta jaksa.",
      estimatedReadMin: 8,
      orderNumber: 61,
      contentMarkdown: `Seleksi SKB untuk formasi **Analis Perkara Peradilan (Mahkamah Agung)** dan **Jaksa Ahli Pertama (Kejaksaan RI)** menguji ketajaman analisis hukum acara dalam menyelesaikan sengketa prosedural nyata, bukan sekadar menghafal definisi.

## 1. Hukum Acara Pidana (KUHAP): Penahanan, Praperadilan, dan Dakwaan
Ketepatan menghitung masa penahanan sangat menentukan sah tidaknya perampasan kemerdekaan tersangka/terdakwa. Jika masa penahanan berakhir tanpa perpanjangan sah atau tanpa pelimpahan ke tahap berikutnya, tersangka/terdakwa **wajib dikeluarkan dari tahanan demi hukum**.

| Tingkat Pemeriksaan | Penahanan Awal | Perpanjangan Biasa | Total Maksimal Biasa | Pejabat Pemberi Perpanjangan |
| :--- | :--- | :--- | :--- | :--- |
| **Penyidikan (Pasal 24)** | 20 hari | 40 hari | **60 hari** | Penuntut Umum |
| **Penuntutan (Pasal 25)** | 20 hari | 30 hari | **50 hari** | Ketua Pengadilan Negeri |
| **Sidang PN (Pasal 26)** | 30 hari | 60 hari | **90 hari** | Ketua Pengadilan Negeri |
| **Banding PT (Pasal 27)** | 30 hari | 60 hari | **90 hari** | Ketua Pengadilan Tinggi |
| **Kasasi MA (Pasal 28)** | 50 hari | 60 hari | **110 hari** | Ketua Mahkamah Agung |

- **Gugurnya Praperadilan (Pasal 82 ayat 1 huruf d KUHAP jo. Putusan MK No. 102/PUU-XIII/2015):** Permohonan praperadilan dinyatakan gugur sejak **sidang pertama pemeriksaan pokok perkara dimulai**, bukan sejak berkas dilimpahkan oleh JPU ke pengadilan.
- **Surat Dakwaan (Pasal 143 KUHAP):** Wajib memuat **syarat formil** (identitas lengkap terdakwa) dan **syarat materiil** (uraian cermat, jelas, dan lengkap mengenai tindak pidana beserta *tempus delicti* dan *locus delicti*). Tidak terpenuhinya syarat materiil berakibat surat dakwaan **batal demi hukum (*nietig van rechtswege*)**.
- **Tenggang Waktu Upaya Hukum Biasa:** Permohonan **Banding** diajukan paling lama **7 hari** (Pasal 233 ayat 2 KUHAP), sedangkan permohonan **Kasasi** paling lama **14 hari** (Pasal 245 ayat 1 KUHAP) sejak putusan dijatuhkan atau diberitahukan.

## 2. Hukum Acara Perdata: Kompetensi, Mediasi Wajib, dan Eksekusi
- **Kompetensi Absolut vs Relatif:** Eksepsi kompetensi absolut (pembagian antarlingkungan peradilan) dapat diajukan kapan saja dan wajib diputus hakim secara *ex officio* (Pasal 134 HIR). Eksepsi kompetensi relatif (antar-PN) wajib diajukan pada **jawaban pertama** (Pasal 133 HIR). Meskipun asas umum domisili Tergugat berlaku (*actor sequitur forum rei*), untuk sengketa benda tidak bergerak (tanah/bangunan) berlaku asas ***forum rei sitae*** (Pasal 118 ayat 3 HIR), yakni gugatan diajukan ke PN tempat objek tetap tersebut berada.
- **Mediasi Wajib (Perma No. 1 Tahun 2016):** Semua sengketa perdata yang dihadiri para pihak pada sidang pertama wajib menempuh mediasi (30 hari kerja, dapat diperpanjang 30 hari). Hakim yang tidak menempuh prosedur mediasi membuat putusannya **batal demi hukum** (Pasal 3 ayat 2). Penggugat yang tidak beritikad baik dalam mediasi mengakibatkan gugatannya dinyatakan **tidak dapat diterima (NO)** dan dibebani biaya mediasi. Kesepakatan damai dapat dikuatkan menjadi **Akta Perdamaian (*Acta van Dading*)** yang berkekuatan hukum tetap dan eksekutorial.
- **Tahap Eksekusi (Pasal 196 HIR):** Sebelum penyitaan atau eksekusi paksa (*eksekusi riil*), Ketua PN wajib memanggil Termohon Eksekusi untuk diberikan teguran resmi (***aanmaning***) agar melaksanakan putusan secara sukarela dalam tempo maksimal **8 hari**.

## 3. Transformasi Peradilan Digital: e-Court dan e-Berpadu
- **e-Court & e-Litigation (Perma No. 1/2019 jo. Perma No. 7/2022):** Menyelenggarakan pendaftaran (e-Filing), taksiran dan pembayaran panjar (e-Payment), pemanggilan elektronik (e-Summons), hingga persidangan jawab-jinawab, pembuktian, dan pengucapan putusan elektronik (e-Litigation) untuk perkara perdata, agama, dan TUN.
- **e-Berpadu (Perma No. 4/2020 jo. Perma No. 8/2022):** Aplikasi **Elektronik Berkas Pidana Terpadu** untuk pertukaran dokumen perkara pidana secara *real-time* lintas APH (Polri, Kejaksaan, Pengadilan, Lapas/Rutan), mencakup pelimpahan berkas pidana elektronik, permohonan penetapan izin/persetujuan penggeledahan dan penyitaan, perpanjangan penahanan, izin besuk, serta diversi.

## 4. Keadilan Restoratif Kejaksaan (Perja No. 15 Tahun 2020)
Penghentian penuntutan berdasarkan keadilan restoratif memerlukan syarat kumulatif Pasal 5 ayat (1) Perja No. 15 Tahun 2020:
1. Tersangka baru pertama kali melakukan tindak pidana (bukan residivis);
2. Tindak pidana hanya diancam pidana denda atau pidana penjara **tidak lebih dari 5 tahun**;
3. Nilai barang bukti atau kerugian yang ditimbulkan **tidak lebih dari Rp2.500.000,00** (dengan ruang kasuistis tertentu pada Pasal 5 ayat 2-4);
4. Terjadi pemulihan keadaan semula, kesepakatan perdamaian antara korban dan tersangka, serta respons positif masyarakat.

Pelaksanaannya wajib melalui gelar perkara (ekspos) berjenjang hingga persetujuan Kepala Kejaksaan Tinggi dan JAM Pidum sebelum terbit **SKP2**. Namun, **Pasal 5 ayat (8) Perja 15/2020 mengecualikan secara mutlak** tindak pidana terhadap keamanan negara, martabat Presiden/Wapres, ketertiban umum, kesusilaan, tindak pidana dengan ancaman pidana minimal khusus, **tindak pidana narkotika**, tindak pidana lingkungan hidup, dan tindak pidana korporasi.

## 5. UU Kejaksaan No. 11/2021 serta Kode Etik Hakim dan Jaksa
- **UU No. 11 Tahun 2021 (Perubahan UU 16/2004):** Memperkuat peran Jaksa di bidang pemulihan aset, intelijen penegakan hukum, mediasi penal, serta perlindungan profesi berupa keharusan izin Jaksa Agung dalam pemanggilan/pemeriksaan/penahanan Jaksa terkait pelaksanaan tugas (Pasal 8 ayat 5, kecuali tertangkap tangan atau pidana khusus tertentu).
- **Pengawasan Etik Hakim (KEPPH - SKB MA & KY):** Komisi Yudisial (KY) berwenang mengawasi dugaan pelanggaran **Kode Etik dan Pedoman Perilaku Hakim** (10 prinsip KEPPH) dan mengusulkan penjatuhan sanksi atau sidang Majelis Kehormatan Hakim (MKH) bersama MA, namun **tidak berwenang menilai atau membatalkan substansi teknis putusan pengadilan**.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Seorang tersangka korupsi mendaftarkan permohonan Praperadilan atas sah tidaknya penetapan tersangkanya pada hari Senin. Sebelum hakim praperadilan menjatuhkan putusan, Jaksa Penuntut Umum telah melimpahkan berkas perkara pokok ke Pengadilan Negeri pada hari Kamis, sedangkan jadwal sidang pertama pemeriksaan pokok perkara baru ditetapkan hari Selasa pekan depan. Dalam sidang praperadilan hari Jumat, termohon meminta hakim langsung menggugurkan praperadilan karena berkas sudah dilimpahkan. Putusan prosedural yang tepat sesuai KUHAP dan Putusan MK No. 102/PUU-XIII/2015 adalah...",
        options: [
          {
            label: "A",
            content:
              "Menggugurkan permohonan praperadilan pada hari Jumat karena pelimpahan berkas otomatis menghentikan praperadilan",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Tetap melanjutkan pemeriksaan praperadilan karena praperadilan baru dinyatakan gugur sejak sidang pertama pemeriksaan pokok perkara resmi dimulai, bukan saat berkas baru dilimpahkan",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Menggabungkan sidang praperadilan dengan pemeriksaan pokok perkara dalam satu majelis hakim yang sama",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menunda sidang pokok perkara selama 6 bulan sampai putusan kasasi atas praperadilan selesai",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Mengembalikan berkas pokok perkara kepada penyidik karena pelimpahan saat praperadilan dianggap tindak pidana",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Putusan MK No. 102/PUU-XIII/2015 memberikan tafsir konstitusional atas Pasal 82 ayat (1) huruf d KUHAP bahwa batas waktu gugurnya permohonan praperadilan adalah pada saat permintaan praperadilan belum diputus dan sidang pertama pemeriksaan pokok perkara atas nama terdakwa telah dimulai, bukan sekadar pada saat pelimpahan berkas.",
        sourceNote: "Pasal 82 ayat (1) huruf d KUHAP jo. Putusan MK No. 102/PUU-XIII/2015",
      },
      {
        orderNumber: 2,
        content:
          "Tersangka perkara pencurian biasa (ancaman pidana maksimal 5 tahun) telah menjalani masa penahanan tingkat penyidikan penuh selama 60 hari. Setelah penyerahan tahap II, Jaksa Penuntut Umum menahannya selama 20 hari dan memperoleh perpanjangan penahanan dari Ketua Pengadilan Negeri selama 30 hari. Hingga hari ke-50 di tingkat penuntutan berakhir, berkas perkara belum juga dilimpahkan ke pengadilan. Konsekuensi hukum mutlak yang wajib dilaksanakan sesuai Pasal 25 ayat (4) KUHAP adalah...",
        options: [
          {
            label: "A",
            content:
              "JPU secara sepihak dapat memperpanjang penahanan 30 hari lagi dengan surat perintah baru",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Tersangka otomatis dinyatakan bebas dari seluruh dakwaan sehingga perkaranya tidak boleh disidangkan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Kepala Rutan tetap menahan tersangka hingga ada surat perintah pengeluaran dari penyidik Polri",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Tersangka wajib dikeluarkan dari tahanan demi hukum, meskipun proses penuntutan dan pelimpahan perkaranya ke pengadilan tetap dapat dilanjutkan",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Tersangka dialihkan statusnya menjadi tahanan kota secara otomatis selama 90 hari tanpa penetapan hakim",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 25 ayat (1)-(4) KUHAP menetapkan batas maksimal penahanan tingkat penuntutan adalah 50 hari (20 hari oleh PU + 30 hari perpanjangan Ketua PN). Apabila tenggang waktu 50 hari terlampaui tanpa pelimpahan ke pengadilan, tersangka wajib dikeluarkan dari tahanan demi hukum, namun status hukum penuntutan perkaranya tidak gugur.",
        sourceNote: "Pasal 25 KUHAP (UU No. 8 Tahun 1981)",
      },
      {
        orderNumber: 3,
        content:
          "Dalam sidang pembacaan dakwaan kasus penggelapan, penasihat hukum terdakwa mengajukan eksepsi karena Surat Dakwaan JPU tidak mencantumkan secara jelas waktu kejadian (tempus delicti), tempat kejadian (locus delicti), serta uraian rinci cara terdakwa melakukan perbuatan pidana tersebut, padahal identitas terdakwa sudah tertulis lengkap. Berdasarkan Pasal 143 KUHAP, akibat hukum atas kecacatan dakwaan tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Surat dakwaan dinyatakan batal demi hukum (nietig van rechtswege) karena tidak memenuhi syarat materiil Pasal 143 ayat (2) huruf b KUHAP",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Surat dakwaan tetap sah penuh karena kelengkapan identitas terdakwa sudah cukup untuk melanjutkan pembuktian",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Hakim ketua sidang langsung memperbaiki sendiri redaksi tempus dan locus delicti dalam surat dakwaan JPU",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Terdakwa dinyatakan bebas murni (vrijspraak) dan JPU dilarang menyusun surat dakwaan baru selamanya",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Cacat tersebut hanya pelanggaran administrasi ringan yang cukup dicatat dalam berita acara sidang",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 143 ayat (2) huruf b KUHAP mewajibkan uraian cermat, jelas, dan lengkap mengenai tindak pidana yang didakwakan dengan menyebutkan waktu (tempus) dan tempat (locus) dilakukan. Berdasarkan Pasal 143 ayat (3), tidak dipenuhinya syarat materiil tersebut mengakibatkan surat dakwaan batal demi hukum.",
        sourceNote: "Pasal 143 ayat (2) & (3) KUHAP",
      },
      {
        orderNumber: 4,
        content:
          "Sengketa perdata mengenai hak kepemilikan sebidang tanah dan bangunan gudang yang terletak di Kabupaten Malang terjadi antara Penggugat yang berdomisili di Surabaya melawan Tergugat yang berdomisili di Jakarta Selatan. Penggugat mendaftarkan gugatan ke Pengadilan Negeri Jakarta Selatan berdasar asas actor sequitur forum rei, lalu pada jawaban pertama Tergugat mengajukan eksepsi kompetensi relatif. Analisis yuridis yang paling tepat sesuai Pasal 118 ayat (3) HIR adalah...",
        options: [
          {
            label: "A",
            content:
              "Eksepsi Tergugat harus ditolak karena gugatan perdata dalam kondisi apa pun mutlak diajukan ke domisili Tergugat",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Sengketa tersebut masuk kompetensi absolut PTUN sehingga harus dialihkan ke PTUN Surabaya",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Pengadilan Negeri Surabaya yang paling berwenang karena mengikuti tempat tinggal Penggugat",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Eksepsi kompetensi relatif hanya boleh diajukan setelah tahap pembacaan putusan akhir",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Eksepsi Tergugat beralasan karena untuk gugatan mengenai benda tidak bergerak (tanah/bangunan) berlaku asas forum rei sitae sehingga yang berwenang adalah Pengadilan Negeri Kabupaten Malang",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Meskipun asas umum kompetensi relatif adalah domisili Tergugat (actor sequitur forum rei), Pasal 118 ayat (3) HIR mengatur pengecualian khusus benda tetap (forum rei sitae): gugatan mengenai benda tidak bergerak diajukan kepada Pengadilan Negeri di daerah hukum tempat benda tetap itu terletak (Kabupaten Malang).",
        sourceNote: "Pasal 118 ayat (3) & Pasal 133 HIR (Hukum Acara Perdata)",
      },
      {
        orderNumber: 5,
        content:
          "Dalam perkara gugatan wanprestasi senilai Rp750 juta di Pengadilan Negeri, Penggugat dan Tergugat hadir lengkap pada sidang pertama. Karena kedua pihak mengaku secara lisan enggan berdamai, majelis hakim langsung melanjutkan persidangan ke tahap jawaban dan pembuktian tanpa memerintahkan proses mediasi terlebih dahulu hingga menjatuhkan putusan akhir. Pada pemeriksaan tingkat banding, penilaian hukum yang tepat berdasarkan Perma No. 1 Tahun 2016 tentang Prosedur Mediasi di Pengadilan adalah...",
        options: [
          {
            label: "A",
            content:
              "Putusan Pengadilan Negeri tetap sah karena mediasi hanya bersifat opsional jika diminta tertulis oleh para pihak",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Majelis hakim tingkat pertama cukup dikenai denda administrasi sementara putusannya langsung berkekuatan tetap",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Putusan Pengadilan Negeri tersebut batal demi hukum karena mengabaikan kewajiban prosedural menempuh mediasi sebelum pemeriksaan pokok perkara",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Pengadilan Tinggi langsung menaikkan nilai ganti rugi karena para pihak menolak berdamai",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Kewajiban mediasi hanya berlaku bagi perkara perceraian di Pengadilan Agama, bukan wanprestasi di PN",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 3 ayat (1) dan (2) Perma No. 1 Tahun 2016 menegaskan bahwa semua sengketa perdata yang diajukan ke pengadilan wajib lebih dahulu diupayakan penyelesaian melalui mediasi. Pelanggaran terhadap kewajiban menempuh prosedur mediasi mengakibatkan putusan pengadilan batal demi hukum.",
        sourceNote: "Pasal 3 Perma No. 1 Tahun 2016 tentang Prosedur Mediasi di Pengadilan",
      },
      {
        orderNumber: 6,
        content:
          "Putusan perkara perdata yang memerintahkan Tergugat menyerahkan sebidang ruko kepada Penggugat telah berkekuatan hukum tetap (inkrah), namun Tergugat tidak mau melaksanakannya secara sukarela. Penggugat mengajukan permohonan eksekusi kepada Ketua Pengadilan Negeri. Langkah prosedural pertama yang wajib dilakukan Ketua PN sebelum memerintahkan penyitaan atau pengosongan paksa sesuai Pasal 196 HIR adalah...",
        options: [
          {
            label: "A",
            content:
              "Langsung menurunkan aparat kepolisian pada hari yang sama untuk membongkar paksa ruko tanpa pemberitahuan",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menjatuhkan pidana kurungan badan terhadap Tergugat sebagai tersangka penggelapan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Membuka kembali pemeriksaan saksi guna menguji ulang kepemilikan ruko",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Memanggil Termohon Eksekusi untuk diberikan teguran resmi (aanmaning) agar melaksanakan isi putusan secara sukarela dalam jangka waktu paling lama 8 hari",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Mengajukan surat izin eksekusi kepada Kementerian Dalam Negeri terlebih dahulu",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan Pasal 196 HIR (atau Pasal 207 RBg), sebelum melakukan sita eksekusi atau eksekusi riil, Ketua Pengadilan Negeri wajib memanggil pihak yang kalah untuk diberi peringatan/teguran (aanmaning) agar mematuhi putusan secara sukarela dalam tenggang waktu paling lama 8 hari.",
        sourceNote: "Pasal 196 HIR & Pedoman Eksekusi Mahkamah Agung RI",
      },
      {
        orderNumber: 7,
        content:
          "Seorang Jaksa Penuntut Umum menerima berkas tahap II perkara penyalahgunaan narkotika golongan I dengan tersangka mahasiswa yang baru pertama kali tersangkut hukum dan didukung permohonan damai dari tokoh masyarakat setempat. Penasihat hukum meminta perkara dihentikan penuntutannya menggunakan mekanisme Peraturan Kejaksaan RI No. 15 Tahun 2020 tentang Penghentian Penuntutan Berdasarkan Keadilan Restoratif. Sikap hukum JPU yang paling tepat adalah...",
        options: [
          {
            label: "A",
            content:
              "Langsung menerbitkan SKP2 berdasarkan Perja No. 15 Tahun 2020 karena tidak ada kerugian finansial korban",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menolak penggunaan Perja No. 15 Tahun 2020 karena tindak pidana narkotika termasuk jenis tindak pidana yang dikecualikan secara mutlak dalam Pasal 5 ayat (8) Perja tersebut (penanganan rehabilitasi mengacu pedoman tersendiri, yakni Pedoman Jaksa Agung No. 18/2021)",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Mengabulkan permohonan Perja 15/2020 asalkan tersangka membayar denda damai Rp2.500.000 kepada penyidik",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Mengalihkan perkara narkotika tersebut ke Pengadilan Tata Usaha Negara agar diputus melalui mediasi",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menghentikan perkara secara lisan tanpa persetujuan pimpinan karena ancaman pidananya ringan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 5 ayat (8) Perja No. 15 Tahun 2020 secara eksplisit mengecualikan tindak pidana narkotika, keamanan negara, kesusilaan, lingkungan hidup, tindak pidana berancaman pidana minimal khusus, dan korporasi dari penghentian penuntutan Perja 15/2020. Untuk pecandu/penyalahguna narkotika, penyelesaian rehabilitasi oleh Kejaksaan berpedoman pada Pedoman Jaksa Agung No. 18 Tahun 2021.",
        sourceNote: "Pasal 5 ayat (8) Perja No. 15 Tahun 2020 & Pedoman Jaksa Agung No. 18/2021",
      },
      {
        orderNumber: 8,
        content:
          "Seorang pekerja harian lepas yang belum pernah dipidana melakukan pencurian sebuah telepon genggam senilai Rp2.200.000 (ancaman Pasal 362 KUHP maksimal 5 tahun) karena terdesak biaya pengobatan anaknya. Ponsel telah dikembalikan utuh, korban memaafkan secara ikhlas dalam kesepakatan perdamaian tertulis, dan tokoh masyarakat mendukung pemulihan. Prosedur paling tepat bagi JPU untuk menghentikan penuntutan berdasarkan Perja No. 15 Tahun 2020 adalah...",
        options: [
          {
            label: "A",
            content:
              "JPU langsung menerbitkan surat bebas di ruang mediasi tanpa perlu melapor kepada Kepala Kejaksaan Negeri maupun Kejaksaan Tinggi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menolak permohonan karena pencurian ponsel tidak boleh diselesaikan secara restoratif meskipun kerugian di bawah Rp2,5 juta",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Memastikan seluruh syarat kumulatif Pasal 5 terpenuhi, melaporkan hasil perdamaian secara berjenjang untuk mendapat persetujuan melalui ekspos bersama Kepala Kejaksaan Tinggi/JAM Pidum, lalu menerbitkan SKP2",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Menunggu vonis penjara dari hakim Pengadilan Negeri terlebih dahulu baru mengajukan penghentian penuntutan",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Mengalihkan perkara kepada penyidik Polri agar diterbitkan SP3 atas dasar perdamaian",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Syarat kumulatif Pasal 5 ayat (1) Perja No. 15 Tahun 2020 telah terpenuhi (baru pertama kali, ancaman pidana <=5 tahun, nilai kerugian <=Rp2,5 juta, ada pemulihan dan kesepakatan damai). Secara prosedural, JPU wajib memaparkan perkara secara berjenjang untuk memperoleh persetujuan pimpinan hingga JAM Pidum/Kajati sebelum menerbitkan SKP2.",
        sourceNote: "Pasal 5 & Pasal 12 Perja No. 15 Tahun 2020 tentang Keadilan Restoratif",
      },
      {
        orderNumber: 9,
        content:
          "Pada hari Jumat sore, penyidik Polres di wilayah kepulauan harus segera memperoleh penetapan persetujuan penyitaan barang bukti serta perpanjangan penahanan dari Ketua Pengadilan Negeri yang berjarak 90 km karena masa penahanan segera berakhir. Untuk mendukung pertukaran dokumen perkara pidana secara elektronik antar-APH secara sah sesuai Perma No. 4 Tahun 2020 jo. Perma No. 8 Tahun 2022, layanan sistem terintegrasi Mahkamah Agung yang digunakan adalah...",
        options: [
          {
            label: "A",
            content:
              "e-Berpadu (Elektronik Berkas Pidana Terpadu) yang menghubungkan penyidik, penuntut umum, pengadilan, dan Lapas/Rutan",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "e-Court Gugatan Sederhana khusus sengketa wanprestasi perdata",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "SIPP Publik versi baca saja tanpa autentikasi antarlembaga penegak hukum",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Pengiriman foto surat melalui aplikasi pesan instan pribadi kepada panitera",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Portal OSS-RBA perizinan berusaha berbasis risiko",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Mahkamah Agung menghadirkan e-Berpadu (Elektronik Berkas Pidana Terpadu) berdasarkan Perma No. 4/2020 jo. Perma No. 8/2022 untuk memdigitalisasi administrasi perkara pidana antar-APH, meliputi pelimpahan berkas pidana elektronik, permohonan izin/persetujuan penyitaan dan penggeledahan, perpanjangan penahanan, izin besuk, serta diversi.",
        sourceNote: "Perma No. 4 Tahun 2020 jo. Perma No. 8 Tahun 2022 tentang e-Berpadu",
      },
      {
        orderNumber: 10,
        content:
          "Pihak yang kalah dalam perkara perdata melaporkan seorang hakim Pengadilan Negeri kepada Komisi Yudisial (KY) disertai bukti foto dan transaksi bahwa hakim tersebut bertemu secara rahasia dengan kuasa hukum pihak lawan di sebuah hotel dan menerima sejumlah uang sebelum pembacaan putusan. Analisis batas kewenangan kelembagaan yang paling tepat berdasarkan UU Komisi Yudisial dan SKB KEPPH adalah...",
        options: [
          {
            label: "A",
            content:
              "Komisi Yudisial berwenang langsung membatalkan putusan perdata tersebut dan mengganti amarnya dengan putusan baru",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Komisi Yudisial tidak boleh memeriksa laporan tersebut karena hakim memiliki kekebalan penuh dari pengawasan etik",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Laporan etik terhadap hakim hanya dapat diperiksa oleh Kejaksaan Negeri setempat",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Pelanggaran etik hakim otomatis menghapus hak pihak yang kalah untuk mengajukan banding ke Pengadilan Tinggi",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Komisi Yudisial berwenang memeriksa dugaan pelanggaran Kode Etik dan Pedoman Perilaku Hakim (KEPPH) serta mengusulkan sanksi atau sidang Majelis Kehormatan Hakim (MKH) bersama MA, namun tidak berwenang membatalkan substansi putusan pengadilan",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Sesuai UU No. 18 Tahun 2011 tentang Komisi Yudisial dan SKB MA-KY tentang KEPPH, KY berwenang menjaga kehormatan dan perilaku hakim dengan memeriksa pelanggaran etik serta mengusulkan penjatuhan sanksi (termasuk pemberhentian melalui MKH bersama MA). Namun, KY tidak memiliki kewenangan yudisial untuk membatalkan substansi putusan; koreksi putusan tetap melalui mekanisme upaya hukum (banding, kasasi, atau PK).",
        sourceNote: "UU No. 18 Tahun 2011 tentang Komisi Yudisial & SKB MA-KY KEPPH",
      },
    ],
  },

  {
    formasiSlug: "penunjang-medis",
    topicSlug: "skb-penunjang-medis",
    pkg: {
      slug: "skb-penunjang-medis-paket-2",
      title: "Latihan SKB Penunjang Medis (Paket 2: Proteksi Radiasi, Farmasi Klinik & ATLM)",
      description:
        "10 soal studi kasus HOTS pendalaman proteksi radiasi BAPETEN (Hukum Kuadrat Terbalik, NBD, Justifikasi), farmasi klinik (FEFO, High-Alert, Rekonsiliasi Obat, MESO), mutu laboratorium ATLM (Order of Draw, Aturan Westgard), serta limbah medis dan insiden keselamatan pasien.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-penunjang-medis-pendalaman-radiasi-farmasi-atlm",
      title: "Pendalaman SKB Penunjang Medis: Proteksi Radiasi BAPETEN, Farmasi Klinik, Mutu ATLM dan Limbah Fasyankes",
      summary:
        "Materi pendalaman kompetensi teknis tenaga penunjang medis mencakup perhitungan proteksi radiasi (Hukum Kuadrat Terbalik dan NBD BAPETEN), manajemen obat High-Alert, FEFO/FIFO, rekonsiliasi obat, serta MESO (Algoritma Naranjo). Membahas juga kendali pra-analitik urutan tabung darah (order of draw), analisis Aturan Westgard PMI laboratorium medik, kode warna limbah medis fasyankes, dan klasifikasi insiden keselamatan pasien.",
      estimatedReadMin: 8,
      orderNumber: 62,
      contentMarkdown: `Kompetensi lanjutan bagi formasi **Radiografer**, **Apoteker**, **Asisten Apoteker**, dan **Ahli Teknologi Laboratorium Medik (ATLM / Pranata Labkes)** menuntut ketepatan hitung, pemahaman regulasi teknis, serta kemampuan analisis akar masalah keselamatan pasien.

## 1. Proteksi Radiasi Lanjutan dan NBD BAPETEN
Berdasarkan Peraturan BAPETEN No. 4 Tahun 2013 dan Perba No. 4 Tahun 2020, tiga prinsip dasar proteksi radiasi memiliki cakupan berbeda: **Justifikasi** (manfaat klinis harus melampaui risiko radiasi), **Optimisasi / ALARA** (menekan dosis serendah mungkin yang wajar dengan mutu citra tetap diagnostik), dan **Limitasi Dosis** (penerapan Nilai Batas Dosis / NBD untuk pekerja radiasi dan masyarakat umum, sedangkan NBD **tidak berlaku** bagi paparan medik pasien).

| Kelompok Penerima Paparan | NBD Dosis Efektif | NBD Lensa Mata | NBD Kulit / Ekstremitas |
| :--- | :--- | :--- | :--- |
| **Pekerja Radiasi** | Rata-rata **20 mSv/tahun** dalam 5 tahun (maks. **50 mSv** dalam 1 tahun) | Rata-rata 20 mSv/tahun (maks. 50 mSv/thn) | 500 mSv/tahun |
| **Siswa/Magang (16-18 tahun)** | **6 mSv/tahun** | 20 mSv/tahun | 150 mSv/tahun |
| **Masyarakat Umum** | **1 mSv/tahun** | 15 mSv/tahun | 50 mSv/tahun |
| **Janin Pekerja Radiasi Hamil** | **<= 1 mSv** selama sisa masa kehamilan sejak dilaporkan | Mengikuti proteksi janin | Mengikuti proteksi janin |

Untuk proteksi radiasi eksterna (Waktu, Jarak, Perisai), pengaruh jarak dihitung dengan **Hukum Kuadrat Terbalik (*Inverse Square Law*)**:
\`I2 = I1 x (d1 / d2)^2\`
Artinya, menggandakan jarak dari sumber (misalnya dari 1 meter menjadi 2 meter) langsung menurunkan laju paparan menjadi **seperempat (25%)** dari nilai awal.

## 2. Pelayanan Kefarmasian Klinik dan Keamanan Obat (Permenkes No. 72/2016)
- **FEFO vs FIFO:** Pengeluaran perbekalan farmasi wajib mengutamakan **FEFO (*First Expired First Out*)**, yaitu mengeluarkan obat dengan tanggal kedaluwarsa lebih dekat terlebih dahulu, baru kemudian **FIFO (*First In First Out*)** apabila tanggal kedaluwarsa sama. Perhatikan pula **BUD (*Beyond Use Date*)** sebagai batas waktu aman setelah kemasan primer dibuka atau diracik.
- **High-Alert Medications (HAM):** Mencakup elektrolit pekat (KCl 7,46%, NaCl >0,9%, MgSO4 >=20%), insulin, antikoagulan, dan sitostatika. Elektrolit pekat **dilarang disimpan di ruang perawatan umum** (hanya terbatas di instalasi farmasi atau unit khusus seperti ICU/IGD dalam lemari terkunci berlabel merah *High-Alert*) serta wajib melewati ***double check* independen** dua petugas dan pengenceran sebelum diberikan.
- **Rekonsiliasi Obat:** Membandingkan daftar obat yang sedang dikonsumsi pasien dengan resep baru saat admisi (masuk RS), transfer antarunit, dan pulang (*discharge*) guna mencegah duplikasi, terapi terlewat (*omission*), atau interaksi merugikan.
- **MESO (Monitoring Efek Samping Obat):** Pemantauan reaksi obat tidak diinginkan pada dosis normal, dianalisis hubungan kausalitasnya memakai **Algoritma Naranjo**, dan dilaporkan ke Pusat Farmakovigilans Nasional (BPOM).

## 3. Kendali Mutu Laboratorium Medik ATLM (Pra-Analitik & Westgard)
Pada tahap **pra-analitik**, urutan pengambilan tabung darah vena (**Order of Draw** standar CLSI) wajib dipatuhi guna mencegah kontaminasi silang antikoagulan: (1) Botol Kultur Darah -> (2) Tutup **Biru Muda** (Na-Sitrat 3,2% untuk hemostasis) -> (3) Tutup **Merah / Emas SST** (kimia klinik/serologi) -> (4) Tutup **Hijau** (Heparin) -> (5) Tutup **Ungu** (K2EDTA untuk hematologi) -> (6) Tutup **Abu-abu** (NaF/K-Oksalat untuk glukosa). Pengambilan tabung ungu K2EDTA sebelum tabung merah memicu kontaminasi yang menyebabkan hasil **Kalium meningkat palsu (*pseudohyperkalemia*)** dan **Kalsium menurun palsu (*pseudohypocalcemia*)**.

Pada tahap **analitik**, Pemantapan Mutu Internal (PMI) dievaluasi melalui grafik *Levey-Jennings* dan **Aturan Westgard**:
- **1_2s (Peringatan / *Warning*):** 1 hasil kontrol melewati +/- 2 SD; belum langsung ditolak, tetapi memicu pemeriksaan aturan penolakan.
- **1_3s & R_4s (Penolakan / *Random Error*):** 1 kontrol melewati +/- 3 SD, atau selisih 2 kontrol dalam satu *run* melampaui 4 SD (satu > +2 SD dan satu < -2 SD).
- **2_2s, 4_1s, & 10_x (Penolakan / *Systematic Error*):** 2 kontrol berturut-turut melampaui +2 SD atau -2 SD pada sisi sama (2_2s), 4 kontrol melewati +/- 1 SD sisi sama (4_1s), atau 10 kontrol berturut-turut berada pada satu sisi garis rerata (10_x).

## 4. Pengelolaan Limbah Medis Fasyankes (PermenLHK No. P.56/2015)
Pemilahan limbah di sumber menggunakan standar kode warna:
- **Kuning:** Limbah infeksius dan patologi (kasa darah, sarung tangan terkontaminasi).
- **Ungu:** Limbah sitotoksik (sisa vial dan alat kemoterapi).
- **Cokelat:** Limbah bahan kimia kedaluwarsa dan farmasi.
- **Merah:** Limbah radioaktif.
- **Hitam:** Limbah domestik non-medis.
- **Safety Box (kuning tahan tusuk):** Benda tajam (*sharps*: jarum, skalpel, ampul pecah), dibuang tanpa *recapping* dua tangan dan ditutup saat terisi maksimal 3/4 bagian. Penyimpanan sementara limbah infeksius pada suhu kamar (>0 derajat C) paling lama **2 hari (48 jam)**.

## 5. Klasifikasi Insiden Keselamatan Pasien (Permenkes No. 11/2017)
Tenaga penunjang medis wajib mengenali lima tingkat insiden keselamatan pasien: **KPC** (Kondisi Potensial Cedera, belum ada insiden), **KNC** (Kejadian Nyaris Cedera, insiden terjadi tetapi dicegah sebelum terpapar ke pasien), **KTC** (Kejadian Tidak Cedera, sudah terpapar ke pasien namun tidak menimbulkan cedera), **KTD** (Kejadian Tidak Diharapkan, mengakibatkan cedera pada pasien), dan **Kejadian Sentinel** (mengakibatkan kematian atau cedera serius permanen tidak terduga).`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Seorang Radiografer melaksanakan pemeriksaan radiografi mobile di ruang ICU menggunakan pesawat sinar-X portabel. Hasil pengukuran surveimeter menunjukkan laju paparan radiasi hambur pada jarak 1 meter dari pasien sebesar 120 microSv/jam. Apabila Radiografer tersebut memperbesar jaraknya menjadi 2 meter dari sumber hambur dengan faktor eksposi dan waktu yang tetap, maka berdasarkan Hukum Kuadrat Terbalik (Inverse Square Law), laju paparan yang diterima berkurang menjadi...",
        options: [
          { label: "A", content: "90 microSv/jam", scoreWeight: 0 },
          { label: "B", content: "60 microSv/jam", scoreWeight: 0 },
          { label: "C", content: "40 microSv/jam", scoreWeight: 0 },
          { label: "D", content: "30 microSv/jam", scoreWeight: 5 },
          { label: "E", content: "15 microSv/jam", scoreWeight: 0 },
        ],
        explanation:
          "Menurut Hukum Kuadrat Terbalik (Inverse Square Law), intensitas radiasi berbanding terbalik dengan kuadrat jarak: I2 = I1 x (d1 / d2)^2 = 120 x (1 / 2)^2 = 120 x 1/4 = 30 microSv/jam. Menggandakan jarak menurunkan paparan radiasi menjadi seperempat nilai awal.",
        sourceNote: "Peraturan BAPETEN No. 4 Tahun 2020 & Fisika Proteksi Radiasi",
      },
      {
        orderNumber: 2,
        content:
          "Seorang Radiografer perempuan yang bertugas di unit radiologi diagnostik melaporkan secara resmi kehamilannya kepada Pemegang Izin dan Petugas Proteksi Radiasi (PPR). Berdasarkan Peraturan BAPETEN tentang Proteksi dan Keselamatan Radiasi dalam Pemanfaatan Tenaga Nuklir, batas dosis maksimal yang wajib dijaga untuk melindungi janin selama sisa masa kehamilan sejak dilaporkan adalah...",
        options: [
          {
            label: "A",
            content:
              "Tetap 20 mSv per tahun karena yang bersangkutan masih berstatus pekerja radiasi aktif",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Tidak melampaui 1 mSv selama sisa masa kehamilan (setara Nilai Batas Dosis masyarakat umum) disertai penyesuaian kondisi kerja tanpa diskriminasi karier",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Maksimal 6 mSv per bulan selama trimester kedua dan ketiga saja",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Maksimal 50 mSv sepanjang masa kehamilan asalkan memakai dua TLD badge",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Pekerja radiasi hamil wajib langsung diberhentikan sementara dari status kepegawaian tanpa penghasilan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan Peraturan BAPETEN No. 4 Tahun 2013 dan Perba No. 4 Tahun 2020, setelah pekerja radiasi melaporkan kehamilan, Pemegang Izin wajib menyesuaikan kondisi kerja agar paparan terhadap janin tidak melebihi 1 mSv selama sisa masa kehamilan (setara NBD masyarakat umum) tanpa menghambat hak kepegawaiannya.",
        sourceNote: "Peraturan BAPETEN No. 4 Tahun 2013 & Perba No. 4 Tahun 2020",
      },
      {
        orderNumber: 3,
        content:
          "Seorang pengunjung dewasa yang sehat dan tidak memiliki keluhan medis maupun surat rujukan dokter datang ke instalasi radiologi rumah sakit, lalu meminta dilakukan pemeriksaan CT-Scan seluruh tubuh (whole-body CT) hanya karena ingin mengecek kondisi badannya secara rutin. Dokter spesialis radiologi dan Radiografer menolak permintaan tersebut setelah menjelaskan bahwa risiko dosis radiasi pengionnya jauh lebih besar daripada manfaat diagnostiknya. Asas proteksi radiasi BAPETEN yang ditegakkan dalam keputusan tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Asas Limitasi Dosis karena Nilai Batas Dosis 1 mSv berlaku mutlak untuk seluruh pasien radiologi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Asas Deteksi Dini karena CT-Scan selalu dilarang bagi pasien dewasa",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Asas Justifikasi karena setiap paparan medik harus memiliki indikasi klinis jelas sehingga manfaatnya lebih besar daripada risiko radiasinya",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Asas Substitusi karena semua pemeriksaan CT-Scan wajib diganti dengan foto polos",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Asas Kompensasi Biaya karena pasien tidak membawa surat jaminan asuransi",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Asas Justifikasi menuntut setiap pemeriksaan radiologi memiliki alasan klinis yang sah (rujukan dokter) sehingga manfaat diagnostik bagi pasien jauh melampaui potensi risiko radiasi. Perlu diingat bahwa asas Limitasi (NBD) tidak diterapkan pada paparan medik pasien.",
        sourceNote: "Peraturan BAPETEN No. 4 Tahun 2020 tentang Keselamatan Radiasi",
      },
      {
        orderNumber: 4,
        content:
          "Di gudang Instalasi Farmasi RSUD, petugas menerima pengiriman sirup Amoksisilin Batch X pada tanggal 10 Januari 2026 dengan tanggal kedaluwarsa (ED) November 2027. Pada tanggal 15 Maret 2026, datang kembali pengiriman Batch Y untuk obat yang sama dari distributor lain dengan tanggal kedaluwarsa (ED) Agustus 2026. Saat depo rawat jalan meminta distribusi stok pada bulan April 2026, prioritas pengeluaran obat yang benar sesuai standar pengelolaan perbekalan farmasi adalah...",
        options: [
          {
            label: "A",
            content:
              "Mengeluarkan Batch Y terlebih dahulu berdasarkan prinsip FEFO (First Expired First Out) karena masa kedaluwarsanya lebih dekat meskipun datang belakangan",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Mengeluarkan Batch X terlebih dahulu berdasarkan prinsip FIFO mutlak tanpa melihat tanggal kedaluwarsa",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Mengeluarkan separuh Batch X dan separuh Batch Y secara acak agar rak penyimpanan seimbang",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menahan Batch Y di gudang sampai seluruh Batch X habis terjual pada tahun 2027",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Memusnahkan Batch Y saat itu juga meskipun masih 4 bulan sebelum tanggal kedaluwarsa",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Standar Pelayanan Kefarmasian di Rumah Sakit (Permenkes No. 72/2016) menetapkan prinsip utama pengeluaran sediaan farmasi adalah FEFO (First Expired First Out) agar obat yang mendekati kedaluwarsa terpakai lebih dulu dan tidak kedaluwarsa di gudang. Prinsip FIFO hanya digunakan bila tanggal kedaluwarsanya sama.",
        sourceNote: "Permenkes No. 72 Tahun 2016 tentang Standar Pelayanan Kefarmasian di RS",
      },
      {
        orderNumber: 5,
        content:
          "Ketika melakukan supervisi ruang rawat inap penyakit dalam umum, seorang Apoteker menemukan enam flakon Kalium Klorida (KCl) 7,46% konsentrat (elektrolit pekat) tersimpan di rak obat terbuka ruang perawat tanpa penanda khusus dan bercampur dengan ampul obat rutin lainnya. Langkah perbaikan segera yang paling tepat sesuai Permenkes No. 72 Tahun 2016 dan Sasaran Keselamatan Pasien (SKP 3) adalah...",
        options: [
          {
            label: "A",
            content:
              "Membiarkan KCl 7,46% di rak terbuka bangsal umum selama perawat diberi pesan lisan agar berhati-hati",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Memindahkan seluruh stok KCl pekat ke laci meja pasien agar cepat disuntikkan secara bolus intravena bila dibutuhkan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Menghapus label pabrik KCl lalu menyimpannya di kulkas vaksin bersama obat LASA",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Cukup menempelkan stiker hijau biasa tanpa menariknya dari bangsal perawatan umum",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menarik KCl 7,46% dari bangsal perawatan umum, menyimpannya terbatas di instalasi farmasi atau unit khusus berizin dalam lemari terkunci berlabel merah High-Alert, serta mewajibkan pengenceran dan double check independen sebelum pemberian",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Elektrolit pekat seperti KCl 7,46% termasuk High-Alert Medications yang berisiko fatal (henti jantung bila disuntikkan tanpa pengenceran). Sesuai SKP 3 dan Permenkes No. 72/2016, elektrolit pekat dilarang disimpan di ruang perawatan umum (hanya di farmasi atau area klinis terbatas tertentu dalam lemari terkunci berstiker merah High-Alert) dan wajib menjalani double check independen.",
        sourceNote: "Permenkes No. 72/2016 & Permenkes No. 11/2017 (SKP 3)",
      },
      {
        orderNumber: 6,
        content:
          "Seorang pasien lansia dengan riwayat hipertensi dan diabetes masuk ruang rawat inap membawa obat rutin dari klinik sebelumnya. Apoteker membandingkan seluruh daftar obat bawaan pasien dengan instruksi resep dokter spesialis sehingga berhasil mencegah pemberian ganda obat antihipertensi amlodipin. Tiga hari kemudian, pasien mengalami ruam kulit menyeluruh setelah mendapat antibiotik baru, lalu Apoteker mengkaji hubungan kausalitas reaksi tersebut menggunakan Algoritma Naranjo untuk dilaporkan ke BPOM. Dua layanan farmasi klinik yang dijalankan Apoteker secara berurutan adalah...",
        options: [
          {
            label: "A",
            content:
              "Pemantauan Kadar Obat dalam Darah (PKOD) dan Dispensing Sediaan Steril",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Pengadaan Sediaan Farmasi dan Evaluasi Penggunaan Obat (EPO)",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Rekonsiliasi Obat dan Monitoring Efek Samping Obat (MESO)",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Pelayanan Informasi Obat (PIO) pasif dan Pemusnahan Obat Kedaluwarsa",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Konseling Rawat Jalan dan Pengujian Mutu Fisik Tablet",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Membandingkan riwayat obat yang dibawa pasien dengan resep baru pada saat admisi/transfer/pulang untuk mencegah duplikasi atau terapi terlewat adalah Rekonsiliasi Obat. Sementara analisis reaksi obat merugikan dengan Algoritma Naranjo dan pelaporannya ke Pusat Farmakovigilans Nasional (BPOM) merupakan pelaksanaan Monitoring Efek Samping Obat (MESO).",
        sourceNote: "Permenkes No. 72 Tahun 2016 tentang Pelayanan Farmasi Klinik",
      },
      {
        orderNumber: 7,
        content:
          "Seorang ATLM melakukan flebotomi vena untuk pemeriksaan darah rutin sekaligus elektrolit serum. Ia mengambil darah pertama kali ke tabung tutup ungu (berisi antikoagulan K2EDTA), lalu langsung mengisi tabung tutup merah/kuning (kimia klinik) tanpa mengikuti urutan pengambilan yang benar. Hasil pemeriksaan kimia klinik menunjukkan Kalium (K+) 8,9 mEq/L (sangat tinggi) dan Kalsium (Ca2+) 3,2 mg/dL (sangat rendah), padahal pasien tampak bugar dengan hasil EKG normal. Analisis akar masalah pra-analitik dan tindak lanjut paling tepat adalah...",
        options: [
          {
            label: "A",
            content:
              "Langsung melapor nilai kritis hiperkalemia berat agar dokter segera memberikan terapi darurat tanpa verifikasi spesimen",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Mengencerkan serum tabung merah dengan akuades 1:1 lalu menerbitkan hasil bagi pasien",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Mengganti reagen mesin kimia klinik karena kesalahan pasti berasal dari kerusakan fotometer",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Tetap merilis hasil apa adanya karena urutan pengisian tabung vacutainer tidak memengaruhi kadar elektrolit",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Terjadi kontaminasi silang K2EDTA ke tabung kimia klinik akibat kesalahan urutan pengambilan (order of draw) yang memicu pseudohiperkalemia dan pseudohipokalsemia; spesimen wajib ditolak dan diambil ulang mengikuti urutan standar (tabung merah/SST sebelum ungu)",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Antikoagulan K2EDTA mengandung ion kalium tinggi dan bekerja dengan mengikat (kelasi) ion kalsium. Mengambil tabung tutup ungu sebelum tabung kimia klinik (merah/SST) dapat membawa sisa K2EDTA sehingga menaikkan kadar kalium secara palsu dan menurunkan kalsium secara drastis; sesuai standar order of draw CLSI, tabung serum/SST harus diisi sebelum tabung EDTA.",
        sourceNote: "Permenkes No. 43 Tahun 2013 (CGLP) & Standar Flebotomi CLSI",
      },
      {
        orderNumber: 8,
        content:
          "Pada evaluasi Pemantapan Mutu Internal (PMI) pemeriksaan Glukosa Darah pagi ini di laboratorium RS, grafik Levey-Jennings memperlihatkan dua titik hasil bahan kontrol secara berturut-turut berada pada nilai +2,3 SD dan +2,6 SD (keduanya melampaui batas +2 SD pada sisi yang sama). Berdasarkan Aturan Westgard (Westgard Multirules), interpretasi jenis pelanggaran, jenis kesalahan, dan keputusan analitik yang benar adalah...",
        options: [
          {
            label: "A",
            content:
              "Melanggar aturan penolakan 2_2s yang menandakan kesalahan sistematik (systematic error); hasil pemeriksaan pasien harus ditahan/ditolak serta dilakukan penelusuran kalibrasi atau stabilitas reagen sebelum pengujian diulang",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Hanya merupakan aturan peringatan 1_2s sehingga seluruh hasil pasien pagi ini boleh langsung divalidasi dan dikirim ke dokter",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Melanggar aturan R_4s yang menunjukkan kesalahan acak karena kedua titik berada pada sisi berlawanan",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Tidak ada pelanggaran mutu karena batas penolakan Westgard hanya berlaku apabila nilai kontrol melebihi +4 SD",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Melanggar aturan 10_x sehingga alat laboratorium wajib langsung dihapus dari inventaris rumah sakit",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Dalam Westgard Multirules, dua nilai kontrol berturut-turut yang melebihi +2 SD atau -2 SD pada sisi yang sama merupakan pelanggaran aturan 2_2s (rejection rule) yang mendeteksi kesalahan sistematik (seperti pergeseran kalibrasi atau degradasi reagen). Run analitik wajib ditolak dan diperbaiki sebelum hasil pasien diterbitkan.",
        sourceNote: "Permenkes No. 43 Tahun 2013 tentang Laboratorium Klinik & Westgard Rules",
      },
      {
        orderNumber: 9,
        content:
          "Sebuah unit layanan terpadu rumah sakit menghasilkan empat jenis sampah dalam satu shift: (1) sisa vial obat kemoterapi, (2) kasa berlumuran darah pasien infeksius, (3) jarum vacutainer bekas pengambilan darah, dan (4) kardus pembungkus botol air mineral non-kontaminan. Pemilahan wadah limbah yang tepat sesuai PermenLHK No. P.56/2015 dan standar keselamatan kerja adalah...",
        options: [
          {
            label: "A",
            content:
              "Semua jenis limbah medis digabungkan ke dalam kantong hitam agar hemat biaya pengangkutan",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Vial kemoterapi di kantong merah, kasa darah di kantong ungu, jarum ditutup ulang dua tangan lalu masuk kantong kuning, dan kardus di kantong cokelat",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Vial kemoterapi di kantong kuning, kasa darah di kantong cokelat, jarum di kantong hitam, dan kardus di safety box",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Vial kemoterapi di kantong ungu, kasa berdarah di kantong kuning, jarum bekas langsung ke safety box tahan tusuk tanpa recapping dua tangan, dan kardus bersih di kantong hitam",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Jarum bekas dipatahkan dengan tangan lalu dicampur bersama kasa darah dalam kantong cokelat",
            scoreWeight: 0,
          },
        ],
        explanation:
          "PermenLHK No. P.56/2015 menetapkan kode warna pemilahan limbah fasyankes: ungu untuk limbah sitotoksik (kemoterapi), kuning untuk limbah infeksius, safety box kuning tahan tusuk untuk benda tajam (tanpa recapping dua tangan untuk mencegah cedera tusuk jarum), dan hitam untuk limbah domestik non-medis.",
        sourceNote: "PermenLHK No. P.56/Menlhk-Setjen/2015 tentang Limbah B3 Fasyankes",
      },
      {
        orderNumber: 10,
        content:
          "Saat menyiapkan obat oral pasien rawat inap, tenaga teknis kefarmasian keliru mengambil tablet antihipertensi dosis 10 mg alih-alih 5 mg dan sudah menempatkannya pada kotak obat pasien. Sebelum obat diminumkan, perawat yang melakukan verifikasi ganda (double check) segera mendeteksi ketidaksesuaian dosis tersebut sehingga obat diganti dengan dosis 5 mg dan tidak sempat terpapar kepada pasien. Dalam sistem pelaporan keselamatan pasien (Permenkes No. 11/2017), peristiwa tersebut diklasifikasikan sebagai...",
        options: [
          {
            label: "A",
            content: "Kejadian Sentinel",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "Kejadian Nyaris Cedera (KNC)",
            scoreWeight: 5,
          },
          {
            label: "C",
            content: "Kejadian Tidak Cedera (KTC)",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Kejadian Tidak Diharapkan (KTD)",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Kondisi Potensial Cedera (KPC)",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan Permenkes No. 11 Tahun 2017 tentang Keselamatan Pasien, Kejadian Nyaris Cedera (KNC) adalah insiden yang sudah terjadi namun belum sampai terpapar kepada pasien karena berhasil dicegah sebelum tindakan (misalnya terdeteksi saat double check). Bila obat sudah telanjur diminum pasien tetapi tidak menimbulkan cedera, barulah disebut KTC.",
        sourceNote: "Permenkes No. 11 Tahun 2017 tentang Keselamatan Pasien",
      },
    ],
  },

  {
    formasiSlug: "sdm-aparatur",
    topicSlug: "skb-sdm-aparatur",
    pkg: {
      slug: "skb-sdm-aparatur-paket-2",
      title: "Latihan SKB Analis & Pranata SDM Aparatur (Paket 2: UU ASN, Kinerja, JF & Disiplin)",
      description:
        "10 soal studi kasus HOTS pendalaman UU No. 20/2023 tentang ASN, pemetaan kuadran kinerja PermenPANRB 6/2022, hitung konversi Angka Kredit JF PermenPANRB 1/2023, Manajemen Talenta 9-Box Grid, ABK, serta prosedur dan upaya administratif Disiplin PNS (PP 94/2021).",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-sdm-aparatur-pendalaman-uu-asn-merit",
      title: "Pendalaman SKB SDM Aparatur: UU No. 20/2023, Kuadran SKP, Konversi Angka Kredit JF, 9-Box Talenta dan Disiplin PNS",
      summary:
        "Materi pendalaman kepegawaian ASN meliputi transformasi UU No. 20 Tahun 2023 (kewajiban pengembangan kompetensi, kesetaraan jaminan pensiun PPPK, dan mobilitas talenta) serta pemetaan matriks kuadran kinerja PermenPANRB No. 6 Tahun 2022. Disertai panduan hitung konversi Angka Kredit Jabatan Fungsional (PermenPANRB 1/2023), strategi 9-Box Talent Grid, rumus ABK, dan prosedur penegakan disiplin PNS (PP 94/2021 & PP 79/2021).",
      estimatedReadMin: 8,
      orderNumber: 63,
      contentMarkdown: `Formasi **Analis SDM Aparatur**, **Pranata SDM Aparatur**, dan **Asesor SDM Aparatur** pada seleksi CPNS 2026 menguji penguasaan regulasi ASN mutakhir secara aplikatif, mulai dari perhitungan Angka Kredit dan ABK hingga keputusan hukum disiplin pegawai.

## 1. Transformasi Inti UU No. 20 Tahun 2023 tentang ASN
UU No. 20 Tahun 2023 (menggantikan UU No. 5/2014) mengubah lanskap manajemen ASN melalui sejumlah ketentuan mendasar:
- **Kesetaraan Penghargaan & Pengakuan PNS-PPPK (Pasal 21):** Setiap Pegawai ASN (baik PNS maupun PPPK) berhak memperoleh 7 komponen penghargaan: penghasilan, penghargaan motivasi, tunjangan dan fasilitas, **jaminan sosial (termasuk jaminan pensiun dan jaminan hari tua dengan skema *defined contribution*)**, lingkungan kerja, pengembangan diri, dan bantuan hukum.
- **Pengembangan Kompetensi sebagai Kewajiban (Pasal 49):** Pengembangan kompetensi bukan lagi sekadar hak pasif 20 JP/tahun, melainkan **kewajiban** setiap Pegawai ASN melalui pembelajaran terus-menerus (*continuous learning*) berbasis *Corporate University* terintegrasi.
- **Mobilitas Talenta (Pasal 46):** Penyelenggaraan mobilitas talenta dalam satu instansi, antarinstansi, atau ke luar instansi pemerintah untuk menutup kesenjangan talenta (*talent gap*), termasuk pemenuhan wilayah 3T.
- **Batas Usia Pensiun (Pasal 55):** Jabatan Pimpinan Tinggi = **60 tahun**; Jabatan Administrator, Pengawas, dan Pelaksana = **58 tahun**; Jabatan Fungsional mengikuti ketentuan peraturan perundang-undangan (58 tahun bagi Keterampilan/Ahli Pertama/Muda, 60 tahun Ahli Madya, 65 tahun Ahli Utama).

## 2. Matriks Kuadran Predikat Kinerja (PermenPANRB No. 6 Tahun 2022)
Penilaian kinerja pegawai menggabungkan **Hasil Kerja** (capaian RHK terhadap ekspektasi pimpinan) dan **Perilaku Kerja** (implementasi BerAKHLAK). Kesalahan paling sering dalam ujian SKB adalah menganggap hasil kerja "Di Atas Ekspektasi" otomatis menghasilkan predikat "Sangat Baik", padahal:

| Hasil Kerja / Perilaku Kerja | Perilaku: Di Bawah Ekspektasi | Perilaku: Sesuai Ekspektasi | Perilaku: Di Atas Ekspektasi |
| :--- | :--- | :--- | :--- |
| **Hasil: Di Atas Ekspektasi** | **Kurang / Misconduct** | **Baik** | **Sangat Baik** |
| **Hasil: Sesuai Ekspektasi** | **Kurang / Misconduct** | **Baik** | **Baik** |
| **Hasil: Di Bawah Ekspektasi** | **Sangat Kurang** | **Butuh Perbaikan** | **Butuh Perbaikan** |

## 3. Konversi Angka Kredit Jabatan Fungsional (PermenPANRB No. 1/2023)
PermenPANRB No. 1 Tahun 2023 jo. Peraturan BKN No. 3 Tahun 2023 menghapus DUPAK berbasis butir kegiatan dan menggantinya dengan rumus konversi tahunan:
\`Angka Kredit Tahunan = Persentase Predikat Kinerja x Koefisien AK Tahunan\`
- **Persentase Predikat:** Sangat Baik = **150%**, Baik = **100%**, Butuh Perbaikan = **75%**, Kurang = **50%**, Sangat Kurang = **25%**.
- **Koefisien Tahunan & AK Kumulatif Kenaikan Pangkat (Keahlian):**
  - **Ahli Pertama:** Koefisien **12,5/tahun** | Naik pangkat (III/a->III/b) butuh **50**; naik jenjang ke Ahli Muda butuh kumulatif **100**.
  - **Ahli Muda:** Koefisien **25/tahun** | Naik pangkat (III/c->III/d) butuh **100**; naik jenjang ke Ahli Madya butuh kumulatif **200**.
  - **Ahli Madya:** Koefisien **37,5/tahun** | Naik pangkat tiap golongan butuh **150**; naik jenjang ke Ahli Utama butuh kumulatif **450**.
  - **Ahli Utama:** Koefisien **50/tahun**. (Untuk Keterampilan: Pemula 3,75; Terampil 5; Mahir 12,5; Penyelia 25).
- **Tambahan AK Peningkatan Pendidikan (Pasal 39):** Pejabat Fungsional yang memperoleh ijazah pendidikan formal lebih tinggi (linear) dengan predikat kinerja minimal Baik diberikan tambahan **25% dari kebutuhan AK kumulatif kenaikan pangkat** sesuai jenjangnya untuk satu kali penilaian.

## 4. Manajemen Talenta 9-Box Grid dan Analisis Beban Kerja (ABK)
Dalam **PermenPANRB No. 3 Tahun 2020**, matriks 9 kotak memetakan **Kinerja** (sumbu vertikal) dan **Potensi** (sumbu horizontal):
- **Kotak 9** (Kinerja Di Atas, Potensi Tinggi): Kelompok Rencana Suksesi utama (dipromosikan dan dipertahankan).
- **Kotak 8** (Kinerja Di Atas, Potensi Menengah) & **Kotak 7** (Kinerja Sesuai, Potensi Tinggi): Kelompok potensial suksesi; pada Kotak 7 dilakukan akselerasi penugasan menantang, *coaching*, dan pengayaan jabatan agar kinerjanya naik ke Kotak 9.
- **Kotak 1** (Kinerja Di Bawah, Potensi Rendah): Evaluasi kinerja ketat, penempatan ulang, atau sanksi kinerja.

Sementara dalam perencanaan kebutuhan pegawai (**PermenPANRB No. 1 Tahun 2020**), perhitungan ABK memakai standar jam kerja efektif PNS **1.250 jam/tahun**:
\`Kebutuhan Pegawai = Total Jam Beban Kerja Tahunan / 1.250 jam\`

## 5. Penegakan Disiplin PNS dan Upaya Administratif (PP No. 94/2021 & PP No. 79/2021)
- **Akumulasi Masuk Kerja:** Dihitung kumulatif dari Januari sampai Desember tahun berjalan: Ringan (3 hari lisan; 4-6 tertulis; 7-10 tidak puas tertulis), Sedang (11-13 hari potong tukin 25% 6 bulan; **14-16 hari potong tukin 25% 9 bulan**; 17-20 hari potong tukin 25% 12 bulan), Berat (21-24 turun jabatan; 25-27 bebas jabatan; >=28 hari kumulatif atau **10 hari kerja berturut-turut** = PDHTAPS dan pembayaran gaji dihentikan mulai bulan berikutnya).
- **Tim Pemeriksa Wajib (Pasal 27 PP 94/2021):** Untuk dugaan pelanggaran berancaman **hukuman disiplin berat**, PPK wajib membentuk Tim Pemeriksa (berjumlah ganjil) terdiri atas **unsur atasan langsung, unsur kepegawaian, dan unsur pengawasan (APIP/Inspektorat)**.
- **Upaya Administratif (PP No. 79/2021):** PNS yang keberatan atas sanksi selain pemberhentian mengajukan **Keberatan** ke atasan pejabat yang menghukum dalam 14 hari kerja, sedangkan khusus untuk sanksi **Pemberhentian (PDHTAPS/PTDH)** mengajukan **Banding Administratif ke Badan Pertimbangan ASN (BPASN)** dalam tenggang waktu 14 hari kerja.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Seorang PPPK yang baru bertugas di instansi pemerintah daerah berkonsultasi kepada Analis SDM Aparatur mengenai dua hal: apakah dirinya wajib mengikuti pengembangan kompetensi secara berkelanjutan serta apakah PPPK memiliki hak atas jaminan pensiun dan hari tua. Penjelasan hukum paling akurat sesuai amanat UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara adalah...",
        options: [
          {
            label: "A",
            content:
              "Pengembangan kompetensi kini merupakan kewajiban setiap Pegawai ASN (PNS dan PPPK) melalui pembelajaran terus-menerus, dan UU 20/2023 menetapkan kesetaraan komponen penghargaan termasuk jaminan pensiun serta jaminan hari tua bagi PNS maupun PPPK dengan skema defined contribution",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Pengembangan kompetensi hanya bersifat sukarela bagi PPPK, sedangkan jaminan pensiun tetap dibatasi secara eksklusif bagi PNS",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "PPPK dilarang mengikuti pelatihan jabatan fungsional sebelum menyelesaikan kontrak minimal 10 tahun",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "UU No. 20 Tahun 2023 menghapus seluruh hak jaminan sosial baik bagi PNS maupun PPPK",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "PPPK wajib menanggung 100% biaya pengembangan kompetensinya sendiri tanpa fasilitasi sistem pembelajaran instansi",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 49 UU No. 20 Tahun 2023 menetapkan pengembangan kompetensi sebagai kewajiban bagi setiap Pegawai ASN (PNS dan PPPK) melalui pembelajaran terus-menerus. Di samping itu, Pasal 21 menyetarakan 7 komponen penghargaan bagi PNS dan PPPK, termasuk jaminan pensiun dan jaminan hari tua dengan skema iuran pasti (defined contribution).",
        sourceNote: "Pasal 21 & Pasal 49 UU No. 20 Tahun 2023 tentang ASN",
      },
      {
        orderNumber: 2,
        content:
          "Pada evaluasi kinerja akhir tahun di sebuah biro, seorang pegawai berhasil melampaui seluruh target output pada Rencana Hasil Kerja sehingga dinilai 'Di Atas Ekspektasi' pada komponen Hasil Kerja. Namun, berdasarkan umpan balik pimpinan dan rekan kerja, pegawai tersebut kerap berbicara kasar kepada pemohon layanan, menolak bekerja sama dalam tim, dan tidak mematuhi standar etika BerAKHLAK sehingga komponen Perilaku Kerjanya dinilai 'Di Bawah Ekspektasi'. Berdasarkan matriks kuadran PermenPANRB No. 6 Tahun 2022, Predikat Kinerja pegawai tersebut ditetapkan sebagai...",
        options: [
          { label: "A", content: "Sangat Baik", scoreWeight: 0 },
          { label: "B", content: "Baik", scoreWeight: 0 },
          { label: "C", content: "Butuh Perbaikan", scoreWeight: 0 },
          { label: "D", content: "Sangat Kurang", scoreWeight: 0 },
          { label: "E", content: "Kurang (Misconduct)", scoreWeight: 5 },
        ],
        explanation:
          "Dalam matriks kuadran kinerja PermenPANRB No. 6 Tahun 2022, pegawai dengan Hasil Kerja Di Atas Ekspektasi (atau Sesuai Ekspektasi) tetapi memiliki Perilaku Kerja Di Bawah Ekspektasi dikategorikan memperoleh predikat Kurang / Misconduct, bukan Baik ataupun Butuh Perbaikan.",
        sourceNote: "Lampiran PermenPANRB No. 6 Tahun 2022 tentang Pengelolaan Kinerja Pegawai ASN",
      },
      {
        orderNumber: 3,
        content:
          "Seorang Kepala Bidang bermaksud memberikan Predikat Kinerja 'Sangat Baik' kepada bawahannya karena capaian Hasil Kerja pegawai tersebut berada pada kategori 'Di Atas Ekspektasi', meskipun capaian Perilaku Kerjanya dinilai pada kategori 'Sesuai Ekspektasi'. Sebagai Analis SDM Aparatur yang memverifikasi usulan evaluasi SKP berdasarkan PermenPANRB No. 6 Tahun 2022, koreksi yang paling tepat adalah...",
        options: [
          {
            label: "A",
            content:
              "Menyetujui predikat 'Sangat Baik' karena komponen Hasil Kerja memiliki bobot 80% sehingga mengalahkan Perilaku Kerja",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menetapkan predikat kinerja yang sah adalah 'Baik', karena predikat 'Sangat Baik' hanya diberikan apabila komponen Hasil Kerja dan Perilaku Kerja keduanya berada pada kategori 'Di Atas Ekspektasi'",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Menurunkan predikatnya menjadi 'Butuh Perbaikan' sampai nilai perilaku dinaikkan secara sepihak",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Mengembalikan ke sistem penilaian lama dengan angka rata-rata SKP 91,00 tanpa kuadran perilaku",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menetapkan predikat 'Kurang' karena perilaku kerja belum mencapai kategori di atas ekspektasi",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Sesuai PermenPANRB No. 6 Tahun 2022, kombinasi Hasil Kerja Di Atas Ekspektasi + Perilaku Kerja Sesuai Ekspektasi menghasilkan predikat 'Baik'. Predikat 'Sangat Baik' mensyaratkan baik Hasil Kerja maupun Perilaku Kerja keduanya mencapai 'Di Atas Ekspektasi'.",
        sourceNote: "PermenPANRB No. 6 Tahun 2022 tentang Pengelolaan Kinerja Pegawai ASN",
      },
      {
        orderNumber: 4,
        content:
          "Seorang Analis SDM Aparatur jenjang Ahli Pertama (pangkat Penata Muda golongan III/a, koefisien Angka Kredit tahunan 12,5 dan kebutuhan AK kumulatif naik pangkat ke III/b sebesar 50) memperoleh Predikat Kinerja 'Sangat Baik' pada tahun ke-1, 'Baik' pada tahun ke-2, dan 'Sangat Baik' pada tahun ke-3. Berdasarkan ketentuan konversi PermenPANRB No. 1 Tahun 2023, total akumulasi Angka Kredit dan status kelayakan syarat AK kenaikan pangkatnya setelah 3 tahun adalah...",
        options: [
          {
            label: "A",
            content:
              "Total 37,5 Angka Kredit sehingga masih kurang 12,5 untuk naik pangkat ke III/b",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Total 43,75 Angka Kredit sehingga wajib menunggu tahun ke-4 terlebih dahulu",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Total 56,25 Angka Kredit sehingga langsung dapat melompat ke jenjang Ahli Muda (III/c)",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Total tepat 50 Angka Kredit (18,75 + 12,5 + 18,75) sehingga telah memenuhi syarat minimal Angka Kredit untuk diusulkan naik pangkat ke golongan III/b",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Total 30 Angka Kredit karena predikat Sangat Baik hanya dikalikan 100% dari koefisien",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Dengan koefisien Ahli Pertama 12,5/tahun: Tahun 1 (Sangat Baik 150%) = 18,75; Tahun 2 (Baik 100%) = 12,5; Tahun 3 (Sangat Baik 150%) = 18,75. Total AK = 18,75 + 12,5 + 18,75 = 50, yang tepat memenuhi kebutuhan AK kumulatif 50 untuk kenaikan pangkat dari III/a ke III/b.",
        sourceNote: "PermenPANRB No. 1 Tahun 2023 & Peraturan BKN No. 3 Tahun 2023",
      },
      {
        orderNumber: 5,
        content:
          "Seorang Pejabat Fungsional jenjang Ahli Muda (golongan III/c dengan kebutuhan Angka Kredit kumulatif kenaikan pangkat ke III/d sebesar 100) berhasil menyelesaikan pendidikan formal Magister (S2) yang linear dengan jabatannya serta memperoleh predikat kinerja tahunan 'Baik'. Berdasarkan Pasal 39 PermenPANRB No. 1 Tahun 2023 jo. PerBKN No. 3 Tahun 2023, besaran tambahan Angka Kredit peningkatan pendidikan yang dapat diberikan satu kali penilaian kepada pejabat tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "100 Angka Kredit (100% dari kebutuhan AK kenaikan pangkat)",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "50 Angka Kredit (50% dari kebutuhan AK kenaikan pangkat)",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "25 Angka Kredit (25% dari kebutuhan AK kumulatif kenaikan pangkat jenjang Ahli Muda sebesar 100)",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "12,5 Angka Kredit (setengah koefisien tahunan Ahli Muda)",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "0 Angka Kredit karena PermenPANRB No. 1/2023 menghapus seluruh penghargaan peningkatan pendidikan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 39 PermenPANRB No. 1 Tahun 2023 dan PerBKN No. 3 Tahun 2023 menetapkan bahwa Pejabat Fungsional yang memperoleh ijazah pendidikan formal lebih tinggi diberikan tambahan Angka Kredit sebesar 25% dari kebutuhan AK kumulatif kenaikan pangkat sesuai jenjangnya untuk satu kali penilaian (25% x 100 = 25 AK), dengan syarat predikat kinerja minimal Baik.",
        sourceNote: "Pasal 39 PermenPANRB No. 1 Tahun 2023 & PerBKN No. 3 Tahun 2023",
      },
      {
        orderNumber: 6,
        content:
          "Dalam pemetaan Manajemen Talenta ASN menggunakan matriks 9 kotak (9-box talent grid) berdasarkan PermenPANRB No. 3 Tahun 2020, seorang pegawai menempati Kotak 7 dengan profil Kinerja 'Sesuai Ekspektasi' namun Potensi berada pada level 'Tinggi'. Strategi pengembangan talenta yang paling tepat direkomendasikan oleh pengelola SDM instansi untuk pegawai pada Kotak 7 tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Memproses pemutusan hubungan kerja atau pemberhentian karena kinerjanya belum di atas ekspektasi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menempatkannya pada tugas administratif rutin berulang agar tidak mengambil risiko baru",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Menghapus namanya dari seluruh daftar calon suksesor jabatan pimpinan di instansi",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menjatuhkan sanksi penurunan pangkat guna memicu motivasi kerjanya",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Memberikan akselerasi pengembangan melalui penugasan proyek menantang, coaching/mentoring, dan pengayaan jabatan agar kinerjanya meningkat ke Di Atas Ekspektasi menuju Kotak 9",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Pegawai pada Kotak 7 (Kinerja Sesuai Ekspektasi, Potensi Tinggi) merupakan aset strategis yang masuk kandidat pengembangan rencana suksesi. Intervensi paling tepat adalah akselerasi kinerja melalui stretch assignment (penugasan menantang), coaching, mentoring, dan rotasi/pengayaan peran agar melesat ke Kotak 9.",
        sourceNote: "PermenPANRB No. 3 Tahun 2020 tentang Manajemen Talenta ASN",
      },
      {
        orderNumber: 7,
        content:
          "Rekapitulasi sistem presensi elektronik sebuah dinas menunjukkan bahwa seorang PNS tidak masuk kerja tanpa alasan yang sah sebanyak 4 hari kerja pada Februari, 6 hari kerja pada Juni, dan 5 hari kerja pada Oktober dalam tahun kalender 2026 yang sama (total kumulatif 15 hari kerja). Jenis hukuman disiplin yang tepat dijatuhkan berdasarkan PP No. 94 Tahun 2021 tentang Disiplin PNS adalah...",
        options: [
          {
            label: "A",
            content:
              "Hukuman disiplin ringan berupa pernyataan tidak puas secara tertulis",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Hukuman disiplin sedang berupa pemotongan tunjangan kinerja sebesar 25% selama 6 bulan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Hukuman disiplin sedang berupa pemotongan tunjangan kinerja sebesar 25% selama 9 bulan",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Hukuman disiplin sedang berupa pemotongan tunjangan kinerja sebesar 25% selama 12 bulan",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Hukuman disiplin berat berupa pemberhentian dengan hormat tidak atas permintaan sendiri",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 10 ayat (2) huruf f PP No. 94 Tahun 2021 menetapkan skala hukuman disiplin sedang untuk ketidakhadiran kumulatif 1 tahun: 11-13 hari (potong tukin 25% 6 bulan), 14-16 hari (potong tukin 25% 9 bulan), dan 17-20 hari (potong tukin 25% 12 bulan). Akumulasi 15 hari kerja masuk kategori pemotongan tukin 25% selama 9 bulan.",
        sourceNote: "Pasal 10 ayat (2) PP No. 94 Tahun 2021 tentang Disiplin PNS",
      },
      {
        orderNumber: 8,
        content:
          "Seorang PNS dilaporkan atas dugaan penyalahgunaan wewenang yang berpotensi dijatuhi hukuman disiplin tingkat berat berupa pembebasan dari jabatannya menjadi jabatan pelaksana selama 12 bulan. Atasan langsung pegawai tersebut berencana melakukan pemeriksaan seorang diri tanpa melibatkan unit lain agar kasus tidak meluas. Rekomendasi prosedural wajib yang harus disampaikan Analis SDM Aparatur sesuai Pasal 27 PP No. 94 Tahun 2021 adalah...",
        options: [
          {
            label: "A",
            content:
              "Menyetujui pemeriksaan tunggal oleh atasan langsung demi kerahasiaan instansi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Meminta Pejabat Pembina Kepegawaian (PPK) membentuk Tim Pemeriksa (berjumlah ganjil) yang wajib terdiri atas unsur atasan langsung, unsur kepegawaian, dan unsur pengawasan (Inspektorat/APIP)",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Menyerahkan pemeriksaan pelanggaran disiplin tersebut sepenuhnya kepada pengurus Korpri daerah",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menjatuhkan langsung keputusan hukuman berat tanpa pemanggilan tertulis maupun berita acara pemeriksaan",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menunggu terlebih dahulu putusan pidana inkrah meskipun perbuatannya pelanggaran disiplin administratif murni",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 27 PP No. 94 Tahun 2021 mewajibkan pembentukan Tim Pemeriksa bagi dugaan pelanggaran yang berancaman hukuman disiplin tingkat berat. Tim Pemeriksa berjumlah ganjil dan harus mencakup tiga unsur wajib: atasan langsung, unsur kepegawaian, dan unsur pengawasan (APIP/Inspektorat) agar keputusan disiplin tidak cacat prosedur.",
        sourceNote: "Pasal 27 PP No. 94 Tahun 2021 & PerBKN No. 6 Tahun 2022",
      },
      {
        orderNumber: 9,
        content:
          "Seorang PNS dijatuhi keputusan hukuman disiplin berat berupa Pemberhentian Dengan Hormat Tidak Atas Permintaan Sendiri (PDHTAPS) oleh Pejabat Pembina Kepegawaian (PPK) karena dianggap mangkir kerja 10 hari berturut-turut. PNS tersebut menilai keputusan itu cacat prosedur karena dirinya sedang dirawat inap di RS dengan surat keterangan resmi yang telah dikirimkan. Jalur upaya administratif yang tepat ditempuh dalam batas waktu 14 hari kerja berdasarkan PP No. 79 Tahun 2021 adalah...",
        options: [
          {
            label: "A",
            content:
              "Mengajukan Banding Administratif kepada Badan Pertimbangan ASN (BPASN)",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Mengajukan gugatan langsung ke Pengadilan Negeri perdata tanpa menempuh upaya administratif",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Mengajukan permohonan grasi kepada Presiden melalui Kementerian Sekretariat Negara",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Mengajukan keberatan lisan kepada kepala subbagian tata usaha tanpa batas waktu",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menyelesaikan sengketa tersebut melalui arbitrase di Badan Penyelesaian Sengketa Konsumen",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan PP No. 79 Tahun 2021 tentang Upaya Administratif dan Badan Pertimbangan ASN, terhadap keputusan hukuman disiplin berupa pemberhentian (PDHTAPS atau PTDH), PNS dapat mengajukan Banding Administratif secara tertulis kepada BPASN dalam tenggang waktu paling lama 14 hari kerja sejak keputusan diterima.",
        sourceNote: "PP No. 79 Tahun 2021 tentang Upaya Administratif dan BPASN",
      },
      {
        orderNumber: 10,
        content:
          "Hasil penyusunan Analisis Beban Kerja (ABK) pada Unit Layanan Perizinan menunjukkan total volume waktu kerja yang dibutuhkan untuk menyelesaikan seluruh produk layanan selama satu tahun adalah 3.750 jam kerja efektif. Saat ini unit tersebut hanya memiliki 1 orang staf, sementara di bidang lain dalam instansi yang sama terdapat 2 orang pegawai surplus dengan kompetensi teknis setara. Berdasarkan PermenPANRB No. 1 Tahun 2020 (standar 1.250 jam kerja efektif/tahun) dan UU No. 20 Tahun 2023, perhitungan kebutuhan serta langkah pemenuhan SDM paling optimal adalah...",
        options: [
          {
            label: "A",
            content:
              "Kebutuhan pegawai 5 orang dan wajib langsung merekrut 4 CPNS baru dari jalur umum tanpa melihat redistribusi internal",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Kebutuhan pegawai 2 orang sehingga cukup memindahkan 1 orang tanpa menghitung beban kerja efektif",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Kebutuhan pegawai 4 orang dengan mempekerjakan tenaga honorer non-ASN baru di luar peta jabatan",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Kebutuhan pegawai 3 orang (3.750 / 1.250 = 3; kurang 2 orang) dan dipenuhi terlebih dahulu melalui mobilitas talenta internal (redistribusi 2 pegawai surplus berkompetensi setara) sebelum mengusulkan rekrutmen eksternal baru",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Kebutuhan pegawai tetap 1 orang dengan mewajibkan lembur terus-menerus sepanjang tahun",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Dengan standar jam kerja efektif PNS 1.250 jam/tahun (PermenPANRB No. 1/2020), kebutuhan pegawai adalah 3.750 / 1.250 = 3 orang (sehingga kekurangan 2 orang). Sejalan dengan prinsip efektivitas formasi dan mobilitas talenta dalam Pasal 46 UU No. 20/2023, kekurangan tersebut diprioritaskan melalui redistribusi/mobilitas internal dari unit yang mengalami surplus kompetensi setara.",
        sourceNote: "PermenPANRB No. 1 Tahun 2020 (Anjab/ABK) & UU No. 20 Tahun 2023",
      },
    ],
  },

  {
    formasiSlug: "koperasi-perdagangan-cukai",
    topicSlug: "skb-koperasi-perdagangan-cukai",
    pkg: {
      slug: "skb-koperasi-perdagangan-cukai-paket-2",
      title: "Latihan SKB Koperasi, Perdagangan & Bea Cukai (Paket 2: Kesehatan KSP, Nilai Pabean & Cukai)",
      description:
        "10 soal studi kasus HOTS pendalaman pemeriksaan kesehatan koperasi KSP/KSPPS (Permenkop UKM & UU P2SK), 6 metode nilai pabean & hitung CIF/Nilai Impor (UU 17/2006), pita cukai & ultimum remedium (UU Cukai jo. UU HPP), serta BPSK dan metrologi legal/BDKT.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-koperasi-perdagangan-cukai-pendalaman-pabean-koperasi",
      title: "Pendalaman SKB Koperasi, Perdagangan & Bea Cukai: Kesehatan KSP/KSPPS, 6 Metode Nilai Pabean, Cukai dan Metrologi Legal",
      summary:
        "Materi pendalaman ekonomi-regulasi ini membahas kertas kerja pemeriksaan kesehatan KSP/KSPPS (4 aspek dan 4 predikat skor) serta batas kewenangan closed-loop versus open-loop dalam UU P2SK. Meliputi juga urutan hierarki 6 metode penetapan nilai pabean (UU 17/2006), rumus CIF dan Nilai Impor, pengawasan pita cukai dan asas ultimum remedium pasca UU HPP, beban pembuktian terbalik UU Perlindungan Konsumen, serta pengawasan tera ulang dan BDKT.",
      estimatedReadMin: 8,
      orderNumber: 64,
      contentMarkdown: `Pendalaman teknis bagi formasi **Pengawas Koperasi**, **Pengawas Perdagangan**, **Penera**, dan **Pemeriksa Bea dan Cukai** menuntut keterampilan analisis kasus lapangan, perhitungan kepabeanan, serta ketepatan penetapan sanksi sesuai regulasi mutakhir.

## 1. Pemeriksaan Kesehatan Koperasi KSP/KSPPS dan UU P2SK
Berdasarkan UU No. 25 Tahun 1992, Permenkop UKM No. 9 Tahun 2020, dan Petunjuk Teknis Deputi Perkoperasian No. 15 Tahun 2021, pemeriksaan kesehatan KSP/USP maupun KSPPS/USPPS menilai **4 aspek utama**:
1. **Tata Kelola (*Good Cooperative Governance*):** Prinsip koperasi, kelembagaan, manajemen, dan khusus KSPPS wajib mencakup **prinsip syariah** di bawah pengawasan **Dewan Pengawas Syariah (DPS)** tersertifikasi.
2. **Profil Risiko:** Risiko inheren (operasional, kepatuhan, likuiditas) serta Kualitas Penerapan Manajemen Risiko (KPMR).
3. **Kinerja Keuangan:** Evaluasi rentabilitas dan efisiensi, manajemen keuangan (likuiditas dan manajemen aktiva), serta kesinambungan keuangan.
4. **Permodalan:** Kecukupan ekuitas terhadap total aset dan pengelolaan kewajiban jangka panjang.

| Rentang Skor Pemeriksaan | Predikat Kesehatan Koperasi | Implikasi Pengawasan |
| :--- | :--- | :--- |
| **80,00 <= Skor <= 100** | **Sehat** | Kinerja baik, pengawasan rutin berkala |
| **66,00 <= Skor < 80,00** | **Cukup Sehat** | Perlu perbaikan terbatas pada indikator lemah |
| **51,00 <= Skor < 66,00** | **Dalam Pengawasan** | Wajib menyusun rencana tindak perbaikan dan diawasi intensif |
| **Skor < 51,00** | **Dalam Pengawasan Khusus** | Pembatasan kegiatan usaha hingga rekomendasi pembubaran bila gagal sehat |

Melalui **UU No. 4 Tahun 2023 tentang P2SK**, ditegaskan batas pengawasan: koperasi yang menjalankan simpan pinjam secara ***closed-loop*** (hanya dari dan untuk anggota) diawasi Kementerian/Dinas Koperasi, sedangkan koperasi berkegiatan jasa keuangan secara ***open-loop*** (menghimpun/menyalurkan dana masyarakat umum non-anggota) wajib berizin dan diawasi **Otoritas Jasa Keuangan (OJK)**.

## 2. Hierarki 6 Metode Penetapan Nilai Pabean (UU No. 17/2006)
Berdasarkan Pasal 15 UU No. 10/1995 jo. UU No. 17 Tahun 2006 tentang Kepabeanan (mengadopsi *WTO Valuation Agreement*), penetapan nilai pabean impor wajib diterapkan **secara berurutan (hierarkis)** dari Metode I hingga VI:
1. **Metode I (Nilai Transaksi):** Harga yang sebenarnya dibayar atau seharusnya dibayar atas barang impor ditambah biaya penambah (biaya angkut, asuransi, royalti/komisi) berbasis **CIF (*Cost, Insurance, Freight*)**.
2. **Metode II:** Nilai Transaksi **Barang Identik**.
3. **Metode III:** Nilai Transaksi **Barang Serupa**.
4. **Metode IV (Metode Deduksi):** Dihitung mundur dari harga jual barang impor di dalam daerah pabean dikurangi laba, komisi, transportasi lokal, dan bea/pajak.
5. **Metode V (Metode Komputasi):** Penjumlahan biaya produksi bahan, pengolahan, laba, biaya umum eksportir, serta *freight* dan asuransi.
6. **Metode VI (Pengulangan / *Fallback*):** Menggunakan data yang tersedia di daerah pabean berdasarkan prinsip fleksibel Metode I-V.

**Pengecualian tunggal hierarki (Pasal 15 ayat 3a):** Atas permintaan importir, urutan penerapan **Metode IV (Deduksi) dan Metode V (Komputasi) boleh dipertukarkan**.

## 3. Rumus Nilai Impor, SPTNP, dan Keberatan Kepabeanan
Komponen perhitungan pungutan impor advalorum:
- \`CIF = FOB + Freight + Insurance\`
- \`Nilai Pabean (Rp) = CIF x Kurs Pajak (NDPBM)\`
- \`Bea Masuk = Tarif Bea Masuk (%) x Nilai Pabean\`
- \`Nilai Impor (DPP PPN & PPh 22 Impor) = Nilai Pabean + Bea Masuk\`

Pejabat Bea dan Cukai dapat menetapkan kembali tarif/nilai pabean (menerbitkan **SPTNP**) paling lama **30 hari** sejak pendaftaran PIB (Pasal 16). Importir yang tidak setuju berhak mengajukan **Keberatan tertulis kepada Dirjen Bea dan Cukai** paling lama **60 hari** sejak tanggal penetapan disertai penyerahan jaminan sebesar tagihan (Pasal 93).

## 4. Pengawasan Cukai, Modus Pita Cukai, dan Ultimum Remedium (UU HPP)
Barang Kena Cukai (BKC) yang dibuat di Indonesia terutang cukai saat **selesai dibuat** dan dilunasi saat dikeluarkan dari pabrik melalui pembayaran atau pelekatan pita cukai. Empat modus pelanggaran rokok ilegal yang diawasi DJBC adalah: (1) rokok polos tanpa pita cukai, (2) pita cukai palsu, (3) pita cukai bekas, dan (4) **pita cukai salah peruntukan / salah personalisasi** (misalnya pita SKT bertarif rendah ditempel pada produk SKM).

Pembaruan UU Cukai melalui **UU No. 7 Tahun 2021 tentang HPP** memasukkan rokok elektrik secara eksplisit dalam hasil tembakau serta memperkuat asas ***ultimum remedium*** (pemidanaan sebagai jalan terakhir) bagi pelanggaran Pasal 50, 52, 54, 56, dan 58 UU Cukai: pelaku dapat menyelesaikan perkara secara administratif tanpa penuntutan pidana dengan membayar denda sebesar **3 kali nilai cukai** pada tahap **penelitian** (sebelum penyidikan), atau **4 kali nilai cukai** pada tahap **penyidikan**.

## 5. Perlindungan Konsumen (UU 8/1999) dan Metrologi Legal (UU 2/1981)
- **Beban Pembuktian Terbalik (Pasal 28 UU 8/1999):** Dalam gugatan ganti rugi konsumen, pembuktian ada tidaknya unsur kesalahan merupakan beban **pelaku usaha**. Penyelesaian sengketa di luar pengadilan dapat dilakukan melalui **BPSK** (konsiliasi, mediasi, arbitrase); pihak yang keberatan atas putusan BPSK dapat mengajukan **keberatan ke Pengadilan Negeri paling lambat 14 hari kerja** setelah pemberitahuan putusan (Pasal 56 ayat 2).
- **Metrologi Legal (UU 2/1981):** UTTP yang digunakan dalam perdagangan wajib menjalani **tera** (pertama kali) dan **tera ulang** (berkala). Apabila hasil uji menyimpang melampaui **Batas Kesalahan yang Diizinkan (BKD)**, Penera membubuhkan **Tanda Batal** hingga alat diperbaiki dan ditera ulang. Pengawas kemetrologian juga mengawasi **Barang Dalam Keadaan Terbungkus (BDKT)** guna menjamin kesesuaian isi/berat bersih (*netto*) kemasan terhadap labelnya.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Tim Pengawas Koperasi Dinas Koperasi dan UKM menyelesaikan pemeriksaan kesehatan terhadap Koperasi Simpan Pinjam (KSP) 'Maju Bersama' menggunakan kertas kerja empat aspek (Tata Kelola, Profil Risiko, Kinerja Keuangan, dan Permodalan). Hasil penghitungan akhir memperoleh skor gabungan 62,50 karena rasio likuiditas rendah dan tunggakan pinjaman meningkat. Berdasarkan Permenkop UKM No. 9 Tahun 2020 dan Juknis Deputi Perkoperasian No. 15 Tahun 2021, predikat kesehatan koperasi tersebut dan tindak lanjut pengawasannya adalah...",
        options: [
          {
            label: "A",
            content:
              "Predikat Sehat karena skor sudah melampaui 60,00 sehingga cukup dilakukan pemantauan rutin",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Predikat Cukup Sehat sehingga pengurus tidak perlu menyusun rencana perbaikan keuangan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Predikat Dalam Pengawasan Khusus yang langsung mewajibkan pembubaran koperasi pada hari yang sama",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Tidak dapat dinilai karena pemeriksaan kesehatan koperasi hanya menghitung rasio SHU tahunan",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Predikat Dalam Pengawasan (rentang skor 51,00 sampai kurang dari 66,00), sehingga pengurus wajib menyusun rencana tindak perbaikan dan berada dalam pemantauan intensif otoritas pengawas koperasi",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Menurut Permenkop UKM No. 9/2020 dan Juknis No. 15/2021, rentang skor pemeriksaan kesehatan koperasi terdiri atas Sehat (80,00-100), Cukup Sehat (66,00-<80,00), Dalam Pengawasan (51,00-<66,00), dan Dalam Pengawasan Khusus (<51,00). Skor 62,50 menempatkan KSP pada predikat Dalam Pengawasan dengan kewajiban rencana tindak penyehatan.",
        sourceNote: "Permenkop UKM No. 9 Tahun 2020 & Juknis Deputi Perkoperasian No. 15/2021",
      },
      {
        orderNumber: 2,
        content:
          "Dalam audit kepatuhan terhadap sebuah Koperasi Simpan Pinjam dan Pembiayaan Syariah (KSPPS), Pengawas Koperasi menemukan dua fakta: (1) koperasi meluncurkan produk pembiayaan murabahah dan investasi berjangka tanpa persetujuan Dewan Pengawas Syariah (DPS) yang tersertifikasi, serta (2) koperasi aktif menghimpun simpanan dana publik dari masyarakat umum non-anggota melalui aplikasi digital. Analisis pelanggaran regulasi paling tepat berdasarkan Permenkop UKM dan UU No. 4 Tahun 2023 (P2SK) adalah...",
        options: [
          {
            label: "A",
            content:
              "Kedua praktik tersebut diperbolehkan asalkan koperasi telah memiliki akta notaris pendirian",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "KSPPS tidak membutuhkan DPS selama ketua pengurusnya lulusan ekonomi syariah",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Melanggar aspek tata kelola prinsip syariah karena mengabaikan peran wajib DPS, sekaligus melanggar asas closed-loop koperasi karena penghimpunan dana masyarakat umum (open-loop) masuk ranah perizinan dan pengawasan OJK",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Hanya merupakan pelanggaran etika bisnis ringan yang cukup diselesaikan dengan pembagian SHU lebih besar",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Penghimpunan dana non-anggota melalui aplikasi digital otomatis mengubah KSPPS menjadi bank umum di bawah Bank Indonesia",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Setiap KSPPS wajib memiliki dan melibatkan Dewan Pengawas Syariah (DPS) untuk menjamin kesesuaian akad terhadap prinsip syariah. Di samping itu, UU No. 4 Tahun 2023 (UU P2SK) menegaskan batas tegas antara koperasi closed-loop (diawasi Kementerian/Dinas Koperasi) dan kegiatan sektor jasa keuangan open-loop (menghimpun/menyalurkan dana di luar anggota) yang wajib berizin serta diawasi OJK.",
        sourceNote: "UU No. 25/1992, UU No. 4/2023 (P2SK), & Permenkop UKM tentang KSPPS",
      },
      {
        orderNumber: 3,
        content:
          "Dalam pemeriksaan dokumen impor, Pejabat Bea dan Cukai menolak Nilai Transaksi (Metode I) importir karena terbukti terdapat hubungan istimewa yang memengaruhi harga jual beli secara tidak wajar, sementara data transaksi Barang Identik (Metode II) dan Barang Serupa (Metode III) tidak tersedia. Importir mengajukan permohonan tertulis agar penetapan nilai pabean langsung menggunakan Metode Komputasi (Metode V) terlebih dahulu sebelum Metode Deduksi (Metode IV) karena memiliki rincian biaya produksi pabrik induk secara lengkap. Sikap hukum yang tepat sesuai Pasal 15 UU No. 17 Tahun 2006 tentang Kepabeanan adalah...",
        options: [
          {
            label: "A",
            content:
              "Menolak permohonan karena keenam metode penetapan nilai pabean sama sekali tidak mengenal pengecualian urutan",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Langsung melompat ke Metode Pengulangan (Fallback / Metode VI) tanpa mempertimbangkan Metode IV maupun V",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Tetap memaksakan Metode I sesuai faktur importir meskipun terbukti tidak wajar",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Mengabulkan permintaan importir, sebab satu-satunya pengecualian dalam urutan hierarki Pasal 15 UU Kepabeanan adalah pertukaran urutan penerapan antara Metode IV (Deduksi) dan Metode V (Komputasi) atas permintaan importir",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Menetapkan harga barang secara sepihak berdasarkan harga eceran tertinggi di pasar domestik tanpa formula deduksi",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 15 UU No. 10/1995 jo. UU No. 17/2006 menetapkan penerapan enam metode nilai pabean secara berurutan (hierarkis) dari Metode I hingga VI. Namun, Pasal 15 ayat (3a) memberikan satu pengecualian tegas: atas permintaan importir, urutan penerapan Metode IV (Deduksi) dan Metode V (Komputasi) dapat dipertukarkan.",
        sourceNote: "Pasal 15 UU No. 17 Tahun 2006 tentang Kepabeanan & PMK 144/2022",
      },
      {
        orderNumber: 4,
        content:
          "PT Nusantara Karya mengimpor satu unit mesin pengemas dari Jepang dengan nilai FOB sebesar USD 10.000, biaya angkut laut (freight) USD 1.500, dan premi asuransi luar negeri (insurance) USD 500. Pada tanggal pendaftaran Pemberitahuan Impor Barang (PIB), Kurs Pajak (NDPBM) yang berlaku adalah Rp15.000 per USD dan tarif Bea Masuk yang dikenakan sebesar 10%. Besaran Nilai Impor yang menjadi Dasar Pengenaan Pajak (DPP) untuk penghitungan PPN Impor adalah...",
        options: [
          {
            label: "A",
            content: "Rp198.000.000",
            scoreWeight: 5,
          },
          {
            label: "B",
            content: "Rp180.000.000",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "Rp165.000.000",
            scoreWeight: 0,
          },
          {
            label: "D",
            content: "Rp150.000.000",
            scoreWeight: 0,
          },
          {
            label: "E",
            content: "Rp210.000.000",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pertama hitung CIF = FOB (10.000) + Freight (1.500) + Insurance (500) = USD 12.000. Nilai Pabean = USD 12.000 x Rp15.000 = Rp180.000.000. Bea Masuk = 10% x Rp180.000.000 = Rp18.000.000. Maka Nilai Impor (DPP PPN & PPh 22 Impor) = Nilai Pabean + Bea Masuk = Rp180.000.000 + Rp18.000.000 = Rp198.000.000.",
        sourceNote: "UU No. 17 Tahun 2006 tentang Kepabeanan & UU PPN",
      },
      {
        orderNumber: 5,
        content:
          "Pada tanggal 10 April 2026, Pejabat Bea dan Cukai menerbitkan Surat Penetapan Tarif dan/atau Nilai Pabean (SPTNP) kurang bayar sebesar Rp85.000.000 kepada sebuah perusahaan importir akibat perbedaan penetapan klasifikasi pos tarif (HS Code). Perusahaan meyakini klasifikasi awal pada PIB sudah benar dan hendak mengajukan upaya keberatan. Prosedur dan batas waktu pengajuan keberatan yang sah sesuai Pasal 93 UU Kepabeanan adalah...",
        options: [
          {
            label: "A",
            content:
              "Mengajukan banding langsung ke Pengadilan Negeri setempat paling lama 14 hari tanpa menyerahkan jaminan",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Mengajukan keberatan secara tertulis kepada Direktur Jenderal Bea dan Cukai paling lama 60 hari sejak tanggal penetapan dengan menyerahkan jaminan sebesar tagihan yang harus dibayar",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Mengajukan keberatan lisan kepada petugas pemeriksa fisik di pelabuhan paling lama 7 hari sejak barang keluar",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menunggu terlebih dahulu sampai diterbitkan surat paksa penagihan selama 2 tahun baru mengajukan keberatan",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Mengajukan keberatan kepada Kementerian Perdagangan paling lama 90 hari sejak tanggal pengapalan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 93 ayat (1) UU No. 17 Tahun 2006 tentang Kepabeanan mengatur bahwa pihak yang berkeberatan terhadap penetapan tarif dan/atau nilai pabean (SPTNP) dapat mengajukan keberatan secara tertulis kepada Direktur Jenderal Bea dan Cukai dalam jangka waktu 60 hari sejak tanggal penetapan dengan menyerahkan jaminan sebesar tagihan yang harus dibayar (kecuali barang masih di kawasan pabean).",
        sourceNote: "Pasal 16 & Pasal 93 UU No. 17 Tahun 2006 tentang Kepabeanan",
      },
      {
        orderNumber: 6,
        content:
          "Dalam operasi penindakan Barang Kena Cukai (BKC) ilegal di sebuah gudang distributor, tim pengawasan Bea dan Cukai menemukan 60 karton rokok jenis Sigaret Kretek Mesin (SKM) isi 20 batang. Seluruh bungkus rokok telah dilekati pita cukai asli keluaran tahun berjalan, namun setelah diteliti pita cukai tersebut ternyata diperuntukkan bagi produk Sigaret Kretek Tangan (SKT) isi 12 batang milik pabrikan golongan kecil yang tarif cukainya jauh lebih rendah. Jenis modus pelanggaran cukai pada temuan tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Pita cukai salah peruntukan dan salah personalisasi",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Rokok polos tanpa pita cukai",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Pita cukai palsu cetakan ilegal",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Fasilitas penangguhan cukai untuk ekspor kawasan berikat",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Pelanggaran standar batas kesalahan tera ulang timbangan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Empat ciri utama rokok ilegal adalah polos (tanpa pita), pita palsu, pita bekas, dan pita salah peruntukan/salah personalisasi. Menempelkan pita cukai asli milik pabrikan lain (salah personalisasi) serta beda jenis/isi seperti SKT ke SKM (salah peruntukan) bertujuan menghindari tarif cukai lebih tinggi dan merupakan tindak pidana/pelanggaran serius UU Cukai.",
        sourceNote: "UU No. 39 Tahun 2007 tentang Cukai & Pedoman Pengawasan DJBC",
      },
      {
        orderNumber: 7,
        content:
          "Petugas Bea dan Cukai melakukan penindakan terhadap seorang pedagang pengepul yang menyimpan rokok tanpa pita cukai (dugaan pelanggaran Pasal 54 UU Cukai). Pada tahap penelitian dugaan pelanggaran (sebelum perkara ditingkatkan ke tahap penyidikan), pelaku bersikap kooperatif dan mengajukan permohonan penyelesaian perkara tanpa penuntutan pidana melalui pembayaran sanksi administratif. Berdasarkan asas ultimum remedium dalam perubahan UU Cukai melalui UU No. 7 Tahun 2021 (UU HPP), besaran denda administratif yang harus dibayar pelaku pada tahap penelitian tersebut adalah...",
        options: [
          {
            label: "A",
            content: "1 kali nilai cukai yang seharusnya dibayar",
            scoreWeight: 0,
          },
          {
            label: "B",
            content: "2 kali nilai cukai yang seharusnya dibayar",
            scoreWeight: 0,
          },
          {
            label: "C",
            content: "10 kali nilai cukai yang seharusnya dibayar",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "3 kali nilai cukai yang seharusnya dibayar (sedangkan pada tahap penyidikan sebesar 4 kali nilai cukai)",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Tidak ada mekanisme ultimum remedium dalam UU HPP sehingga semua pelanggaran cukai wajib langsung dipenjara",
            scoreWeight: 0,
          },
        ],
        explanation:
          "UU No. 7 Tahun 2021 (UU HPP) menyempurnakan UU Cukai dengan mengedepankan asas ultimum remedium bagi pelanggaran Pasal 50, 52, 54, 56, dan 58. Pada tahap penelitian (sebelum penyidikan), pelaku dapat menyelesaikan perkara secara administratif dengan membayar denda 3 kali nilai cukai yang seharusnya dibayar, sedangkan pada tahap penyidikan sebesar 4 kali nilai cukai.",
        sourceNote: "UU No. 39 Tahun 2007 jo. UU No. 7 Tahun 2021 (UU HPP) Pasal 40B & 64",
      },
      {
        orderNumber: 8,
        content:
          "Seorang konsumen mengalami keracunan setelah mengonsumsi minuman kemasan produksi Pabrik Z yang masih bersegel utuh dan jauh dari tanggal kedaluwarsa, lalu menuntut ganti rugi. Pihak produsen berdalih bahwa konsumenlah yang wajib membuktikan adanya kelalaian di lini produksi pabrik. Sementara itu, apabila sengketa tersebut telah diputus oleh Badan Penyelesaian Sengketa Konsumen (BPSK) dan salah satu pihak tidak menerima putusannya, ketentuan hukum yang tepat berdasarkan UU No. 8 Tahun 1999 tentang Perlindungan Konsumen adalah...",
        options: [
          {
            label: "A",
            content:
              "Beban pembuktian sepenuhnya berada di tangan konsumen, dan putusan BPSK tidak pernah dapat diajukan keberatan ke pengadilan mana pun",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Konsumen wajib melakukan uji laboratorium ke luar negeri terlebih dahulu, dan keberatan putusan BPSK diajukan ke Kementerian Perdagangan dalam 60 hari",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "BPSK berwenang menjatuhkan pidana penjara maksimal 5 tahun terhadap direksi pabrik secara langsung",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Produsen otomatis dibebaskan dari tanggung jawab selama mencantumkan klausula pengalihan risiko di kemasan",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Beban pembuktian ada tidaknya unsur kesalahan merupakan tanggung jawab pelaku usaha (pembuktian terbalik sesuai Pasal 28), dan keberatan terhadap putusan BPSK dapat diajukan ke Pengadilan Negeri paling lambat 14 hari kerja setelah menerima pemberitahuan putusan",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Pasal 28 UU No. 8 Tahun 1999 menerapkan asas beban pembuktian terbalik dalam gugatan ganti rugi konsumen: pelaku usahalah yang wajib membuktikan tidak adanya unsur kesalahan. Selain itu, Pasal 56 ayat (2) menetapkan para pihak yang keberatan atas putusan BPSK berhak mengajukan keberatan ke Pengadilan Negeri paling lambat 14 hari kerja sejak menerima pemberitahuan putusan.",
        sourceNote: "Pasal 28 & Pasal 56 ayat (2) UU No. 8 Tahun 1999 tentang Perlindungan Konsumen",
      },
      {
        orderNumber: 9,
        content:
          "Saat melakukan pengawasan kemetrologian di pasar tradisional, seorang Penera menguji sebuah timbangan pegas milik pedagang sembako menggunakan anak timbangan standar 1 kg. Hasil pengujian menunjukkan penyimpangan penunjukan berat sebesar 120 gram (jauh melampaui Batas Kesalahan yang Diizinkan / BKD) akibat pegas mekanik sudah aus dan tidak dapat disetel ulang di tempat. Tindakan teknis kemetrologian yang wajib dilakukan Penera berdasarkan UU No. 2 Tahun 1981 tentang Metrologi Legal adalah...",
        options: [
          {
            label: "A",
            content:
              "Membubuhkan Tanda Sah bersyarat agar pedagang tetap boleh menimbang sampai akhir bulan",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Membubuhkan Tanda Batal pada timbangan tersebut sehingga dilarang digunakan dalam transaksi perdagangan hingga selesai diperbaiki dan lulus pengujian tera ulang untuk memperoleh Tanda Sah kembali",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Mengembalikan timbangan tanpa penandaan apa pun dan hanya meminta pedagang memperkirakan kekurangan berat secara manual",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Membakar timbangan di tengah pasar pada saat itu juga tanpa berita acara pemeriksaan",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menerbitkan surat pengecualian BKD khusus pasar tradisional selama 1 tahun",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan UU No. 2 Tahun 1981 tentang Metrologi Legal, setiap UTTP yang setelah diuji tidak memenuhi syarat teknis dan menyimpang melebihi Batas Kesalahan yang Diizinkan (BKD) wajib dibubuhi Tanda Batal. Alat bertanda batal dilarang dipakai untuk transaksi sampai diperbaiki dan lulus uji tera ulang (memperoleh Tanda Sah).",
        sourceNote: "UU No. 2 Tahun 1981 tentang Metrologi Legal & Permendag Tanda Tera",
      },
      {
        orderNumber: 10,
        content:
          "Tim Pengawas Kemetrologian melakukan inspeksi dan pengujian sampling terhadap 100 karung beras terkemas berlabel 'Berat Bersih 5 kg' di gudang distributor pangan. Hasil pengujian menunjukkan rata-rata isi bersih hanya 4,65 kg per karung dan lebih dari 60% sampel mengalami kekurangan berat melampaui batas toleransi yang diperbolehkan (T2). Klasifikasi objek pengawasan dan tindakan penegakan yang paling tepat adalah...",
        options: [
          {
            label: "A",
            content:
              "Termasuk ranah pengawasan Kawasan Berikat Bea Cukai sehingga distributor hanya dikenai SPTNP",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Tidak melanggar metrologi legal karena beras dalam karung tertutup bukan termasuk objek pengawasan kemetrologian",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Termasuk pelanggaran pengawasan Barang Dalam Keadaan Terbungkus (BDKT) yang merugikan konsumen, sehingga petugas berwenang mengamankan/memerintahkan penarikan atau pengemasan ulang barang serta memproses sanksi sesuai UU Metrologi Legal dan UU Perlindungan Konsumen",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Cukup meminta distributor menempelkan stiker diskon 5% tanpa memperbaiki label berat bersih 5 kg pada karung",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Hanya merupakan persoalan perdata antara petani dan penggilingan yang tidak boleh diintervensi pengawas perdagangan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Sesuai UU No. 2 Tahun 1981 tentang Metrologi Legal dan Permendag tentang Pengawasan BDKT, Barang Dalam Keadaan Terbungkus (BDKT) wajib memenuhi kesesuaian kuantitas/berat bersih (netto) yang tertera pada label kemasan dalam batas toleransi T1/T2. Pelanggaran BDKT memicu penarikan/pengemasan ulang barang dan sanksi sesuai UU Metrologi Legal serta UU No. 8/1999.",
        sourceNote: "UU No. 2 Tahun 1981 tentang Metrologi Legal & Permendag tentang BDKT",
      },
    ],
  },
];
