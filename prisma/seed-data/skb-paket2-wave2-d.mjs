// CPNS 2026 SKB Paket 2 - Wave 2D
// Formasi: pertanian-perikanan-veteriner, penyuluh-kb-sosial, penyuluh-hukum, pranata-laboratorium-pendidikan

export const SKB_WAVE2_D = [
  {
    formasiSlug: "pertanian-perikanan-veteriner",
    topicSlug: "skb-pertanian-perikanan-veteriner",
    pkg: {
      slug: "skb-pertanian-perikanan-veteriner-paket-2",
      title: "Latihan SKB Pertanian, Perikanan & Veteriner (Paket 2: PHT, CBIB, Zoonosis & Karantina)",
      description:
        "10 soal HOTS studi kasus lapangan CPNS 2026: resurgensi PHT, kelembagaan penyuluhan SP3K (UU 16/2006), MSY/JTB & CBIB (UU 45/2009), Five Freedoms & zoonosis (UU 41/2014), serta tindakan penahanan-pengasingan karantina (UU 21/2019).",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-pertanian-perikanan-veteriner-pendalaman-pht-karantina",
      title: "Pendalaman SKB Pertanian, Perikanan & Veteriner: PHT, CBIB, Kesrawan & Karantina",
      summary:
        "Materi pendalaman CPNS 2026 mengenai Pengendalian Hama Terpadu, kelembagaan penyuluhan SP3K, pengelolaan stok perikanan berkelanjutan, dan CBIB/CPIB. Membahas pula prinsip Five Freedoms, strategi pengendalian zoonosis dan PHMS, serta tindakan teknis karantina hewan, ikan, dan tumbuhan.",
      estimatedReadMin: 8,
      orderNumber: 65,
      contentMarkdown: `Materi ini memfokuskan analisis kasus lapangan bagi peserta SKB formasi **Penyuluh Pertanian**, **Pengendali OPT**, **Penyuluh/Pengawas Perikanan**, **Medik Veteriner**, serta **Analis dan Pemeriksa Karantina**.

## 1. Pengendalian Hama Terpadu (PHT) & Kelembagaan Penyuluhan (UU 16/2006)
Berdasarkan **UU No. 22 Tahun 2019**, PHT bertumpu pada pengamatan agroekosistem rutin dan pembedaan dua batas populasi OPT:
- **Ambang Ekonomi (Economic Threshold / ET):** kepadatan hama saat pengendalian harus dimulai agar tidak mencapai tingkat merugikan.
- **Tingkat Kerusakan Ekonomi (Economic Injury Level / EIL):** kepadatan terendah yang kerugiannya setara biaya pengendalian (**ET selalu lebih rendah daripada EIL**).
- **Resurgensi Hama:** ledakan populasi hama (misal wereng batang cokelat *Nilaparvata lugens*) akibat penyemprotan insektisida berspektrum luas terjadwal yang membunuh musuh alami (laba-laba *Lycosa*, kepik *Cyrtorhinus*). Aplikasi pestisida wajib memenuhi kaidah **6 Tepat** (sasaran, mutu, jenis, waktu, dosis/konsentrasi, cara).

Sesuai **UU No. 16 Tahun 2006 (SP3K)**, kelembagaan penyuluhan kecamatan bertumpu pada **Balai Penyuluhan (BPP)**. Penyuluh PNS, swadaya, dan swasta menyusun **Programa Penyuluhan** tahunan secara partisipatif dengan memadukan aspirasi Poktan/Gapoktan (hasil identifikasi potensi wilayah) dan program pemerintah, lalu menjabarkannya ke **RKTP** (Rencana Kerja Tahunan Penyuluh).

## 2. Perikanan Berkelanjutan, CBIB & CPIB (UU 45/2009)
Menurut **UU No. 31 Tahun 2004 jo. UU No. 45 Tahun 2009**, pengelolaan stok ikan per **WPPNRI** memakai acuan **MSY** (*Maximum Sustainable Yield*) dan **JTB** (*Jumlah Tangkapan yang Diperbolehkan*), yakni umumnya maksimal **80% dari MSY**. Bila realisasi melampaui MSY (*over-exploited*), otoritas wajib membatasi upaya tangkap dan kuota.

| Standar | Fokus Unit Usaha | Parameter Teknis Kunci |
| :--- | :--- | :--- |
| **CBIB** | Pembesaran ikan/udang konsumsi | Bebas residu obat terlarang (kloramfenikol, nitrofuran, *malachite green*), patuh *withdrawal time*, biosekuriti kolam, manajemen limbah, ketertelusuran |
| **CPIB** | Unit pembenihan (*hatchery*) | Induk bersertifikat (cegah *inbreeding*), biosekuriti larva, mutu benih, catatan silsilah |

Efisiensi budidaya dinilai lewat **FCR** (\`total pakan / pertambahan biomassa\`), oksigen terlarut (DO) dini hari, serta amonia tak terionisasi (NH3) yang toksisitasnya meningkat pada pH dan suhu tinggi.

## 3. Kesejahteraan Hewan & Otoritas Veteriner (UU 41/2014)
**UU No. 18 Tahun 2009 jo. UU No. 41 Tahun 2014** (Pasal 66) dan **PP No. 95 Tahun 2012** mewajibkan penerapan **Five Freedoms (Lima Kebebasan)**:
1. Bebas dari rasa lapar dan haus.
2. Bebas dari ketidaknyamanan termal dan fisik.
3. Bebas dari sakit, luka, dan penyakit.
4. Bebas mengekspresikan perilaku alami.
5. Bebas dari rasa takut dan stres.

Prinsip ini wajib diawasi saat pengangkutan ternak hingga pemotongan di RPH (*low-stress handling*) karena stres ekstrem menurunkan mutu daging (kelainan *DFD*).

## 4. Pengendalian Zoonosis & Penyakit Hewan Menular Strategis (PHMS)
Deteksi dini wajib dilaporkan melalui **iSIKHNAS** dengan respons diferensial:
- **Rabies (Zoonosis):** cuci luka gigitan memakai sabun dan air mengalir 15 menit lalu rujuk faskes untuk VAR/SAR. Hewan Penular Rabies (HPR) penggigit yang hidup diobservasi **14 hari** (bila mati, uji sampel otak di lab), disertai vaksinasi massal HPR minimal **70%** populasi (*herd immunity*).
- **PMK (Bukan Zoonosis):** batasi lalu lintas ternak berkuku belah, tutup pasar hewan sementara, lakukan desinfeksi (virus peka pada pH < 6 atau > 9), dan vaksinasi massal terprogram.
- **Antraks (Zoonosis):** selain larangan pembedahan bangkai, cegah penggalian atau penggembalaan di lahan bekas spora serta jalankan vaksinasi tahunan ternak sehat.

## 5. Sistem Karantina Hewan, Ikan, dan Tumbuhan (UU 21/2019)
**UU No. 21 Tahun 2019** (dijalankan **Barantin**) mewajibkan media pembawa dilampiri sertifikat kesehatan (*Health/Phytosanitary Certificate*), melalui tempat pemasukan/pengeluaran resmi, dan dilaporkan ke petugas karantina, didahului **Analisis Risiko** untuk komoditas/asal baru. Dalam tindakan **8P**, **Penahanan** dilakukan sementara bila dokumen belum lengkap saat tiba sebelum **Penolakan/Pemusnahan**, sedangkan **Pengasingan dan Pengamatan** di Instalasi Karantina wajib dijalankan bila deteksi HPHK/HPIK/OPTK membutuhkan masa inkubasi dan uji laboratorium sebelum **Pembebasan**.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Hamparan padi seluas 25 hektare di suatu kecamatan menunjukkan populasi wereng batang cokelat (WBC) masih di bawah ambang ekonomi. Namun, ketua kelompok tani menganjurkan penyemprotan insektisida piretroid berspektrum luas secara terjadwal setiap pekan. Tiga minggu kemudian, populasi WBC justru meledak hingga empat kali lipat. Analisis ekologis dan langkah korektif paling tepat sesuai prinsip PHT (UU No. 22 Tahun 2019) adalah...",
        options: [
          {
            label: "A",
            content:
              "Tanaman mengalami defisiensi nitrogen dan kalium sehingga perlu peningkatan dosis urea bersamaan dengan penyemprotan pestisida dosis ganda agar daya tahan jaringan batang meningkat cepat",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Curah hujan tinggi memicu migrasi koloni wereng dari lahan tetangga sehingga frekuensi penyemprotan harus dinaikkan menjadi setiap tiga hari tanpa menunggu hasil pengamatan lahan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Terjadi resurgensi akibat insektisida berspektrum luas memusnahkan musuh alami (Lycosa dan Cyrtorhinus); kembalikan ke pengamatan agroekosistem dan pestisida selektif hanya bila melampaui ET",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Tingkat kerusakan ekonomi (EIL) telah turun berada di bawah ambang ekonomi (ET) sehingga seluruh petak padi wajib dibakar serentak untuk memutus siklus hidup nimfa",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Terjadi perubahan sifat genetik benih akibat aplikasi kompos lokal sehingga petani harus menghentikan rotasi varietas dan beralih penuh ke fumigasi tanah pra-tanam",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Penyemprotan terjadwal dengan insektisida berspektrum luas saat populasi OPT di bawah ambang ekonomi memicu resurgensi karena musuh alami (predator dan parasitoid) musnah lebih dulu daripada hama sasaran. Sesuai UU No. 22 Tahun 2019, PHT memprioritaskan pengamatan agroekosistem, pelestarian musuh alami, serta pestisida selektif secara 6 Tepat hanya bila melewati ambang ekonomi (ET).",
        sourceNote: "UU No. 22 Tahun 2019 tentang Sistem Budi Daya Pertanian Berkelanjutan & Pedoman PHT Kementan",
      },
      {
        orderNumber: 2,
        content:
          "Sebuah Balai Penyuluhan Pertanian (BPP) di tingkat kecamatan menyusun agenda kerja tahunan hanya dengan menyalin daftar proyek pusat tanpa musyawarah bersama Poktan dan Gapoktan. Akibatnya, materi budi daya jagung hibrida ditolak petani karena lahan setempat bertipe rawa lebak masam dan terkendala akses pasar. Perbaikan mekanisme perencanaan penyuluhan paling tepat sesuai UU No. 16 Tahun 2006 (SP3K) adalah...",
        options: [
          {
            label: "A",
            content:
              "Menyusun Programa Penyuluhan kecamatan secara partisipatif memadukan identifikasi potensi wilayah serta kebutuhan Poktan/Gapoktan dengan program pemerintah, lalu menjabarkannya ke RKTP",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Membubarkan kepengurusan Gapoktan yang menolak komoditas target pusat lalu membentuk kelompok tani baru beranggotakan perangkat desa agar sosialisasi proyek berjalan lancar",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Menyerahkan penyusunan Programa Penyuluhan kecamatan sepenuhnya kepada distributor sarana produksi swasta agar pemilihan komoditas langsung mengikuti ketersediaan stok pasar lokal",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menghapus kewajiban penyusunan Programa Penyuluhan tertulis dan menggantinya dengan kunjungan anjangsana insidental ke lahan petani tanpa indikator capaian kinerja tahunan",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menerapkan sanksi pemotongan alokasi pupuk bersubsidi pada dokumen RDKK bagi kelompok tani yang tidak bersedia menanam jagung hibrida sesuai arahan awal BPP",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 23 sampai Pasal 25 UU No. 16 Tahun 2006 tentang SP3K menetapkan bahwa Programa Penyuluhan disusun secara partisipatif setiap tahun dengan memadukan aspirasi pelaku utama/pelaku usaha sesuai kondisi agroekosistem wilayah dan program pembangunan pemerintah, kemudian dijabarkan tiap penyuluh menjadi RKTP.",
        sourceNote: "UU No. 16 Tahun 2006 tentang SP3K, Pasal 23-25",
      },
      {
        orderNumber: 3,
        content:
          "Hasil pengkajian stok sumber daya ikan pada salah satu WPPNRI menunjukkan nilai potensi lestari (MSY) udang penaeid sebesar 50.000 ton/tahun, sedangkan realisasi tangkapan tahun berjalan tercatat telah mencapai 54.000 ton/tahun. Berdasarkan prinsip pengelolaan perikanan berkelanjutan dan penetapan JTB sesuai UU No. 45 Tahun 2009, rekomendasi kebijakan paling tepat yang harus diambil otoritas perikanan adalah...",
        options: [
          {
            label: "A",
            content:
              "Menambah izin kapal tangkap berukuran di atas 30 GT sebanyak 20% karena realisasi tangkapan yang melampaui MSY menunjukkan kelimpahan populasi induk masih sangat tinggi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menetapkan Jumlah Tangkapan yang Diperbolehkan (JTB) sebesar 55.000 ton/tahun agar seluruh kapal eksisting tetap memperoleh kuota operasional tanpa pembatasan upaya tangkap",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Memperkecil ukuran mata jaring alat tangkap udang di zona pantai agar udang juvenil ikut tertangkap untuk menutup penurunan hasil tangkapan kelompok ukuran dewasa",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menghapus kewajiban pengisian logbook penangkapan ikan bagi kapal lokal supaya angka realisasi tangkapan tahunan tidak tercatat melampaui batas potensi lestari MSY",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Membatasi upaya tangkap dan memulihkan stok karena status sudah over-exploited, menetapkan JTB maksimal 80% MSY (40.000 ton/tahun), serta menegakkan kuota dan musim larang tangkap",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Realisasi 54.000 ton pada MSY 50.000 ton menandakan status over-exploited (tingkat pemanfaatan > 1,0). Sesuai prinsip kehati-hatian dalam UU No. 31 Tahun 2004 jo. UU No. 45 Tahun 2009, JTB umumnya ditetapkan maksimal 80% dari MSY (40.000 ton/tahun) disertai pembatasan upaya tangkap, pengaturan selektivitas alat, dan musim/daerah pemulihan stok.",
        sourceNote: "UU No. 45 Tahun 2009 tentang Perikanan, Pasal 7 & Pedoman Kajian Stok Komnas Kajiskan",
      },
      {
        orderNumber: 4,
        content:
          "Sebuah tambak pembesaran udang vaname berorientasi ekspor yang telah tersertifikasi CBIB menghadapi serangan bakteri Vibrio sepuluh hari menjelang jadwal panen. Pemilik tambak berencana mencampurkan antibiotik kloramfenikol ke dalam pakan agar angka kematian segera berhenti. Arahan teknis yang wajib diberikan Penyuluh/Pengawas Perikanan sesuai standar CBIB dan regulasi obat ikan adalah...",
        options: [
          {
            label: "A",
            content:
              "Menyetujui pemakaian kloramfenikol dengan dosis diturunkan separuh dari anjuran umum agar kadar residu di daging udang tidak terdeteksi uji laboratorium eksportir",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Melarang tegas kloramfenikol karena termasuk obat ikan terlarang pemicu residu berbahaya dan penolakan ekspor; arahkan ke manajemen kualitas air, probiotik/imunostimulan, biosekuriti, atau panen darurat CBIB",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Mengganti kloramfenikol dengan malachite green atau nitrofuran yang diklaim memiliki waktu henti obat (withdrawal time) lebih singkat menjelang hari panen",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Membolehkan penggunaan kloramfenikol selama hasil panen tambak dialihkan pemasarannya ke pasar tradisional domestik tanpa perlu pengujian residu antibiotik",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menyarankan penghentian sementara sertifikat CBIB lalu membuang langsung seluruh air tambak terinfeksi ke saluran irigasi umum untuk mempercepat pengeringan petak",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Kloramfenikol, nitrofuran, dan malachite green dilarang keras pada perikanan budidaya karena residunya bersifat toksik/karsinogenik bagi manusia dan melanggar CBIB maupun persyaratan ekspor (RASFF/Codex). Penanganan menjelang panen wajib mengutamakan manajemen kualitas air, probiotik, biosekuriti, atau panen darurat yang aman.",
        sourceNote: "Permen KP tentang Penggolongan Obat Ikan & Standar Nasional CBIB KKP",
      },
      {
        orderNumber: 5,
        content:
          "Pembudidaya lele intensif melaporkan ikannya megap-megap di permukaan setiap pukul 04.30 WIB, pH sore mencapai 8,8 pada suhu air 31 derajat Celsius, dan nilai FCR melonjak dari 1,1 menjadi 1,8 disertai penumpukan sisa pakan di dasar kolam. Diagnosis teknis paling akurat atas kondisi tersebut dan langkah korektif terpadu yang harus dilakukan adalah...",
        options: [
          {
            label: "A",
            content:
              "Ikan kekurangan energi karbohidrat pakan sehingga solusinya adalah menambah pemberian pelet malam hari sebanyak 30% sambil mematikan aerator agar metabolisme ikan tenang",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Air kolam terlalu asam akibat kelebihan oksigen terlarut sehingga perlu penebaran kapur tohor dosis tinggi setiap sore guna menaikkan pH air melewati angka 9,5",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Ikan mengalami penurunan suhu tubuh pada malam hari sehingga seluruh permukaan kolam perlu ditutup plastik kedap udara tanpa sirkulasi air selama tiga hari berturut-turut",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Overfeeding memicu deplesi DO dini hari dan lonjakan fraksi amonia tak terionisasi (NH3) toksik pada pH/suhu tinggi; lakukan penyifonan dasar, ganti air bertahap, aerasi aktif, dan evaluasi rasio pakan",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Terjadi penurunan salinitas air tawar secara mendadak sehingga perlu penambahan kepadatan tebar benih baru agar kompetisi pakan menghabiskan endapan dasar kolam",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Lonjakan FCR (1,8) dan sisa pakan dasar menandakan overfeeding yang meningkatkan beban organik dan amonia. Pada pH tinggi (8,8) dan suhu hangat (31 derajat Celsius), kesetimbangan amonia bergeser ke bentuk tak terionisasi (NH3) yang sangat beracun, sementara respirasi malam hari menguras DO menjelang fajar sehingga ikan megap-megap.",
        sourceNote: "Pedoman Manajemen Kualitas Air & Pakan CBIB KKP",
      },
      {
        orderNumber: 6,
        content:
          "Pada inspeksi pengiriman sapi potong antarpulau menuju Rumah Potong Hewan (RPH), Medik Veteriner menemukan truk melebihi kapasitas, tidak beratap di bawah terik matahari, tanpa akses minum selama 18 jam, serta pekerja menurunkan sapi memakai tongkat berkait besi hingga ternak terluka dan panik. Evaluasi aspek Kesejahteraan Hewan sesuai Pasal 66 UU No. 18 Tahun 2009 jo. UU No. 41 Tahun 2014 adalah...",
        options: [
          {
            label: "A",
            content:
              "Melanggar seluruh prinsip Five Freedoms dan menurunkan mutu karkas (risiko DFD); hentikan kekerasan, kurangi kepadatan, beri istirahat dan air minum, serta terapkan low-stress handling",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Kondisi tersebut belum melanggar regulasi selama tidak ada sapi yang mati di atas truk karena ketentuan kesejahteraan hewan hanya berlaku bagi satwa liar dilindungi di lembaga konservasi",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Pemberian air minum selama 18 jam memang dilarang mutlak pada pengangkutan ternak antarpulau agar lantai truk tetap kering dan bobot karkas di RPH tidak bertambah",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Stres ekstrem dan memar fisik sebelum pemotongan hanya berdampak pada catatan administrasi pengangkutan tanpa memengaruhi kualitas kimiawi maupun daya simpan daging",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Penggunaan tongkat berkait besi saat pembongkaran ternak dibenarkan oleh PP No. 95 Tahun 2012 apabila antrean pemotongan di RPH sedang padat menjelang hari besar keagamaan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 66 UU No. 18 Tahun 2009 jo. UU No. 41 Tahun 2014 dan PP No. 95 Tahun 2012 mewajibkan penerapan Five Freedoms pada pengangkutan, penampungan, dan pemotongan hewan. Stres ekstrem dan memar prapemotongan tidak hanya melanggar Kesrawan tetapi juga menguras glikogen otot sehingga memicu daging DFD (Dark, Firm, Dry) yang cepat rusak.",
        sourceNote: "UU No. 41 Tahun 2014, Pasal 66 & PP No. 95 Tahun 2012 tentang Kesmavet dan Kesrawan",
      },
      {
        orderNumber: 7,
        content:
          "Di kabupaten endemis rabies dengan cakupan vaksinasi Hewan Penular Rabies (HPR) baru 35%, seekor anjing peliharaan menggigit betis dua warga lalu berhasil ditangkap hidup dalam kondisi tanpa luka berat. Sebagian warga mendesak anjing langsung dibunuh dan dibuang. Protokol pengendalian rabies terpadu (One Health) paling tepat yang dijalankan Medik Veteriner adalah...",
        options: [
          {
            label: "A",
            content:
              "Menyetujui pembunuhan langsung anjing di lokasi kejadian dan membuang bangkainya tanpa uji laboratorium agar keresahan warga setempat segera mereda",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Meminta korban gigitan cukup mengoleskan obat herbal tradisional di rumah sambil menunggu masa pengamatan anjing selama 30 hari sebelum mencuci luka",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Pastikan korban mencuci luka dengan sabun dan air mengalir 15 menit lalu rujuk faskes untuk VAR/SAR, observasi anjing 14 hari (bila mati uji otak di lab), serta kejar vaksinasi HPR minimal 70%",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Melaksanakan eliminasi massal seluruh anjing berpemilik di satu kecamatan dan menghentikan program vaksinasi karena cakupan di bawah 50% dinilai tidak lagi efektif",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Melepaskan kembali anjing penggigit ke permukiman setelah diberi satu kali suntikan antibiotik spektrum luas karena infeksi virus rabies dapat sembuh spontan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Sesuai pedoman pengendalian rabies Kementan-Kemenkes (One Health), tata laksana luka gigitan wajib dimulai dengan cuci luka sabun-air mengalir 15 menit dan rujukan faskes untuk VAR/SAR. HPR penggigit yang hidup diobservasi 14 hari (jika mati, kirim sampel otak ke lab veteriner), sedangkan herd immunity menuntut cakupan vaksinasi HPR minimal 70%.",
        sourceNote: "Pedoman Penanggulangan Rabies Terpadu Kementan-Kemenkes & WOAH Terrestrial Code",
      },
      {
        orderNumber: 8,
        content:
          "Di wilayah kerja satu dinas peternakan, Desa A dua bulan lalu terkonfirmasi kasus Antraks pada sapi, sementara Desa B di kecamatan sama baru melaporkan belasan sapi demam tinggi, hipersalivasi berbusa, serta lepuh pada lidah dan teracak kaki (suspek PMK). Strategi pengendalian diferensial paling tepat oleh Otoritas Veteriner adalah...",
        options: [
          {
            label: "A",
            content:
              "Menerapkan satu jenis vaksin gabungan yang identik untuk Desa A dan Desa B serta tetap membuka pasar hewan kecamatan agar harga ternak tidak jatuh drastis",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Melarang peredaran daging Desa B karena PMK menular fatal ke manusia melalui konsumsi, sementara ternak Desa A mulai digembalakan di lahan bekas kuburan sapi mati",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Melakukan nekropsi terbuka pada seluruh sapi sakit di kedua desa di lapangan terbuka untuk mempercepat pengambilan sampel limpa dan paru-paru di tempat",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menunda pelaporan kasus ke sistem iSIKHNAS selama 14 hari agar peternak di Desa A dan Desa B sempat menjual ternak sehatnya ke kabupaten tetangga",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Di Desa A larang penggalian/penggembalaan di lahan bekas spora disertai vaksinasi antraks rutin; di Desa B lapor cepat iSIKHNAS, tutup pasar hewan/lalu lintas ternak, desinfeksi pH asam/basa, dan vaksinasi PMK",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Spora Bacillus anthracis bertahan puluhan tahun di tanah sehingga zona bekas Antraks dilarang digali/digembalakan dan ternak sehat wajib divaksin antraks berkala. Sebaliknya, suspek PMK (bukan zoonosis namun sangat menular antarhewan berkuku belah) menuntut pelaporan cepat iSIKHNAS, penutupan pasar hewan dan pembatasan lalu lintas ternak, desinfeksi pH < 6 atau > 9, serta vaksinasi PMK.",
        sourceNote: "UU No. 41 Tahun 2014 & SOP Pengendalian PHMS (Antraks & PMK) Ditjen PKH Kementan",
      },
      {
        orderNumber: 9,
        content:
          "Sebuah kontainer berisi 15 ton benih bawang putih impor tiba di Pelabuhan Tanjung Priok sebagai tempat pemasukan resmi. Pada pemeriksaan awal, importir belum dapat melampirkan Phytosanitary Certificate (PC) asli dari negara asal akibat kendala kurir dokumen, meskipun pemeriksaan visual awal belum menemukan tanda serangan OPTK. Tindakan karantina pertama yang paling tepat sesuai UU No. 21 Tahun 2019 dan PP No. 29 Tahun 2023 adalah...",
        options: [
          {
            label: "A",
            content:
              "Langsung melaksanakan tindakan Pembebasan agar benih segera ditanam petani dengan jaminan lisan importir akan menyerahkan dokumen PC pada bulan berikutnya",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Melakukan Penahanan di tempat yang ditetapkan sambil memberi tenggat resmi pemenuhan dokumen PC asli; bila tidak dipenuhi hingga batas waktu, lanjutkan ke Penolakan atau Pemusnahan",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Langsung memusnahkan seluruh 15 ton benih pada hari kedatangan di pelabuhan tanpa memberi kesempatan verifikasi maupun pemenuhan kelengkapan dokumen karantina",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menerbitkan Phytosanitary Certificate baru oleh petugas pelabuhan tujuan di Indonesia untuk menggantikan kewajiban sertifikat dari otoritas negara asal",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Melelang seluruh benih impor kepada koperasi lokal untuk menutup biaya operasional pelabuhan karena kelengkapan dokumen pengiriman dianggap hangus seketika",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan UU No. 21 Tahun 2019 (Pasal 42-45) dan PP No. 29 Tahun 2023, bila media pembawa belum memenuhi kelengkapan dokumen persyaratan karantina seperti Phytosanitary Certificate, petugas melakukan tindakan Penahanan dalam tenggat terbatas (umumnya 3 hari kerja). Apabila hingga batas waktu dokumen tetap tidak dipenuhi, baru ditindaklanjuti Penolakan atau Pemusnahan.",
        sourceNote: "UU No. 21 Tahun 2019 tentang Karantina Hewan, Ikan, dan Tumbuhan & PP No. 29 Tahun 2023",
      },
      {
        orderNumber: 10,
        content:
          "Sebuah perusahaan peternakan mengimpor 200 ekor sapi bibit dari negara yang belum bebas penuh dari suatu Hama Penyakit Hewan Karantina (HPHK) bermasa inkubasi 14 hari. Ketika kapal tiba di pelabuhan pemasukan, dokumen Health Certificate lengkap dan seluruh sapi tampak sehat saat pemeriksaan fisik awal. Tindakan karantina lanjutan yang wajib dilakukan petugas sesuai UU No. 21 Tahun 2019 adalah...",
        options: [
          {
            label: "A",
            content:
              "Langsung menerbitkan Sertifikat Pelepasan di hari kedatangan karena seluruh ternak tidak menunjukkan gejala klinis saat inspeksi visual di geladak kapal",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Langsung menolak dan memulangkan seluruh sapi ke negara asal meskipun hasil Analisis Risiko pemasukan sebelumnya telah menetapkan skema masuk bersyarat",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Mengirimkan sapi langsung ke kandang terbuka milik perusahaan di tengah permukiman petani tanpa penetapan instalasi maupun pengawasan petugas karantina",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menjalankan tindakan Pengasingan dan Pengamatan di Instalasi Karantina Hewan (IKH) selama masa inkubasi disertai uji laboratorium untuk memastikan bebas HPHK sebelum Pembebasan",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Memusnahkan sebagian sapi secara acak sebagai sampel destruktif organ di pelabuhan tanpa terlebih dahulu melakukan pengamatan klinis selama masa inkubasi",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Menurut Pasal 39-40 UU No. 21 Tahun 2019, apabila deteksi HPHK/HPIK/OPTK memerlukan waktu, sarana, dan kondisi khusus karena adanya masa inkubasi, petugas wajib melaksanakan Pengasingan dan Pengamatan di Instalasi Karantina (IKH) serta pengujian laboratorium sebelum memutuskan Pembebasan, Perlakuan, Penolakan, atau Pemusnahan.",
        sourceNote: "UU No. 21 Tahun 2019 tentang Karantina Hewan, Ikan, dan Tumbuhan, Pasal 39-40",
      },
    ],
  },

  {
    formasiSlug: "penyuluh-kb-sosial",
    topicSlug: "skb-penyuluh-kb-sosial",
    pkg: {
      slug: "skb-penyuluh-kb-sosial-paket-2",
      title: "Latihan SKB Penyuluh KB & Sosial (Paket 2: Stunting, MKJP/ABPK, Demografi & DTKS)",
      description:
        "10 soal HOTS studi kasus CPNS 2026: Audit Kasus Stunting & ELSIMIL (Perpres 72/2021), konseling MKJP berbasis ABPK/MEC, analisis ASFR 15-19 & perhitungan Dependency Ratio, asesmen Bio-Psiko-Sosial-Spiritual (UU 14/2019), serta verivali DTKS.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-penyuluh-kb-sosial-pendalaman-stunting-dtks",
      title: "Pendalaman SKB Penyuluh KB & Sosial: Stunting, MKJP/ABPK, Demografi & DTKS",
      summary:
        "Materi pendalaman CPNS 2026 tentang strategi konvergensi penurunan stunting, Audit Kasus Stunting, skrining ELSIMIL, serta konseling MKJP menggunakan ABPK dan SATU TUJU. Dilengkapi rumus indikator demografi, asesmen Bio-Psiko-Sosial-Spiritual pekerja sosial, dan tata kelola pemutakhiran DTKS.",
      estimatedReadMin: 8,
      orderNumber: 66,
      contentMarkdown: `Pendalaman ini membekali peserta SKB **Penyuluh KB (PLKB)**, **Penata Kependudukan dan KB (Kemendukbangga/BKKBN)**, **Pekerja Sosial**, dan **Penyuluh Sosial** dengan instrumen analitis untuk memecahkan studi kasus lapangan.

## 1. Percepatan Penurunan Stunting & Audit Kasus Stunting (Perpres 72/2021)
**Perpres No. 72 Tahun 2021** merumuskan **5 Pilar Strategi Nasional**: (1) komitmen kepemimpinan, (2) komunikasi perubahan perilaku, (3) konvergensi intervensi spesifik dan sensitif, (4) ketahanan pangan dan gizi, serta (5) penguatan data, informasi, dan riset. Di desa, **Tim Pendamping Keluarga (TPK)** mendampingi calon pengantin (catin) tiga bulan pranikah lewat **ELSIMIL** untuk menyaring risiko seperti usia < 20 tahun, **LILA < 23,5 cm** (KEK), **Hb < 12 g/dL** (anemia), IMT < 18,5, dan paparan rokok. Catin berisiko tetap boleh menikah, tetapi didampingi pemulihan gizi/TTD serta konseling penundaan kehamilan hingga sehat.

Untuk membedah kasus stagnan, daerah menjalankan **Audit Kasus Stunting (AKS)** melalui 4 tahap (**Perban BKKBN No. 12 Tahun 2021**):
1. Pembentukan Tim Audit dan **Tim Pakar** (Sp.A, Sp.OG, Ahli Gizi, Psikolog).
2. Identifikasi, seleksi kasus sasaran (catin, bumil, bufas, baduta/balita), dan kajian determinan oleh Tim Pakar.
3. Diseminasi hasil kajian beserta rencana tindak lanjut spesifik per kasus.
4. Evaluasi kepatuhan tindak lanjut intervensi lintas sektor.

## 2. Bangga Kencana, Konseling ABPK/SATU TUJU & Kelayakan Medis MKJP
**Kemendukbangga/BKKBN** mendorong **KB Pascapersalinan (KBPP)** dalam 42 hari pascasalin dan transisi ke MKJP. Konseling menerapkan teknik **SATU TUJU** (Sapa & Salam, Tanyakan, Uraikan, BanTU, Jelaskan, Kunjungan Ulang) berbantuan **ABPK** (*Alat Bantu Pengambilan Keputusan Ber-KB*) dan panduan kelayakan medis WHO (**Klop KB / MEC**):
- Kontrasepsi kombinasi berestrogen (pil kombinasi, suntik 1 bulan) **dikontraindikasikan** pada hipertensi berat (TD >= 160/100 mmHg) serta ibu menyusui eksklusif < 6 bulan karena menekan produksi ASI.
- Opsi **MKJP** aman pada kondisi tersebut adalah metode non-hormonal seperti **AKDR/IUD tembaga** atau **MOW** (setelah evaluasi klinis faskes).

## 3. Pendataan Keluarga, iBangga & Bonus Demografi
Pemutakhiran **Pendataan Keluarga (PK)** memetakan **Keluarga Berisiko Stunting (KRS)** dan **Indeks Pembangunan Keluarga (iBangga)** pada tiga dimensi: **Ketenteraman**, **Kemandirian**, dan **Kebahagiaan**. Poktan strategis mencakup **BKB**, **BKR**, **BKL**, **PIK-R/GenRe** (usia nikah ideal 21 th perempuan dan 25 th laki-laki), serta **UPPKA** (penguatan ekonomi keluarga akseptor).

| Indikator | Rumus / Definisi | Makna Kebijakan |
| :--- | :--- | :--- |
| **ASFR 15-19** | \`(Kelahiran ibu 15-19 th / Perempuan 15-19 th) x 1.000\` | Angka tinggi menandakan kehamilan remaja (*Terlalu Muda*) pemicu BBLR dan stunting |
| **Dependency Ratio** | \`((P_0-14 + P_65+) / P_15-64) x 100\` | **DR < 50** menandai *window of opportunity* bonus demografi |
| **TFR** | Rata-rata anak lahir hidup per wanita 15-49 th | Target ideal *replacement level* sebesar **2,1** |

## 4. Praktik Pekerjaan Sosial & Asesmen BPSS (UU 14/2019)
**UU No. 14 Tahun 2019** mengatur tahapan praktik pekerjaan sosial: pendekatan awal (*engagement*), asesmen, perencanaan, intervensi, evaluasi, terminasi, dan rujukan. Asesmen **Bio-Psiko-Sosial-Spiritual (BPSS)** memakai dua instrumen utama:
- **Genogram:** memetakan struktur, riwayat medis, dan pola relasi antargenerasi keluarga.
- **Ecomap:** memetakan interaksi klien dengan sistem sumber eksternal (tetangga, sekolah, Puskesmas, tempat kerja).

Pada perlindungan kelompok rentan (anak korban kekerasan, disabilitas **UU 8/2016**, lansia terlantar), **manajemen kasus** memprioritaskan keselamatan darurat, hak penentuan nasib sendiri, kerahasiaan identitas, pemulihan psikososial, dan rujukan multisektor (UPTD PPA, Disdukcapil, faskes, SLRT/Puskesos).

## 5. Tata Kelola DTKS & Pengendalian Galat Sasaran (Permensos 3/2021)
**DTKS** (terintegrasi menuju **DTSEN**) menghadapi dua galat: **inclusion error** (warga mampu masuk daftar) dan **exclusion error** (warga miskin/rentan terlewat). Pemutakhiran resmi dilakukan *bottom-up* lewat verifikasi-validasi lapangan oleh Puskesos/SLRT, penetapan **Musyawarah Desa/Kelurahan (Musdes/Muskel)**, input usul baru dan ketidaklayakan di **SIKS-NG**, pengesahan Kepala Daerah, hingga penetapan Kemensos.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Prevalensi stunting di Kabupaten S stagnan di angka 24% selama dua tahun terakhir meskipun distribusi PMT sudah menjangkau hampir seluruh posyandu. Tim Percepatan Penurunan Stunting (TPPS) memutuskan menggelar Audit Kasus Stunting (AKS) terhadap delapan kasus baduta gagal tumbuh dan ibu hamil KEK. Rangkaian pelaksanaan AKS paling tepat sesuai Perpres No. 72 Tahun 2021 dan Perban BKKBN No. 12 Tahun 2021 adalah...",
        options: [
          {
            label: "A",
            content:
              "Memberikan sanksi disiplin langsung kepada bidan desa dan menghentikan sementara layanan PMT di seluruh kecamatan sebelum dilakukan kajian medis terhadap penyebab kegagalan tumbuh",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Membentuk tim audit beserta tim pakar lintas profesi (Sp.A, Sp.OG, ahli gizi, psikolog), menyeleksi dan mengkaji determinan kasus sasaran, mendiseminasikan rencana tindak lanjut, lalu mengevaluasi kepatuhannya",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Mengumpulkan identitas lengkap seluruh keluarga baduta stunting lalu memublikasikan nama orang tuanya di papan informasi desa untuk meningkatkan tekanan sosial di masyarakat",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Melaksanakan pemeriksaan audit keuangan belanja PMT di tingkat kecamatan saja tanpa melibatkan dokter spesialis anak, ahli gizi, psikolog, maupun TPK desa",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menunggu rilis data survei kesehatan nasional dua tahun mendatang sebelum menyusun rencana rujukan medis dan perbaikan sanitasi bagi delapan keluarga sasaran tersebut",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Audit Kasus Stunting (AKS) dalam RAN PASTI (Perban BKKBN No. 12 Tahun 2021 turunan Perpres No. 72 Tahun 2021) bukan audit keuangan atau pencarian kesalahan individu, melainkan empat tahap sistematis: pembentukan tim beserta tim pakar, seleksi dan kajian mendalam determinan kasus, diseminasi rencana tindak lanjut spesifik, serta evaluasi tindak lanjut.",
        sourceNote: "Perpres No. 72 Tahun 2021 & Perban BKKBN No. 12 Tahun 2021 (RAN PASTI)",
      },
      {
        orderNumber: 2,
        content:
          "Tiga bulan sebelum akad nikah, calon pengantin perempuan usia 21 tahun didampingi Tim Pendamping Keluarga (TPK) mengisi skrining pranikah pada aplikasi ELSIMIL. Hasil pemeriksaan Puskesmas mencatat LILA 21,5 cm (KEK) dan kadar Hb 10,2 g/dL (anemia), sementara calon suaminya perokok aktif. Interpretasi status dan langkah pendampingan paling tepat oleh TPK adalah...",
        options: [
          {
            label: "A",
            content:
              "Menetapkan status calon pengantin ideal sehingga tidak memerlukan intervensi lanjutan karena usianya telah melampaui batas minimal pendewasaan usia perkawinan 21 tahun",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Merekomendasikan KUA untuk membatalkan pendaftaran pernikahan secara sepihak hingga berat badan dan kadar hemoglobin calon pengantin kembali normal dalam enam bulan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Menganjurkan pasangan segera merencanakan kehamilan pada bulan pertama setelah akad nikah agar asupan makanan calon ibu dipantau langsung lewat kelas ibu hamil",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menetapkan status berisiko tanpa melarang pernikahan, mendampingi konsumsi TTD dan pemulihan gizi, konseling berhenti merokok bagi pasangan, serta edukasi menunda kehamilan hingga Hb dan LILA normal",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Menerbitkan sertifikat ELSIMIL berstatus hijau secara manual di tingkat desa agar proses administrasi pencatatan pernikahan di KUA tidak terhambat faktor kesehatan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Ambang risiko skrining catin ELSIMIL mencakup LILA < 23,5 cm (KEK), Hb < 12 g/dL (anemia), usia < 20 tahun, IMT < 18,5, dan paparan asap rokok. Catin berisiko tidak dilarang menikah, tetapi wajib didampingi TPK dan tenaga kesehatan melalui konsumsi TTD, perbaikan gizi, konseling bebas rokok, serta penundaan kehamilan sampai status gizinya layak.",
        sourceNote: "Perpres No. 72 Tahun 2021 & Panduan Pendampingan Catin ELSIMIL BKKBN",
      },
      {
        orderNumber: 3,
        content:
          "Data Keluarga Berisiko Stunting (KRS) di Desa X menunjukkan cakupan imunisasi dasar lengkap dan konsumsi TTD ibu hamil di Puskesmas sudah melampaui 92%. Namun, 65% keluarga berisiko belum memiliki jamban sehat, masih memakai air sungai tidak terolah, dan angka diare berulang pada baduta tinggi. Dalam Rembuk Stunting Desa, usulan prioritas konvergensi Dana Desa paling tepat dari Penyuluh KB adalah...",
        options: [
          {
            label: "A",
            content:
              "Memfokuskan intervensi sensitif sesuai determinan utama desa, yakni pembangunan akses air bersih dan jamban sehat (STBM) bagi keluarga miskin disertai penguatan edukasi pengasuhan di BKB",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Mengalihkan seluruh porsi Dana Desa kesehatan untuk pengadaan tambahan vaksin imunisasi rutin agar cakupan Puskesmas meningkat penuh dari 92% menjadi 100%",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Menyerahkan penanganan persoalan air bersih desa sepenuhnya kepada rumah sakit rujukan kabupaten karena diare berulang pada baduta hanya dapat ditangani lewat layanan rawat inap",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menghentikan sementara kegiatan Posyandu dan BKB sampai seluruh rumah warga berisiko selesai merenovasi sanitasi secara mandiri menggunakan biaya pribadi",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Membagikan susu formula komersial secara merata kepada seluruh bayi usia 0 sampai 6 bulan di desa sebagai strategi percepatan kenaikan berat badan menggantikan ASI eksklusif",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Konvergensi penurunan stunting (Pilar 3 Perpres 72/2021) menuntut intervensi berbasis akar masalah setempat. Ketika cakupan intervensi spesifik kesehatan sudah tinggi tetapi sanitasi buruk memicu diare berulang yang menghambat penyerapan gizi, prioritas Dana Desa harus menyasar intervensi sensitif seperti air minum layak, jamban sehat (STBM), dan edukasi pengasuhan BKB.",
        sourceNote: "Perpres No. 72 Tahun 2021 & Permendesa tentang Prioritas Penggunaan Dana Desa untuk Stunting",
      },
      {
        orderNumber: 4,
        content:
          "Seorang ibu usia 34 tahun dengan tiga anak (anak bungsu berusia 2 bulan, menyusui eksklusif) berkonsultasi mengenai kontrasepsi jangka panjang. Dari buku KIA, ia memiliki hipertensi kronis (TD 160/100 mmHg). Berpedoman pada ABPK, langkah SATU TUJU, dan kriteria kelayakan medis WHO (Klop KB/MEC), arahan konseling dan rujukan paling aman dari Penyuluh KB adalah...",
        options: [
          {
            label: "A",
            content:
              "Menganjurkan pemakaian pil KB kombinasi berestrogen dosis rendah karena paling praktis dikonsumsi harian dan aman bagi ibu menyusui dengan riwayat hipertensi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menyarankan suntik kombinasi satu bulanan tanpa pemeriksaan tekanan darah ulang karena efektivitas jangka pendeknya setara dengan kontrasepsi mantap",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Mewajibkan ibu langsung menandatangani persetujuan tindakan tubektomi saat konseling tanpa menjelaskan alternatif metode jangka panjang lain maupun menunggu skrining dokter",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menolak melayani konseling dan menyarankan ibu tidak memakai metode kontrasepsi apa pun selama masih menyusui karena seluruh alat KB berbahaya bagi hipertensi",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menjelaskan kontraindikasi metode berestrogen pada hipertensi berat dan menyusui < 6 bulan, lalu membantu mempertimbangkan MKJP non-hormonal (AKDR/IUD tembaga atau MOW) disertai rujukan klinis ke faskes",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Menurut WHO Medical Eligibility Criteria (Klop KB) dan Pedoman ABPK, kontrasepsi kombinasi berestrogen masuk kategori 4 (tidak boleh digunakan) pada hipertensi berat (>= 160/100 mmHg) serta menekan laktasi pada ibu menyusui eksklusif < 6 bulan. MKJP non-hormonal seperti AKDR/IUD tembaga atau MOW (setelah skrining medis faskes) adalah pilihan paling aman dan efektif.",
        sourceNote: "Pedoman Pelayanan Kontrasepsi & ABPK Kemenkes-BKKBN / WHO MEC",
      },
      {
        orderNumber: 5,
        content:
          "Evaluasi Program Bangga Kencana di Kabupaten Y mencatat TFR berhasil turun mendekati ideal pada nilai 2,18. Namun, indikator ASFR kelompok usia 15-19 tahun justru melonjak menjadi 48 kelahiran per 1.000 perempuan usia 15-19 tahun seiring tingginya dispensasi nikah. Analisis dampak demografis dan strategi intervensi paling tepat oleh Penyuluh KB adalah...",
        options: [
          {
            label: "A",
            content:
              "Lonjakan ASFR 15-19 tidak berdampak strategis terhadap kualitas penduduk selama angka TFR kabupaten secara agregat sudah terkendali di kisaran 2,18",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Kenaikan ASFR 15-19 menjadi tanda keberhasilan percepatan regenerasi usia produktif sehingga perlu didukung melalui program insentif pernikahan usia muda",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Lonjakan ASFR 15-19 menandakan tingginya kehamilan remaja 'Terlalu Muda' pemicu AKI, BBLR, dan stunting; perkuat PIK-R/GenRe, edukasi usia nikah ideal (21/25 th), BKR, serta kolaborasi tekan dispensasi kawin",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Langkah paling efisien adalah mengarahkan seluruh anggaran KIE hanya untuk pasangan usia di atas 40 tahun sambil membubarkan kelompok PIK-R di sekolah menengah",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Tingginya ASFR 15-19 hanya memengaruhi komposisi jenis kelamin saat lahir sehingga penanganannya cukup dilakukan lewat penertiban pencatatan akta kelahiran di Disdukcapil",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Walau TFR agregat mendekati 2,1, lonjakan ASFR 15-19 mengungkap tingginya kehamilan remaja (faktor 4T: Terlalu Muda) yang meningkatkan risiko komplikasi obstetri, BBLR, dan stunting antargenerasi. Penanganannya menuntut penguatan Program GenRe/PIK-R, Bina Keluarga Remaja (BKR), serta sinergi lintas sektor bersama KUA, Pengadilan Agama, dan sekolah.",
        sourceNote: "UU No. 52 Tahun 2009, UU No. 16 Tahun 2019 & Pedoman Program GenRe BKKBN",
      },
      {
        orderNumber: 6,
        content:
          "Data proyeksi kependudukan sebuah provinsi pada tahun 2026 mencatat jumlah penduduk kelompok usia 0-14 tahun sebanyak 4,2 juta jiwa, kelompok usia produktif 15-64 tahun sebanyak 14,0 juta jiwa, dan kelompok usia 65 tahun ke atas sebanyak 1,8 juta jiwa. Nilai Rasio Ketergantungan (Dependency Ratio) provinsi tersebut beserta interpretasi strategisnya dalam pembangunan kependudukan adalah...",
        options: [
          {
            label: "A",
            content:
              "30,00; menunjukkan provinsi telah melewati periode bonus demografi dan memasuki fase penyusutan tajam tenaga kerja produktif",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "70,00; menunjukkan beban tanggungan penduduk usia nonproduktif sangat tinggi sehingga jendela peluang bonus demografi belum terbuka",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "54,29; menunjukkan setiap 100 penduduk usia produktif menanggung lebih dari 54 penduduk nonproduktif di luar batas window of opportunity",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "42,86; menunjukkan setiap 100 penduduk produktif menanggung sekitar 43 penduduk nonproduktif sehingga berada pada window of opportunity bonus demografi (DR < 50)",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "23,33; menunjukkan kelompok penduduk usia 65 tahun ke atas tidak dimasukkan ke dalam pembilang perhitungan rasio ketergantungan total",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Rumus Dependency Ratio (DR) = ((Penduduk 0-14 th + Penduduk >= 65 th) / Penduduk 15-64 th) x 100 = ((4,2 + 1,8) / 14,0) x 100 = (6,0 / 14,0) x 100 = 42,86. Karena DR < 50, provinsi tersebut sedang berada dalam window of opportunity bonus demografi yang harus dioptimalkan lewat kualitas SDM, penyerapan tenaga kerja, dan antisipasi penuaan penduduk.",
        sourceNote: "Grand Design Pembangunan Kependudukan (GDPK) & Kamus Indikator Demografi BKKBN-BPS",
      },
      {
        orderNumber: 7,
        content:
          "Seorang Pekerja Sosial menerima laporan tentang seorang lansia usia 72 tahun yang hidup sendiri, mengalami keterbatasan gerak pascastroke, sering menangis merasa tidak berguna, dan menarik diri dari tetangga, tetapi menolak tegas pindah ke panti sosial. Langkah asesmen paling tepat sebelum menyusun rencana intervensi sesuai UU No. 14 Tahun 2019 adalah...",
        options: [
          {
            label: "A",
            content:
              "Mengevakuasi paksa lansia tersebut ke panti sosial pemerintah hari itu juga guna menghilangkan risiko kecelakaan rumah tangga meskipun bertentangan dengan kehendak klien",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Melakukan asesmen Bio-Psiko-Sosial-Spiritual dilengkapi Genogram dan Ecomap untuk memetakan kondisi medis, psikologis, jejaring dukungan lokal, serta nilai spiritual guna merancang perawatan berbasis komunitas",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Menutup berkas pendampingan secara sepihak karena penolakan klien untuk tinggal di panti dianggap menggugurkan tanggung jawab layanan rehabilitasi sosial negara",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Mencukupkan asesmen pada pencatatan besaran penghasilan bulanan klien tanpa menggali riwayat medis pascastroke maupun kondisi isolasi psikososialnya",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Memberikan bantuan uang tunai insidental satu kali tanpa menyusun rujukan fisioterapi Puskesmas maupun mobilisasi dukungan tetangga dan kelompok BKL setempat",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Praktik pekerjaan sosial profesional (UU No. 14 Tahun 2019) menghormati hak penentuan nasib sendiri (self-determination) dan mewajibkan asesmen Bio-Psiko-Sosial-Spiritual berbantuan Genogram dan Ecomap sebelum intervensi. Dukungan berbasis komunitas (home care, rujukan medis Puskesmas, pendampingan tetangga/BKL) lebih tepat daripada penempatan panti secara paksa.",
        sourceNote: "UU No. 14 Tahun 2019 tentang Pekerja Sosial & Pedoman Asesmen BPSS Kemensos",
      },
      {
        orderNumber: 8,
        content:
          "Uji petik lapangan oleh Pekerja Sosial dan operator SLRT di Kelurahan Z menemukan 18 keluarga pemilik rumah mewah dan mobil masih menerima bantuan sosial pada DTKS, sementara 12 keluarga buruh harian dengan anak disabilitas berat belum tercatat sama sekali. Diagnosis masalah data dan prosedur perbaikan resmi sesuai Permensos No. 3 Tahun 2021 adalah...",
        options: [
          {
            label: "A",
            content:
              "Terjadi inclusion error dan exclusion error sekaligus; perbaiki melalui verifikasi-validasi lapangan, penetapan Musyawarah Kelurahan (Muskel), input SIKS-NG (usul baru dan ketidaklayakan), serta pengesahan Kepala Daerah ke Kemensos",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Hanya terjadi exclusion error sehingga 18 keluarga mampu tetap dibiarkan menerima bantuan bulanan demi menjaga stabilitas hubungan sosial di tingkat rukun tetangga",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Pekerja Sosial langsung memblokir rekening pencairan 18 keluarga mampu secara sepihak di bank penyalur tanpa melalui Musyawarah Kelurahan maupun pencatatan aplikasi SIKS-NG",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Meminta 12 keluarga buruh harian menyetorkan iuran administrasi percepatan pendataan kepada operator kelurahan agar usulan baru mereka cepat lolos verifikasi kementerian",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menunggu pelaksanaan sensus penduduk sepuluh tahunan BPS sebagai satu-satunya momen pembaruan karena DTKS tidak memiliki kanal pemutakhiran berkala di tingkat daerah",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Tercatatnya keluarga mampu disebut inclusion error, sedangkan terlewatnya keluarga miskin/disabilitas berat disebut exclusion error. Sesuai Permensos No. 3 Tahun 2021, pemutakhiran DTKS dilakukan berkala dari bawah lewat verivali lapangan, Musdes/Muskel, input SIKS-NG (usul baru dan ketidaklayakan), pengesahan Kepala Daerah, lalu penetapan Mensos.",
        sourceNote: "Permensos No. 3 Tahun 2021 tentang Pengelolaan Data Terpadu Kesejahteraan Sosial (DTKS)",
      },
      {
        orderNumber: 9,
        content:
          "Seorang Pekerja Sosial mendampingi anak usia 13 tahun korban eksploitasi ekonomi dan kekerasan fisik oleh pamannya sendiri. Klien mengalami trauma berat, setahun putus sekolah, dan belum memiliki akta kelahiran. Penerapan manajemen kasus (case management) dan rujukan lintas sektor paling tepat sesuai UU No. 14 Tahun 2019 dan UU Perlindungan Anak adalah...",
        options: [
          {
            label: "A",
            content:
              "Mengembalikan anak langsung ke rumah pamannya setelah pelaku menandatangani surat pernyataan maaf bermeterai tanpa pemulihan trauma maupun proses perlindungan hukum",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Mengunggah foto wajah dan kronologi lengkap kekerasan yang dialami anak ke media sosial dinas agar cepat menghimpun donasi publik untuk biaya pendidikan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Pastikan keselamatan darurat di rumah aman, fasilitasi pemulihan trauma bersama psikolog klinis, serta koordinasikan rujukan terpadu ke UPTD PPA/polisi, Disdukcapil, dan Dinas Pendidikan/PKBM dengan menjaga kerahasiaan identitas anak",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Menunda seluruh proses perlindungan hukum dan terapi psikologis hingga anak selesai mengurus penerbitan akta kelahirannya secara mandiri terlebih dahulu",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Mendaftarkan anak ke balai latihan kerja sektor informal usia dewasa agar anak dapat segera berpenghasilan sendiri tanpa perlu kembali mengakses hak pendidikan dasar",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Dalam manajemen kasus perlindungan anak (UU No. 14 Tahun 2019 & UU No. 35 Tahun 2014), prinsip kepentingan terbaik bagi anak menempatkan keselamatan darurat (rumah aman), kerahasiaan identitas korban, pemulihan psikososial, serta rujukan multisektor paralel (UPTD PPA/polisi, Disdukcapil, Dinas Pendidikan/PKBM) sebagai satu kesatuan layanan.",
        sourceNote: "UU No. 14 Tahun 2019 tentang Pekerja Sosial & UU No. 35 Tahun 2014 tentang Perlindungan Anak",
      },
      {
        orderNumber: 10,
        content:
          "Evaluasi Indeks Pembangunan Keluarga (iBangga) pada sebuah Kampung Keluarga Berkualitas menunjukkan dimensi Ketenteraman (78) dan Kebahagiaan (80) sudah tangguh, tetapi dimensi Kemandirian masih rendah di angka 48 karena banyak keluarga akseptor belum memiliki tabungan, jaminan kesehatan aktif, dan usaha produktif. Intervensi berbasis Poktan Bangga Kencana yang paling tepat digerakkan Penyuluh KB adalah...",
        options: [
          {
            label: "A",
            content:
              "Mencabut status Kampung Keluarga Berkualitas karena skor dimensi Kemandirian berada di bawah 50 sehingga dinilai gagal mencapai target program nasional",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menambah jadwal lomba kebersihan lingkungan dan kegiatan seremonial desa tanpa menyentuh penguatan ekonomi produktif maupun kepesertaan jaminan kesehatan keluarga",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Memusatkan seluruh anggaran desa hanya pada seminar kerukunan rumah tangga karena dimensi Kebahagiaan paling cepat menunjukkan kenaikan skor evaluasi",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Mendorong keluarga pra-sejahtera mengambil pinjaman daring tanpa izin berbunga tinggi sebagai jalan pintas memperoleh modal kerja harian secara instan",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Mengaktifkan kelompok UPPKA untuk literasi keuangan, akses permodalan mikro legal, dan usaha ekonomi produktif keluarga, disertai koordinasi kepesertaan JKN/BPJS PBI melalui integrasi data DTKS desa",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Dimensi Kemandirian pada iBangga mengukur pemenuhan kebutuhan dasar ekonomi, tabungan, akses jaminan kesehatan, dan kapasitas usaha keluarga. Poktan Bangga Kencana yang secara spesifik memperkuat ekonomi keluarga akseptor adalah UPPKA, yang disinergikan dengan instansi UMKM dan Dinsos untuk kepesertaan JKN PBI di Kampung KB.",
        sourceNote: "Inpres No. 3 Tahun 2022 tentang Kampung Keluarga Berkualitas & Pedoman iBangga BKKBN",
      },
    ],
  },

  {
    formasiSlug: "penyuluh-hukum",
    topicSlug: "skb-penyuluh-hukum",
    pkg: {
      slug: "skb-penyuluh-hukum-paket-2",
      title: "Latihan SKB Penyuluh Hukum (Paket 2: Evaluasi, Posbankum & Isu Hukum Kontemporer)",
      description:
        "10 soal HOTS studi kasus CPNS 2026: evaluasi dampak penyuluhan hukum, pengelolaan Posbankum Desa & batas mediasi non-litigasi, UU TPKS (UU 12/2022), UU ITE Perubahan Kedua (UU 1/2024), UU PDP (UU 27/2022), UU PKDRT, serta strategi penyuluhan digital BPHN.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-penyuluh-hukum-pendalaman-evaluasi-isu-kontemporer",
      title: "Pendalaman SKB Penyuluh Hukum: Evaluasi Dampak, Posbankum & Isu Hukum Kontemporer",
      summary:
        "Materi pendalaman CPNS 2026 bagi Penyuluh Hukum BPHN Kemenkum mengenai evaluasi efektivitas penyuluhan, tata kelola Posbankum Desa, dan batas mediasi non-litigasi. Membahas pula regulasi hukum kontemporer (UU TPKS, UU ITE 1/2024, UU PDP, UU PKDRT) serta pemetaan masalah hukum dan strategi penyuluhan digital.",
      estimatedReadMin: 8,
      orderNumber: 67,
      contentMarkdown: `Materi ini memperkuat daya analisis **Penyuluh Hukum Ahli Pertama (BPHN Kementerian Hukum)** dalam evaluasi dampak penyuluhan, layanan Posbankum Desa, pemetaan masalah hukum, serta sosialisasi regulasi hukum kontemporer.

## 1. Evaluasi Efektivitas & Pengukuran Dampak Penyuluhan Hukum
Penyuluhan hukum tidak cukup dinilai dari jumlah peserta atau nilai *post-test* sesaat. Untuk mendeteksi *knowledge-behavior gap* (tahu aturan tetapi tetap melanggar), evaluasi memadukan **4 Level Kirkpatrick** dengan indikator kesadaran hukum:
1. **Level 1 (Reaction):** kepuasan peserta terhadap narasumber, materi, dan metode.
2. **Level 2 (Learning):** peningkatan skor *pre-test* ke *post-test* (*legal knowledge/comprehension*), diukur dengan **N-Gain** = \`(Skor Post - Skor Pre) / (Skor Maks - Skor Pre)\`.
3. **Level 3 (Behavior):** perubahan perilaku kepatuhan nyata (*legal behavior*) pascapenyuluhan (misal aktif mengecek legalitas pinjol OJK).
4. **Level 4 (Results):** dampak makro wilayah, seperti turunnya perkara, berkurangnya perkawinan anak, atau naiknya skor Indeks Desa Sadar Hukum.

## 2. Pengelolaan Posbankum Desa & Batas Mediasi Non-Litigasi
**Pos Bantuan Hukum (Posbankum) Desa/Kelurahan** (BPHN Kemenkum) menyinergikan Paralegal binaan PBH terakreditasi dengan Kepala Desa/Lurah sebagai Juru Damai (**Non-Litigation Peacemaker / NLP**). Empat layanan pokoknya: (1) informasi dan konsultasi hukum, (2) bantuan hukum dan advokasi, (3) mediasi/konsiliasi konflik non-litigasi, serta (4) rujukan ke advokat/PBH terakreditasi.

Mediasi non-litigasi hanya sah untuk sengketa perdata ringan (batas lahan, utang-piutang, waris mufakat), perselisihan warga, atau tindak pidana ringan yang memenuhi syarat keadilan restoratif. **Larangan Mutlak:** perkara **TPKS** dilarang diselesaikan di luar pengadilan (**Pasal 23 UU 12/2022**), kecuali pelaku anak sesuai UU SPPA; kejahatan berat seperti pembunuhan atau narkotika wajib dirujuk ke aparat penegak hukum.

## 3. Isu Hukum Kontemporer: UU TPKS & UU PKDRT
- **UU No. 12 Tahun 2022 (UU TPKS):** memuat 9 jenis TPKS, termasuk pelecehan seksual fisik/nonfisik, pemaksaan perkawinan, eksploitasi seksual, serta **Kekerasan Seksual Berbasis Elektronik (KSBE - Pasal 14)**. Dalam pembuktian (**Pasal 24-25**), keterangan **1 saksi korban** cukup membuktikan kesalahan terdakwa bila disertai minimal **1 alat bukti sah lain** (termasuk bukti elektronik dan surat keterangan psikolog/psikiater), disertai hak **restitusi** dan Dana Bantuan Korban.
- **UU No. 23 Tahun 2004 (UU PKDRT):** melarang kekerasan fisik, psikis, seksual, dan penelantaran rumah tangga. Lingkup rumah tangga (**Pasal 2 ayat 1 huruf c**) mencakup **pekerja rumah tangga (PRT) yang menetap**. Kepolisian wajib memberi **perlindungan sementara maksimal 1 x 24 jam** sejak laporan diterima (**Pasal 16**).

## 4. Pembaruan Hukum Digital: UU ITE 1/2024 & UU PDP 27/2022
| Regulasi | Ketentuan Krusial | Implikasi / Sanksi |
| :--- | :--- | :--- |
| **UU No. 1 Tahun 2024** (Perubahan Kedua UU ITE) | **Pasal 27A:** pencemaran nama baik elektronik adalah delik aduan absolut korban orang perseorangan (bukan instansi/korporasi/profesi), dikecualikan demi kepentingan umum. **Pasal 16A-16B:** PSE wajib lindungi anak. **Pasal 28 ayat (3):** berita bohong dipidana jika memicu **kerusuhan nyata**. | Mencegah kriminalisasi kritik layanan publik serta mewajibkan verifikasi usia dan pengamanan konten anak pada PSE |
| **UU No. 27 Tahun 2022** (UU PDP) | Data Pribadi **Umum** vs **Spesifik** (kesehatan, biometrik, genetika, catatan kejahatan, data anak, **keuangan pribadi**). **Pasal 46:** notifikasi tertulis kebocoran data maksimal **3 x 24 jam** ke Subjek Data dan Lembaga PDP. | Sanksi administratif (termasuk denda hingga 2% pendapatan tahunan) dan sanksi pidana |

## 5. Pemetaan Masalah Hukum Daerah & Penyuluhan Digital
Penyuluh Hukum menyusun **Peta Permasalahan Hukum (PPH)** melalui triangulasi data sekunder (pengadilan, kepolisian, UPTD PPA, laporan Posbankum/PBH) dan data primer (FGD tokoh lokal, survei warga). Pada penyuluhan digital (*micro-learning* video pendek, infografis), konten wajib menganonimkan identitas klien sesuai **UU PDP**, menyediakan aksesibilitas disabilitas (takarir/teks visual), membuka interaksi dua arah, serta menautkan kanal rujukan resmi **Posbankum** atau portal **JDIHN**.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Setelah menyelenggarakan tiga sesi penyuluhan pencegahan pinjaman daring ilegal di Kecamatan M, tim Penyuluh Hukum mencatat rata-rata skor post-test peserta naik dari 52 menjadi 88 dan kepuasan peserta mencapai 94%. Namun, enam bulan berselang, laporan warga kecamatan tersebut yang terjerat pinjol ilegal dan penipuan digital justru meningkat 20%. Analisis evaluasi dampak berdasarkan model Kirkpatrick dan tindak lanjut paling tepat adalah...",
        options: [
          {
            label: "A",
            content:
              "Penyuluhan sudah terbukti berhasil tuntas pada seluruh tingkatan evaluasi karena tingkat kepuasan melampaui 90% dan nilai post-test peserta meningkat sangat signifikan",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Kenaikan jumlah laporan membuktikan penyuluhan hukum tidak memberi dampak apa pun sehingga seluruh jadwal sosialisasi literasi keuangan kecamatan harus dihentikan permanen",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Tim cukup menyederhanakan tingkat kesulitan soal post-test pada kegiatan berikutnya agar persentase ketuntasan pengetahuan hukum warga mencapai angka 100%",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Hasil tersebut baru mencapai Level 1 (Reaction) dan Level 2 (Learning), belum Level 3 (Behavior) dan Level 4 (Results); audit hambatan perilaku/ekonomi warga, gelar simulasi cek legalitas OJK, serta dampingi rutin lewat Kadarkum/Posbankum",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Kegagalan disebabkan ketiadaan sanksi pidana bagi peserta yang lupa isi materi sehingga desa perlu menerbitkan peraturan desa berisi denda administratif bagi korban pinjol",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Dalam kerangka evaluasi 4 Level Kirkpatrick dan teori kesadaran hukum BPHN, tingginya kepuasan (Reaction) dan nilai post-test (Learning) belum menjamin terjadinya perubahan perilaku nyata (Behavior) maupun penurunan kasus wilayah (Results). Mengatasi knowledge-behavior gap menuntut evaluasi hambatan lapangan, praktik simulasi verifikasi izin OJK, serta pendampingan rutin lewat Kadarkum dan Posbankum.",
        sourceNote: "Pedoman Evaluasi Dampak Penyuluhan Hukum BPHN & Model Evaluasi Kirkpatrick",
      },
      {
        orderNumber: 2,
        content:
          "Di sebuah Posbankum Desa binaan Kanwil Kemenkum, keluarga korban pelecehan seksual fisik (korban perempuan usia 19 tahun, terduga pelaku pria dewasa usia 28 tahun) meminta paralegal dan Kepala Desa selaku Juru Damai (NLP) memediasi kasus secara kekeluargaan dengan syarat pelaku membayar uang damai Rp10 juta dan menikahi korban. Sikap serta dasar hukum paling tepat yang wajib ditegakkan Penyuluh Hukum pembina Posbankum adalah...",
        options: [
          {
            label: "A",
            content:
              "Memfasilitasi mediasi damai dan rencana pernikahan tersebut di balai desa sepanjang surat kesepakatan ditandatangani kedua orang tua di atas meterai resmi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menolak tegas mediasi karena Pasal 23 UU No. 12 Tahun 2022 (TPKS) melarang penyelesaian TPKS pelaku dewasa di luar pengadilan; segera rujuk korban ke polisi, UPTD PPA, dan PBH terakreditasi untuk perlindungan dan restitusi",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Menyetujui perdamaian di Posbankum Desa dengan menaikkan nominal kompensasi pelaku menjadi Rp25 juta sebagai bentuk penyelesaian restoratif pengganti pidana",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menyerahkan keputusan boleh tidaknya penyelesaian kekeluargaan kepada musyawarah tokoh dusun agar persoalan tidak mencoreng citra desa di tingkat kabupaten",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menjalankan mekanisme diversi di kantor desa berlandaskan UU Sistem Peradilan Pidana Anak meskipun terduga pelaku merupakan orang dewasa berusia 28 tahun",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 23 UU No. 12 Tahun 2022 tentang TPKS melarang penyelesaian perkara tindak pidana kekerasan seksual di luar proses peradilan, kecuali terhadap pelaku anak sebagaimana diatur dalam UU SPPA. Memaksa pernikahan korban justru dapat memenuhi unsur pemaksaan perkawinan; Posbankum wajib merujuk korban ke UPTD PPA, kepolisian, dan PBH.",
        sourceNote: "UU No. 12 Tahun 2022 tentang TPKS, Pasal 23 & Pedoman Layanan Posbankum BPHN",
      },
      {
        orderNumber: 3,
        content:
          "Seorang mahasiswi mengadu ke layanan konsultasi hukum karena mantan pasangannya menyebarkan foto dan video intim tanpa persetujuan ke grup pesan daring disertai ancaman pemerasan. Terduga pelaku berdalih kasus tidak bisa diproses karena tidak ada saksi mata lain saat kejadian berlangsung. Penjelasan hukum paling tepat yang disampaikan Penyuluh Hukum sesuai UU No. 12 Tahun 2022 tentang TPKS adalah...",
        options: [
          {
            label: "A",
            content:
              "Dalih pelaku tepat karena hukum pembuktian pidana di Indonesia selalu mensyaratkan minimal dua orang saksi mata yang melihat langsung saat perekaman konten dilakukan",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Perbuatan tersebut hanya dapat diajukan sebagai gugatan wanprestasi perdata di pengadilan negeri tanpa ancaman sanksi pidana kekerasan seksual maupun restitusi",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Perbuatan itu termasuk KSBE (Pasal 14 UU TPKS); sesuai Pasal 24-25 UU TPKS, keterangan 1 saksi korban sudah cukup membuktikan bila disertai minimal 1 alat bukti sah lain seperti bukti elektronik atau surat keterangan psikolog/psikiater",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Korban belum dapat melapor kepada aparat penegak hukum sebelum berhasil menghapus sendiri seluruh salinan konten digital dan memperoleh pengakuan tertulis pelaku",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Tangkapan layar percakapan daring dan surat keterangan psikolog klinis tidak diakui sebagai alat bukti sah dalam pembuktian perkara tindak pidana kekerasan seksual",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 14 UU No. 12 Tahun 2022 mengatur pidana Kekerasan Seksual Berbasis Elektronik (KSBE), termasuk mentransmisikan konten bermuatan seksual tanpa persetujuan. Untuk mengatasi minimnya saksi mata, Pasal 24-25 UU TPKS menegaskan keterangan 1 saksi korban sudah cukup membuktikan apabila disertai minimal 1 alat bukti sah lain (termasuk dokumen elektronik dan surat keterangan psikolog/psikiater).",
        sourceNote: "UU No. 12 Tahun 2022 tentang TPKS, Pasal 14, Pasal 24, dan Pasal 25",
      },
      {
        orderNumber: 4,
        content:
          "Seorang warga mengunggah kritik berbasis data dokumentasi di media sosial mengenai buruknya layanan antrean sebuah dinas daerah dan keterlambatan serah terima proyek perusahaan properti. Pimpinan dinas dan direksi korporasi berencana melaporkan warga tersebut dengan Pasal 27A UU No. 1 Tahun 2024 (Perubahan Kedua UU ITE) atas tuduhan pencemaran nama baik elektronik. Analisis yuridis paling akurat dari Penyuluh Hukum adalah...",
        options: [
          {
            label: "A",
            content:
              "Pasal 27A UU No. 1 Tahun 2024 merupakan delik aduan absolut yang hanya dapat diadukan oleh korban orang perseorangan (bukan lembaga pemerintah, korporasi, profesi, atau jabatan) dan dikecualikan bila demi kepentingan umum",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Instansi pemerintah daerah dan perusahaan pengembang dapat langsung memproses kritik layanan publik memakai Pasal 27A sebagai delik biasa tanpa pengaduan individu",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Seluruh unggahan kritik warga terhadap kinerja pelayanan publik di media sosial otomatis diancam pidana maksimal 6 tahun meskipun didasarkan pada bukti dokumentasi objektif",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Ketentuan Pasal 27A UU No. 1 Tahun 2024 hanya menjangkau ucapan lisan dalam rapat terbuka dan tidak mencakup unggahan informasi ataupun dokumen elektronik",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Pengaduan pencemaran nama baik oleh badan hukum perusahaan cukup diajukan oleh kuasa hukum korporasi tanpa pembatasan subjek korban orang perseorangan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "UU No. 1 Tahun 2024 (Perubahan Kedua UU ITE) menyelaraskan Pasal 27A dengan KUHP Baru dan Putusan MK: tindak pidana menyerang kehormatan/nama baik elektronik adalah delik aduan absolut yang korbannya terbatas pada individu (orang perseorangan), bukan lembaga pemerintah, korporasi, profesi, atau jabatan, serta dikecualikan bila dilakukan demi kepentingan umum atau pembelaan diri.",
        sourceNote: "UU No. 1 Tahun 2024 tentang Perubahan Kedua UU ITE, Pasal 27A & Pasal 45 ayat (4)-(7)",
      },
      {
        orderNumber: 5,
        content:
          "Dalam forum literasi hukum digital bersama komunitas orang tua dan pengelola platform daring lokal, Penyuluh Hukum menjelaskan dua pembaruan utama UU No. 1 Tahun 2024 (Perubahan Kedua UU ITE), yaitu kewajiban Penyelenggara Sistem Elektronik (PSE) terkait anak serta batasan pidana berita bohong elektronik. Rumusan materi hukum paling tepat adalah...",
        options: [
          {
            label: "A",
            content:
              "UU No. 1 Tahun 2024 membebaskan PSE dari tanggung jawab tata kelola akses anak dan memidana setiap kekeliruan opini di grup percakapan meskipun tidak menimbulkan kerusuhan",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Kewajiban pelindungan ruang digital anak hanya dibebankan kepada sekolah, sedangkan unsur Pasal 28 ayat (3) cukup terpenuhi bila ada satu komentar marah di media sosial",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "PSE dilarang menerapkan fitur verifikasi usia anak demi privasi pengguna, sementara ketentuan pidana penyebaran berita bohong telah dihapus total dari hukum positif",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Ketentuan Pasal 16A-16B hanya mengikat lembaga penyiaran televisi konvensional dan tidak berlaku bagi aplikasi gim daring maupun platform media sosial berbasis internet",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Pasal 16A-16B mewajibkan PSE melindungi anak lewat verifikasi usia, pembatasan konten berisiko, dan mekanisme pelaporan; sedangkan Pasal 28 ayat (3) membatasi pidana berita bohong pada yang nyata menimbulkan kerusuhan dalam masyarakat",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Pembaruan penting UU No. 1 Tahun 2024 mencakup Pasal 16A-16B yang mewajibkan PSE memberi pelindungan bagi anak (verifikasi usia, mekanisme pelaporan, pemblokiran konten berisiko) serta perumusan ulang Pasal 28 ayat (3) sebagai delik materiil yang mensyaratkan berita bohong benar-benar mengakibatkan kerusuhan dalam masyarakat di ruang fisik.",
        sourceNote: "UU No. 1 Tahun 2024 tentang Perubahan Kedua UU ITE, Pasal 16A-16B & Pasal 28 ayat (3)",
      },
      {
        orderNumber: 6,
        content:
          "Basis data pendaftaran sebuah klinik kesehatan swasta diretas sehingga rekam medis, sidik jari biometrik, dan nomor rekening bank pasien bocor ke forum daring. Manajemen klinik berencana menyembunyikan insiden tersebut selama dua pekan demi reputasi bisnis. Penjelasan kewajiban hukum dan klasifikasi data paling akurat sesuai UU No. 27 Tahun 2022 (UU PDP) adalah...",
        options: [
          {
            label: "A",
            content:
              "Data rekam medis dan nomor rekening pasien tergolong data pribadi umum biasa sehingga klinik cukup memberi klarifikasi lisan apabila ada pasien yang bertanya langsung",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Rekam medis, biometrik, dan data keuangan termasuk Data Pribadi Spesifik; selaku Pengendali Data, klinik wajib memberi notifikasi tertulis maksimal 3 x 24 jam ke Subjek Data dan Lembaga PDP (Pasal 46) atau terancam denda administratif hingga 2% pendapatan tahunan",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Kewajiban pelaporan kegagalan pelindungan data dalam Pasal 46 UU PDP memberi tenggat waktu 30 hari kerja dan hanya berlaku bagi instansi penyelenggara negara",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Klinik terbebas dari seluruh sanksi UU PDP karena kebocoran disebabkan serangan peretas eksternal sehingga tanggung jawab mitigasi beralih penuh kepada pasien",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Klinik cukup memasang unggahan permintaan maaf umum di media sosial tanpa merinci jenis data yang terungkap, waktu kebocoran, dan langkah penanganan kepada Lembaga PDP",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 4 ayat (2) UU No. 27 Tahun 2022 mengklasifikasikan data kesehatan, biometrik, dan data keuangan pribadi sebagai Data Pribadi Bersifat Spesifik. Pasal 46 mewajibkan Pengendali Data menyampaikan pemberitahuan tertulis paling lambat 3 x 24 jam kepada Subjek Data dan Lembaga PDP, dengan sanksi administratif hingga denda maksimal 2% pendapatan tahunan (Pasal 57).",
        sourceNote: "UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi, Pasal 4, Pasal 46, dan Pasal 57",
      },
      {
        orderNumber: 7,
        content:
          "Seorang pekerja rumah tangga (PRT) yang tinggal menetap selama dua tahun di rumah majikannya mengalami pemukulan berulang, KTP miliknya ditahan, dan jatah makannya dibatasi tidak layak. Majikan berdalih perbuatannya bukan KDRT karena korban bukan istri, anak, maupun kerabat sedarah. Penjelasan hukum paling tepat dari Penyuluh Hukum sesuai UU No. 23 Tahun 2004 tentang PKDRT adalah...",
        options: [
          {
            label: "A",
            content:
              "Dalih majikan benar secara hukum karena ruang lingkup UU PKDRT hanya mencakup suami, istri, dan anak kandung yang tercantum dalam satu Kartu Keluarga yang sama",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Persoalan tersebut hanya dapat diproses melalui mediasi hubungan industrial di Dinas Ketenagakerjaan tanpa dapat dikenai ancaman pidana kekerasan dalam rumah tangga",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Korban baru berhak memperoleh perlindungan kepolisian setelah majikan dijatuhi putusan pengadilan pidana yang telah berkekuatan hukum tetap (inkracht)",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Pasal 2 ayat (1) huruf c UU PKDRT memasukkan PRT yang menetap ke dalam lingkup rumah tangga, sehingga kekerasan fisik dan penelantaran tersebut adalah KDRT dan polisi wajib memberi perlindungan sementara dalam 1 x 24 jam sejak laporan diterima",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Penahanan KTP dan pembatasan makan tidak diakui sebagai unsur pelanggaran UU PKDRT selama tidak menyebabkan patah tulang yang dibuktikan visum rumah sakit",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 2 ayat (1) huruf c UU No. 23 Tahun 2004 tentang PKDRT secara tegas memasukkan orang yang bekerja membantu rumah tangga dan menetap dalam rumah tangga tersebut ke dalam lingkup rumah tangga. Selain pidana atas kekerasan fisik dan penelantaran, Pasal 16 mewajibkan kepolisian memberi perlindungan sementara dalam 1 x 24 jam sejak laporan diterima.",
        sourceNote: "UU No. 23 Tahun 2004 tentang Penghapusan KDRT, Pasal 2 ayat (1) & Pasal 16",
      },
      {
        orderNumber: 8,
        content:
          "Dua keluarga bertetangga di Desa R berselisih mengenai batas tanah pekarangan selebar 1,5 meter yang selama beberapa bulan memicu ketegangan sosial. Kedua pihak sepakat mendatangi Posbankum Desa agar sengketa diselesaikan secara damai, cepat, dan menjaga kerukunan. Alur layanan non-litigasi paling tepat sesuai pedoman Posbankum BPHN adalah...",
        options: [
          {
            label: "A",
            content:
              "Kepala Desa langsung menerbitkan sertifikat hak milik baru secara sepihak dan memungut biaya administrasi sebesar 5% dari taksiran harga tanah sengketa",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Paralegal mengambil alih fungsi hakim dengan memutus siapa pemilik sah bidang tanah lalu mengerahkan aparat desa membongkar pagar warga tanpa kesepakatan para pihak",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Paralegal mencatat kronologi dan data batas secara netral, memfasilitasi mediasi imparsial dipimpin Kepala Desa (Juru Damai/NLP), lalu menuangkan mufakat dalam kesepakatan perdamaian tertulis bertanda tangan para pihak dan saksi pada register Posbankum",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Posbankum menolak layanan karena seluruh sengketa batas tanah pekarangan warga wajib langsung digugat melalui proses litigasi hingga tingkat kasasi Mahkamah Agung",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Paralegal menyarankan kesepakatan lisan tanpa dokumen tertulis ataupun pencatatan register layanan agar kedua pihak leluasa mengubah batas tanah sewaktu-waktu",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Sengketa perdata ringan seperti batas pekarangan merupakan ranah ideal penyelesaian non-litigasi di Posbankum Desa. Paralegal dan Kepala Desa (Juru Damai/NLP) berperan imparsial memfasilitasi musyawarah berbasis data batas, menuangkan mufakat dalam kesepakatan perdamaian tertulis, dan mencatatnya di register Posbankum tanpa pungutan biaya ilegal.",
        sourceNote: "Pedoman Pengelolaan Posbankum Desa/Kelurahan & Peacemaker Justice Award BPHN Kemenkum",
      },
      {
        orderNumber: 9,
        content:
          "Kantor Wilayah Kementerian Hukum menugaskan tim Penyuluh Hukum menyusun program penyuluhan tahunan di 10 kecamatan dengan anggaran terbatas. Agar tema dan lokasi tidak bersifat seremonial serta tepat menjawab persoalan riil warga, metode penyusunan Peta Permasalahan Hukum (PPH) paling valid secara metodologis adalah...",
        options: [
          {
            label: "A",
            content:
              "Menggunakan tema dan jadwal yang sama persis dengan modul tahun sebelumnya di seluruh kecamatan tanpa mengumpulkan data statistik perkara terkini",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menentukan seluruh topik penyuluhan hanya berdasarkan isu berita nasional yang sedang viral di media sosial tanpa memeriksa profil masalah hukum daerah setempat",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Memfokuskan kegiatan hanya pada tiga kecamatan terdekat dari kantor wilayah agar serapan anggaran perjalanan dinas selesai lebih cepat pada triwulan pertama",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menyebar kuesioner singkat hanya kepada pegawai kantor kecamatan tanpa melibatkan aparat penegak hukum, tokoh masyarakat, maupun pengurus Posbankum desa",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Melakukan triangulasi data sekunder (pengadilan, kepolisian, Bapas, UPTD PPA, laporan Posbankum/PBH) dengan data primer (FGD tokoh dan survei warga), lalu memeringkat prioritas isu per kecamatan berdasarkan urgensi dan profil sasaran",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Peta Permasalahan Hukum (PPH) BPHN merupakan dasar perencanaan penyuluhan berbasis bukti (evidence-based). Triangulasi antara data statistik perkara lintas instansi (APH, pengadilan, UPTD PPA, PBH/Posbankum) dan hasil FGD/survei lapangan memastikan prioritas isu, segmen sasaran, dan metode penyuluhan sesuai kebutuhan aktual tiap kecamatan.",
        sourceNote: "Pedoman Penyusunan Peta Permasalahan Hukum (PPH) BPHN Kementerian Hukum",
      },
      {
        orderNumber: 10,
        content:
          "Tim Penyuluh Hukum akan memproduksi serial konten edukasi digital tentang pencegahan judi daring dan penipuan phishing bagi warga usia 18-45 tahun termasuk penyandang disabilitas tuli, dengan mengadaptasi contoh kasus nyata dari layanan Posbankum. Strategi produksi dan evaluasi konten digital paling tepat serta patuh regulasi adalah...",
        options: [
          {
            label: "A",
            content:
              "Anonimkan total identitas dan detail pengenal klien sesuai UU PDP, kemas alur pencegahan dalam video pendek/infografis berbahasa lugas bertakarir (subtitle) aksesibel, serta sertakan tautan rujukan resmi Posbankum/JDIHN untuk mengukur konversi layanan",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Mencantumkan nama lengkap, alamat desa, dan tangkapan layar rekening korban agar penonton media sosial lebih yakin bahwa contoh kasus tersebut benar terjadi",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Mengunggah rekaman pembacaan pasal undang-undang berdurasi 45 menit tanpa takarir maupun ilustrasi visual lalu menilai keberhasilan semata dari jumlah tayangan pasif",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menonaktifkan kolom komentar dan menghapus seluruh tautan layanan konsultasi agar tim tidak dibebani pertanyaan hukum lanjutan dari masyarakat pengguna internet",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menghapus studi kasus lokal dan cukup mengunggah tautan berkas PDF naskah undang-undang setebal 120 halaman tanpa ringkasan operasional yang mudah dipahami",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Penyuluhan hukum digital (metode tidak langsung modern) wajib menjaga anonimitas data klien sesuai UU PDP, menjamin aksesibilitas disabilitas melalui takarir/teks visual (UU 8/2016), menyajikan komunikasi lugas berbasis micro-learning, serta menyediakan kanal rujukan nyata ke Posbankum/JDIHN untuk mengukur efektivitas melampaui angka views pasif.",
        sourceNote: "Strategi Penyuluhan Hukum Digital BPHN, UU No. 27 Tahun 2022 (PDP) & UU No. 8 Tahun 2016 (Disabilitas)",
      },
    ],
  },

  {
    formasiSlug: "pranata-laboratorium-pendidikan",
    topicSlug: "skb-pranata-laboratorium-pendidikan",
    pkg: {
      slug: "skb-pranata-lab-pendidikan-paket-2",
      title: "Latihan SKB Pranata Lab Pendidikan (Paket 2: Validasi, QC, Risiko K3 & Instrumen)",
      description:
        "10 soal HOTS studi kasus CPNS 2026: validasi vs verifikasi metode uji (ISO/IEC 17025), perhitungan spike recovery & z-score uji profisiensi (ISO/IEC 17043), bagan kendali mutu internal, manajemen risiko HIRADC, pemeliharaan preventif-korektif instrumen Kategori 2-3, serta evaluasi sistem kerja PLP (PermenPANRB 7/2019).",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-pranata-lab-pendidikan-pendalaman-mutu-risiko",
      title: "Pendalaman SKB Pranata Laboratorium Pendidikan: Validasi Metode, QC, HIRADC & Instrumen",
      summary:
        "Materi pendalaman CPNS 2026 bagi Pranata Laboratorium Pendidikan Ahli Pertama mengenai validasi vs verifikasi metode uji, perhitungan spike recovery dan z-score uji profisiensi, serta interpretasi bagan kendali mutu internal. Mengulas pula hierarki pengendalian risiko HIRADC, pemeliharaan instrumen Kategori 2-3, dan pengembangan kegiatan laboratorium sesuai PermenPANRB No. 7 Tahun 2019.",
      estimatedReadMin: 8,
      orderNumber: 68,
      contentMarkdown: `Materi pendalaman ini disusun bagi peserta SKB **Pranata Laboratorium Pendidikan (PLP) Ahli Pertama** (Kemdiktisaintek) untuk menguasai validasi metode analitik, pengendalian mutu, manajemen risiko K3, pemeliharaan instrumen kompleks, dan evaluasi sistem kerja laboratorium.

## 1. Validasi vs Verifikasi Metode Uji (ISO/IEC 17025:2017 Klausul 7.2.2)
- **Verifikasi Metode:** diterapkan saat laboratorium mengadopsi **metode standar/baku** (SNI, APHA, AOAC, ASTM) secara utuh tanpa modifikasi, guna membuktikan lab mampu mencapai unjuk kerja sesuai spesifikasi (minimal presisi/*repeatability*, akurasi/*%recovery*, dan batas deteksi bila relevan).
- **Validasi Metode:** wajib untuk **metode tidak baku**, metode pengembangan sendiri, atau metode baku yang dimodifikasi/dipakai di luar ruang lingkupnya. Parameternya meliputi selektivitas, linearitas, **LOD** (\`3,3 x sigma / S\`), **LOQ** (\`10 x sigma / S\`), akurasi/bias, presisi, ketangguhan (*robustness*), dan ketidakpastian pengukuran.

Bila hasil uji berada **di atas LOD tetapi di bawah LOQ** (\`LOD < C < LOQ\`), analit terdeteksi hadir namun belum dapat dikuantifikasi akurat, sehingga dilaporkan sebagai **"< LOQ"** (bukan angka pasti dan bukan "tidak terdeteksi").

## 2. Pengendalian Mutu Internal (IQC) & Uji Profisiensi (ISO/IEC 17043)
Klausul 7.7 **SNI ISO/IEC 17025:2017** mewajibkan pemantauan keabsahan hasil lewat IQC dan uji profisiensi eksternal:

| Instrumen QC | Rumus / Kriteria | Fungsi & Tindak Lanjut |
| :--- | :--- | :--- |
| **Blanko Metode** | Dibandingkan LOD / baku mutu | Mendeteksi kontaminasi reagen/alat gelas; sinyal tinggi membatalkan batch |
| **Spike Recovery (%R)** | \`((C_spiked - C_unspiked) / C_added) x 100%\` | Menguji akurasi dan efek matriks (rentang lazim 85%-115% sesuai metode) |
| **Bagan Kendali** | Garis tengah \`x_bar\`, Warning \`+-2SD\`, Action \`+-3SD\` | 1 titik lewat \`+-3SD\` (*out of control*), atau 2 titik beruntun lewat \`+-2SD\` di sisi sama / 7-9 titik satu sisi menandakan kesalahan sistematik (*drift/bias*) |
| **Uji Profisiensi** | \`z = (x - X_pt) / sigma_pt\` | \`|z| <= 2,0\` Memuaskan; \`2,0 < |z| < 3,0\` Meragukan; \`|z| >= 3,0\` **Tidak Memuaskan** (wajib investigasi *root cause* dan tindakan korektif) |

## 3. Manajemen Risiko K3 Laboratorium (HIRADC & Hierarki Pengendalian)
**HIRADC** menilai risiko dari perkalian kemungkinan (*likelihood*) dan keparahan (*severity*), lalu menerapkan **5 Hierarki Pengendalian Risiko (NIOSH / ISO 45001)** dari paling efektif ke paling akhir:
1. **Eliminasi:** menghilangkan sumber bahaya sepenuhnya.
2. **Substitusi:** mengganti bahan berbahaya dengan alternatif lebih aman (misal mengganti benzena karsinogenik dengan etil asetat, atau termometer merkuri dengan termometer digital).
3. **Rekayasa Teknik:** isolasi bahaya lewat lemari asam (*fume hood*) terkalibrasi, *Biosafety Cabinet*, atau *interlock* pengaman.
4. **Pengendalian Administratif:** SOP, izin kerja, pelatihan K3, dan rambu bahaya.
5. **Alat Pelindung Diri (APD):** jas lab, sarung tangan tahan kimia, kacamata keselamatan, dan respirator sebagai **benteng terakhir**.

## 4. Pemeliharaan Preventif vs Korektif Instrumen Kategori 2-3
- **Pemeliharaan Preventif:** perawatan terjadwal sebelum rusak, seperti membilas kolom HPLC C18 pascapakai fase gerak *buffer* garam dengan air ultrapure dulu lalu pelarut organik (mencegah kristalisasi garam penyumbat pompa/kolom), mengecek kebocoran gas/*septum* GC-MS, membersihkan *nebulizer/burner* AAS, serta memantau jam nyala lampu deuterium UV-Vis.
- **Pemeliharaan Korektif:** perbaikan pascakerusakan (misal ganti lampu UV mati). Alat wajib diberi **label "RUSAK / JANGAN DIGUNAKAN"** saat diperbaiki dan **WAJIB** menjalani **verifikasi kinerja/kalibrasi ulang** (Klausul 6.4 ISO/IEC 17025) beserta pencatatan di logbook sebelum kembali dipakai (*return to service*).

## 5. Evaluasi Sistem Kerja & Pengembangan Kegiatan Lab (PermenPANRB 7/2019)
Dalam **PermenPANRB No. 7 Tahun 2019**, PLP jenjang Keahlian (Ahli Pertama, Muda, Madya) bertugas mengevaluasi sistem kerja (SOP/IK, efektivitas praktikum/uji, efisiensi bahan, kinerja alat Kategori 2-3) serta mengembangkan kegiatan laboratorium (optimasi protokol skala mikro tervalidasi, inovasi layanan, dan dokumentasi peningkatan mutu berkelanjutan).`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Laboratorium kimia analitik perguruan tinggi akan membuka layanan uji kadar timbal (Pb) air limbah menggunakan metode standar SNI/APHA pada AAS tanpa modifikasi. Bersamaan dengan itu, dosen dan PLP mengembangkan metode ekstraksi baru berpelarut ramah lingkungan memakai HPLC untuk senyawa antioksidan herbal yang belum memiliki metode baku. Penetapan pembuktian unjuk kerja metode paling tepat sesuai SNI ISO/IEC 17025:2017 Klausul 7.2.2 adalah...",
        options: [
          {
            label: "A",
            content:
              "Kedua metode sama-sama tidak membutuhkan verifikasi maupun validasi sepanjang instrumen AAS dan HPLC telah mengantongi sertifikat kalibrasi tahunan yang masih aktif",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Metode standar SNI/APHA wajib menjalani validasi penuh dari awal, sedangkan metode pengembangan baru cukup diverifikasi melalui satu kali pembacaan blanko pelarut",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Kedua metode cukup disahkan lewat berita acara rapat jurusan tanpa memerlukan pengujian parameter presisi, akurasi, linearitas, ataupun batas deteksi di laboratorium",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Metode pengembangan baru boleh langsung digunakan untuk menerbitkan laporan uji terakreditasi KAN tanpa validasi asalkan memakai pelarut kelas pro-analisis",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Metode standar SNI/APHA yang diadopsi utuh cukup dilakukan verifikasi metode untuk membuktikan kinerja lab sesuai standar, sedangkan metode baru non-baku wajib menjalani validasi metode penuh",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Klausul 7.2.2 SNI ISO/IEC 17025:2017 membedakan verifikasi untuk metode baku yang diadopsi tanpa modifikasi (membuktikan laboratorium mampu menjalankannya sesuai spesifikasi) dan validasi penuh untuk metode non-baku, metode pengembangan sendiri, atau metode baku yang dimodifikasi/digunakan di luar ruang lingkupnya.",
        sourceNote: "SNI ISO/IEC 17025:2017 Klausul 7.2.1 & 7.2.2 (Pemilihan, Verifikasi, dan Validasi Metode)",
      },
      {
        orderNumber: 2,
        content:
          "Dalam pengendalian mutu internal penetapan kadar nitrit pada sampel air sungai memakai spektrofotometer UV-Vis, konsentrasi sampel awal tanpa spike (C_unspiked) terukur 1,20 mg/L. Setelah ditambahkan standar nitrit 2,00 mg/L (C_added), sampel terspike (C_spiked) menghasilkan pembacaan 3,08 mg/L. Persentase perolehan kembali (%recovery) dan kesimpulannya terhadap rentang keberterimaan lazim 85%-115% adalah...",
        options: [
          {
            label: "A",
            content:
              "154,0%; tidak memenuhi kriteria keberterimaan karena menunjukkan gangguan matriks positif yang sangat besar pada sampel air sungai",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "61,0%; gagal memenuhi syarat keberterimaan sehingga seluruh larutan pereaksi warna nitrit wajib segera dibuang dan diganti baru",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "94,0%; memenuhi kriteria keberterimaan akurasi (berada dalam rentang 85%-115%), menandakan efek matriks terkendali dan akurasi metode terjaga",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "88,0%; belum memenuhi persyaratan mutu laboratorium karena nilai perolehan kembali akurasi wajib mencapai tepat 100,0% tanpa toleransi",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "106,0%; tidak valid diinterpretasikan karena konsentrasi awal C_unspiked seharusnya dijumlahkan dengan C_spiked pada rumus perhitungan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Rumus %Recovery = ((C_spiked - C_unspiked) / C_added) x 100% = ((3,08 - 1,20) / 2,00) x 100% = (1,88 / 2,00) x 100% = 94,0%. Nilai 94,0% masuk ke dalam rentang keberterimaan 85%-115%, membuktikan akurasi penetapan nitrit pada matriks sampel terkendali.",
        sourceNote: "Pedoman Validasi Metode & Pengendalian Mutu Internal (IQC) ISO/IEC 17025 / APHA",
      },
      {
        orderNumber: 3,
        content:
          "Pengujian sampel air minum menggunakan ICP-OES menghasilkan pembacaan kadmium (Cd) setara konsentrasi 0,0018 mg/L. Dokumen validasi metode menetapkan Limit of Detection (LOD) sebesar 0,0010 mg/L dan Limit of Quantitation (LOQ) sebesar 0,0030 mg/L. Cara pelaporan hasil analisis paling tepat secara analitik oleh PLP adalah...",
        options: [
          {
            label: "A",
            content:
              "Melaporkan angka eksak 0,0018 mg/L pada sertifikat uji resmi karena angka tersebut terbaca langsung pada perangkat lunak instrumen",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Melaporkan hasil sebagai '< LOQ (< 0,0030 mg/L)' atau 'terdeteksi di bawah batas kuantifikasi' karena analit hadir di atas LOD namun belum dapat dikuantifikasi akurat",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Melaporkan hasil sebagai '0,0000 mg/L (tidak terdeteksi)' agar sampel air minum terlihat bebas penuh dari pencemaran logam kadmium",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Membulatkan paksa pembacaan ke atas menjadi 0,0030 mg/L supaya nilai hasil tepat memenuhi batas kuantifikasi metode yang berlaku",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menurunkan nilai LOQ di dokumen validasi menjadi 0,0015 mg/L secara sepihak tanpa menguji ulang simpangan baku dan kemiringan kurva kalibrasi",
            scoreWeight: 0,
          },
        ],
        explanation:
          "LOD (3,3 x sigma / S) adalah batas deteksi terendah, sedangkan LOQ (10 x sigma / S) adalah batas terendah yang dapat dikuantifikasi secara presisi dan akurat. Karena 0,0018 mg/L berada di antara LOD (0,0010) dan LOQ (0,0030), hasil wajib dilaporkan sebagai '< LOQ (< 0,0030 mg/L)' atau 'terdeteksi di bawah batas kuantifikasi'.",
        sourceNote: "ICH Q2 / Eurachem Guide to Method Validation & SNI ISO/IEC 17025:2017",
      },
      {
        orderNumber: 4,
        content:
          "Pada Bagan Kendali Mutu Internal (Shewhart Control Chart) pengukuran CRM logam tembaga dengan AAS, PLP melihat selama delapan batch beruntun hasil selalu berada di atas garis tengah (x_bar), dan dua titik terakhir berturut-turut melampaui batas peringatan (+2SD) meski belum menembus +3SD. Interpretasi mutu dan langkah tindakan paling tepat adalah...",
        options: [
          {
            label: "A",
            content:
              "Proses pengukuran masih sepenuhnya terkendali dan tidak memerlukan evaluasi selama belum ada satu pun titik yang melewati batas tindakan +3SD",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menghapus dua titik terakhir dari grafik kendali mutu agar sebaran data kembali tampak simetris di sekitar garis tengah rata-rata",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Tetap melanjutkan pengujian seluruh sampel pelanggan sampai akhir bulan lalu memperlebar batas standar deviasi pada lembar kerja bagan kendali",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Terjadi indikasi kesalahan sistematik (bias positif/drift) karena melanggar aturan tren beruntun satu sisi dan 2 titik lewat +2SD; hentikan pelaporan, investigasi penyebab (standar, kontaminasi, burner), lalu verifikasi ulang",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Mengurangi seluruh hasil pembacaan sampel uji secara manual dengan faktor pengurang tetap supaya titik kontrol kembali menyentuh garis tengah",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Dalam aturan kendali Shewhart/Westgard, munculnya 7-9 titik beruntun di satu sisi garis tengah (run/shift) serta 2 titik berturut-turut melampaui +2SD pada sisi sama (aturan 2_2s) menandakan kesalahan sistematik (bias/drift). Laboratorium wajib menghentikan pekerjaan uji, menginvestigasi penyebab (misal penguapan standar atau pergeseran kalibrasi), dan memverifikasi perbaikan.",
        sourceNote: "SNI ISO/IEC 17025:2017 Klausul 7.7 & Pedoman Bagan Kendali Mutu (Shewhart/Westgard)",
      },
      {
        orderNumber: 5,
        content:
          "Laboratorium Terpadu universitas mengikuti Uji Profisiensi nasional parameter COD air limbah sesuai ISO/IEC 17043. Nilai konsensus penyelenggara (X_pt) = 120 mg/L dengan simpangan baku (sigma_pt) = 8 mg/L, sedangkan hasil pengujian laboratorium universitas (x) = 148 mg/L. Nilai z-score dan tindakan wajib PLP sesuai ISO/IEC 17043 & ISO/IEC 17025 adalah...",
        options: [
          {
            label: "A",
            content:
              "z-score = +3,50 (Tidak Memuaskan karena |z| >= 3,0); wajib melakukan investigasi akar penyebab (cek reagen dikromat, suhu digester, fotometer, pipet), tindakan korektif, dan verifikasi efektivitas",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "z-score = +1,75 (Memuaskan karena |z| <= 2,0); kinerja laboratorium dinyatakan baik sehingga tidak memerlukan tindakan korektif selain pengarsipan sertifikat",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "z-score = -3,50 (Meragukan / Warning); cukup dicatat sebagai pengingat internal tanpa perlu memeriksa ulang peralatan, reagen, maupun tahapan metode",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "z-score = +2,33 (Memuaskan); menandakan sensitivitas instrumen laboratorium lebih unggul dibandingkan rata-rata konsensus seluruh peserta uji profisiensi",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "z-score = +0,23 (Tidak Memuaskan); mewajibkan laboratorium menghentikan keikutsertaan uji profisiensi eksternal secara permanen untuk parameter air limbah",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan ISO 13528 dan ISO/IEC 17043, z = (x - X_pt) / sigma_pt = (148 - 120) / 8 = 28 / 8 = +3,50. Karena |z| >= 3,0 masuk kategori Tidak Memuaskan (action signal), laboratorium wajib menjalankan analisis akar penyebab, menerapkan tindakan korektif terdokumentasi, dan memverifikasi efektivitasnya sesuai Klausul 7.10 & 8.7 ISO/IEC 17025.",
        sourceNote: "ISO/IEC 17043, ISO 13528 & SNI ISO/IEC 17025:2017 Klausul 7.7 dan 8.7",
      },
      {
        orderNumber: 6,
        content:
          "Pada satu batch destruksi sampel tanah untuk uji logam kromium (Cr) menggunakan AAS, kurva kalibrasi sangat linear (R2 = 0,9994) dan spike recovery mencapai 98%. Namun, pembacaan blanko metode (akuabides dan asam nitrat yang ikut didestruksi) memberikan sinyal kontaminasi setara 45% dari baku mutu sampel. Keputusan teknis paling tepat dari PLP adalah...",
        options: [
          {
            label: "A",
            content:
              "Tetap menerbitkan laporan hasil uji sampel karena linearitas kurva kalibrasi telah melampaui 0,999 dan persentase spike recovery mendekati 100%",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Mengganti pembacaan blanko metode dengan air murni tanpa penambahan asam destruksi agar sinyal blanko turun ke nol lalu meloloskan batch tersebut",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Menahan pelaporan batch karena terjadi kontaminasi sistemik dari pereaksi, alat gelas, atau preparasi; lacak sumbernya (bandingkan blanko reagen vs blanko instrumen), dekontaminasi alat, lalu ulangi pengujian",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Cukup membagi dua seluruh nilai konsentrasi sampel yang terukur pada batch tersebut agar pengaruh kontaminasi blanko dianggap terkompensasi otomatis",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Langsung menyatakan lampu katoda berongga (HCL) AAS rusak permanen tanpa mengecek kemurnian asam nitrat dan kebersihan labu destruksi terlebih dahulu",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Blanko metode mengontrol kontaminasi menyeluruh dari reagen, peralatan gelas, dan lingkungan preparasi. Meski linearitas dan recovery baik, sinyal blanko metode sebesar 45% baku mutu membatalkan validitas batch; sumber kontaminasi harus diisolasi (cek blanko instrumen, blanko reagen, pencucian asam alat gelas) sebelum pengujian diulang.",
        sourceNote: "SNI ISO/IEC 17025:2017 Klausul 7.7 & Pedoman Kendali Mutu Analisis Logam Berat",
      },
      {
        orderNumber: 7,
        content:
          "Kajian HIRADC pada praktikum kimia organik menunjukkan risiko tinggi paparan uap benzena (karsinogenik) saat ekstraksi pelarut oleh 40 mahasiswa tiap sesi. Kepala laboratorium mengusulkan solusi tunggal mengganti sarung tangan lateks ke nitril dan memasang poster peringatan bahaya. Berdasarkan Hierarki Pengendalian Risiko K3 (ISO 45001 / NIOSH), rekomendasi prioritas paling efektif yang harus diajukan PLP adalah...",
        options: [
          {
            label: "A",
            content:
              "Menyetujui usulan tersebut sebagai solusi final karena poster peringatan dan penggantian sarung tangan menempati posisi teratas hierarki pengendalian risiko",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menambahkan masker kain biasa bagi seluruh mahasiswa praktikan tanpa mengubah jenis pelarut karsinogenik maupun sistem ventilasi ruang kerja",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Memindahkan aktivitas ekstraksi benzena ke koridor terbuka gedung perkuliahan agar uap pelarut mudah terbawa angin keluar laboratorium",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Memangkas waktu penjelasan prosedur keselamatan di awal praktikum agar durasi kerja ekstraksi benzena mahasiswa dapat dipercepat di ruang terbuka",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Mengutamakan Substitusi (mengganti benzena dengan pelarut jauh lebih aman seperti etil asetat) atau Eliminasi, diikuti Rekayasa Teknik memakai lemari asam terkalibrasi, baru pengendalian administratif dan APD",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Hierarki Pengendalian Risiko K3 (ISO 45001 / NIOSH) berurutan dari paling efektif ke terakhir: Eliminasi, Substitusi, Rekayasa Teknik (lemari asam), Pengendalian Administratif (poster/SOP), dan APD sebagai benteng terakhir. Mengganti benzena (Substitusi) dan memakai lemari asam (Rekayasa Teknik) jauh lebih efektif melindungi daripada hanya poster dan sarung tangan.",
        sourceNote: "ISO 45001:2018, PP No. 50 Tahun 2012 tentang SMK3 & Hierarki Pengendalian Risiko NIOSH",
      },
      {
        orderNumber: 8,
        content:
          "Mahasiswa pascasarjana selesai menganalisis sampel memakai HPLC Kategori 3 kolom C18 dengan fase gerak dapar fosfat (buffer garam) dan asetonitril. Karena terburu-buru di Jumat sore, ia langsung mematikan pompa tanpa pembilasan sehingga larutan buffer diam di sistem selama akhir pekan. Dampak teknis dan protokol pemeliharaan preventif wajib menurut SOP PLP adalah...",
        options: [
          {
            label: "A",
            content:
              "Larutan buffer fosfat berfungsi mengawetkan fase diam kolom C18 selama libur sehingga pompa HPLC tidak perlu dibilas setelah analisis selesai",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Garam buffer dapat mengkristal di seal pompa, injektor, dan kolom hingga menyumbat aliran; wajib bilas bertahap dengan air ultrapure bebas buffer dulu lalu bilas dan simpan kolom dalam pelarut organik sesuai spesifikasi",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Langsung mengalirkan 100% asetonitril murni secara mendadak ke kolom yang masih penuh buffer fosfat tanpa tahapan pembilasan air antara",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menyimpan kolom C18 dalam kondisi kering total tanpa cairan dengan meniupkan gas nitrogen bertekanan tinggi ke dalam kolom setiap akhir pekan",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Membiarkan pompa HPLC beroperasi terus-menerus pada laju alir maksimum sepanjang akhir pekan meski botol pelarut fase gerak dibiarkan kosong",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pemeliharaan preventif HPLC pascapemakaian buffer garam mewajibkan pembilasan bertahap dengan air ultrapure/campuran air-organik rendah terlebih dahulu (bukan langsung 100% organik yang memicu presipitasi garam seketika), lalu dilanjutkan pembilasan dan penyimpanan kolom dalam pelarut organik (metanol/asetonitril) sesuai manual kolom C18.",
        sourceNote: "Pedoman Pemeliharaan Preventif Instrumen Kategori 3 (HPLC) & PermenPANRB No. 7 Tahun 2019",
      },
      {
        orderNumber: 9,
        content:
          "Lampu deuterium spektrofotometer UV-Vis Kategori 2 padam total saat penelitian sehingga PLP memasang label isolasi dan mendatangkan teknisi vendor untuk penggantian lampu (pemeliharaan korektif). Sebelum mencabut label 'SEDANG PERBAIKAN' dan mengizinkan pemakaian kembali untuk pengujian terakreditasi, langkah wajib PLP sesuai SNI ISO/IEC 17025:2017 Klausul 6.4 adalah...",
        options: [
          {
            label: "A",
            content:
              "Melakukan verifikasi kinerja/kalibrasi ulang parameter kritis (akurasi panjang gelombang, akurasi fotometrik, stray light) dengan standar tertelusur serta mencatat perbaikan dan hasil verifikasi pada logbook alat sebelum return to service",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Langsung membuka jadwal pemakaian alat begitu lampu deuterium baru menyala stabil di layar indikator tanpa perlu pengujian verifikasi optik tambahan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Menunggu jadwal kalibrasi eksternal sebelas bulan mendatang sambil membiarkan peneliti langsung menggunakan alat tanpa rekaman perbaikan pada kartu riwayat",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menghapus catatan kerusakan lampu dari buku logbook alat supaya riwayat perbaikan korektif tidak menjadi bahan pertanyaan auditor akreditasi eksternal",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Mengukur satu sampel air keran tanpa kuvet blanko pembanding lalu langsung menyimpulkan akurasi panjang gelombang instrumen sudah kembali normal",
            scoreWeight: 0,
          },
        ],
        explanation:
          "SNI ISO/IEC 17025:2017 Klausul 6.4.7 dan 6.4.9 mensyaratkan peralatan yang mengalami perbaikan komponen kritis (seperti penggantian lampu deuterium UV-Vis) harus diisolasi dengan label status dan wajib diverifikasi kinerja/kalibrasinya sebelum dikembalikan ke layanan (return to service), disertai dokumentasi lengkap pada kartu riwayat alat.",
        sourceNote: "SNI ISO/IEC 17025:2017 Klausul 6.4 (Peralatan) & Pedoman Pemeliharaan Korektif PLP",
      },
      {
        orderNumber: 10,
        content:
          "Evaluasi akhir semester pada Laboratorium Tipe III jurusan Bioteknologi menemukan tingkat kegagalan amplifikasi praktikum PCR mencapai 30%, antrean mesin thermal cycler padat, serta konsumsi tip mikropipet dan reagen mahal melonjak. Tindak lanjut evaluasi sistem kerja dan pengembangan kegiatan laboratorium paling tepat sesuai PermenPANRB No. 7 Tahun 2019 adalah...",
        options: [
          {
            label: "A",
            content:
              "Menghapus seluruh praktikum PCR dari kurikulum semester depan dan menggantinya penuh dengan tayangan video daring agar biaya operasional menjadi nol",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menyalahkan ketidaktelitian mahasiswa sepenuhnya tanpa memeriksa kalibrasi mikropipet, protokol preparasi master mix, maupun penjadwalan penggunaan mesin",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Mewajibkan mahasiswa memakai ulang tip mikropipet bekas antar-sampel DNA tanpa sterilisasi demi menekan anggaran pembelian bahan habis pakai laboratorium",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Mengevaluasi akar masalah pada akurasi mikropipet, SOP/IK master mix, dan jadwal rombel; mengoptimalkan protokol skala mikroliter tervalidasi serta modul pra-praktikum pipetting, lalu mendokumentasikan inovasi sistem kerja tersebut",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Mengajukan pembelian sepuluh mesin thermal cycler baru secara mendadak tanpa mengevaluasi penyebab kegagalan amplifikasi 30% dan kapasitas daya listrik ruangan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Sesuai PermenPANRB No. 7 Tahun 2019, PLP Ahli Pertama berperan mengevaluasi sistem kerja dan mengembangkan kegiatan laboratorium berbasis bukti. Mengaudit kalibrasi mikropipet dan SOP, mengoptimalkan protokol skala mikro tervalidasi (menghemat reagen dan limbah tanpa kontaminasi silang), menata jadwal, serta melatih pipetting adalah inovasi sistem kerja yang tepat.",
        sourceNote: "PermenPANRB No. 7 Tahun 2019 tentang JF Pranata Laboratorium Pendidikan (Evaluasi & Pengembangan Lab)",
      },
    ],
  },
];
