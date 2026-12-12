// SKB CPNS 2026 Paket 2 - Wave 2B (5 Formasi, 50 Soal HOTS Studi Kasus, 5 Modul Pendalaman)
// Formasi: Polisi Kehutanan, Statistisi, Dosen Pendidikan Tinggi, Penata Layanan Administrasi, Pemasyarakatan

export const SKB_WAVE2_B = [
  {
    formasiSlug: "polisi-kehutanan",
    topicSlug: "skb-polisi-kehutanan",
    pkg: {
      slug: "skb-polisi-kehutanan-paket-2",
      title: "Latihan SKB Polisi Kehutanan (Paket 2: P3H, KSDAE, SMART Patrol & Karhutla)",
      description:
        "10 soal HOTS studi kasus kehutanan: penegakan hukum UU 18/2013 P3H dan UU Cipta Kerja, pembaruan KSDAE UU 32/2024, evaluasi patroli SMART, taktik karhutla gambut Manggala Agni, serta penanganan barang bukti dan PPNS.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-polisi-kehutanan-pendalaman-p3h-karhutla",
      title: "Pendalaman SKB Polisi Kehutanan: P3H, KSDAE UU 32/2024, Patroli SMART & Pengendalian Karhutla",
      summary:
        "Materi pendalaman kompetensi teknis Polisi Kehutanan mencakup penegakan hukum UU 18/2013 P3H, pembaruan konservasi UU 32/2024, analisis patroli SMART, dan taktik karhutla Manggala Agni. Dilengkapi tabel perbandingan instrumen hukum, matriks pengendalian kebakaran gambut, serta prosedur penanganan barang bukti bersama PPNS Kehutanan.",
      estimatedReadMin: 8,
      orderNumber: 55,
      contentMarkdown: `Pelaksanaan tugas Polisi Kehutanan (Polhut) pada CPNS 2026 menuntut penguasaan hukum kehutanan mutakhir, patroli spasial, pengendalian karhutla, serta penanganan barang bukti yang sah secara formil maupun materiil.

## 1. Pemberantasan Perusakan Hutan (UU No. 18 Tahun 2013 jo. UU Cipta Kerja)
UU No. 18 Tahun 2013 (P3H) menyasar pembalakan liar (*illegal logging*) dan penggunaan kawasan hutan secara tidak sah yang bersifat **terorganisasi** (kelompok terstruktur minimal dua orang untuk keuntungan materiil). Poin kritis ujian SKB:
- **Sanksi Administratif vs Pidana (Pasal 110A & 110B):** UU Cipta Kerja menerapkan denda administratif hanya bagi keterlanjuran usaha yang terbangun di kawasan hutan **sebelum** UU Cipta Kerja berlaku. Pembukaan ilegal baru tetap diproses pidana penuh.
- **Masyarakat Sekitar Hutan:** Pemanfaatan kayu nonkomersial untuk kebutuhan sendiri dibedakan dari kejahatan terorganisasi, selama tidak diperjualbelikan atau dibiayai pemodal.
- **Legalitas Hasil Hutan:** Peredaran kayu hutan negara wajib dilengkapi **SKSHHK** dalam **SIPUHH** serta mengacu pada **SVLK**.

## 2. Pembaruan Konservasi UU No. 5/1990 jo. UU No. 32 Tahun 2024 (KSDAE)
Pembaruan strategis UU No. 32 Tahun 2024 meliputi:
- **Areal Preservasi:** Pengakuan wilayah di luar Kawasan Suaka Alam (KSA) dan Kawasan Pelestarian Alam (KPA) yang dijaga fungsi ekologisnya sebagai koridor hidupan liar.
- **Perdagangan Daring TSL Dilindungi:** Larangan tegas dan pemberatan pidana bagi perburuan, pengangkutan, serta perniagaan tumbuhan dan satwa liar (TSL) dilindungi lewat media elektronik/daring.
- **Penguatan PPNS KSDAE:** Perluasan kewenangan penyidik konservasi dalam penangkapan, penahanan, dan penyitaan berkoordinasi dengan Polri.

## 3. Patroli SMART dan Strategi Pengamanan Kawasan Hutan
Pengamanan kawasan memadukan pendekatan **preemtif** (penyuluhan, kemitraan konservasi, Masyarakat Mitra Polhut/MMP), **preventif** (patroli rutin, penjagaan pos, pemeriksaan peredaran), dan **represif** (penegakan hukum dan tangkap tangan). Pada patroli berbasis **SMART (*Spatial Monitoring and Reporting Tool*)**:
- Petugas merekam lintasan GPS dan temuan ancaman berkoordinat lewat SMART Mobile.
- Evaluasi tren ancaman wajib memakai indeks **CPUE (*Catch Per Unit Effort*)**, yakni jumlah temuan ancaman dibagi satuan upaya patroli (per km atau hari patroli) agar realokasi rute patroli objektif.

## 4. Pengendalian Karhutla dan Taktik Gambut (PermenLHK P.32/2016)
Pengendalian karhutla oleh **Manggala Agni**, Brigade KPH, dan Masyarakat Peduli Api (MPA) mengacu pada **SPBK/FDRS** berskala warna Biru (Rendah), Hijau (Sedang), Kuning (Tinggi), dan Merah (Ekstrem).

| Karakteristik Kebakaran | Fokus Taktik Pemadaman | Instrumen Utama |
| :--- | :--- | :--- |
| **Api Permukaan (*Surface Fire*)** | Pemadaman langsung (*direct attack*) | Pompa jinjing, gepyok, sekat bakar mekanis |
| **Api Tajuk (*Crown Fire*)** | Pemadaman tidak langsung (*indirect attack*) | Sekat bakar lebar, *water bombing*, *backburning* terkendali |
| **Api Bawah / Gambut (*Ground Fire*)** | Memutus bara bawah permukaan (*smoldering*) | Sekat kanal (*rewetting*), parit bakar basah, *peat injection*, *mop-up* tuntas |

Pemegang izin berusaha wajib menyediakan regu serta sarpras dalkarhutla dan memikul tanggung jawab mutlak (*strict liability*) atas kebakaran di konsesinya. Verifikasi lapangan (*ground check*) terhadap *hotspot* MODIS/VIIRS wajib mendahului operasi besar.

## 5. Penanganan Barang Bukti dan Koordinasi PPNS Kehutanan
Dalam kondisi tertangkap tangan, Polhut non-PPNS melaksanakan TPTKP, mengamankan tersangka dan barang bukti, membuat Laporan Kejadian (LK) serta BAST, lalu **wajib segera menyerahkannya kepada PPNS Kehutanan atau Penyidik Polri**. Keutuhan *chain of custody* dijaga lewat foto berkoordinat, penyegelan, pengukuran kubikasi kayu oleh GANISPH, serta evakuasi medis satwa hidup ke Pusat Penyelamatan Satwa (PPS). Setelah Sprindik terbit, **SPDP wajib disampaikan kepada Penuntut Umum melalui Penyidik Polri maksimal 7 hari** sesuai Putusan MK No. 130/PUU-XIII/2015.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Tim patroli Polhut menangkap enam orang pelaku penebangan kayu meranti menggunakan tiga gergaji mesin dan dua truk angkut tanpa SKSHHK di kawasan Hutan Lindung. Di hadapan petugas, pelaku mengaku sebagai warga desa sekitar yang hanya mencari kayu untuk kebutuhan rumah tangga, namun bukti percakapan ponsel menunjukkan adanya pemodal luar daerah dan pembagian peran antara penebang, pengangkut, serta penadah. Berdasarkan UU No. 18 Tahun 2013 tentang P3H, kualifikasi hukum paling tepat atas perbuatan tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Pelanggaran administratif ringan karena pelaku berdomisili di sekitar kawasan hutan sehingga wajib dibina lewat penyuluhan",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Tindak pidana perusakan hutan secara terorganisasi untuk tujuan komersial yang tidak termasuk pengecualian pemanfaatan nonkomersial masyarakat sekitar hutan",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Sengketa perdata kehutanan yang cukup diselesaikan melalui pencabutan surat kendaraan dan penyitaan gergaji mesin di tingkat resor",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Pemanfaatan hasil hutan kayu secara swadaya yang dapat diputihkan dengan penerbitan Nota Angkutan susulan oleh kepala desa",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Tindak pidana ringan di bawah kewenangan Polhut untuk menjatuhkan sanksi denda di tempat tanpa perlu penyerahan ke penyidik",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 1 angka 6 dan Pasal 12 UU No. 18 Tahun 2013 menegaskan bahwa perusakan hutan terorganisasi mencakup kelompok terstruktur minimal dua orang dengan pembagian peran untuk memperoleh keuntungan materiil. Pengecualian bagi masyarakat sekitar hutan hanya berlaku untuk kebutuhan sendiri secara nonkomersial, bukan operasi berpemodal dengan truk angkut tanpa SKSHHK.",
        sourceNote: "UU No. 18 Tahun 2013 tentang Pencegahan dan Pemberantasan Perusakan Hutan (P3H)",
      },
      {
        orderNumber: 2,
        content:
          "Pada awal 2025, tim Gakkum dan Polhut menemukan sebuah korporasi perkebunan membuka lahan baru seluas 350 hektare di dalam kawasan Hutan Lindung menggunakan alat berat tanpa persetujuan penggunaan kawasan hutan. Kuasa hukum perusahaan meminta penyelesaian melalui denda administratif dengan mendalilkan Pasal 110B UU P3H sebagaimana diubah UU Cipta Kerja. Sikap dan dasar hukum yang paling tepat untuk menanggapi dalil tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Menerima permohonan denda administratif karena seluruh pelanggaran kawasan hutan pasca UU Cipta Kerja wajib diselesaikan secara nonpidana",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menghentikan penanganan hukum dan mengalihkan status Hutan Lindung menjadi Areal Penggunaan Lain melalui persetujuan bupati",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Memproses secara administratif terlebih dahulu selama 3 tahun sebelum menimbang kemungkinan penyidikan pidana",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menolak dalil tersebut dan memprosesnya melalui penegakan hukum pidana P3H karena mekanisme sanksi administratif Pasal 110B hanya berlaku bagi keterlanjuran usaha yang telah terbangun sebelum UU Cipta Kerja berlaku",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Menyerahkan sengketa kepada pengadilan niaga karena pelakunya berbentuk korporasi yang memiliki izin usaha daerah",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 110A dan Pasal 110B UU No. 18 Tahun 2013 sebagaimana diubah dalam UU No. 6 Tahun 2023 tentang Cipta Kerja hanya mengatur penyelesaian keterlanjuran kegiatan usaha yang telah terbangun sebelum undang-undang tersebut mulai berlaku. Pembukaan kawasan hutan secara ilegal yang baru dilakukan pada tahun 2025 tidak dapat berlindung di balik mekanisme denda administratif dan tetap dikenai sanksi pidana P3H.",
        sourceNote: "UU No. 18 Tahun 2013 jo. UU No. 6 Tahun 2023 tentang Cipta Kerja (Pasal 110A-110B)",
      },
      {
        orderNumber: 3,
        content:
          "Hasil pemantauan satwa menunjukkan kelompok gajah sumatra secara rutin melintasi koridor hutan sekunder yang berada di luar batas Taman Nasional dan Cagar Alam, tepatnya pada hamparan Areal Penggunaan Lain serta areal penyangga perkebunan di sekitarnya. Untuk melindungi jalur jelajah satwa tersebut tanpa harus mengubah seluruh status lahan menjadi Taman Nasional baru, instrumen konservasi terbaru yang diakomodasi dalam UU No. 32 Tahun 2024 adalah...",
        options: [
          {
            label: "A",
            content:
              "Penetapan dan pengelolaan Areal Preservasi di luar Kawasan Suaka Alam dan Kawasan Pelestarian Alam untuk menjaga konektivitas ekosistem dan koridor hidupan liar",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Penghapusan fungsi lindung di sekitar kawasan lalu memindahkan seluruh populasi gajah ke lembaga konservasi kebun binatang",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Penetapan status Cagar Alam sementara yang membolehkan wisata massal komersial guna mendanai pagar pembatas",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Konversi lahan koridor menjadi Hutan Produksi Dapat Dikonversi agar perusahaan perkebunan dapat membangun jalan angkut",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Penerbitan izin pemanfaatan kayu skala besar guna membuka ruang pandang bagi petugas patroli satwa",
            scoreWeight: 0,
          },
        ],
        explanation:
          "UU No. 32 Tahun 2024 tentang Perubahan atas UU No. 5 Tahun 1990 tentang KSDAE secara eksplisit mengatur Areal Preservasi, yakni wilayah di luar KSA dan KPA yang dipertahankan kondisi ekologisnya untuk menunjang fungsi penyangga kehidupan serta koridor satwa liar. Mekanisme ini memungkinkan konservasi kolaboratif dengan pemegang hak dan masyarakat tanpa menihilkan perlindungan satwa.",
        sourceNote: "UU No. 5 Tahun 1990 jo. UU No. 32 Tahun 2024 tentang KSDAE",
      },
      {
        orderNumber: 4,
        content:
          "Dalam operasi pemantauan media sosial, unit Polhut dan Gakkum mendeteksi sebuah akun grup tertutup yang rutin menawarkan opsetan kulit harimau sumatra dan paruh rangkong gading melalui transaksi daring antarprovinsi. Langkah penanganan dan dasar hukum paling tepat sesuai pembaruan regulasi konservasi adalah...",
        options: [
          {
            label: "A",
            content:
              "Menyatakan bukan tindak pidana kehutanan karena barang yang diperdagangkan berupa bagian satwa mati, bukan satwa hidup",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Cukup meminta pengelola grup menghapus unggahan tanpa perlu penyelidikan karena transaksi dilakukan secara daring",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Membiarkan transaksi selesai tanpa pencatatan barang bukti karena kewenangan Polhut hanya berada di dalam batas hutan fisik",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menerapkan sanksi teguran tertulis karena perdagangan daring satwa dilindungi belum diatur secara tegas dalam undang-undang konservasi",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Melakukan pendalaman bukti digital bersama PPNS KSDAE dan Polri untuk penindakan pidana berat karena UU No. 32 Tahun 2024 secara tegas melarang serta memperberat sanksi perniagaan bagian TSL dilindungi termasuk melalui media elektronik",
            scoreWeight: 5,
          },
        ],
        explanation:
          "UU No. 32 Tahun 2024 mempertegas larangan memperniagakan satwa liar dilindungi baik hidup, mati, maupun bagian-bagian tubuhnya, termasuk melalui sistem atau media elektronik, dengan ancaman pidana penjara dan denda yang lebih berat. Koordinasi bukti digital antara Polhut, PPNS KSDAE, dan Polri diperlukan agar pengungkapan jaringan berjalan sah.",
        sourceNote: "UU No. 5 Tahun 1990 jo. UU No. 32 Tahun 2024 tentang KSDAE (Pasal 21 & Pasal 40A-40B)",
      },
      {
        orderNumber: 5,
        content:
          "Laporan evaluasi patroli berbasis SMART (*Spatial Monitoring and Reporting Tool*) di sebuah Balai Taman Nasional menunjukkan jumlah temuan jerat satwa pada semester II naik 40% dibanding semester I (dari 50 menjadi 70 jerat). Namun, data upaya patroli memperlihatkan total jarak tempuh patroli juga meningkat tiga kali lipat (dari 200 km menjadi 600 km). Ketika pimpinan hendak menyimpulkan bahwa intensitas perburuan melonjak drastis, analisis berbasis data yang paling akurat dari seorang Polhut Ahli Pertama adalah...",
        options: [
          {
            label: "A",
            content:
              "Membenarkan kesimpulan pimpinan karena jumlah absolut temuan jerat adalah satu-satunya indikator sah dalam sistem SMART",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menghapus data semester II agar tren laporan tahunan terlihat menurun dan memenuhi target kinerja instansi",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Menghitung indeks CPUE (Catch Per Unit Effort) yang justru menunjukkan penurunan laju temuan dari 0,25 jerat/km menjadi sekitar 0,12 jerat/km, lalu memetakan sebaran spasial titik rawan untuk mempertajam rute patroli",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Mengurangi jarak tempuh patroli kembali ke 200 km agar jumlah temuan jerat pada semester berikutnya ikut menurun",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Mengganti seluruh patroli lapangan dengan pemantauan citra satelit resolusi rendah karena jerat dapat terlihat dari udara",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Dalam kerangka SMART Patrol, angka temuan mentah sangat dipengaruhi oleh intensitas upaya patroli sehingga harus dinormalisasi menggunakan CPUE (temuan per satuan jarak atau hari patroli). Penurunan dari 0,25 jerat/km (50/200) menjadi 0,117 jerat/km (70/600) mengindikasikan efektivitas pencegahan mulai membaik, sambil tetap menganalisis klaster spasial ancaman.",
        sourceNote: "Pedoman Pengelolaan Patroli Pengamanan Kawasan Hutan Berbasis SMART (Ditjen KSDAE)",
      },
      {
        orderNumber: 6,
        content:
          "Di zona penyangga sebuah Taman Nasional, kasus perambahan skala kecil oleh warga desa sekitar terus berulang meskipun operasi penertiban sudah dilakukan tiga kali dalam setahun. Investigasi lapangan mengungkap bahwa warga terjebak ketergantungan ekonomi pada seorang tengkulak yang membiayai pembukaan kebun. Strategi pengamanan kawasan hutan yang paling komprehensif dan berkelanjutan adalah...",
        options: [
          {
            label: "A",
            content:
              "Memadukan upaya preemtif dan preventif berupa kemitraan konservasi serta pelibatan Masyarakat Mitra Polhut (MMP) bagi warga lokal, sambil menjalankan penegakan hukum represif terhadap pemodal atau tengkulak utama",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Memfokuskan seluruh personel hanya pada penangkapan massal warga perambah tanpa menyentuh pemodal agar menimbulkan efek jera instan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Menghentikan seluruh patroli pengamanan agar konflik sosial dengan masyarakat desa tidak meluas ke media massa",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Membiarkan tengkulak beroperasi selama bersedia membayar sumbangan sukarela untuk pemeliharaan pos jaga resor",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Mengusulkan penghapusan zona penyangga dan melepaskan seluruh kawasan yang sudah dirambah menjadi milik tengkulak",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Penyelenggaraan perlindungan hutan menurut PP No. 45 Tahun 2004 jo. PP No. 23 Tahun 2021 mensyaratkan sinergi pencegahan preemtif, preventif, dan penindakan represif yang tepat sasaran. Pemberdayaan masyarakat melalui kemitraan konservasi dan MMP memutus ketergantungan ekonomi, sementara penegakan hukum tegas terhadap aktor intelektual/pemodal menghentikan pengulangan kejahatan.",
        sourceNote: "PP No. 45 Tahun 2004 jo. PP No. 23 Tahun 2021 tentang Penyelenggaraan Kehutanan",
      },
      {
        orderNumber: 7,
        content:
          "Regu Manggala Agni menangani kebakaran lahan gambut dalam (*deep peat*) pada musim kemarau panjang. Meskipun nyala api permukaan berhasil dipadamkan dengan penyemprotan selang bertekanan, asap putih pekat masih terus keluar dari rekahan tanah dan api kembali menyala setiap kali angin bertiup kencang. Taktik pemadaman lanjutan yang paling tepat sesuai standar pengendalian karhutla gambut adalah...",
        options: [
          {
            label: "A",
            content:
              "Menarik seluruh personel dari lokasi karena padamnya nyala api permukaan menandakan operasi telah selesai",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Melakukan pembakaran balik (*backburning*) secara luas di seluruh hamparan gambut kering agar bahan bakar cepat habis",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Membangun sekat bakar basah dan pembasahan lahan melalui penyekatan kanal (*rewetting*), diikuti penyuntikan air bertekanan ke lapisan bawah gambut (*peat injection*) hingga tahap *mop-up* tuntas",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Hanya menebarkan ranting hijau di atas rekahan gambut untuk menahan asap tanpa perlu membasahi lapisan bawah tanah",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Memfokuskan penyemprotan kabut halus ke udara sekitar 3 meter di atas permukaan tanah untuk mendinginkan suhu ambien",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Kebakaran lahan gambut didominasi oleh kebakaran bawah (*ground fire*) berupa bara membara (*smoldering*) yang merambat di bawah permukaan tanah. Sesuai PermenLHK No. P.32/2016 dan SOP Manggala Agni, pemadaman tuntas memerlukan pembasahan tinggi muka air tanah, pembuatan parit/sekat bakar basah, penyuntikan air ke kedalaman gambut, dan *mop-up* menyeluruh sampai suhu serta asap benar-benar hilang.",
        sourceNote: "PermenLHK No. P.32/MenLHK/Setjen/Kum.1/3/2016 tentang Pengendalian Karhutla",
      },
      {
        orderNumber: 8,
        content:
          "Sistem Peringkat Bahaya Kebakaran (SPBK) menunjukkan wilayah kerja Daops Manggala Agni berada pada status Merah (Ekstrem), bersamaan dengan munculnya 4 titik panas (*hotspot*) satelit VIIRS berkepercayaan tinggi (>=80%) di dalam areal konsesi Perizinan Berusaha Pemanfaatan Hutan (PBPH). Langkah operasional dan pengawasan paling tepat yang harus segera dilakukan adalah...",
        options: [
          {
            label: "A",
            content:
              "Menunggu laporan tertulis tahunan dari perusahaan pemegang izin sebelum menurunkan tim lapangan",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Langsung mengajukan permintaan *water bombing* skala besar tanpa memastikan kebenaran titik api melalui verifikasi darat",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Membebaskan perusahaan dari tanggung jawab pemadaman karena seluruh upaya pemadaman sepenuhnya menjadi kewajiban negara",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Mengabaikan *hotspot* tersebut hingga tingkat kepercayaan satelit mencapai 100% selama tiga hari berturut-turut",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Segera melakukan *ground check* (verifikasi lapangan) bersama patroli terpadu dan MPA, menginstruksikan brigade dalkarhutla pemegang konsesi melakukan pemadaman dini, serta mendokumentasikan bukti kepatuhan sarana prasarana konsesi",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Berdasarkan PermenLHK P.32/2016, kemunculan *hotspot* berkepercayaan tinggi pada status SPBK Merah wajib segera ditindaklanjuti dengan *ground check* dan pemadaman dini sebelum api meluas. Selain itu, pemegang izin usaha kehutanan berkewajiban menyediakan brigade dan sarana dalkarhutla serta memikul tanggung jawab mutlak (*strict liability*) atas kebakaran di areal konsesinya.",
        sourceNote: "PermenLHK No. P.32/MenLHK/Setjen/Kum.1/3/2016 & Pasal 88 UU No. 32 Tahun 2009",
      },
      {
        orderNumber: 9,
        content:
          "Dalam operasi tangkap tangan di jalan keluar kawasan konservasi, regu Polhut non-PPNS mencegat sebuah mobil boks berisi 12 ekor satwa liar dilindungi dalam kondisi hidup (tenggiling dan kakatua jambul kuning) yang terikat di karung sempit dan mengalami dehidrasi berat. Prosedur penanganan barang bukti yang paling tepat untuk menjaga keselamatan satwa sekaligus keabsahan pembuktian di pengadilan adalah...",
        options: [
          {
            label: "A",
            content:
              "Langsung melepaskan seluruh satwa di pinggir jalan lokasi penangkapan tanpa pendokumentasian agar satwa segera bebas",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Melakukan pendokumentasian geotag dan inventarisasi jenis-jumlah satwa, menyusun Laporan Kejadian serta BAST, segera menyerahkan tersangka dan barang bukti kepada PPNS/Polri, lalu menitipkan satwa ke Pusat Penyelamatan Satwa (PPS) untuk perawatan medis dengan berita acara resmi",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Menyimpan seluruh satwa di dalam gudang barang bukti pos Polhut selama 30 hari hingga berkas perkara masuk tahap persidangan",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menyerahkan satwa kepada pengemudi sebagai titipan sementara dengan syarat pengemudi berjanji hadir saat dipanggil penyidik",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menjual satwa secara langsung kepada penangkar swasta untuk membiayai operasional patroli regu penangkap",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Penanganan barang bukti hidup harus menjaga keseimbangan antara rantai pengawasan barang bukti (*chain of custody*) dan kesejahteraan satwa (*animal welfare*). Polhut non-PPNS wajib mencatat detail spesies, mendokumentasikan secara berkoordinat, menyerahkan tersangka dan barang bukti segera ke PPNS/Polri, serta mengevakuasi satwa ke PPS disertai Berita Acara Penitipan agar sah di persidangan.",
        sourceNote: "PP No. 45 Tahun 2004, KUHAP, & Pedoman Penanganan Barang Bukti TSL (Ditjen KSDAE/Gakkum)",
      },
      {
        orderNumber: 10,
        content:
          "Setelah menerima pelimpahan kasus tertangkap tangan pengangkutan 80 batang kayu olahan ilegal tanpa SKSHHK dari Polhut, PPNS Kehutanan telah menerbitkan Surat Perintah Penyidikan (Sprindik) dan menyita muatan kayu. Agar berkas penyidikan tidak cacat formil maupun materiil saat diajukan praperadilan atau penuntutan, dua tindakan wajib yang harus dipenuhi penyidik adalah...",
        options: [
          {
            label: "A",
            content:
              "Menyampaikan SPDP langsung ke Pengadilan Negeri dalam waktu 30 hari dan menaksir volume kayu secara perkiraan visual",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menahan penyampaian SPDP sampai seluruh pemeriksaan saksi selesai dan melelang kayu tanpa izin ketua pengadilan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Meminta kepala desa menerbitkan surat taksiran harga kayu dan menunda koordinasi dengan Penyidik Polri hingga tahap P-21",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menyampaikan SPDP kepada Penuntut Umum melalui Penyidik Polri paling lambat 7 hari sejak terbitnya Sprindik serta melibatkan Tenaga Teknis (GANISPH)/ahli penguji resmi untuk mengukur jenis dan volume kubikasi kayu sebagai dasar penghitungan kerugian negara",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Mengembalikan kayu kepada pemilik truk dengan jaminan uang tunai lalu cukup melampirkan foto truk dalam berkas perkara",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan Pasal 109 KUHAP dan Putusan MK No. 130/PUU-XIII/2015, penyidik (termasuk PPNS melalui korwas Penyidik Polri) wajib menyampaikan SPDP kepada penuntut umum, terlapor, dan korban paling lambat 7 hari setelah diterbitkannya Sprindik. Di sisi materiil, identifikasi jenis dan pengukuran volume kayu wajib dilakukan oleh ahli/GANISPH bersertifikat agar perhitungan unsur pidana dan kerugian negara akurat.",
        sourceNote: "KUHAP, Putusan MK No. 130/PUU-XIII/2015, & UU No. 18 Tahun 2013 (P3H)",
      },
    ],
  },
  {
    formasiSlug: "statistisi",
    topicSlug: "skb-statistisi",
    pkg: {
      slug: "skb-statistisi-paket-2",
      title: "Latihan SKB Statistisi BPS (Paket 2: Sampling, Regresi, Indikator Makro & SDI)",
      description:
        "10 soal HOTS studi kasus statistika terapan: desain sampling kompleks (Neyman, PPS, non-sampling error), inferensi dan diagnostik asumsi OLS, indikator makroekonomi-kemiskinan BPS, Satu Data Indonesia, dan proses bisnis GSBPM.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-statistisi-pendalaman-sampling-sdi",
      title: "Pendalaman SKB Statistisi BPS: Sampling Kompleks, Regresi Klasik, Indikator Makro & Satu Data Indonesia",
      summary:
        "Panduan pendalaman teknis Statistisi mencakup teknik sampling bertahap (Stratified Neyman, Cluster, PPS), diagnostik pelanggaran asumsi regresi OLS, formulasi indikator makroekonomi serta kemiskinan BPS. Dilengkapi tata kelola Satu Data Indonesia (Perpres 39/2019) dan delapan fase proses bisnis statistik GSBPM.",
      estimatedReadMin: 8,
      orderNumber: 56,
      contentMarkdown: `Jabatan Fungsional Statistisi menjaga mutu metodologi survei, akurasi analisis ekonometrika, keandalan indikator resmi negara, serta tata kelola Satu Data Indonesia. Materi Paket 2 memfokuskan pada analisis kasus teknis BPS dan instansi sektoral.

## 1. Desain Sampling Kompleks dan Total Survey Error
Survei nasional seperti Susenas dan Sakernas memakai desain sampling kompleks agar efisien dan berpresisi tinggi:
- **Stratified Random Sampling:** Populasi dibagi ke strata yang **homogen di dalam** dan **heterogen antarstrata**. Bila keragaman ($S_h$) antarstrata timpang dengan biaya seragam, **Alokasi Neyman (Optimal)** menetapkan $n_h \\propto N_h S_h$ guna meminimalkan varians estimasi.
- **Probability Proportional to Size (PPS):** Dipakai pada pemilihan tahap pertama (Blok Sensus dipilih proporsional terhadap jumlah rumah tangga), diikuti pemilihan rumah tangga tetap secara sistematik di tahap kedua agar mendekati *self-weighting* dan menekan varians total.
- **Sampling Error vs Non-Sampling Error:** *Sampling error* (SE/RSE) mengecil jika sampel diperbesar. Sebaliknya, **non-sampling error** (*coverage error*, *non-response bias*, *measurement error*, *processing error*) **tidak mengecil** hanya dengan memperbesar sampel dan justru memburuk bila pelatihan serta supervisi lemah.

## 2. Inferensi Statistik dan Diagnostik Asumsi Klasik OLS
Dalam uji hipotesis, **p-value** adalah peluang memperoleh statistik uji sekurang-kurangnya seekstrem amatan apabila $H_0$ benar (bukan peluang kebenaran $H_0$). Pada regresi OLS, teorema Gauss-Markov menjamin estimator bersifat **BLUE** jika asumsi klasik terpenuhi.

| Pelanggaran Asumsi | Deteksi Utama | Dampak pada Estimator OLS | Penanganan Baku |
| :--- | :--- | :--- | :--- |
| **Multikolinearitas** | $VIF > 10$, $R^2$ tinggi tapi uji-t tak signifikan | Tetap tak bias (BLUE), namun SE membengkak | Hapus variabel redundan, PCA, atau regresi Ridge |
| **Heteroskedastisitas** | Uji Breusch-Pagan, White, Glejser ($p < \\alpha$) | Tetap tak bias, **tidak efisien**, SE bias (uji-t/F tak valid) | *Huber-White robust SE* atau *Weighted Least Squares* (WLS) |
| **Autokorelasi** | Uji Durbin-Watson, Breusch-Godfrey | Tetap tak bias, tidak efisien, SE bias pada deret waktu | *Newey-West (HAC) SE*, GLS, atau model dinamis |

## 3. Indikator Makroekonomi dan Sosial BPS
- **IHK dan Inflasi:** Memakai formula **Modified Laspeyres** berbasis Survei Biaya Hidup (SBH), dibedakan menurut periode *m-to-m*, *y-to-d*, *y-on-y*, serta komponen inflasi inti, *administered prices*, dan *volatile food*.
- **PDB ADHB vs ADHK:** Pertumbuhan ekonomi riil wajib dihitung dari **PDB ADHK** agar bebas distorsi inflasi. Rasio $(PDB\\ ADHB / PDB\\ ADHK) \\times 100$ menghasilkan **Deflator PDB**.
- **Kemiskinan (CBN & FGT):** Garis Kemiskinan (GK) terdiri atas GKM (setara **2.100 kkal/kapita/hari** dari 52 komoditas pangan) ditambah GKNM. Indeks FGT mencakup **$P_0$** (persentase miskin), **$P_1$** (kedalaman), dan **$P_2$** (keparahan yang merekam ketimpangan di antara penduduk miskin).
- **Ketenagakerjaan dan Ketimpangan:** **TPT** adalah persentase pengangguran terhadap **Angkatan Kerja**, bukan seluruh penduduk usia kerja. **Gini Ratio** (0-1) mengukur ketimpangan pengeluaran dari kurva Lorenz.

## 4. Tata Kelola Satu Data Indonesia (Perpres No. 39 Tahun 2019)
Empat prinsip SDI mencakup **Standar Data**, **Metadata**, **Interoperabilitas Data**, serta **Kode Referensi/Data Induk**. Peran kelembagaan terbagi menjadi **Produsen Data** (OPD penghasil data), **Walidata** (unit pemeriksa kesesuaian SDI dan penyebarluas data, seperti Diskominfo), dan **Pembina Data** (BPS untuk statistik, BIG untuk geospasial, Kemenkeu untuk keuangan). Menurut UU No. 16 Tahun 1997, penyelenggara **statistik sektoral** wajib mengajukan rekomendasi kegiatan statistik (**Romantik**) ke BPS sebelum survei dijalankan.

## 5. Proses Bisnis Statistik GSBPM
BPS menerapkan 8 fase **GSBPM**: (1) *Specify Needs*, (2) *Design*, (3) *Build*, (4) *Collect*, (5) *Process* (integrasi, *editing*, imputasi, penghitungan penimbang/bobot), (6) *Analyse* (validasi output, interpretasi, kontrol kerahasiaan/*statistical disclosure control*), (7) *Disseminate*, dan (8) *Evaluate*.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Tim statistisi merancang survei estimasi total omzet UMKM di sebuah kabupaten yang terbagi ke dalam tiga strata: usaha mikro (populasi sangat besar, ragam omzet kecil), usaha kecil (populasi sedang, ragam sedang), dan usaha menengah (populasi kecil, namun simpangan baku omzetnya 15 kali lipat usaha mikro). Dengan anggaran tetap untuk ukuran sampel total n = 600 unit dan biaya pencacahan per unit relatif sama antarstrata, teknik alokasi sampel yang menghasilkan varians estimasi paling kecil adalah...",
        options: [
          {
            label: "A",
            content:
              "Alokasi seragam (200 unit pada tiap stratum) agar perbandingan visual antargrafik terlihat simetris",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Alokasi proporsional murni berdasarkan jumlah unit populasi tanpa mempertimbangkan simpangan baku omzet",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Alokasi Neyman (alokasi optimal) yang membagi ukuran sampel setiap stratum secara proporsional terhadap hasil kali ukuran populasi dan simpangan baku stratumnya",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Simple Random Sampling tanpa stratifikasi agar seluruh usaha mikro mendominasi sampel secara alami",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Purposive sampling yang hanya mencacah 600 usaha dengan omzet terbesar di pusat kota",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pada stratified random sampling dengan biaya pencacahan seragam, Alokasi Neyman (optimal allocation) menentukan n_h proporsional terhadap N_h * S_h. Karena stratum menengah memiliki keragaman (S_h) jauh lebih besar, memberikan porsi sampel lebih tinggi secara proporsional terhadap N_h * S_h meminimalkan varians estimator total populasi.",
        sourceNote: "Teori Sampling Survei (Cochran / Lohr) & Pedoman Metodologi Survei BPS",
      },
      {
        orderNumber: 2,
        content:
          "Demi mengejar presisi estimasi tingkat kecamatan, panitia survei daerah melipatgandakan ukuran sampel dari 1.200 menjadi 6.000 rumah tangga tanpa menambah anggaran pelatihan petugas maupun supervisi lapangan. Akibatnya, pencacah kewalahan, banyak pertanyaan pendapatan diisi dengan perkiraan kasar, dan tingkat non-respons melonjak dari 4% menjadi 27%. Evaluasi metodologis paling akurat terhadap kualitas estimasi survei tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Meskipun sampling error mengecil, non-sampling error berupa bias non-respons dan kesalahan pengukuran melonjak tajam sehingga total kesalahan survei (Total Survey Error) justru memburuk",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Kualitas data otomatis meningkat lima kali lipat karena pembesaran ukuran sampel selalu menghilangkan bias non-respons",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Kesalahan pengukuran akan saling meniadakan secara matematis selama ukuran sampel melampaui 5.000 rumah tangga",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Nilai Relative Standard Error (RSE) dapat digunakan langsung untuk mengukur besarnya bias akibat pencacah yang tidak terlatih",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Non-respons sebesar 27% tidak berdampak pada bias rata-rata populasi meskipun karakteristik responden yang menolak berbeda sistematis",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Memperbesar ukuran sampel memang menurunkan sampling error, namun tidak dapat mengatasi non-sampling error seperti bias non-respons dan kesalahan pengukuran (measurement error). Dalam kerangka Total Survey Error (TSE), pelemahan pelatihan dan pengawasan justru memperbesar komponen bias sehingga hasil estimasi menjadi tidak akurat meski SE tampak kecil.",
        sourceNote: "Kerangka Total Survey Error (Groves) & Standar Penjaminan Mutu Survei BPS",
      },
      {
        orderNumber: 3,
        content:
          "Pada desain survei rumah tangga dua tahap, tahap pertama memilih sejumlah Blok Sensus (BS) sebagai Primary Sampling Unit (PSU) dan tahap kedua memilih tepat 10 rumah tangga secara sistematik di setiap BS terpilih. Data kerangka sampel menunjukkan jumlah muatan rumah tangga per BS sangat timpang, mulai dari 35 hingga 420 rumah tangga. Alasan metodologis utama penerapan metode Probability Proportional to Size (PPS) pada tahap pertama adalah...",
        options: [
          {
            label: "A",
            content:
              "Memastikan Blok Sensus yang berpenduduk paling sedikit memiliki peluang terpilih paling besar",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menghilangkan kebutuhan kerangka sampel daftar bangunan pada tahap pemutakhiran lapangan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Membuat survei menjadi klaster satu tahap sehingga seluruh rumah tangga di BS terpilih harus dicacah",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Mengubah desain sampling probabilistik menjadi sampling kuota agar biaya transportasi dapat dipangkas",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Memberi peluang pemilihan BS proporsional terhadap jumlah muatan rumah tangganya sehingga peluang inklusi akhir tiap rumah tangga mendekati seragam (self-weighting) dan varians estimasi total jauh lebih terkendali",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Dalam sampling dua tahap dengan ukuran klaster yang sangat bervariasi, pemilihan PSU menggunakan PPS (peluang sebanding dengan ukuran muatan rumah tangga) yang diikuti pengambilan jumlah unit tetap di tahap kedua menghasilkan peluang inklusi akhir yang hampir sama bagi setiap rumah tangga. Pendekatan ini mencegah lonjakan bobot ekstrem dan menekan varians estimasi.",
        sourceNote: "Metodologi Survei Rumah Tangga Multi-Tahap BPS (Susenas & Sakernas)",
      },
      {
        orderNumber: 4,
        content:
          "Seorang analis mengevaluasi efektivitas program bantuan pangan terhadap konsumsi protein rumah tangga menggunakan uji hipotesis pada taraf signifikansi 5% dan memperoleh p-value = 0,018. Dalam ringkasan eksekutif untuk pimpinan, ia menuliskan: 'Karena p-value 0,018, maka terdapat peluang 1,8% bahwa program tidak berdampak dan peluang 98,2% bahwa hipotesis alternatif pasti benar.' Koreksi metodologis paling tepat atas pernyataan tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Pernyataan tersebut sudah tepat secara definisi statistika klasik sehingga tidak memerlukan revisi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "p-value bukan probabilitas kebenaran H0, melainkan probabilitas memperoleh statistik uji sekurang-kurangnya seekstrem hasil amatan apabila H0 benar; karena 0,018 < 0,05 maka H0 ditolak pada taraf nyata 5%",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Nilai p-value = 0,018 menunjukkan besarnya Galat Tipe II (beta) sehingga kuasa uji penelitian hanya sebesar 1,8%",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Karena p-value lebih kecil dari 0,05, maka hipotesis nol gagal ditolak dan program terbukti tidak memiliki dampak",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Nilai p-value secara langsung mengukur besaran dampak praktis (effect size) peningkatan gram protein per rumah tangga",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Dalam statistika inferensial frequentist, p-value didefinisikan sebagai P(data sekurang-kurangnya seekstrem amatan | H0 benar), bukan P(H0 benar | data). Selain itu, p-value kecil hanya menyatakan signifikansi statistik (penolakan H0 pada alfa = 5%) dan tidak otomatis menggambarkan besarnya effect size secara praktis.",
        sourceNote: "ASA Statement on p-Values & Statistika Inferensial Terapan",
      },
      {
        orderNumber: 5,
        content:
          "Pemodelan regresi linear berganda OLS terhadap pertumbuhan PDRB dengan lima variabel makroekonomi menghasilkan koefisien determinasi R-squared = 0,94 dan uji-F sangat signifikan (p < 0,001). Akan tetapi, empat dari lima variabel bebas tidak signifikan pada uji-t (p > 0,20), tanda koefisien berlawanan dengan teori ekonomi, serta nilai Variance Inflation Factor (VIF) dua variabel mencapai 19,6 dan 22,4. Diagnosis dan sifat estimator OLS yang paling tepat adalah...",
        options: [
          {
            label: "A",
            content:
              "Terjadi autokorelasi tingkat tinggi sehingga estimator OLS menjadi bias dan tidak konsisten",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Terjadi heteroskedastisitas berat yang menyebabkan nilai R-squared selalu mendekati nol",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Model melanggar normalitas residual sehingga uji-F menjadi tidak signifikan meski semua uji-t signifikan",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Terjadi multikolinearitas berat; estimator OLS secara teoretis tetap tak bias (masih BLUE), namun standard error membengkak drastis sehingga uji-t cenderung tidak signifikan dan koefisien tidak stabil",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Solusi terbaik adalah menghapus konstanta intersep dan memperbanyak variabel bebas serupa yang berkorelasi tinggi",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Gejala R-squared tinggi dan uji-F signifikan yang disertai uji-t tidak signifikan serta VIF > 10 merupakan ciri klasik multikolinearitas berat. Menurut teorema Gauss-Markov, multikolinearitas tak sempurna tidak membuat estimator OLS menjadi bias, tetapi memperbesar varians/standard error sehingga sulit memisahkan pengaruh parsial tiap variabel; solusinya meliputi penghapusan variabel redundan, transformasi rasio, PCA, atau Ridge Regression.",
        sourceNote: "Ekonometrika Dasar (Gujarati / Wooldridge) - Asumsi Klasik OLS",
      },
      {
        orderNumber: 6,
        content:
          "Saat memodelkan pengeluaran konsumsi rumah tangga terhadap pendapatan dari 4.500 observasi cross-section Susenas, uji Breusch-Pagan dan uji White sama-sama menghasilkan p-value = 0,001 yang mengonfirmasi sebaran residual melebar tajam pada kelompok rumah tangga berpendapatan tinggi. Konsekuensi teoretis dan langkah penanganan paling tepat adalah...",
        options: [
          {
            label: "A",
            content:
              "Estimator OLS menjadi bias secara sistematis sehingga seluruh hasil survei harus diulang dengan metode purposive",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Pelanggaran heteroskedastisitas dapat diabaikan karena jumlah observasi di atas 1.000 otomatis membuat standard error OLS biasa menjadi valid",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Menggunakan uji Durbin-Watson untuk mengatasi masalah varians tidak konstan pada data cross-section",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menghapus seluruh data rumah tangga berpendapatan tinggi dari sampel agar sebaran residual terlihat seragam",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Estimator OLS tetap tak bias dan konsisten tetapi tidak lagi efisien serta standard error-nya bias (uji-t/F menjadi tidak valid), sehingga perlu ditangani menggunakan Huber-White robust standard errors atau Weighted Least Squares (WLS)",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Pada kondisi heteroskedastisitas, koefisien regresi OLS tetap tak bias dan konsisten, tetapi kehilangan sifat efisiensi (bukan BLUE) dan estimasi standard error konvensional menjadi bias sehingga kesimpulan uji-t maupun uji-F menyesatkan. Penggunaan robust standard errors (Huber-White) atau estimasi Weighted Least Squares (WLS) mengembalikan kevalidan inferensi.",
        sourceNote: "Ekonometrika Terapan (Wooldridge) - Diagnostik Heteroskedastisitas",
      },
      {
        orderNumber: 7,
        content:
          "Publikasi neraca regional BPS menunjukkan Produk Domestik Regional Bruto (PDRB) Atas Dasar Harga Berlaku (ADHB) sebuah provinsi pada 2025 tumbuh 9,20% dibanding 2024, sementara PDRB Atas Dasar Harga Konstan (ADHK) tumbuh 5,10%. Interpretasi indikator makroekonomi yang paling tepat bagi penyusun kebijakan daerah adalah...",
        options: [
          {
            label: "A",
            content:
              "Laju pertumbuhan ekonomi riil provinsi tersebut adalah 9,20%, sedangkan 5,10% adalah laju inflasi konsumen",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Laju pertumbuhan ekonomi riil provinsi tersebut adalah 5,10% (berbasis ADHK), sementara selisih kenaikan ADHB merefleksikan kenaikan tingkat harga agregat (Deflator PDRB) sekitar 3,90%",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Pertumbuhan ekonomi riil adalah rata-rata dari keduanya, yakni sebesar 7,15%",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Kenaikan PDRB ADHB yang lebih tinggi dari ADHK membuktikan terjadinya deflasi parah di seluruh lapangan usaha",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Angka PDRB ADHK hanya mencerminkan sektor pertanian dan industri pengolahan tanpa memasukkan sektor jasa",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Sesuai standar System of National Accounts (SNA) yang diadopsi BPS, laju pertumbuhan ekonomi riil diukur dari perubahan PDB/PDRB Atas Dasar Harga Konstan (ADHK) agar terbebas dari pengaruh perubahan harga. Perbandingan pertumbuhan nominal (1,092 / 1,051 - 1 = 3,90%) mencerminkan pertumbuhan Deflator PDRB sebagai ukuran inflasi agregat seluruh barang dan jasa yang diproduksi.",
        sourceNote: "Pedoman Penghitungan PDB/PDRB BPS (SNA 2008)",
      },
      {
        orderNumber: 8,
        content:
          "Rilis profil kemiskinan Susenas di sebuah kabupaten mencatat Persentase Penduduk Miskin (P0) berhasil turun dari 11,40% menjadi 11,05%. Namun pada periode yang sama, Indeks Keparahan Kemiskinan (P2) melonjak dari 0,41 menjadi 0,79 dan Gini Ratio naik dari 0,34 menjadi 0,39. Makna analitis yang paling tepat untuk rekomendasi intervensi pemerintah daerah adalah...",
        options: [
          {
            label: "A",
            content:
              "Seluruh lapisan penduduk miskin mengalami kenaikan kesejahteraan secara merata karena P0 telah menurun",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Indeks P2 tidak relevan dievaluasi selama tingkat pengangguran terbuka tidak melampaui 10%",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Terjadi kesalahan penghitungan Garis Kemiskinan karena secara matematis P2 mustahil naik ketika P0 turun",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Meskipun sebagian penduduk dekat Garis Kemiskinan berhasil keluar dari kemiskinan, ketimpangan pengeluaran di antara penduduk miskin semakin melebar dan kelompok miskin ekstrem terjatuh makin jauh di bawah Garis Kemiskinan sehingga diperlukan bantuan terarah bagi desil terbawah",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Penurunan P0 membuktikan bahwa program perlindungan sosial bagi kelompok miskin ekstrem dapat segera dihentikan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Dalam ukuran kemiskinan Foster-Greer-Thorbecke (FGT), P0 hanya menghitung proporsi penduduk di bawah Garis Kemiskinan (2.100 kkal/kapita/hari ditambah kebutuhan dasar nonmakanan), sedangkan P2 memberikan bobot kuadratik lebih besar bagi penduduk yang pengeluarannya paling jauh di bawah garis kemiskinan. Kenaikan P2 saat P0 turun menandakan memburuknya kondisi dan ketimpangan di kelompok miskin ekstrem.",
        sourceNote: "Metodologi Penghitungan Kemiskinan & Ketimpangan BPS (Susenas)",
      },
      {
        orderNumber: 9,
        content:
          "Dinas Ketahanan Pangan suatu kabupaten berencana mengadakan survei produksi hortikultura sendiri menggunakan definisi luas panen yang berbeda dari standar BPS dan hendak langsung merilis hasilnya ke publik melalui situs dinas tanpa melibatkan Diskominfo maupun BPS. Berdasarkan UU No. 16 Tahun 1997 dan Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia (SDI), tata kelola yang seharusnya ditempuh adalah...",
        options: [
          {
            label: "A",
            content:
              "Dinas diperbolehkan menerbitkan data secara mandiri tanpa standar bersama karena seluruh statistik sektoral bebas dari pembinaan BPS",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Diskominfo mengambil alih seluruh pencacahan lapangan hortikultura karena Walidata bertugas memproduksi seluruh data sektoral",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Dinas selaku Produsen Data wajib mengajukan rekomendasi kegiatan statistik (Romantik) dan mengacu pada Standar Data serta Metadata dari BPS selaku Pembina Data, kemudian datanya diperiksa kesesuaian prinsip SDI oleh Diskominfo selaku Walidata sebelum disebarluaskan",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "BPS langsung melarang dinas melaksanakan statistik sektoral karena hanya BPS yang boleh mengumpulkan data pertanian",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Dinas cukup melampirkan berkas PDF hasil survei ke portal daerah tanpa metadata dan interoperabilitas agar lebih cepat dipublikasikan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 12 UU No. 16 Tahun 1997 mewajibkan penyelenggara statistik sektoral memberitahukan rancangan survei untuk memperoleh rekomendasi BPS (layanan Romantik) guna mencegah duplikasi dan menjaga metodologi. Di bawah Perpres No. 39 Tahun 2019 (SDI), Produsen Data (OPD) menghasilkan data sesuai Standar Data dan Metadata dari Pembina Data (BPS), lalu Walidata (Diskominfo) memeriksa kesesuaian empat prinsip SDI sebelum diseminasi.",
        sourceNote: "UU No. 16 Tahun 1997 tentang Statistik & Perpres No. 39 Tahun 2019 tentang Satu Data Indonesia",
      },
      {
        orderNumber: 10,
        content:
          "Pascapengumpulan data survei industri manufaktur berbasis CAPI selesai, tim statistisi BPS melakukan pemeriksaan konsistensi antarisian (*editing*), imputasi data hilang (*missing values*), dan penghitungan faktor penimbang (*weighting*). Selanjutnya, sebelum tabel agregat dirilis ke publik, tim menerapkan *statistical disclosure control* (penyamaran sel tertentu agar data individu perusahaan dominan tidak dapat ditebak pengguna). Dalam kerangka 8 fase GSBPM, kedua rangkaian pekerjaan tersebut secara berurutan berada pada fase...",
        options: [
          {
            label: "A",
            content:
              "Fase 5 (Process) untuk editing, imputasi, serta penghitungan penimbang, dan Fase 6 (Analyse) untuk validasi output serta penerapan disclosure control",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Fase 2 (Design) untuk imputasi data dan Fase 4 (Collect) untuk penyamaran kerahasiaan responden",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Fase 3 (Build) untuk penghitungan penimbang dan Fase 8 (Evaluate) untuk penyusunan tabel rilis",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Fase 4 (Collect) untuk seluruh pengolahan data mikro dan Fase 7 (Disseminate) untuk koreksi nilai hilang",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Fase 1 (Specify Needs) untuk penentuan bobot survei dan Fase 5 (Process) untuk evaluasi kepuasan pengguna",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Dalam GSBPM (Generic Statistical Business Process Model) versi 5.1 yang menjadi rujukan BPS, aktivitas integrasi data, review/validasi, editing, imputasi, dan penghitungan bobot (calculate weights) berada pada Fase 5 (Process). Sementara itu, penyiapan draft output, validasi output, interpretasi, dan penerapan statistical disclosure control (subproses 6.4) berada pada Fase 6 (Analyse).",
        sourceNote: "Generic Statistical Business Process Model (GSBPM v5.1) & Pedoman Penyelenggaraan Statistik BPS",
      },
    ],
  },
  {
    formasiSlug: "dosen-pendidikan-tinggi",
    topicSlug: "skb-dosen-dikti",
    pkg: {
      slug: "skb-dosen-pendidikan-tinggi-paket-2",
      title: "Latihan SKB Dosen Pendidikan Tinggi (Paket 2: SN-Dikti, OBE, Akreditasi & Integritas Riset)",
      description:
        "10 soal HOTS studi kasus dosen pendidikan tinggi: fleksibilitas SN-Dikti Permendikbudristek 53/2023, constructive alignment OBE dan IKU 7, SPMI siklus PPEPP, akreditasi BAN-PT/LAM, BKD-SISTER, serta integritas akademik Permendikbudristek 39/2021.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-dosen-pendalaman-obe-sndikti",
      title: "Pendalaman SKB Dosen Pendidikan Tinggi: SN-Dikti 53/2023, OBE, Akreditasi & Integritas Akademik",
      summary:
        "Materi pendalaman SKB Dosen Pendidikan Tinggi membahas transformasi SN-Dikti dalam Permendikbudristek 53/2023, perancangan kurikulum berbasis luaran (OBE), tata kelola penjaminan mutu PPEPP, dan akreditasi BAN-PT/LAM. Dilengkapi panduan pelaporan BKD di SISTER, evaluasi jurnal SINTA/Scopus, serta pencegahan pelanggaran integritas akademik.",
      estimatedReadMin: 8,
      orderNumber: 57,
      contentMarkdown: `Kompetensi teknis dosen pada seleksi CPNS 2026 tidak hanya menguji penguasaan keilmuan bidang studi, melainkan juga tata kelola akademik mutakhir sesuai kebijakan penjaminan mutu, pendidikan berbasis luaran, tridarma, dan etika publikasi ilmiah.

## 1. Transformasi SN-Dikti (Permendikbudristek No. 53 Tahun 2023)
Permendikbudristek No. 53 Tahun 2023 tentang Penjaminan Mutu Pendidikan Tinggi menyederhanakan Standar Nasional Pendidikan Tinggi (SN-Dikti) dari pengaturan administratif yang kaku menuju pendekatan berbasis luaran (*outcome-based*):
- **Definisi 1 sks:** Setara dengan **45 jam per semester** tanpa pembagian kaku menit tatap muka, penugasan terstruktur, dan belajar mandiri seperti regulasi sebelumnya. Perguruan tinggi diberi keleluasaan mendesain bentuk pembelajaran (kuliah, proyek, magang, riset, pertukaran mahasiswa).
- **Beban Belajar dan Tugas Akhir:** Program Sarjana (S1) dan Sarjana Terapan (D4) memiliki beban **144-160 sks** (dirancang 8 semester). Tugas akhir S1/D4 **tidak wajib berbentuk skripsi**, melainkan dapat berupa prototipe, proyek, atau bentuk sejenis (individu/kelompok), bahkan tidak wajib berdiri terpisah apabila prodi telah menerapkan kurikulum berbasis proyek atau bentuk lain yang sejenis.
- **Status Akreditasi:** Disederhanakan menjadi **Terakreditasi** dan **Tidak Terakreditasi** (serta Terakreditasi Unggul oleh LAM jika melampaui SN-Dikti), dengan mekanisme perpanjangan berbasis pemantauan data PD-Dikti dan kinerja SPMI.

## 2. Outcome-Based Education (OBE) dan RPS
Kurikulum OBE bertumpu pada prinsip ***Constructive Alignment*** (keselarasan konstruktif) yang menghubungkan tiga komponen secara konsisten:
1. **Capaian Pembelajaran Lulusan (CPL)** diturunkan menjadi **CPMK** dan **Sub-CPMK** menggunakan kata kerja operasional terukur (Taksonomi Bloom revisi C4-C6 untuk analisis, evaluasi, dan kreasi).
2. **Metode Pembelajaran Partisipatif** sesuai **IKU 7** berupa *Case Method* (pembelajaran pemecahan kasus) dan *Team-Based Project* (pembelajaran berbasis proyek kelompok) dengan bobot evaluasi minimal 50% dari nilai akhir mata kuliah.
3. **Asesmen dan Rubrik Autentik** yang mengukur langsung ketercapaian CPMK/CPL, bukan didominasi presensi atau ujian hafalan semata.

## 3. Penjaminan Mutu (SPMI-SPME) dan Peran BAN-PT vs LAM
Sistem Penjaminan Mutu Internal (**SPMI**) dijalankan perguruan tinggi melalui siklus **PPEPP**: **Penetapan** standar, **Pelaksanaan** standar, **Evaluasi** pelaksanaan (misalnya Audit Mutu Internal/AMI), **Pengendalian** pelaksanaan (tindakan korektif terhadap penyimpangan), dan **Peningkatan** standar secara berkelanjutan. Sistem Penjaminan Mutu Eksternal (**SPME**) dilaksanakan melalui akreditasi oleh **BAN-PT** (Akreditasi Perguruan Tinggi/APT dan prodi tanpa LAM) serta **LAM** (Lembaga Akreditasi Mandiri seperti LAM-PTKes, LAMDIK, LAMEMBA, LAM Teknik, LAM Infokom, LAMSAMA) untuk akreditasi program studi sesuai rumpun ilmu.

## 4. Tridarma Perguruan Tinggi, BKD, dan SISTER
Berdasarkan UU No. 14 Tahun 2005 dan Pedoman Operasional BKD, dosen wajib memenuhi Beban Kerja Dosen (BKD) sebesar **12 hingga 16 sks** per semester yang mencakup unsur **Pendidikan dan Penelitian minimal 9 sks** (keduanya wajib ada) serta **Pengabdian kepada Masyarakat dan Penunjang minimal 3 sks**. Dosen dengan jabatan Lektor Kepala dan Profesor juga memikul **Kewajiban Khusus** publikasi ilmiah atau buku dalam periode tiga tahun. Seluruh rekam jejak BKD, jabatan fungsional, sertifikasi dosen, dan luaran riset terintegrasi pada platform **SISTER** dan terhubung dengan **SINTA**.

## 5. Publikasi Ilmiah dan Integritas Akademik (Permendikbudristek No. 39 Tahun 2021)
Dosen wajib memverifikasi kredibilitas jurnal ilmiah melalui portal **SINTA** (peringkat SINTA 1-6) atau **Scopus/Web of Science** (kuartil Q1-Q4) guna menghindari *predatory journal* dan *hijacked journal* (telaah sejawat kilat tidak wajar, APC tidak transparan, dewan editor fiktif).

| Jenis Pelanggaran (Permen 39/2021) | Definisi Ringkas |
| :--- | :--- |
| **Fabrikasi** | Membuat data, catatan, atau hasil penelitian fiktif yang tidak pernah ada |
| **Falsifikasi** | Memanipulasi bahan, proses, atau mengubah/menghilangkan data secara tidak sah agar sesuai keinginan |
| **Plagiat** | Mengambil gagasan, kata, atau karya pihak lain sebagian/seluruhnya tanpa sitasi dan atribusi sah |
| **Kepengarangan Tidak Sah** | Mencantumkan nama tanpa kontribusi (*gift authorship*) atau menghilangkan kontributor sah (*ghost authorship*) |
| **Konflik Kepentingan & Pengajuan Jamak** | Bias kepentingan tersembunyi atau mengirim naskah sama serentak ke lebih dari satu jurnal |

Riset yang melibatkan subjek manusia atau kelompok rentan juga mensyaratkan **Ethical Clearance** dari Komisi Etik Penelitian serta ***Informed Consent*** sebelum pengambilan data.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Program Studi S1 Rekayasa Perangkat Lunak telah menerapkan pembelajaran berbasis proyek industri sepanjang empat semester terakhir. Pada peninjauan kurikulum 2026, prodi mengusulkan penghapusan skripsi konvensional sebagai syarat tunggal kelulusan dan menggantinya dengan proyek pengembangan perangkat lunak berkelompok yang diuji komprehensif, sekaligus merancang beban 1 sks setara 45 jam belajar per semester secara fleksibel. Berdasarkan Permendikbudristek No. 53 Tahun 2023, penilaian paling tepat atas usulan prodi tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Melanggar SN-Dikti karena setiap program S1 tetap wajib mewajibkan skripsi individu minimal 6 sks",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Tidak sah karena perhitungan 1 sks wajib dipatok kaku berupa 50 menit tatap muka, 60 menit tugas terstruktur, dan 60 menit belajar mandiri per minggu",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Hanya diperbolehkan untuk program Diploma Tiga (D3), sedangkan S1 tetap terikat aturan skripsi klasik",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Sah dan sejalan dengan SN-Dikti, karena 1 sks ditetapkan setara 45 jam per semester dan tugas akhir S1 dapat berbentuk proyek, prototipe, atau bentuk lain yang terintegrasi dalam kurikulum berbasis proyek sesuai kompetensi lulusan",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Dapat disetujui hanya jika setiap mahasiswa S1 wajib menerbitkan minimal satu artikel di jurnal internasional Scopus Q1 sebagai pengganti skripsi",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Permendikbudristek No. 53 Tahun 2023 (Pasal 15 dan Pasal 18) menetapkan 1 sks setara dengan 45 jam per semester secara fleksibel tanpa pembagian menit yang kaku. Selain itu, tugas akhir program S1/D4 dapat berbentuk skripsi, prototipe, proyek, atau bentuk sejenis baik individu maupun berkelompok, bahkan tidak wajib terpisah bila kurikulum prodi telah berbasis proyek.",
        sourceNote: "Permendikbudristek No. 53 Tahun 2023 tentang Penjaminan Mutu Pendidikan Tinggi",
      },
      {
        orderNumber: 2,
        content:
          "Dalam RPS mata kuliah Kebijakan Publik, seorang dosen menetapkan CPMK berbunyi: 'Mahasiswa mampu mengevaluasi efektivitas alokasi anggaran daerah berdasarkan data APBD aktual (C5).' Namun, komponen penilaian sepanjang semester hanya terdiri atas 30% kehadiran dan 70% ujian pilihan ganda definisi teori dari buku teks. Kelemahan mendasar rancangan RPS tersebut dalam kerangka *Outcome-Based Education* (OBE) adalah...",
        options: [
          {
            label: "A",
            content:
              "Jumlah sks mata kuliah terlalu sedikit untuk memuat kata kerja operasional pada ranah kognitif",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Terputusnya prinsip *constructive alignment*, sebab instrumen asesmen hanya mengukur kehadiran dan hafalan (C1-C2) sehingga tidak mampu membuktikan ketercapaian CPMK pada level evaluasi (C5)",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Kata kerja 'mengevaluasi' tidak diperbolehkan dipakai pada level sarjana karena hanya berlaku untuk program doktor",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Bobot kehadiran seharusnya dinaikkan menjadi 50% agar tingkat kelulusan mahasiswa meningkat",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Ujian pilihan ganda tidak boleh sama sekali digunakan pada semua jenjang pendidikan tinggi meskipun mengukur pengetahuan dasar",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Prinsip inti OBE adalah constructive alignment (Biggs), yaitu keselarasan antara capaian pembelajaran (CPL/CPMK), pengalaman belajar, dan asesmen. Apabila CPMK menargetkan level evaluasi (C5) atas data APBD aktual, maka metode belajar dan rubrik penilaian harus bersifat autentik (misalnya studi kasus/telaah kritis APBD), bukan didominasi kehadiran dan ujian hafalan.",
        sourceNote: "Panduan Penyusunan Kurikulum Pendidikan Tinggi (Ditjen Diktiristek) & Prinsip OBE",
      },
      {
        orderNumber: 3,
        content:
          "Untuk memenuhi Indikator Kinerja Utama (IKU) 7 perguruan tinggi mengenai kelas yang kolaboratif dan partisipatif, seorang dosen merancang mata kuliah Manajemen Operasi dengan menggabungkan pemecahan kasus gangguan rantai pasok perusahaan nyata (*case method*) dan proyek perancangan perbaikan alur produksi berkelompok (*team-based project*). Syarat kunci agar rancangan perkuliahan tersebut diakui memenuhi kriteria IKU 7 adalah...",
        options: [
          {
            label: "A",
            content:
              "Dosen menyampaikan ceramah satu arah pada 12 pertemuan dan memberikan tugas proyek ringan berbobot 15% di akhir semester",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Mahasiswa bekerja sepenuhnya sendiri tanpa diskusi kelas agar penilaian bersifat individual murni",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Bobot evaluasi berbasis pemecahan kasus dan/atau proyek kelompok mencapai minimal 50% dari nilai akhir, dengan mahasiswa aktif memecahkan persoalan nyata sementara dosen berperan sebagai fasilitator",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Seluruh perkuliahan wajib diselenggarakan secara daring asinkron tanpa rubrik penilaian luaran proyek",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Nilai akhir mata kuliah ditentukan sepenuhnya oleh penilaian sejawat mahasiswa tanpa keterlibatan rubrik dosen",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan Kepmendikbudristek tentang Indikator Kinerja Utama (IKU) Perguruan Tinggi Negeri, kriteria IKU 7 (Kelas Kolaboratif dan Partisipatif) mensyaratkan penerapan metode case method dan/atau team-based project sebagai bagian dominan pembelajaran dengan bobot penilaian minimal 50% dari total nilai akhir mata kuliah.",
        sourceNote: "Kepmendikbudristek tentang Indikator Kinerja Utama (IKU 7) Perguruan Tinggi",
      },
      {
        orderNumber: 4,
        content:
          "Hasil Audit Mutu Internal (AMI) pada sebuah Program Studi menunjukkan bahwa selama dua semester berturut-turut, 38% mahasiswa gagal mencapai CPL-4 terkait keterampilan perancangan eksperimen laboratorium. Meskipun laporan AMI sudah diserahkan ke pimpinan fakultas, ketua prodi hanya menyimpannya sebagai dokumen pelengkap borang akreditasi tanpa melakukan rapat tinjauan manajemen, pembenahan modul praktikum, maupun pembaruan RPS. Dalam siklus PPEPP pada SPMI, tahapan yang gagal dilaksanakan prodi tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Tahap Pengendalian pelaksanaan standar (tindakan korektif atas penyimpangan) dan tahap Peningkatan standar untuk siklus mutu berikutnya",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Tahap Penetapan standar karena prodi belum memiliki dokumen CPL sama sekali",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Tahap Evaluasi pelaksanaan karena kegiatan Audit Mutu Internal belum pernah diselenggarakan",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Tahap Pelaporan eksternal karena hasil AMI wajib langsung dipublikasikan sebagai sanksi kepada mahasiswa",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Tahap Akreditasi eksternal karena perbaikan RPS hanya boleh dilakukan setelah asesor LAM berkunjung",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Siklus PPEPP dalam SPMI terdiri dari Penetapan, Pelaksanaan, Evaluasi, Pengendalian, dan Peningkatan. Karena AMI (Evaluasi) sudah dilakukan namun temuan ketidaktercapaian CPL tidak ditindaklanjuti melalui Rapat Tinjauan Manajemen dan tindakan korektif terhadap RPS/praktikum, maka prodi gagal menjalankan tahap Pengendalian dan Peningkatan standar.",
        sourceNote: "Permendikbudristek No. 53 Tahun 2023 tentang Penjaminan Mutu Pendidikan Tinggi (SPMI PPEPP)",
      },
      {
        orderNumber: 5,
        content:
          "Menjelang berakhirnya masa berlaku akreditasi pada 2026, sebuah universitas perlu memproses perpanjangan Akreditasi Perguruan Tinggi (APT) sekaligus akreditasi ulang untuk Program Studi S1 Manajemen. Pembagian kewenangan penjaminan mutu eksternal (SPME) yang tepat sesuai Permendikbudristek No. 53 Tahun 2023 adalah...",
        options: [
          {
            label: "A",
            content:
              "Baik APT maupun akreditasi Program Studi S1 Manajemen seluruhnya ditangani oleh Dinas Pendidikan Provinsi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Akreditasi Perguruan Tinggi ditangani oleh LAMEMBA, sedangkan akreditasi prodi S1 Manajemen ditangani oleh BAN-PT",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Seluruh proses akreditasi perguruan tinggi dan prodi dihapuskan total sehingga diganti sepenuhnya dengan peringkat media",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Program Studi S1 Manajemen tidak perlu diakreditasi selama universitasnya sudah memiliki status Terakreditasi",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Akreditasi Perguruan Tinggi (APT) merupakan kewenangan BAN-PT berbasis data PD-Dikti dan kinerja SPMI, sedangkan akreditasi Program Studi S1 Manajemen dilaksanakan oleh Lembaga Akreditasi Mandiri bidang ekonomi dan bisnis (LAMEMBA)",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Sesuai UU No. 12 Tahun 2012 jo. Permendikbudristek No. 53 Tahun 2023, BAN-PT berwenang melaksanakan Akreditasi Perguruan Tinggi (APT) serta prodi yang belum memiliki LAM, sedangkan akreditasi program studi pada rumpun yang telah memiliki LAM (seperti ekonomi, manajemen, bisnis, dan akuntansi pada LAMEMBA) diselenggarakan oleh LAM terkait.",
        sourceNote: "UU No. 12 Tahun 2012 tentang Pendidikan Tinggi & Permendikbudristek No. 53 Tahun 2023",
      },
      {
        orderNumber: 6,
        content:
          "Pada akhir semester genap, seorang dosen tetap berjabatan fungsional Lektor mengisi Laporan Kinerja Dosen (LKD) pada aplikasi SISTER dengan capaian: unsur Pendidikan 14 sks, unsur Penelitian 0 sks, unsur Pengabdian kepada Masyarakat 0 sks, dan unsur Penunjang 2 sks sehingga totalnya tepat 16 sks. Berdasarkan Pedoman Operasional Beban Kerja Dosen (PO BKD), kesimpulan penilaian kinerja dosen tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Memenuhi (M) karena total kinerja 16 sks telah berada tepat pada batas maksimum ketentuan 12-16 sks",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Tidak Memenuhi (TM) karena walaupun total mencapai 16 sks, kewajiban pelaksanaan unsur penelitian serta pengabdian kepada masyarakat tidak boleh bernilai nol pada pelaporan BKD semester",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Memenuhi (M) karena unsur penelitian dan pengabdian masyarakat hanya diwajibkan bagi dosen berjabatan Guru Besar",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Memenuhi (M) dengan catatan kelebihan 2 sks penunjang otomatis dikonversi menjadi pengganti unsur penelitian",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Tidak Memenuhi (TM) semata-mata karena beban unsur pendidikan melebihi batas maksimal 10 sks per semester",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pedoman Operasional BKD mengatur bahwa total beban kerja dosen adalah 12-16 sks per semester dengan syarat pelaksanaan pendidikan dan penelitian minimal 9 sks (masing-masing tidak boleh kosong) serta pengabdian masyarakat dan penunjang minimal 3 sks (unsur PkM tidak boleh kosong). Oleh karena itu, kekosongan pada penelitian dan PkM membuat status BKD menjadi Tidak Memenuhi (TM).",
        sourceNote: "Pedoman Operasional Beban Kerja Dosen (PO BKD) & Sistem SISTER Kemendiktisaintek",
      },
      {
        orderNumber: 7,
        content:
          "Dalam penelitian eksperimen kimia pangan, seorang dosen mendapati 16 sampel uji menghasilkan data yang melemahkan hipotesis utamanya (p = 0,09). Tanpa dasar kriteria eksklusi yang ditetapkan sebelumnya, ia menghapus 16 sampel sah tersebut dari dataset dan memodifikasi tiga angka hasil spektrum agar nilai signifikansi berubah menjadi p = 0,02 demi lolos publikasi jurnal internasional. Menurut Permendikbudristek No. 39 Tahun 2021 tentang Integritas Akademik, pelanggaran yang dilakukan dosen tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Plagiat karena mengambil metode uji statistik yang sama dari buku teks standar",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Pengajuan jamak karena ia menargetkan publikasi pada jurnal internasional bereputasi",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Fabrikasi murni karena seluruh laboratorium dan instrumen pengujiannya tidak pernah ada",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Falsifikasi karena memanipulasi proses, mengubah nilai, dan menghilangkan data penelitian secara tidak sah sehingga hasil penelitian tidak terwakili secara akurat dalam catatan ilmiah",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Pembersihan data wajar (*data cleaning*) yang dapat dibenarkan selama tidak dikutip dari peneliti lain",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 9 dan Pasal 10 Permendikbudristek No. 39 Tahun 2021 membedakan Fabrikasi (membuat data fiktif dari nol) dengan Falsifikasi (memanipulasi bahan/peralatan/proses, atau mengubah/menghilangkan data maupun hasil penelitian sehingga riset tidak terwakili secara akurat). Menghapus observasi valid dan mengubah angka spektrum demi p-value signifikan merupakan bentuk falsifikasi serius.",
        sourceNote: "Permendikbudristek No. 39 Tahun 2021 tentang Integritas Akademik dalam Menghasilkan Karya Ilmiah",
      },
      {
        orderNumber: 8,
        content:
          "Seorang dosen muda menyelesaikan riset mandiri bersama dua mahasiswanya. Menjelang pengiriman naskah, ketua jurusan meminta namanya dicantumkan sebagai penulis pertama meskipun tidak pernah terlibat dalam perancangan, pengumpulan data, analisis, maupun penulisan naskah. Selain itu, agar cepat terbit sebelum tenggat BKD, naskah identik tersebut dikirim bersamaan ke dua jurnal SINTA 2 berbeda dengan rencana menarik salah satunya bila jurnal lain menerima lebih dulu. Dua pelanggaran integritas akademik yang terjadi secara serentak adalah...",
        options: [
          {
            label: "A",
            content:
              "Kepengarangan yang tidak sah (*gift/honorary authorship*) dan pengajuan jamak (*multiple/duplicate submission*)",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Fabrikasi data dan pelanggaran hak paten komersial industri",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Swasitasi (*self-citation*) yang wajar dan kolaborasi riset lintas jabatan akademik",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Konflik kepentingan pendanaan dan pelanggaran standar akreditasi institusi",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Falsifikasi instrumen eksperimen dan pengaburan metadata jurnal ilmiah",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Permendikbudristek No. 39 Tahun 2021 mengategorikan pencantuman nama pihak yang tidak memberikan kontribusi substansial ke dalam naskah ilmiah sebagai kepengarangan yang tidak sah (gift/guest authorship). Sementara pengiriman satu naskah yang sama secara serentak ke lebih dari satu jurnal merupakan pelanggaran pengajuan jamak (multiple submission) yang merusak etika peer-review.",
        sourceNote: "Permendikbudristek No. 39 Tahun 2021 (Pasal 10 tentang Pelanggaran Integritas Akademik)",
      },
      {
        orderNumber: 9,
        content:
          "Seorang dosen menerima surel promosi dari sebuah jurnal berbahasa Inggris yang mengklaim terindeks Scopus Q1, menawarkan jaminan diterima dalam 48 jam, memuat artikel dari bidang kedokteran hingga sastra dalam satu terbitan, serta meminta transfer biaya publikasi (APC) ke rekening pribadi sebelum naskah ditelaah. Langkah verifikasi paling tepat sebelum memutuskan mengirim artikel adalah...",
        options: [
          {
            label: "A",
            content:
              "Langsung mengirim naskah dan membayar APC karena kecepatan proses 48 jam menguntungkan percepatan kenaikan jabatan",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Cukup mengecek tampilan logo Scopus yang dipasang pada halaman depan situs jurnal tersebut",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Menggunakan situs tersebut khusus untuk publikasi mahasiswa bimbingan agar tidak memengaruhi profil SINTA dosen",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Mempercayai klaim metrik *Impact Factor* tidak resmi yang tercantum pada brosur surel pengirim",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Memverifikasi status indeksasi aktif, nomor ISSN, cakupan bidang, dan tautan resmi jurnal melalui basis data Scopus Sources/Scimago (SJR) atau SINTA, serta menolak jurnal dengan ciri *predatory* atau *hijacked journal*",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Janji peer-review tidak masuk akal (48 jam), cakupan lintas disiplin acak, dan pembayaran APC tidak transparan merupakan ciri kuat predatory journal atau hijacked journal yang berisiko merugikan integritas dan penilaian angka kredit dosen. Verifikasi objektif wajib dilakukan langsung pada basis data resmi Scopus Sources, SJR/Scimago, Web of Science Master Journal List, atau portal SINTA/ARJUNA.",
        sourceNote: "Pedoman Operasional Penilaian Angka Kredit (PO PAK) & Etika Publikasi Ilmiah (COPE/SINTA)",
      },
      {
        orderNumber: 10,
        content:
          "Tim dosen psikologi dan kesehatan masyarakat berencana meneliti tingkat stres pascatrauma pada anak-anak penyintas gempa bumi usia 10-14 tahun melalui wawancara mendalam dan rekaman video ekspresi emosional. Sebelum memulai pengambilan data di lapangan, persyaratan etika dan metodologi penelitian yang wajib dipenuhi terlebih dahulu adalah...",
        options: [
          {
            label: "A",
            content:
              "Cukup meminta izin lisan dari ketua RT setempat agar proses wawancara cepat dimulai tanpa birokrasi kampus",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Mengunggah potongan video wawancara anak ke media sosial tim riset untuk memvalidasi keaslian temuan secara terbuka",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Memperoleh surat kelaikan etik (*Ethical Clearance*) dari Komisi Etik Penelitian, meminta *informed consent* tertulis dari orang tua/wali beserta persetujuan anak (*assent*), menjamin anonimitas data, serta menyiapkan protokol rujukan psikologis bila muncul trauma ulang",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Mewajibkan seluruh anak di pengungsian ikut menjadi responden tanpa hak menolak demi menghindari bias seleksi sampel",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Mengajukan *Ethical Clearance* secara surut setelah seluruh data selesai dianalisis dan naskah hendak dikirim ke jurnal",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Penelitian yang melibatkan subjek manusia, terlebih anak-anak penyintas bencana sebagai kelompok rentan, wajib memperoleh persetujuan kelaikan etik (Ethical Clearance) sebelum pengumpulan data dimulai. Prinsip respect for persons, beneficence, dan non-maleficence menuntut informed consent orang tua/wali, assent anak, hak mengundurkan diri tanpa paksaan, kerahasiaan identitas, serta mitigasi risiko psikologis.",
        sourceNote: "Pedoman Nasional Etik Penelitian Kesehatan & Prinsip Etika Riset Subjek Manusia",
      },
    ],
  },
  {
    formasiSlug: "penata-layanan-administrasi",
    topicSlug: "skb-layanan-operasional",
    pkg: {
      slug: "skb-penata-layanan-administrasi-paket-2",
      title: "Latihan SKB Penata Layanan Administrasi (Paket 2: Tata Naskah, BMN, SOP, SKM & PBJ)",
      description:
        "10 soal HOTS studi kasus administrasi pemerintahan: tata naskah dinas dan SKKAD ANRI, siklus pengelolaan BMN PP 27/2014 jo. 28/2020, penyusunan SOP AP PermenPANRB 35/2012, standar pelayanan & IKM PermenPANRB 14/2017, serta PBJ dasar Perpres 16/2018 jo. 12/2021.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-penata-layanan-pendalaman-bmn-sop",
      title: "Pendalaman SKB Penata Layanan Administrasi: Tata Naskah ANRI, BMN, SOP AP, SKM & PBJ Pemerintah",
      summary:
        "Rangkuman pendalaman teknis Penata Layanan Administrasi dan Operasional meliputi tata naskah dinas serta klasifikasi keamanan arsip ANRI, siklus pengelolaan BMN/BMD pada SIMAN, dan teknik penyusunan SOP Administrasi Pemerintahan. Dilengkapi formulasi penghitungan Indeks Kepuasan Masyarakat (SKM) serta aturan pokok pengadaan barang dan jasa pemerintah.",
      estimatedReadMin: 8,
      orderNumber: 58,
      contentMarkdown: `Jabatan Penata Layanan Operasional dan Administrasi menjadi tulang punggung tata kelola perkantoran modern instansi pemerintah. Penguasaan mendalam terhadap kearsipan, aset negara, standar operasional prosedur, mutu pelayanan publik, dan pengadaan barang/jasa dasar menjadi inti ujian SKB CPNS 2026.

## 1. Tata Naskah Dinas dan Klasifikasi Keamanan (Peraturan ANRI No. 5 Tahun 2021)
Peraturan ANRI No. 5 Tahun 2021 membagi naskah dinas menjadi naskah arahan (pengaturan, penetapan, penugasan), korespondensi (intern seperti **Nota Dinas** dan **Disposisi**, serta ekstern seperti **Surat Dinas**), dan naskah khusus (Berita Acara, Telaahan Staf, Perjanjian).
- **Klasifikasi Keamanan dan Akses Arsip Dinamis (SKKAD):** Terdiri dari **Sangat Rahasia (SR)**, **Rahasia (R)**, **Terbatas (T)**, dan **Biasa/Terbuka (B)**. Pengiriman fisik surat SR/R wajib memakai **sampul ganda**: sampul dalam bersegel mencantumkan kode klasifikasi keamanan, sedangkan sampul luar polos hanya memuat alamat tanpa tanda SR/R. Pada SPBE, tata naskah elektronik diintegrasikan melalui aplikasi **SRIKANDI** dan tanda tangan elektronik tersertifikasi.
- **Kewenangan Penandatanganan:** **a.n.** (atas nama) adalah pelimpahan wewenang satu tingkat di bawahnya dengan tanggung jawab tetap pada pemberi mandat; **Plt.** (Pelaksana Tugas) mengisi jabatan definitif yang lowong/berhalangan tetap; sedangkan **Plh.** (Pelaksana Harian) mengisi pejabat yang berhalangan sementara (cuti/dinas luar). Baik Plt. maupun Plh. tidak berwenang mengambil keputusan strategis yang mengubah status hukum kepegawaian atau struktur organisasi.

## 2. Pengelolaan Barang Milik Negara/Daerah (PP No. 27/2014 jo. PP No. 28/2020)
Pengelolaan BMN/BMD memisahkan peran **Pengelola Barang** (Menteri Keuangan / Sekda), **Pengguna Barang** (Menteri/Kepala Lembaga / Kepala SKPD), dan **Kuasa Pengguna Barang** (Kepala Satker). Siklus pengelolaan mencakup 11 tahapan mulai dari Perencanaan Kebutuhan (RKBMN), Pengadaan, Penggunaan (PSP), Pemanfaatan (Sewa, Pinjam Pakai, KSP, BGS/BSG, KSPI, KETUPI), Pengamanan dan Pemeliharaan (administrasi, fisik, hukum), Penilaian, Pemindahtanganan (Penjualan, Tukar Menukar, Hibah, Penyertaan Modal), Pemusnahan, Penghapusan, Penatausahaan (pembukuan, inventarisasi, pelaporan pada **SIMAN** dan SAKTI), hingga Wasdal.
- **Kaidah Kritis:** Pemanfaatan berupa **sewa BMN** wajib persetujuan Pengelola Barang (KPKNL) dan hasilnya wajib disetor ke Kas Negara sebagai **PNBP**. **Penghapusan** dari Daftar Barang baru dilakukan **setelah** persetujuan serta pelaksanaan pemindahtanganan/pemusnahan dan penerbitan SK Penghapusan.

## 3. Penyusunan SOP Administrasi Pemerintahan (PermenPANRB No. 35 Tahun 2012)
SOP AP wajib disusun dalam format ***cross-functional flowchart*** (diagram alir bercabang lintas pelaksana) yang memuat kolom Nomor, Kegiatan, Pelaksana, **Mutu Baku** (Kelengkapan, Waktu, Output), dan Keterangan. PermenPANRB 35/2012 membatasi penggunaan tepat **5 simbol dasar**:
1. **Kapsul (Terminator):** Memulai dan mengakhiri proses.
2. **Kotak (Process):** Kegiatan/aktivitas operasional.
3. **Belah Ketupat (Decision):** Pengambilan keputusan Ya/Tidak.
4. **Anak Panah (Arrow):** Arah aliran proses.
5. **Segilima (Off-page Connector):** Penghubung perpindahan antarhalaman.

## 4. Standar Pelayanan (UU 25/2009) dan SKM (PermenPANRB No. 14 Tahun 2017)
Standar Pelayanan terdiri dari **14 komponen**: **6 komponen *Service Delivery*** yang terkait langsung dengan masyarakat (Persyaratan, Sistem/Mekanisme/Prosedur, Jangka Waktu, Biaya/Tarif, Produk Pelayanan, Penanganan Pengaduan/Saran/Masukan) serta **8 komponen *Manufacturing*** internal penyelenggara.

Evaluasi mutu dilakukan lewat **Survei Kepuasan Masyarakat (SKM)** minimal setahun sekali atas **9 unsur** (U1-U9). Penghitungan nilai **IKM**:
- Setiap unsur dihitung Nilai Rata-Rata (NRR), lalu dikali bobot tertimbang ($1/9$).
- **Nilai IKM = Total NRR Tertimbang x 25** (skala 25-100).

| Kategori Mutu | Rentang Nilai IKM | Kinerja Unit Pelayanan |
| :--- | :--- | :--- |
| **A** | 88,31 - 100,00 | Sangat Baik |
| **B** | 76,61 - 88,30 | Baik |
| **C** | 65,00 - 76,60 | Kurang Baik |
| **D** | 25,00 - 64,99 | Tidak Baik |

## 5. Pengadaan Barang/Jasa Pemerintah Dasar (Perpres No. 16/2018 jo. Perpres No. 12/2021)
Tata kelola PBJ memisahkan wewenang **PPK** (menetapkan spesifikasi teknis/KAK, HPS, rancangan kontrak, menandatangani dan mengendalikan kontrak) dari **Pejabat Pengadaan** (pemilihan Pengadaan Langsung Barang/Konstruksi/Jasa Lainnya maks **Rp200 juta** dan Jasa Konsultansi maks **Rp100 juta**) serta **Pokja Pemilihan** (Tender/Seleksi di atas batas tersebut). Prinsip krusial yang sering diuji adalah **prioritas E-Purchasing** di Katalog Elektronik, **larangan memecah paket** demi menghindari Tender, kewajiban alokasi minimal **40% belanja UMK-Koperasi**, serta kewajiban memilih **Produk Dalam Negeri (PDN)** apabila penjumlahan nilai **TKDN + BMP minimal 40%**.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Seorang Penata Layanan Administrasi bertugas mengirimkan berkas fisik Berita Acara Pemeriksaan pelanggaran disiplin berat pegawai berklasifikasi 'Rahasia' melalui kurir dinas menuju Inspektorat Jenderal. Prosedur pengemasan sampul surat yang paling sesuai dengan Peraturan ANRI tentang Pedoman Umum Tata Naskah Dinas adalah...",
        options: [
          {
            label: "A",
            content:
              "Menggunakan dua lapis amplop (sampul ganda): sampul dalam disegel dan dibubuhi tanda klasifikasi 'Rahasia', sedangkan sampul luar hanya mencantumkan alamat tujuan dan pengirim tanpa tanda klasifikasi keamanan",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Menggunakan satu amplop cokelat polos lalu menuliskan cap 'SANGAT RAHASIA - BUKA DI HADAPAN INSPEKTUR' dengan tinta merah besar di sampul luar",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Memasukkan berkas ke map plastik transparan agar kurir dapat memastikan kelengkapan halaman saat serah terima di resepsionis",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menghapus seluruh kode klasifikasi keamanan pada sampul dalam maupun luar agar berkas diperlakukan sama seperti surat undangan biasa",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Mengirimkan berkas tanpa amplop penutup cukup dengan segel stiker pada bagian pojok kiri atas surat",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Sesuai Peraturan ANRI No. 5 Tahun 2021 tentang Pedoman Umum Tata Naskah Dinas, naskah dinas berklasifikasi Sangat Rahasia (SR) dan Rahasia (R) wajib dikirim menggunakan sampul ganda. Tanda klasifikasi keamanan hanya dicantumkan pada sampul dalam yang tersegel, sementara sampul luar tidak diberi kode rahasia agar tidak memancing perhatian pihak tidak berwenang selama pengiriman.",
        sourceNote: "Peraturan ANRI No. 5 Tahun 2021 tentang Pedoman Umum Tata Naskah Dinas",
      },
      {
        orderNumber: 2,
        content:
          "Kepala Biro Umum sedang menjalani cuti tahunan selama 6 hari kerja dan menetapkan salah seorang Kepala Bagian sebagai Pelaksana Harian (Plh.). Selama masa cuti tersebut, muncul dua agenda: (1) penerbitan Nota Dinas koordinasi jadwal pemeliharaan ruang rapat antarbagian, dan (2) penandatanganan Surat Keputusan mutasi permanen jabatan fungsional antarunit. Batas kewenangan Plh. yang tepat sesuai ketentuan administrasi pemerintahan adalah...",
        options: [
          {
            label: "A",
            content:
              "Berwenang menandatangani kedua dokumen tersebut karena Plh. memiliki seluruh wewenang definitif tanpa batas",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Tidak berwenang menandatangani Nota Dinas maupun SK apa pun sehingga seluruh kegiatan biro harus dihentikan sementara",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Hanya berwenang menandatangani SK mutasi permanen, sedangkan Nota Dinas internal harus menunggu pejabat definitif",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Wajib mengubah penulisan jabatannya menjadi Pelaksana Tugas (Plt.) agar dapat memindahkan pegawai secara permanen",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Berwenang menandatangani Nota Dinas koordinasi operasional rutin guna kelancaran tugas harian, namun tidak berwenang mengambil keputusan strategis yang mengubah status hukum kepegawaian seperti mutasi permanen",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Berdasarkan UU No. 30 Tahun 2014 tentang Administrasi Pemerintahan dan SE BKN tentang kewenangan Plt./Plh., Pelaksana Harian (Plh.) ditunjuk saat pejabat definitif berhalangan sementara untuk menjamin kelancaran tugas rutin. Plh. tidak memiliki kewenangan mengambil keputusan dan/atau tindakan strategis yang berdampak pada perubahan status hukum pada aspek organisasi, kepegawaian, dan alokasi anggaran.",
        sourceNote: "UU No. 30 Tahun 2014 tentang Administrasi Pemerintahan & SE Kepala BKN tentang Kewenangan Plt./Plh.",
      },
      {
        orderNumber: 3,
        content:
          "Satuan kerja memiliki 24 unit komputer dan printer berkondisi rusak berat yang tercatat dalam aplikasi SIMAN serta tidak lagi ekonomis untuk diperbaiki. Agar gudang cepat lega, pengurus barang langsung menghapus ke-24 aset tersebut dari Daftar Barang Kuasa Pengguna sebelum mengajukan permohonan penilaian dan pemusnahan/penjualan kepada KPKNL. Kesalahan mendasar pada siklus pengelolaan BMN tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Barang rusak berat sama sekali tidak boleh dihapus dari neraca instansi sampai usia pakainya mencapai 25 tahun",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Penghapusan dari Daftar Barang hanya boleh dilakukan setelah terdapat persetujuan Pengelola Barang, pelaksanaan tindak lanjut (seperti penjualan lelang atau pemusnahan dengan berita acara), dan terbitnya Keputusan Penghapusan",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Pengurus barang seharusnya langsung membagikan komputer rusak kepada pegawai tanpa melapor ke SIMAN",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Penghapusan BMN cukup disetujui secara lisan oleh kepala subbagian umum tanpa melibatkan KPKNL atau Pengguna Barang",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Aset peralatan dan mesin tidak termasuk objek pengelolaan BMN dalam PP No. 27 Tahun 2014",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Menurut PP No. 27 Tahun 2014 jo. PP No. 28 Tahun 2020, penghapusan merupakan tindakan menghapus BMN/BMD dari daftar barang berdasarkan keputusan pejabat berwenang setelah barang tersebut selesai ditindaklanjuti (misalnya dipindahtangankan melalui lelang/hibah atau dimusnahkan dengan berita acara atas persetujuan Pengelola Barang). Menghapus data SIMAN sebelum persetujuan dan eksekusi berisiko menimbulkan temuan audit aset negara.",
        sourceNote: "PP No. 27 Tahun 2014 jo. PP No. 28 Tahun 2020 tentang Pengelolaan BMN/BMD",
      },
      {
        orderNumber: 4,
        content:
          "Sebuah gedung pelayanan milik instansi pemerintah memiliki area lobi seluas 12 meter persegi yang diminati dua bank untuk penempatan mesin ATM dan gerai layanan selama 2 tahun. Pengelola rumah tangga kantor mengusulkan agar uang sewa dibayarkan langsung ke rekening kas operasional internal kantor untuk membeli perlengkapan kebersihan tanpa mengajukan permohonan ke KPKNL. Prosedur pemanfaatan BMN yang benar adalah...",
        options: [
          {
            label: "A",
            content:
              "Usulan dapat dilaksanakan selama uang sewa dicatat pada buku kas bendahara pembantu kantor dan diaudit secara internal",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menetapkan perjanjian pinjam pakai berbayar agar tidak perlu melalui proses penilaian sewa dari KPKNL",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Mengizinkan bank memasang mesin ATM tanpa perjanjian tertulis dengan imbalan sponsor kegiatan hari ulang tahun instansi",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Mengajukan permohonan persetujuan sewa BMN kepada Pengelola Barang (KPKNL/Kemenkeu) dengan besaran tarif berdasarkan penilaian nilai wajar, lalu seluruh hasil sewa wajib disetor langsung ke Rekening Kas Umum Negara sebagai PNBP",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Menghibahkan ruang lobi seluas 12 meter persegi tersebut kepada bank agar kantor bebas dari kewajiban pemeliharaan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "PP No. 27 Tahun 2014 jo. PP No. 28 Tahun 2020 menegaskan bahwa pemanfaatan BMN dalam bentuk sewa oleh pihak lain harus memperoleh persetujuan Pengelola Barang (Menteri Keuangan/KPKNL), besaran sewa dihitung berdasarkan formula/penilaian nilai wajar, dan seluruh penerimaan sewa wajib disetor ke Rekening Kas Umum Negara sebagai Penerimaan Negara Bukan Pajak (PNBP), bukan dikelola sendiri oleh satker.",
        sourceNote: "PP No. 27 Tahun 2014 jo. PP No. 28 Tahun 2020 tentang Pengelolaan BMN/BMD (Pasal 27-29)",
      },
      {
        orderNumber: 5,
        content:
          "Tim penyusun SOP Layanan Legalisasi Dokumen menyerahkan draf SOP yang menggunakan 11 simbol diagram alir sistem informasi (termasuk simbol basis data, penyimpanan magnetik, dan dokumen manual) dalam satu kolom vertikal tunggal, tanpa mencantumkan estimasi durasi tiap langkah maupun dokumen keluaran. Perbaikan paling tepat agar dokumen memenuhi standar SOP Administrasi Pemerintahan menurut PermenPANRB No. 35 Tahun 2012 adalah...",
        options: [
          {
            label: "A",
            content:
              "Mengganti seluruh diagram alir dengan paragraf narasi panjang tanpa tabel agar mudah dibaca masyarakat umum",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menambahkan lebih banyak simbol teknis pemrograman agar standar operasional terlihat modern dan rinci",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Menyusun ulang dalam format *cross-functional flowchart* dengan tepat 5 simbol dasar (kapsul/terminator, kotak/proses, belah ketupat/keputusan, anak panah, dan segilima/konektor halaman) serta melengkapi kolom Pelaksana dan Mutu Baku (kelengkapan, waktu, output)",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Menghapus kolom Keputusan (Ya/Tidak) karena SOP pemerintah tidak boleh memiliki alur pengembalian berkas yang tidak lengkap",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Cukup menambahkan kolom anggaran biaya tanpa perlu memisahkan kolom aktor pelaksana dan waktu penyelesaian",
            scoreWeight: 0,
          },
        ],
        explanation:
          "PermenPANRB No. 35 Tahun 2012 menetapkan bahwa format baku SOP Administrasi Pemerintahan menggunakan diagram alir bercabang lintas fungsi (cross-functional flowchart) dengan tepat 5 simbol dasar (kapsul, kotak, belah ketupat, panah, segilima) dan kolom wajib meliputi Nomor, Kegiatan, Pelaksana, Mutu Baku (Kelengkapan, Waktu, Output), serta Keterangan.",
        sourceNote: "PermenPANRB No. 35 Tahun 2012 tentang Pedoman Penyusunan SOP Administrasi Pemerintahan",
      },
      {
        orderNumber: 6,
        content:
          "Sebuah unit pelayanan terpadu hendak memasang papan informasi dan infografis digital di lobi tunggu yang memuat seluruh komponen Standar Pelayanan kelompok *Service Delivery* (berhubungan langsung dengan penerima layanan) sebagaimana diamanatkan UU No. 25 Tahun 2009 dan PermenPANRB No. 15 Tahun 2014. Kelompok komponen yang seluruhnya termasuk kategori *Service Delivery* adalah...",
        options: [
          {
            label: "A",
            content:
              "Dasar hukum, sarana prasarana, kompetensi pelaksana, pengawasan internal, jumlah pelaksana, dan evaluasi kinerja",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Persyaratan, dasar hukum, jaminan keamanan layanan, jumlah pelaksana, biaya/tarif, dan pengawasan internal",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Kompetensi pelaksana, jaminan pelayanan, visi-misi instansi, struktur organisasi, dan daftar hadir pegawai",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Persyaratan, sistem/mekanisme/prosedur, jangka waktu penyelesaian, biaya/tarif, produk pelayanan, serta penanganan pengaduan, saran, dan masukan",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Daftar aset BMN, pagu anggaran DIPA, kode klasifikasi arsip, jadwal piket petugas, dan mekanisme pengadaan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "PermenPANRB No. 15 Tahun 2014 membagi 14 komponen Standar Pelayanan (Pasal 21 UU No. 25 Tahun 2009) menjadi 6 komponen Service Delivery yang wajib dipublikasikan secara jelas kepada masyarakat (persyaratan, prosedur, jangka waktu, biaya/tarif, produk layanan, dan penanganan pengaduan/saran/masukan) serta 8 komponen Manufacturing untuk pengelolaan internal.",
        sourceNote: "UU No. 25 Tahun 2009 tentang Pelayanan Publik & PermenPANRB No. 15 Tahun 2014",
      },
      {
        orderNumber: 7,
        content:
          "Hasil pengolahan Survei Kepuasan Masyarakat (SKM) atas 9 unsur pelayanan di sebuah unit operasional menghasilkan total Nilai Rata-Rata (NRR) tertimbang (jumlah NRR tiap unsur dikali bobot 1/9) sebesar 3,12 pada skala 1-4, dengan nilai terendah berada pada unsur Waktu Penyelesaian (U3 = 2,40). Berdasarkan PermenPANRB No. 14 Tahun 2017, hasil konversi nilai IKM, kategori mutu pelayanan, dan tindak lanjut wajib unit tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Nilai IKM sebesar 78,00 (3,12 x 25) dengan kategori Mutu B (Baik), wajib dipublikasikan kepada masyarakat disertai rencana tindak lanjut prioritas untuk mempercepat waktu penyelesaian layanan (U3)",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Nilai IKM sebesar 93,60 dengan kategori Mutu A (Sangat Baik) sehingga tidak diperlukan rencana perbaikan unsur mana pun",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Nilai IKM sebesar 62,40 dengan kategori Mutu D (Tidak Baik) sehingga seluruh operasional layanan harus ditutup sementara",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Nilai IKM sebesar 78,00 dengan kategori Mutu C (Kurang Baik) dan hasilnya cukup disimpan sebagai arsip rahasia internal",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Unsur U3 (2,40) dapat dikeluarkan dari rumus perhitungan bobot tertimbang agar nilai IKM menembus kategori A",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Sesuai PermenPANRB No. 14 Tahun 2017, nilai IKM diperoleh dari Total NRR Tertimbang dikalikan nilai dasar 25 (3,12 x 25 = 78,00), yang masuk rentang Mutu B/Baik (76,61-88,30). Unit penyelenggara wajib mempublikasikan hasil SKM secara terbuka dan menyusun rencana aksi perbaikan berfokus pada unsur terendah (U3 Waktu Penyelesaian).",
        sourceNote: "PermenPANRB No. 14 Tahun 2017 tentang Pedoman Penyusunan Survei Kepuasan Masyarakat",
      },
      {
        orderNumber: 8,
        content:
          "Dalam DIPA tahun anggaran berjalan, sebuah satuan kerja memiliki pagu Rp480 juta untuk pengadaan 30 unit komputer jinjing (laptop) berspesifikasi sama bagi pegawai operasional. Agar proses cepat tanpa melalui Pokja Pemilihan, seorang staf mengusulkan pemecahan anggaran menjadi tiga paket Pengadaan Langsung masing-masing Rp160 juta yang dilaksanakan pada bulan yang sama. Berdasarkan Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021, keputusan paling tepat adalah...",
        options: [
          {
            label: "A",
            content:
              "Menyetujui pemecahan paket menjadi tiga paket Rp160 juta karena masing-masing berada di bawah batas Pengadaan Langsung Rp200 juta",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Memecah paket menjadi 10 paket kecil senilai Rp48 juta dan menunjuk langsung penyedia lokal tanpa dokumentasi HPS",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Menolak pemecahan paket karena melanggar larangan pemecahan paket untuk menghindari tender, dan memprioritaskan metode E-Purchasing melalui Katalog Elektronik (jika barang tersedia) atau Tender melalui Pokja Pemilihan",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Mengalihkan seluruh pengadaan laptop menjadi swakelola tipe I yang dikerjakan sendiri oleh pegawai tata usaha",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Melaksanakan Penunjukan Langsung dengan alasan kebutuhan operasional rutin termasuk keadaan darurat bencana",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 20 ayat (2) Perpres No. 16 Tahun 2018 melarang pemaketan yang memecah pengadaan barang/jasa menjadi beberapa paket dengan maksud menghindari tender/seleksi. Untuk barang standar seperti laptop senilai Rp480 juta, satker wajib memprioritaskan E-Purchasing pada Katalog Elektronik (Pasal 50 ayat 5) atau melaksanakan Tender melalui Pokja Pemilihan apabila tidak tersedia di katalog.",
        sourceNote: "Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021 tentang Pengadaan Barang/Jasa Pemerintah",
      },
      {
        orderNumber: 9,
        content:
          "Pada paket pengadaan jasa pemeliharaan berkala pendingin ruangan (AC) kantor senilai Rp175 juta melalui metode Pengadaan Langsung, Pejabat Pembuat Komitmen (PPK) bermaksud langsung mengundang penyedia langganan, melakukan evaluasi penawaran, dan menegosiasikan harga sendiri tanpa melibatkan Pejabat Pengadaan demi menghemat waktu. Evaluasi atas tata kelola pelaku PBJ tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Benar secara prosedur karena untuk paket di bawah Rp200 juta seluruh fungsi pemilihan otomatis melekat pada PPK",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Benar sepanjang penyedia tersebut sudah pernah bekerja sama pada tahun anggaran sebelumnya",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Keliru karena paket jasa lainnya senilai Rp175 juta wajib dilaksanakan melalui Tender Terbuka oleh Pokja Pemilihan",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Benar apabila Bendahara Pengeluaran turut menandatangani berita acara negosiasi bersama PPK",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Melanggar pemisahan kewenangan pelaku PBJ, karena PPK bertugas menyusun spesifikasi teknis/KAK, menetapkan HPS, serta menandatangani dan mengendalikan kontrak, sedangkan proses pemilihan dan negosiasi penyedia Pengadaan Langsung (<= Rp200 juta) adalah kewenangan Pejabat Pengadaan",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021 menerapkan prinsip pemisahan fungsi (segregation of duties) untuk mencegah konflik kepentingan. PPK berwenang pada persiapan dan pelaksanaan kontrak (spesifikasi, HPS, kontrak), sementara persiapan dan pelaksanaan pemilihan penyedia Pengadaan Langsung sampai Rp200 juta merupakan tugas Pejabat Pengadaan.",
        sourceNote: "Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021 (Pasal 11 & Pasal 12)",
      },
      {
        orderNumber: 10,
        content:
          "Dalam persiapan pengadaan mebel ruang pelayanan senilai Rp350 juta melalui E-Purchasing Katalog Elektronik, PPK menemukan dua produk yang memenuhi spesifikasi teknis: Produk X merupakan Produk Dalam Negeri (PDN) buatan Usaha Mikro Kecil (UMK) dengan nilai TKDN 32% dan Bobot Manfaat Perusahaan (BMP) 12%, sedangkan Produk Y merupakan produk impor dengan harga 6% lebih murah. Keputusan pengadaan yang paling tepat sesuai regulasi PBJ adalah...",
        options: [
          {
            label: "A",
            content:
              "Wajib memilih Produk Y impor karena asas efisiensi dalam PBJ selalu mendahulukan harga termurah tanpa syarat lain",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Wajib memprioritaskan dan memilih Produk X (PDN buatan UMK) karena penjumlahan nilai TKDN dan BMP mencapai 44% (memenuhi ambang wajib >= 40%) sekaligus mendukung kewajiban alokasi belanja produk UMK-Koperasi minimal 40%",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Membatalkan E-Purchasing dan membagi pembelian menjadi 50% produk impor serta 50% produk UMK agar adil",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Memilih Produk Y impor karena nilai TKDN Produk X secara tunggal baru 32% belum mencapai 40%",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Mengabaikan Katalog Elektronik dan meminta Pokja Pemilihan mengadakan tender internasional terbuka",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 66 Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021 mewajibkan kementerian/lembaga/perangkat daerah menggunakan Produk Dalam Negeri (PDN) apabila terdapat peserta yang menawarkan barang dengan penjumlahan nilai TKDN dan BMP minimal 40% (di sini 32% + 12% = 44%). Selain itu, Pasal 65 mewajibkan alokasi minimal 40% nilai anggaran belanja barang/jasa untuk produk UMK dan Koperasi hasil produksi dalam negeri.",
        sourceNote: "Perpres No. 16 Tahun 2018 jo. Perpres No. 12 Tahun 2021 (Pasal 65-66 tentang UMK & PDN)",
      },
    ],
  },
  {
    formasiSlug: "pemasyarakatan",
    topicSlug: "skb-pemasyarakatan",
    pkg: {
      slug: "skb-pemasyarakatan-paket-2",
      title: "Latihan SKB Pemasyarakatan (Paket 2: UU 22/2022, Hak Integrasi, SPPN, Kamtib & Anak Binaan)",
      description:
        "10 soal HOTS studi kasus pemasyarakatan: implementasi UU 22/2022 dan kelembagaan Kemenimipas, penghitungan syarat hak integrasi (Remisi, PB, CB, CMB), instrumen SPPN-ISPN dan Litmas Bapas, SOP pengamanan kamtib berbasis HAM, serta perlakuan Anak Binaan dan kelompok rentan.",
      durationMinutes: 15,
    },
    material: {
      slug: "skb-pemasyarakatan-pendalaman-integrasi-pengamanan",
      title: "Pendalaman SKB Pemasyarakatan: UU 22/2022, Hak Integrasi, SPPN, Pengamanan Kamtib & Anak Binaan",
      summary:
        "Materi pendalaman SKB Pemasyarakatan (Kemenimipas) mengupas terobosan UU No. 22 Tahun 2022 tentang Pemasyarakatan, syarat substantif dan administratif hak integrasi, serta operasionalisasi SPPN dan Litmas Bapas. Mencakup pula SOP pengendalian gangguan kamtib berperspektif HAM, perlindungan Anak Binaan di LPKA, dan perlakuan kelompok rentan.",
      estimatedReadMin: 8,
      orderNumber: 59,
      contentMarkdown: `Berlakunya UU No. 22 Tahun 2022 tentang Pemasyarakatan serta penataan kelembagaan di bawah Kementerian Imigrasi dan Pemasyarakatan (Kemenimipas) menandai pergeseran paradigma menuju sistem pemasyarakatan modern berbasis keadilan restoratif, asesmen risiko terukur, dan perlindungan hak asasi manusia.

## 1. Terobosan UU No. 22 Tahun 2022 tentang Pemasyarakatan
UU No. 22 Tahun 2022 mencabut UU No. 12 Tahun 1995 dengan sejumlah pembaruan fundamental:
- **Subjek Layanan:** Mencakup **Tahanan**, **Anak** (yang sedang menjalani proses peradilan di LPAS), dan **Warga Binaan** yang terdiri atas **Narapidana**, **Anak Binaan** (di LPKA), serta **Klien** (dalam bimbingan Bapas).
- **Pemisahan Hak Tanpa Syarat dan Hak Bersyarat:** **Pasal 9** menjamin hak dasar tanpa syarat (ibadah, perawatan jasmani/rohani, pendidikan, kesehatan dan makanan layak, informasi, pengaduan). **Pasal 10** mengatur hak bersyarat (Remisi, Asimilasi, CMK, CB, CMB, PB) dengan **menghapus syarat diskriminatif *justice collaborator*** yang dahulu berlaku bagi tindak pidana tertentu. Seluruh narapidana (kecuali terpidana mati dan seumur hidup) berhak atas hak bersyarat sepanjang berkelakuan baik, aktif mengikuti pembinaan, dan **menunjukkan penurunan tingkat risiko** berdasarkan asesmen.

## 2. Matriks Syarat Substantif dan Administratif Hak Integrasi
Pengusulan hak bersyarat wajib memenuhi syarat administratif (salinan putusan inkracht, register F bersih dari pelanggaran disiplin, laporan **SPPN**, rekomendasi **TPP**, **Litmas Bapas**, dan surat kesanggupan penjamin) serta syarat substantif berikut:

| Program Integrasi | Syarat Masa Pidana Dewasa | Syarat Khusus Anak Binaan / Catatan |
| :--- | :--- | :--- |
| **Remisi** | Minimal menjalani **6 bulan** masa pidana | Anak Binaan minimal **3 bulan** masa pidana |
| **Asimilasi** | Umumnya telah menjalani **1/2 masa pidana** | Membaurkan pembinaan ke masyarakat sesuai asesmen risiko dan Litmas |
| **Pembebasan Bersyarat (PB)** | Minimal **2/3 masa pidana**, dengan ketentuan 2/3 tersebut **paling sedikit 9 bulan** | Anak Binaan minimal **1/2 masa pidana**; syarat Litmas dan penjamin wajib terpenuhi |
| **Cuti Bersyarat (CB)** | Pidana **paling lama 1 tahun 6 bulan**, telah menjalani minimal 2/3 (paling sedikit **6 bulan**) | Jangka waktu CB paling lama 6 bulan |
| **Cuti Menjelang Bebas (CMB)** | Minimal **2/3 masa pidana** (paling sedikit **9 bulan**) | Lama CMB sebesar remisi terakhir, paling lama 6 bulan |

## 3. SPPN, Asesmen Risiko (ISPN/RRI), dan Litmas Bapas
Evaluasi perubahan perilaku narapidana tidak bersifat subjektif, melainkan berbasis instrumen terukur:
- **SPPN (Sistem Penilaian Pembinaan Narapidana):** Dilakukan secara harian/periodik oleh **Wali Pemasyarakatan** atas 4 variabel utama, yakni **Pembinaan Kepribadian**, **Pembinaan Kemandirian**, **Sikap**, dan **Kondisi Mental**. Hasil SPPN menjadi bukti objektif syarat "berkelakuan baik" dan "aktif pembinaan" dalam sidang **Tim Pengamat Pemasyarakatan (TPP)**.
- **ISPN dan RRI:** Instrumen asesmen untuk mengklasifikasikan penempatan narapidana pada Lapas *Super Maximum*, *Maximum*, *Medium*, hingga *Minimum Security* secara progresif sesuai penurunan risikonya.
- **Litmas Bapas:** Disusun oleh **Pembimbing Kemasyarakatan (PK)** untuk menilai latar belakang sosial, kesiapan penjamin, penerimaan masyarakat/korban, dan rekomendasi program integrasi.

## 4. Pengamanan Lapas/Rutan dan Penanganan Gangguan Kamtib
Pengamanan berpedoman pada **3+1 Kunci Pemasyarakatan Maju**: (1) Deteksi dini gangguan kamtib, (2) Berantas narkoba, (3) Sinergi dengan APH, ditambah *Back to Basics* (disiplin SOP). **Penggeledahan** (rutin maupun insidentil/sidak) terhadap badan pengunjung atau warga binaan wajib dilakukan petugas sesama jenis kelamin di ruang tertutup dengan menghormati martabat manusia. Dalam menghadapi gangguan kamtib (perkelahian, kerusuhan, pelarian), petugas berpegang pada prinsip **legalitas, nesesitas, dan proporsionalitas**: mengamankan perimeter dan pintu strategis (P2U/blok), mengevakuasi kelompok rentan, mengutamakan persuasi/negosiasi, melapor berjenjang, dan bersinergi cepat dengan Polri/TNI. Sanksi disiplin (register F hingga sel pengasingan terbatas) wajib melalui pemeriksaan objektif, sidang TPP/keputusan Kalapas, pengawasan medis, serta **dilarang keras disertai penyiksaan fisik**.

## 5. Perlakuan Anak Binaan dan Kelompok Rentan (Pasal 60-62 UU 22/2022)
**Anak Binaan** di LPKA wajib dipisahkan mutlak dari narapidana dewasa, didampingi petugas tanpa pendekatan militeristik, serta dijamin hak pendidikannya dengan **ijazah tanpa mencantumkan identitas LPKA** demi mencegah stigma. Untuk **kelompok rentan** (perempuan hamil/menyusui, lansia, penyandang disabilitas, penderita penyakit kronis), Pasal 60-62 UU 22/2022 menjamin layanan kesehatan khusus dan akomodasi layak; khusus **anak dari tahanan/narapidana perempuan yang dibawa masuk atau lahir di Lapas dapat tinggal bersama ibunya paling lama sampai anak berusia 3 tahun** sebelum diserahkan kepada keluarga/wali atau lembaga pengasuhan.`,
    },
    questions: [
      {
        orderNumber: 1,
        content:
          "Seorang narapidana tindak pidana narkotika dengan vonis 7 tahun penjara telah menjalani 2 tahun masa pidana, tidak pernah tercatat pelanggaran pada register F, aktif mengikuti program pembinaan kepribadian dan kemandirian (skor SPPN baik), serta hasil asesmen risiko menunjukkan penurunan dari kategori tinggi ke sedang. Namun, seorang staf registrasi menolak memproses usulan Remisi Umumnya dengan alasan pemohon tidak memiliki surat keterangan *Justice Collaborator* (JC) dari aparat penegak hukum. Analisis hukum yang paling tepat sesuai UU No. 22 Tahun 2022 adalah...",
        options: [
          {
            label: "A",
            content:
              "Penolakan staf registrasi sudah tepat karena seluruh narapidana narkotika tetap wajib melampirkan surat JC sebelum menerima remisi",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Narapidana tindak pidana narkotika secara mutlak dicabut hak remisinya sepanjang masa pidana berlangsung",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Remisi hanya dapat diberikan apabila narapidana telah menjalani minimal 2/3 masa pidana meski sudah berperilaku baik",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Staf registrasi cukup mengganti syarat JC dengan pembayaran denda tambahan ke kas internal Lapas",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Penolakan tersebut keliru karena Pasal 10 UU No. 22 Tahun 2022 telah menghapus syarat diskriminatif *justice collaborator*; pemberian hak bersyarat seperti remisi didasarkan pada syarat berkelakuan baik, aktif mengikuti pembinaan, dan penurunan tingkat risiko secara objektif",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Pasal 10 UU No. 22 Tahun 2022 tentang Pemasyarakatan menyetarakan akses hak bersyarat (remisi, asimilasi, PB, CB, CMB) bagi seluruh narapidana (kecuali terpidana mati dan seumur hidup) dengan menghapus syarat khusus justice collaborator yang dahulu diatur PP No. 99 Tahun 2012. Selama syarat berkelakuan baik, aktif mengikuti pembinaan, dan penurunan tingkat risiko terpenuhi, usulan remisi wajib diproses.",
        sourceNote: "UU No. 22 Tahun 2022 tentang Pemasyarakatan (Pasal 10) & Permenkumham No. 7 Tahun 2022",
      },
      {
        orderNumber: 2,
        content:
          "Seorang narapidana dewasa dijatuhi pidana penjara 1 tahun (12 bulan) tanpa pidana denda subsider. Setelah menjalani 8 bulan masa pidana (tepat 2/3 dari 12 bulan), ia dinilai berkelakuan baik, aktif mengikuti pembinaan, serta didukung Litmas Bapas dan penjamin keluarga yang sah. Ketika pihak keluarga meminta pengusulan Pembebasan Bersyarat (PB) dan Cuti Bersyarat (CB), program integrasi yang memenuhi syarat substantif sesuai peraturan pemasyarakatan adalah...",
        options: [
          {
            label: "A",
            content:
              "Pembebasan Bersyarat (PB), karena 2/3 masa pidana sebesar 8 bulan sudah melampaui batas minimal 6 bulan",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Cuti Menjelang Bebas (CMB), karena batas minimal menjalani masa pidana untuk CMB cukup 6 bulan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Cuti Bersyarat (CB), karena vonisnya tidak lebih dari 1 tahun 6 bulan dan telah menjalani 2/3 masa pidana minimal 6 bulan (8 bulan), sedangkan PB dan CMB mensyaratkan 2/3 masa pidana paling sedikit 9 bulan",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Tidak memenuhi syarat program integrasi apa pun karena seluruh program integrasi baru dapat diajukan setelah menjalani 12 bulan penuh",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Asimilasi luar tembok penuh selama 12 bulan tanpa perlu pendampingan dan pengawasan Bapas",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan ketentuan syarat substantif hak integrasi (UU No. 22 Tahun 2022 jo. Permenkumham No. 7 Tahun 2022/16 Tahun 2023), PB dan CMB mensyaratkan telah menjalani 2/3 masa pidana dengan ketentuan 2/3 tersebut paling sedikit 9 bulan. Untuk narapidana berpidana paling lama 1 tahun 6 bulan dengan 2/3 masa pidana = 8 bulan (>= 6 bulan), program integrasi yang tepat adalah Cuti Bersyarat (CB).",
        sourceNote: "UU No. 22 Tahun 2022 & Permenkumham No. 7 Tahun 2022 jo. Permenkumham No. 16 Tahun 2023",
      },
      {
        orderNumber: 3,
        content:
          "Menjelang pelaksanaan sidang Tim Pengamat Pemasyarakatan (TPP) untuk membahas usulan hak integrasi 15 orang narapidana, seorang Wali Pemasyarakatan diminta menyajikan bukti perkembangan perilaku harian yang terukur guna memverifikasi syarat 'berkelakuan baik dan aktif mengikuti program pembinaan'. Instrumen baku beserta empat variabel penilaian yang wajib digunakan Wali Pemasyarakatan adalah...",
        options: [
          {
            label: "A",
            content:
              "Laporan lisan kepala kamar hunian yang menilai kekayaan keluarga, lamanya vonis, usia, dan tingkat pendidikan formal",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Daftar absensi kunjungan keluarga dan total belanja narapidana di koperasi Lapas selama tiga bulan terakhir",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Surat keterangan berkelakuan baik dari sesama narapidana dalam satu blok hunian tanpa verifikasi petugas",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Sistem Penilaian Pembinaan Narapidana (SPPN) yang mencatat perkembangan perilaku secara objektif pada empat variabel: pembinaan kepribadian, pembinaan kemandirian, sikap, dan kondisi mental",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Hasil survei kepuasan pengunjung yang diisi secara acak pada loket pendaftaran kunjungan harian",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Sistem Penilaian Pembinaan Narapidana (SPPN) merupakan instrumen resmi Ditjen Pemasyarakatan yang dioperasionalkan Wali Pemasyarakatan untuk menilai perilaku narapidana secara terukur dan akuntabel. Penilaian SPPN mencakup empat variabel utama: pembinaan kepribadian, pembinaan kemandirian, sikap, dan kondisi mental sebagai bahan pertimbangan objektif sidang TPP.",
        sourceNote: "Keputusan Dirjen Pemasyarakatan tentang Sistem Penilaian Pembinaan Narapidana (SPPN)",
      },
      {
        orderNumber: 4,
        content:
          "Pada sidang TPP Lapas untuk usulan Pembebasan Bersyarat (PB) seorang narapidana kasus penganiayaan berat, seluruh berkas internal Lapas (2/3 pidana >= 9 bulan, register F bersih, skor SPPN sangat baik) telah lengkap. Akan tetapi, hasil Penelitian Kemasyarakatan (Litmas) dari Pembimbing Kemasyarakatan Bapas mengungkap bahwa masyarakat lingkungan asal masih menolak keras kepulangan pelaku dan alamat penjamin keluarga tidak dapat diverifikasi di lapangan. Keputusan sidang TPP yang paling akuntabel adalah...",
        options: [
          {
            label: "A",
            content:
              "Tetap meloloskan usulan PB secara paksa dengan mengabaikan hasil Litmas Bapas karena penilaian internal Lapas lebih mengikat",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Menunda persetujuan usulan PB sambil berkoordinasi dengan Bapas untuk melakukan pendekatan restoratif ke masyarakat/korban dan menyiapkan penjamin alternatif yang sah serta terverifikasi, karena Litmas Bapas adalah syarat esensial kesiapan reintegrasi",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Mencabut seluruh hak remisi yang pernah diperoleh narapidana sebelumnya sebagai sanksi atas penolakan warga",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Meminta narapidana menunjuk salah seorang petugas Lapas sebagai penjamin pribadi agar berkas segera cair",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Memindahkan narapidana ke sel pengasingan agar tidak lagi mengajukan permohonan PB hingga bebas murni",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Berdasarkan UU No. 22 Tahun 2022, Litmas yang disusun Pembimbing Kemasyarakatan (PK) Bapas merupakan komponen fundamental dalam menentukan kesiapan sosial, kelayakan penjamin, dan keamanan reintegrasi klien ke masyarakat. Ketika penjamin belum valid dan masyarakat menolak, TPP wajib menunda usulan PB dan mendorong mediasi restoratif serta pencarian penjamin alternatif yang sah.",
        sourceNote: "UU No. 22 Tahun 2022 tentang Pemasyarakatan & Permenkumham tentang Litmas Bapas",
      },
      {
        orderNumber: 5,
        content:
          "Seorang narapidana kasus jaringan peredaran narkotika lintas provinsi ditempatkan di Lapas *Super Maximum Security* selama dua tahun pertama. Selama pembinaan, ia menunjukkan kepatuhan konsisten, tidak pernah melanggar tata tertib, mengikuti konseling perubahan perilaku dengan tekun, dan hasil asesmen ulang menggunakan instrumen ISPN serta RRI oleh asesor membuktikan penurunan tingkat risiko secara signifikan. Tindak lanjut pembinaan sesuai konsep revitalisasi penyelenggaraan pemasyarakatan adalah...",
        options: [
          {
            label: "A",
            content:
              "Mengajukan rekomendasi melalui sidang TPP untuk memindahkan narapidana secara bertahap (progresif) ke Lapas *Maximum Security* agar memperoleh program pembinaan lanjutan sesuai penurunan risikonya",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Mempertahankannya secara permanen di sel *one man one cell* Lapas *Super Maximum Security* hingga hari bebas murni meski risikonya turun",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Langsung memindahkannya ke Lapas *Minimum Security* terbuka tanpa melalui tahapan *Maximum* dan *Medium Security*",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menghentikan asesmen RRI/ISPN pada tahun berikutnya karena skor penurunan risiko bersifat tetap seumur hidup",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Mengembalikan narapidana tersebut ke Rumah Tahanan Negara (Rutan) agar dapat berbaur dengan tahanan baru",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Revitalisasi pemasyarakatan dalam Permenkumham No. 35 Tahun 2018 dan UU No. 22 Tahun 2022 menerapkan sistem pembinaan progresif berbasis penurunan tingkat risiko (ISPN/RRI). Narapidana di Lapas Super Maximum Security yang terbukti mengalami penurunan risiko secara terukur dapat direkomendasikan melalui sidang TPP untuk dipindahkan bertahap ke tingkat keamanan berikutnya (Maximum -> Medium -> Minimum Security).",
        sourceNote: "Permenkumham No. 35 Tahun 2018 tentang Revitalisasi Penyelenggaraan Pemasyarakatan & UU 22/2022",
      },
      {
        orderNumber: 6,
        content:
          "Unit deteksi dini pemasyarakatan menerima informasi intelijen akurat bahwa seorang pengunjung perempuan akan menyelundupkan telepon genggam berukuran mini dan paket sabu yang disembunyikan di dalam pakaian saat layanan kunjungan siang hari. Tindakan operasional petugas di Pengamanan Pintu Utama (P2U) yang paling sesuai SOP pengamanan dan prinsip penghormatan HAM adalah...",
        options: [
          {
            label: "A",
            content:
              "Melakukan penggeledahan badan secara langsung oleh petugas laki-laki di ruang tunggu terbuka agar menimbulkan efek jera bagi pengunjung lain",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Membiarkan pengunjung masuk terlebih dahulu ke blok hunian lalu membubarkan seluruh layanan kunjungan tanpa memeriksa barang bawaan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Melakukan penggeledahan badan dan barang secara teliti di ruang penggeledahan tertutup oleh petugas perempuan dengan tetap menjunjung martabat pengunjung, membuat berita acara pengamanan barang bukti, lalu segera menyerahkan temuan narkotika beserta terduga pelaku kepada Penyidik Polri",
            scoreWeight: 5,
          },
          {
            label: "D",
            content:
              "Menyita barang terlarang secara diam-diam dan memusnahkannya sendiri di pos P2U tanpa laporan agar nama baik Lapas terjaga",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Menahan pengunjung tersebut di dalam sel tahanan Lapas selama 7 hari untuk diinterogasi langsung oleh regu jaga",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Sesuai standar 3+1 Kunci Pemasyarakatan Maju (deteksi dini, berantas narkoba, sinergi APH, Back to Basics) serta SOP Pengamanan Lapas/Rutan dan Nelson Mandela Rules, penggeledahan badan wajib dilakukan petugas sesama jenis kelamin di ruang tertutup secara bermartabat. Apabila ditemukan narkotika, petugas wajib mengamankan barang bukti dengan berita acara dan segera berkoordinasi/menyerahkan ke Penyidik Polri.",
        sourceNote: "UU No. 22 Tahun 2022 & Permenkumham tentang Penyelenggaraan Pengamanan pada Lapas dan Rutan",
      },
      {
        orderNumber: 7,
        content:
          "Pada sore hari, terjadi bentrokan antar dua kelompok narapidana di lapangan olahraga blok hunian sebuah Lapas berkapasitas padat, dan beberapa warga binaan mulai mematahkan peralatan olahraga sebagai benda tumpul. Langkah komando awal Kepala Kesatuan Pengamanan Lapas (Ka. KPLP) yang paling tepat sesuai SOP penanggulangan gangguan keamanan dan ketertiban (kamtib) adalah...",
        options: [
          {
            label: "A",
            content:
              "Membuka seluruh pintu blok hunian lain agar narapidana lain ikut melerai perkelahian secara massal",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Langsung melepaskan tembakan peluru tajam ke arah kerumunan tanpa peringatan guna menghentikan bentrokan seketika",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Meninggalkan seluruh pos P2U dan menara pengawas agar seluruh petugas berkumpul tanpa pengamanan di tengah lapangan",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Menunda pelaporan kepada Kalapas dan aparat Polri selama 24 jam agar insiden tidak diketahui publik",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Mengamankan perimeter, P2U, dan penguncian blok strategis (*lockdown*), mengevakuasi petugas serta warga binaan rentan, menempuh pendekatan persuasif/negosiasi secara proporsional, sambil melapor berjenjang kepada Kalapas dan meminta dukungan cepat Polri/TNI apabila eskalasi melampaui kapasitas internal",
            scoreWeight: 5,
          },
        ],
        explanation:
          "Penanganan gangguan kamtib di Lapas/Rutan memedomani prinsip legalitas, nesesitas, dan proporsionalitas. Prioritas pertama adalah mencegah pelarian dan meluasnya kerusuhan (pengamanan P2U, perimeter, penguncian blok lain, dan penyelamatan warga binaan rentan), dilanjutkan upaya persuasif terukur, laporan berjenjang ke Kalapas/Kanwil/Ditjenpas, serta sinergi bantuan pengamanan cepat Polri/TNI.",
        sourceNote: "UU No. 22 Tahun 2022 (Pasal 67-71 tentang Pengamanan) & SOP Penindakan Gangguan Kamtib",
      },
      {
        orderNumber: 8,
        content:
          "Saat penggeledahan insidentil kamar hunian, petugas menemukan sebuah telepon genggam disembunyikan oleh seorang narapidana. Tanpa membuat berita acara pemeriksaan, tanpa sidang TPP, dan tanpa pengecekan dokter, seorang oknum regu pengamanan langsung memukul narapidana tersebut dan menguncinya di sel pengasingan (*straf sel*) selama 14 hari berturut-turut. Evaluasi hukum pemasyarakatan terhadap tindakan oknum petugas tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Dibenarkan karena kepemilikan ponsel ilegal merupakan pelanggaran berat sehingga petugas berhak memberikan hukuman fisik spontan",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Melanggar UU No. 22 Tahun 2022 dan prinsip HAM, karena penjatuhan hukuman disiplin (pencatatan register F hingga penempatan pada sel pengasingan terbatas) wajib melalui pemeriksaan objektif, keputusan Kalapas/sidang TPP, pengawasan kesehatan medis, serta bebas dari segala bentuk penyiksaan fisik",
            scoreWeight: 5,
          },
          {
            label: "C",
            content:
              "Sah selama narapidana tersebut tidak mengajukan gugatan tertulis ke Pengadilan Tata Usaha Negara",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Hanya melanggar tata tertib administrasi ringan karena lamanya sel pengasingan di bawah satu bulan",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Dapat dibenarkan apabila oknum petugas tersebut langsung menghancurkan barang bukti ponsel agar tidak perlu dicatat di register F",
            scoreWeight: 0,
          },
        ],
        explanation:
          "UU No. 22 Tahun 2022 dan aturan tata tertib Lapas/Rutan secara tegas melarang penyiksaan, pemukulan, atau perlakuan tidak manusiawi terhadap warga binaan. Penjatuhan hukuman disiplin berat seperti tutupan sunyi/pengasingan terbatas wajib melalui Berita Acara Pemeriksaan (BAP), pertimbangan TPP, keputusan resmi Kalapas, batas waktu terukur, serta pemantauan kesehatan oleh tenaga medis.",
        sourceNote: "UU No. 22 Tahun 2022 tentang Pemasyarakatan & Permenkumham tentang Tata Tertib Lapas/Rutan",
      },
      {
        orderNumber: 9,
        content:
          "Seorang Anak Binaan berusia 16 tahun menjalani pidana pembinaan selama 1 tahun 4 bulan (16 bulan) di Lembaga Pembinaan Khusus Anak (LPKA). Ia berkelakuan baik, aktif mengikuti pendidikan kesetaraan SMA di dalam LPKA, dan telah menjalani 4 bulan pembinaan menjelang peringatan Hari Anak Nasional. Ketentuan hak integrasi dan perlindungan pendidikan yang berlaku bagi Anak Binaan tersebut adalah...",
        options: [
          {
            label: "A",
            content:
              "Sudah memenuhi syarat masa pidana minimal 3 bulan untuk diusulkan Remisi Anak, berhak memperoleh ijazah resmi tanpa mencantumkan identitas LPKA, serta kelak dapat diusulkan Pembebasan Bersyarat setelah menjalani 1/2 masa pidana",
            scoreWeight: 5,
          },
          {
            label: "B",
            content:
              "Belum dapat diusulkan remisi karena syarat minimal masa pidana bagi Anak Binaan sama dengan dewasa, yakni 6 bulan",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Baru dapat diusulkan Pembebasan Bersyarat setelah menjalani minimal 2/3 masa pidana (paling sedikit 9 bulan) dan ijazahnya wajib mencantumkan stempel LPKA",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Dapat dipindahkan sementara ke blok narapidana dewasa di Lapas terdekat apabila ruang kelas LPKA sedang direnovasi",
            scoreWeight: 0,
          },
          {
            label: "E",
            content:
              "Hak pendidikan formalnya ditangguhkan sampai masa pidana selesai agar fokus pada pembinaan fisik kedisiplinan",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Sesuai UU No. 22 Tahun 2022 dan UU No. 11 Tahun 2012 (SPPA), perlakuan terhadap Anak Binaan di LPKA mengutamakan kepentingan terbaik bagi anak: syarat minimal Remisi Anak adalah 3 bulan (lebih ringan dari dewasa 6 bulan), Pembebasan Bersyarat setelah 1/2 masa pidana (dewasa 2/3), wajib dipisah mutlak dari dewasa, dan ijazah pendidikan tidak boleh mencantumkan identitas LPKA guna mencegah stigma sosial.",
        sourceNote: "UU No. 22 Tahun 2022 tentang Pemasyarakatan (Pasal 12-13) & UU No. 11 Tahun 2012 tentang SPPA",
      },
      {
        orderNumber: 10,
        content:
          "Seorang narapidana perempuan yang sedang menjalani pidana penjara 5 tahun di Lapas Perempuan melahirkan seorang bayi di rumah sakit rujukan. Setelah ibu dan bayi kembali ke Lapas dalam kondisi sehat, petugas registrasi menanyakan batas waktu pengasuhan bayi bersama ibunya di dalam Lapas sesuai regulasi terbaru. Ketentuan yang paling tepat berdasarkan Pasal 62 UU No. 22 Tahun 2022 tentang Pemasyarakatan adalah...",
        options: [
          {
            label: "A",
            content:
              "Bayi wajib langsung dipisahkan dari ibunya tepat setelah berusia 40 hari demi menjaga ketertiban kamar hunian",
            scoreWeight: 0,
          },
          {
            label: "B",
            content:
              "Bayi dapat tinggal bersama ibunya di dalam Lapas hingga ibu selesai menjalani seluruh sisa masa pidana 5 tahun",
            scoreWeight: 0,
          },
          {
            label: "C",
            content:
              "Bayi hanya diperbolehkan tinggal bersama ibunya paling lama sampai berusia 1 tahun tanpa alokasi makanan tambahan khusus",
            scoreWeight: 0,
          },
          {
            label: "D",
            content:
              "Bayi dapat tinggal bersama ibunya di Lapas paling lama sampai anak berusia 3 tahun dengan pemenuhan makanan tambahan dan layanan kesehatan khusus, lalu diserahkan kepada keluarga/wali atau lembaga pengasuhan dengan pendampingan pihak terkait",
            scoreWeight: 5,
          },
          {
            label: "E",
            content:
              "Status bayi dicatat sebagai Anak Binaan baru dalam register Lapas sehingga baru dapat keluar setelah sidang TPP",
            scoreWeight: 0,
          },
        ],
        explanation:
          "Pasal 62 ayat (1) UU No. 22 Tahun 2022 memperbarui ketentuan lama (2 tahun pada PP 32/1999) menjadi paling lama sampai anak berusia 3 (tiga) tahun bagi anak dari tahanan/narapidana perempuan yang dibawa masuk atau lahir di Rutan/Lapas. Selama berada bersama ibunya, negara menjamin ruang khusus, makanan tambahan, dan layanan kesehatan layak sebelum diserahkan kepada keluarga atau lembaga pengasuhan.",
        sourceNote: "UU No. 22 Tahun 2022 tentang Pemasyarakatan (Pasal 60-62 tentang Kelompok Rentan)",
      },
    ],
  },
];

