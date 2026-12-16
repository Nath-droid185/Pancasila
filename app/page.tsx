"use client";
import Image from "next/image";
import React, { startTransition, useState, useEffect, useRef, useCallback } from "react";

// --- TIPE DATA ---
interface QuizQuestion {
  id: string;
  q: string;
  options: string[];
  answer: number;
  doomLesson: string;
}

interface SilaItem {
  id: number;
  nomor: string;
  judul: string;
  lambangNama: string;
  maknaLambang: string;
  ringkasan: string;
  detail: string;
  eraModern: string[];
  quizzes: QuizQuestion[];
}

// --- DATA KRONOLOGI SEJARAH ---
const SEJARAH_TIMELINE = [
  {
    id: "bpupki",
    tanggal: "29 Mei – 1 Juni 1945",
    fase: "Sidang BPUPKI Pertama",
    tokoh: "Moh. Yamin, Soepomo, Ir. Soekarno",
    fakta:
      "Perumusan fondasi filosofis negara merdeka. Pada 1 Juni 1945, Ir. Soekarno menyampaikan pidato tanpa teks yang merumuskan lima prinsip dasar bernama 'Pancasila' sebagai Weltanschauung (pandangan hidup bangsa)."
  },
  {
    id: "jakarta",
    tanggal: "22 Juni 1945",
    fase: "Piagam Jakarta (Jakarta Charter)",
    tokoh: "Panitia Sembilan",
    fakta:
      "Kompromi historis antara golongan kebangsaan dan golongan Islam menghasilkan rancangan Pembukaan UUD. Sila pertama berbunyi 'Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya'."
  },
  {
    id: "ppki",
    tanggal: "18 Agustus 1945",
    fase: "Pengesahan Konstitusional PPKI",
    tokoh: "Moh. Hatta & Tokoh Lintas Wilayah",
    fakta:
      "Sehari setelah Proklamasi, demi mencegah disintegrasi wilayah Indonesia Timur yang majemuk, tujuh kata pada Sila Pertama diubah menjadi 'Ketuhanan Yang Maha Esa' atas prakarsa Moh. Hatta."
  }
];

// --- DATA PERBANDINGAN LINTAS ERA ---
const PERBANDINGAN_ERA = [
  {
    id: "orla",
    era: "Orde Lama (1945–1966)",
    fokus: "Ideologi Revolusioner & Pemersatu",
    implementasi:
      "Pancasila diposisikan sebagai alat pemersatu di tengah ancaman pemberontakan bersenjata (DI/TII, PRRI/Permesta) serta fondasi politik luar negeri Bebas-Aktif dalam Konferensi Asia-Afrika 1955.",
    buktiKonkret:
      "Dekrit Presiden 5 Juli 1959 yang memberlakukan kembali UUD 1945 dan Pancasila setelah Konstituante mengalami kebuntuan merumuskan dasar negara."
  },
  {
    id: "orba",
    era: "Orde Baru (1966–1998)",
    fokus: "Asas Tunggal & Stabilitas Nasional",
    implementasi:
      "Pancasila dijadikan satu-satunya asas bagi seluruh partai politik dan organisasi kemasyarakatan untuk meredam konflik ideologi, disertai program penataran terpusat.",
    buktiKonkret:
      "Ketetapan MPR No. II/MPR/1978 tentang Pedoman Penghayatan dan Pengamalan Pancasila (P4) dan UU No. 8 Tahun 1985 tentang Asas Tunggal Ormas."
  },
  {
    id: "reformasi",
    era: "Era Reformasi (1998–2015)",
    fokus: "Demokratisasi, HAM & Konstitusi",
    implementasi:
      "Pencabutan P4 dan Asas Tunggal, penegakan kebebasan pers, pemilu langsung, serta penguatan Sila ke-4 dan ke-5 melalui desentralisasi otonomi daerah.",
    buktiKonkret:
      "Amandemen UUD 1945 (1999–2002) yang mengadopsi bab khusus Hak Asasi Manusia (Pasal 28A–28J) dan pembentukan Mahkamah Konstitusi (MK)."
  },
  {
    id: "digital",
    era: "Era Digital & AI (2016–Sekarang)",
    fokus: "Etika Algoritma & Kedaulatan Data",
    implementasi:
      "Medan ujian berpindah ke ruang siber: melawan polarisasi ruang gema (echo chamber), disinformasi deepfake AI, judi daring, hingga ketimpangan akses internet.",
    buktiKonkret:
      "Pembentukan BPIP (Perpres No. 7/2018), UU Perlindungan Data Pribadi (UU No. 27/2022), dan program Literasi Digital Nasional."
  }
];

// --- DATA HIERARKI SUMBER HUKUM (UU NO. 12/2011) ---
const HIERARKI_HUKUM = [
  {
    level: "PUNCAK (STAATSFUNDAMENTALNORM)",
    nama: "Pancasila",
    keterangan:
      "Sumber dari segala sumber hukum negara (Pasal 2 UU No. 12 Tahun 2011). Seluruh norma hukum di bawahnya tidak boleh bertentangan dengan nilai kelima sila."
  },
  {
    level: "TINGKAT 1",
    nama: "UUD Negara Republik Indonesia Tahun 1945",
    keterangan:
      "Hukum dasar tertulis tertinggi yang menjabarkan nilai-nilai Pancasila ke dalam pasal-pasal konstitusional."
  },
  {
    level: "TINGKAT 2",
    nama: "Ketetapan MPR (TAP MPR)",
    keterangan:
      "Putusan Majelis Permusyawaratan Rakyat yang masih berlaku dan memiliki kekuatan hukum mengikat secara nasional."
  },
  {
    level: "TINGKAT 3",
    nama: "Undang-Undang (UU) / Perppu",
    keterangan:
      "Dibentuk oleh DPR dengan persetujuan bersama Presiden (atau ditetapkan Presiden dalam kegentingan memaksa)."
  },
  {
    level: "TINGKAT 4–7",
    nama: "PP • Perpres • Perda Provinsi • Perda Kab/Kota",
    keterangan:
      "Peraturan pelaksana teknis dari tingkat pusat hingga daerah yang wajib tunduk pada aturan di atasnya (asas Lex Superior Derogat Legi Inferiori)."
  }
];

// --- DATA PERBANDINGAN IDEOLOGI DUNIA ---
const PERBANDINGAN_IDEOLOGI = [
  {
    aspek: "Kedudukan Individu & Negara",
    pancasila:
      "Monodualisme: Keseimbangan harmonis antara hak asasi individu dan tanggung jawab sosial terhadap bangsa.",
    liberalisme:
      "Individualisme mutlak: Kebebasan individu adalah nilai tertinggi; peran negara dibatasi seminimal mungkin.",
    komunisme:
      "Kolektivisme otoriter: Kepentingan negara/partai tunggal mutlak di atas hak milik dan kebebasan individu."
  },
  {
    aspek: "Sistem Ekonomi",
    pancasila:
      "Ekonomi Kerakyatan (Pasal 33 UUD 1945): Cabang produksi penting dikuasai negara untuk kemakmuran rakyat, menolak monopoli.",
    liberalisme:
      "Kapitalisme Pasar Bebas: Mekanisme pasar menentukan segalanya; kepemilikan modal swasta tanpa batas.",
    komunisme:
      "Etatisme Terpusat: Seluruh alat produksi dimiliki mutlak oleh negara; penghapusan hak milik pribadi."
  },
  {
    aspek: "Agama & Spiritualitas",
    pancasila:
      "Negara Berketuhanan (Sila 1): Menjamin kemerdekaan tiap penduduk memeluk agama dan beribadat tanpa paksaan.",
    liberalisme:
      "Sekularisme: Pemisahan tegas antara urusan agama dan urusan publik/negara; bebas beragama maupun ateis.",
    komunisme:
      "Ateisme Historis: Agama dipandang sebagai penghambat revolusi kelas dan dibatasi ketat oleh negara."
  }
];

// --- DATA 5 SILA & BANK KUIS ---
const SILA_DATA: SilaItem[] = [
  {
    id: 1,
    nomor: "SILA 1",
    judul: "Ketuhanan Yang Maha Esa",
    lambangNama: "Bintang Tunggal Bersudut Lima",
    maknaLambang:
      "Cahaya kerohanian yang dipancarkan Tuhan kepada setiap manusia di atas latar perisai hitam yang melambangkan warna alam asli.",
    ringkasan:
      "Fondasi moral dan spiritual yang menjamin kemerdekaan beragama serta toleransi aktif tanpa paksaan.",
    detail:
      "Indonesia bukan negara teokrasi (berdasarkan satu agama tertentu) dan bukan negara sekuler yang menyingkirkan nilai ketuhanan dari ruang publik. Sila ke-1 menuntut pengakuan hak kebebasan beribadah sekaligus larangan menggunakan sentimen agama untuk merendahkan martabat sesama warga.",
    eraModern: [
      "Menolak penyebaran ujaran kebencian berbasis SARA di kolom komentar media sosial dan grup pesan instan.",
      "Menghormati ruang ibadah dan hari besar keagamaan rekan kerja/kampus di lingkungan digital maupun fisik.",
      "Memverifikasi kebenaran informasi (tabayyun/cek fakta) sebelum menyebarkan isu sensitif keagamaan."
    ],
    quizzes: [
      {
        id: "s1-q1",
        q: "Mengapa tujuh kata dalam Piagam Jakarta diubah menjadi 'Ketuhanan Yang Maha Esa' pada 18 Agustus 1945?",
        options: [
          "Karena tekanan militer dari tentara Sekutu yang mendarat di Jakarta",
          "Demi menjaga persatuan dan mencegah perpecahan wilayah Indonesia bagian Timur",
          "Karena sistem pemerintahan Indonesia berubah menjadi negara sekuler murni",
          "Untuk menyesuaikan dengan konstitusi kerajaan Belanda"
        ],
        answer: 1,
        doomLesson:
          "Sejarah mencatat: persatuan nasional lebih utama daripada ego sektarian. Moh. Hatta memfasilitasi perubahan ini agar seluruh Nusantara tetap bersatu."
      },
      {
        id: "s1-q2",
        q: "Manakah praktik di era digital yang paling selaras dengan pengamalan Sila Pertama?",
        options: [
          "Memblokir akun teman yang berbeda keyakinan tanpa alasan jelas",
          "Menyebarkan potongan ceramah provokatif demi mengejar engagement",
          "Memverifikasi kebenaran informasi sebelum membagikan isu sensitif keagamaan",
          "Memaksakan aturan ibadah pribadi kepada seluruh anggota komunitas daring"
        ],
        answer: 2,
        doomLesson:
          "Ketuhanan tanpa akal sehat dan verifikasi fakta hanya melahirkan fitnah digital."
      },
      {
        id: "s1-q3",
        q: "Dalam negara Pancasila, bagaimana hubungan antara negara dan agama?",
        options: [
          "Negara berhak memaksa warga memilih salah satu agama resmi",
          "Negara menjamin kemerdekaan tiap penduduk untuk memeluk agama dan beribadat",
          "Negara melarang segala bentuk simbol keagamaan di ruang publik",
          "Hukum positif sepenuhnya digantikan oleh hukum adat lokal"
        ],
        answer: 1,
        doomLesson:
          "Pasal 29 ayat (2) UUD 1945 menegaskan jaminan kemerdekaan beragama, bukan pemaksaan negara."
      }
    ]
  },
  {
    id: 2,
    nomor: "SILA 2",
    judul: "Kemanusiaan Yang Adil dan Beradab",
    lambangNama: "Rantai Emas (Mata Rantai Persegi & Lingkaran)",
    maknaLambang:
      "Mata rantai persegi melambangkan laki-laki dan lingkaran melambangkan perempuan yang saling berkaitan erat membentuk generasi penerus bangsa.",
    ringkasan:
      "Pengakuan kesetaraan martabat manusia, perlindungan hak asasi, dan keadaban etis dalam bertindak.",
    detail:
      "Kemanusiaan yang adil berarti memperlakukan manusia sesuai harkat dan martabatnya tanpa diskriminasi status sosial, ras, atau gender. Beradab berarti memiliki tata krama, empati, serta kepatuhan pada norma kemanusiaan universal.",
    eraModern: [
      "Melawan perundungan siber (cyberbullying), doxxing, dan pelecehan di ruang digital.",
      "Menjaga etika penggunaan AI agar tidak membuat deepfake yang merusak reputasi dan martabat orang lain.",
      "Berempati terhadap korban bencana atau krisis kemanusiaan melalui donasi digital yang terverifikasi."
    ],
    quizzes: [
      {
        id: "s2-q1",
        q: "Apa makna filosofis dari bentuk mata rantai persegi dan lingkaran pada lambang Sila Kedua?",
        options: [
          "Simbol kekuatan industri berat dan pertahanan militer negara",
          "Hubungan timbal balik yang setara antara laki-laki dan perempuan dalam kemanusiaan",
          "Pembagian kelas sosial antara pemimpin dan rakyat biasa",
          "Ikatan perdagangan internasional dengan negara tetangga"
        ],
        answer: 1,
        doomLesson:
          "Persegi dan lingkaran adalah simbol kesetaraan gender dan ikatan kemanusiaan yang tak terputus."
      },
      {
        id: "s2-q2",
        q: "Penggunaan teknologi AI untuk memalsukan wajah seseorang dalam konten negatif melanggar Sila Kedua karena...",
        options: [
          "Mengurangi kecepatan koneksi internet nasional",
          "Merampas martabat, privasi, dan hak asasi manusia secara tidak beradab",
          "Membuat harga perangkat keras komputer menjadi mahal",
          "Bertentangan dengan sistem pemilu proporsional terbuka"
        ],
        answer: 1,
        doomLesson:
          "Kecerdasan buatan tanpa adab kemanusiaan hanyalah senjata penindasan baru."
      },
      {
        id: "s2-q3",
        q: "Sikap 'tepa selira' dalam Sila Kedua memiliki arti...",
        options: [
          "Selalu mengutamakan keuntungan pribadi di atas kepentingan umum",
          "Mampu merasakan dan menghormati perasaan orang lain sehingga tidak bertindak semena-mena",
          "Menyerahkan seluruh tanggung jawab sosial kepada aparat pemerintah",
          "Menghindari pergaulan dengan masyarakat dari latar belakang berbeda"
        ],
        answer: 1,
        doomLesson:
          "Tepa selira adalah rem moral agar kekuatan atau kebebasanmu tidak melukai hak orang lain."
      }
    ]
  },
  {
    id: 3,
    nomor: "SILA 3",
    judul: "Persatuan Indonesia",
    lambangNama: "Pohon Beringin",
    maknaLambang:
      "Pohon besar berakar tunggang kuat ke dalam tanah (persatuan kokoh) dengan akar gantung yang menjulur melambangkan keragaman suku dan budaya yang bernaung di bawah Indonesia.",
    ringkasan:
      "Menempatkan keutuhan dan keselamatan bangsa di atas kepentingan pribadi, kelompok, maupun algoritma polarisasi.",
    detail:
      "Persatuan Indonesia berlandaskan prinsip Bhinneka Tunggal Ika—persatuan yang menghargai keragaman, bukan penyeragaman paksa. Sila ini menuntut kesadaran nasionalisme yang rasional dan cinta tanah air.",
    eraModern: [
      "Mewaspadai 'echo chamber' algoritma media sosial yang sengaja memecah belah masyarakat menjadi kubu-kubu ekstrem.",
      "Mendukung produk kreatif, UMKM, dan talenta digital lokal Indonesia di pasar global.",
      "Menggunakan bahasa Indonesia yang baik di ruang publik tanpa merendahkan bahasa daerah."
    ],
    quizzes: [
      {
        id: "s3-q1",
        q: "Apa makna akar gantung yang menjulur pada lambang Pohon Beringin Sila Ketiga?",
        options: [
          "Ketergantungan ekonomi Indonesia pada pinjaman luar negeri",
          "Keragaman suku, budaya, dan agama yang tetap bernaung dalam satu kesatuan Indonesia",
          "Sistem birokrasi pemerintahan yang bertingkat-tingkat",
          "Kekayaan hasil hutan yang harus dieksploitasi maksimal"
        ],
        answer: 1,
        doomLesson:
          "Akar tunggang adalah kesatuan bangsa; akar gantung adalah keragaman budaya Nusantara yang menyatu."
      },
      {
        id: "s3-q2",
        q: "Bagaimana algoritma media sosial dapat mengancam pengamalan Sila Ketiga?",
        options: [
          "Dengan mempercepat akses informasi pendidikan ke daerah terpencil",
          "Dengan mengurung pengguna dalam ruang gema (echo chamber) yang memicu polarisasi dan kebencian antarkelompok",
          "Dengan menyediakan fitur terjemahan bahasa daerah secara otomatis",
          "Dengan mempermudah transaksi pembayaran digital lintas provinsi"
        ],
        answer: 1,
        doomLesson:
          "Algoritma mencari amarah untuk mempertahankan layar tetap menyala; warga Pancasila wajib sadar agar tidak diadu domba."
      },
      {
        id: "s3-q3",
        q: "Prinsip Bhinneka Tunggal Ika dalam konteks Sila Ketiga berarti...",
        options: [
          "Menghapus seluruh budaya daerah demi menciptakan satu budaya nasional",
          "Berbeda-beda suku, bahasa, dan budaya tetapi tetap satu kesatuan bangsa Indonesia",
          "Mengutamakan kepentingan daerah asal di atas kepentingan nasional",
          "Menolak seluruh pengaruh ilmu pengetahuan dari luar negeri"
        ],
        answer: 1,
        doomLesson:
          "Persatuan dalam Pancasila bukan penyeragaman, melainkan harmoni dalam perbedaan."
      }
    ]
  },
  {
    id: 4,
    nomor: "SILA 4",
    judul: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan",
    lambangNama: "Kepala Banteng",
    maknaLambang:
      "Banteng merupakan hewan sosial yang suka berkumpul dan memiliki kekuatan kolektif saat menghadapi ancaman, melambangkan rakyat yang berdiskusi mengambil keputusan bersama.",
    ringkasan:
      "Demokrasi yang berlandaskan akal sehat, hikmat kebijaksanaan, dan musyawarah mufakat—bukan sekadar menang jumlah suara.",
    detail:
      "Sila ke-4 menolak demokrasi liberal yang hanya mengandalkan tirani mayoritas maupun otoritarianisme yang membungkam rakyat. Setiap keputusan bersama harus dipertanggungjawabkan secara moral dan rasional.",
    eraModern: [
      "Berdiskusi secara konstruktif berbasis data di forum publik daring, bukan menyerang pribadi (ad hominem).",
      "Berpartisipasi aktif mengawal kebijakan publik melalui kanal aspirasi resmi dan literasi politik yang sehat.",
      "Menghormati hasil keputusan musyawarah organisasi atau tim meskipun usulan pribadi tidak terpilih."
    ],
    quizzes: [
      {
        id: "s4-q1",
        q: "Apa ciri khas demokrasi Pancasila dalam Sila Keempat dibandingkan demokrasi liberal murni?",
        options: [
          "Keputusan selalu ditentukan oleh pemimpin tunggal tanpa perwakilan",
          "Mengutamakan musyawarah mufakat yang dipimpin hikmat kebijaksanaan sebelum voting",
          "Menghapus hak suara kelompok minoritas dalam pengambilan keputusan",
          "Melarang warga negara menyampaikan kritik terhadap kebijakan publik"
        ],
        answer: 1,
        doomLesson:
          "Voting adalah jalan terakhir; hikmat kebijaksanaan dan musyawarah mufakat adalah ruh utama Sila Keempat."
      },
      {
        id: "s4-q2",
        q: "Mengapa Kepala Banteng dipilih sebagai lambang Sila Keempat?",
        options: [
          "Karena banteng melambangkan sifat agresif yang menyerang lawan tanpa kompromi",
          "Karena banteng adalah hewan sosial yang suka berkumpul dan mengambil kekuatan secara kolektif",
          "Karena sektor peternakan merupakan satu-satunya sumber ekonomi bangsa",
          "Karena banteng hidup menyendiri di puncak pegunungan"
        ],
        answer: 1,
        doomLesson:
          "Kekuatan rakyat lahir dari perkumpulan dan musyawarah yang terorganisir, bukan tindakan anarkis."
      },
      {
        id: "s4-q3",
        q: "Dalam sebuah rapat organisasi, usulanmu ditolak oleh mayoritas peserta setelah musyawarah panjang. Sikap yang mencerminkan Sila Keempat adalah...",
        options: [
          "Meninggalkan grup dan menyabotase pelaksanaan keputusan rapat",
          "Menerima keputusan dengan lapang dada dan ikut melaksanakannya penuh tanggung jawab",
          "Menyebarkan rumor negatif tentang ketua rapat di media sosial",
          "Memaksa rapat diulang terus-menerus sampai usulanmu menang"
        ],
        answer: 1,
        doomLesson:
          "Kedewasaan berdemokrasi diuji bukan saat menang, melainkan saat menerima keputusan bersama."
      }
    ]
  },
  {
    id: 5,
    nomor: "SILA 5",
    judul: "Keadilan Sosial Bagi Seluruh Rakyat Indonesia",
    lambangNama: "Padi dan Kapas",
    maknaLambang:
      "Padi melambangkan pangan dan kapas melambangkan sandang sebagai kebutuhan dasar setiap warga negara tanpa memandang status maupun kedudukan.",
    ringkasan:
      "Pemerataan kesejahteraan, keseimbangan hak dan kewajiban, serta perlindungan terhadap kelompok rentan.",
    detail:
      "Keadilan sosial menuntut penghapusan monopoli yang merugikan rakyat, etos kerja keras, sikap hemat, serta semangat gotong royong agar kemakmuran dirasakan merata dari pusat hingga pelosok daerah.",
    eraModern: [
      "Mendorong pemerataan akses pendidikan digital dan infrastruktur internet hingga wilayah 3T (Tertinggal, Terdepan, Terluar).",
      "Menolak praktik korupsi, suap, dan penyalahgunaan wewenang yang merampas hak kesejahteraan publik.",
      "Menghargai hak kekayaan intelektual (tidak membajak karya kreator) sebagai bentuk keadilan ekonomi kreatif."
    ],
    quizzes: [
      {
        id: "s5-q1",
        q: "Apa makna simbolik dari lambang Padi dan Kapas pada Sila Kelima?",
        options: [
          "Target ekspor komoditas pertanian ke pasar Eropa",
          "Pemenuhan kebutuhan dasar pangan dan sandang secara adil bagi seluruh rakyat",
          "Dominasi sektor agraris dan penolakan terhadap industri teknologi",
          "Simbol kekayaan pejabat negara di tingkat pusat"
        ],
        answer: 1,
        doomLesson:
          "Pangan (padi) dan sandang (kapas) adalah syarat mutlak martabat kesejahteraan setiap warga negara."
      },
      {
        id: "s5-q2",
        q: "Mengapa praktik korupsi merupakan pelanggaran berat terhadap Sila Kelima?",
        options: [
          "Karena memperlambat proses administrasi surat-menyurat",
          "Karena merampas hak kesejahteraan publik dan menciptakan ketimpangan sosial yang tajam",
          "Karena mengurangi minat wisatawan mancanegara berkunjung",
          "Karena bertentangan dengan aturan tata bahasa baku"
        ],
        answer: 1,
        doomLesson:
          "Setiap rupiah yang dikorupsi adalah hak pendidikan, kesehatan, dan kesejahteraan rakyat yang dirampas."
      },
      {
        id: "s5-q3",
        q: "Keseimbangan antara hak dan kewajiban dalam Sila Kelima tercermin dalam perilaku...",
        options: [
          "Menuntut fasilitas negara semaksimal mungkin sambil menghindari pembayaran pajak",
          "Bekerja keras, menghormati hak karya orang lain, dan berkontribusi bagi kemajuan bersama",
          "Bergantung sepenuhnya pada bantuan sosial meskipun mampu bekerja",
          "Menggunakan fasilitas umum secara berlebihan demi keuntungan pribadi"
        ],
        answer: 1,
        doomLesson:
          "Keadilan sosial mustahil tegak jika warga hanya menuntut hak tanpa menunaikan kewajiban."
      }
    ]
  }
];

const BASE_FINAL_QUIZ: QuizQuestion[] = [
  {
    id: "f-1",
    q: "[SINTESIS SEJARAH & SILA 1] Perubahan rumusan Sila Pertama pada 18 Agustus 1945 membuktikan bahwa para pendiri bangsa menerapkan dialektika nilai antara...",
    options: [
      "Sila ke-1 (Ketuhanan) dan Sila ke-3 (Persatuan Indonesia) demi keutuhan bangsa",
      "Sila ke-2 (Kemanusiaan) dan sistem ekonomi merkantilisme kolonial",
      "Sila ke-4 (Musyawarah) dan penghapusan seluruh hak beragama warga",
      "Sila ke-5 (Keadilan Sosial) dan sentralisasi kekuasaan militer"
    ],
    answer: 0,
    doomLesson:
      "DOOM'S VERDICT: Kamu gagal melihat benang merah sejarah! Perubahan 7 kata Piagam Jakarta adalah bukti nyata Sila ke-1 berpadu dengan Sila ke-3 untuk menyelamatkan keutuhan Republik."
  },
  {
    id: "f-2",
    q: "[HIRARKI HUKUM UU NO. 12/2011] Apabila sebuah Peraturan Daerah (Perda) terbukti bertentangan dengan nilai kemanusiaan dan keadilan sosial dalam Pancasila, maka Perda tersebut batal demi hukum karena Pancasila berkedudukan sebagai...",
    options: [
      "Staatsfundamentalnorm (Sumber dari segala sumber hukum negara)",
      "Peraturan pelaksana teknis setingkat Peraturan Presiden",
      "Konvensi internasional yang tidak mengikat warga negara",
      "Pedoman sementara yang hanya berlaku pada masa darurat"
    ],
    answer: 0,
    doomLesson:
      "DOOM'S VERDICT: Hukum tanpa fondasi filosofis adalah kekacauan! Sesuai Pasal 2 UU No. 12/2011, Pancasila adalah sumber dari segala sumber hukum negara."
  },
  {
    id: "f-3",
    q: "[KOMPARASI IDEOLOGI] Perbedaan mendasar sistem ekonomi Pancasila (Pasal 33 UUD 1945) dibandingkan dengan Liberalisme dan Komunisme adalah...",
    options: [
      "Menolak monopoli pasar bebas kapitalistik sekaligus menolak penghapusan hak milik pribadi ala etatisme komunis",
      "Menyerahkan seluruh cabang produksi strategis kepada korporasi asing sepenuhnya",
      "Melarang warga negara memiliki usaha swasta maupun aset pribadi",
      "Menghapus peran negara dalam melindungi fakir miskin dan anak terlantar"
    ],
    answer: 0,
    doomLesson:
      "DOOM'S VERDICT: Kamu terjebak ekstremisme ideologi! Ekonomi Pancasila berdiri di jalan tengah: mengakui hak milik pribadi yang berfungsi sosial sekaligus menguasai cabang produksi vital demi hajat hidup orang banyak."
  },
  {
    id: "f-4",
    q: "[FILOSOFI DEMOKRASI] Mengapa dalam sistem Demokrasi Pancasila (Sila ke-4), keputusan yang diambil melalui voting tetap harus dipertanggungjawabkan secara moral kepada Tuhan Yang Maha Esa?",
    options: [
      "Karena kekuasaan rakyat dibatasi oleh nilai ketuhanan (Sila 1) dan kemanusiaan yang adil (Sila 2) agar tidak menjadi tirani mayoritas",
      "Karena jumlah suara terbanyak selalu menjamin kebenaran mutlak tanpa cela",
      "Karena hasil voting dapat dibatalkan sewaktu-waktu tanpa dasar hukum",
      "Karena perwakilan rakyat tidak memiliki wewenang membuat undang-undang"
    ],
    answer: 0,
    doomLesson:
      "DOOM'S VERDICT: Suara terbanyak tanpa moralitas ketuhanan dan kemanusiaan hanyalah tirani mayoritas. Kelima sila Pancasila adalah satu kesatuan hierarkis-piramidal!"
  },
  {
    id: "f-5",
    q: "[UJIAN KEDAULATAN DIGITAL] Penyebaran disinformasi deepfake AI yang memfitnah kelompok minoritas hingga memicu kerusuhan horizontal merupakan pelanggaran berantai terhadap...",
    options: [
      "Sila ke-1 (toleransi beragama/keyakinan), Sila ke-2 (martabat manusia), dan Sila ke-3 (persatuan bangsa)",
      "Hanya pelanggaran teknis terhadap syarat layanan aplikasi media sosial",
      "Sila ke-4 saja karena tidak disahkan melalui sidang paripurna DPR",
      "Bentuk kebebasan berekspresi yang dilindungi mutlak oleh konstitusi"
    ],
    answer: 0,
    doomLesson:
      "DOOM'S VERDICT: Fitnah siber berbasis AI menghancurkan toleransi (Sila 1), menginjak martabat manusia (Sila 2), dan merobek persatuan (Sila 3) sekaligus!"
  }
];

// --- FUNGSI PENGACAK SOAL & OPSI JAWABAN (ANTI-HAFALAN) ---
function shuffleQuestion(q: QuizQuestion): QuizQuestion {
  const indexedOptions = q.options.map((text, idx) => ({
    text,
    isCorrect: idx === q.answer
  }));

  for (let i = indexedOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexedOptions[i], indexedOptions[j]] = [indexedOptions[j], indexedOptions[i]];
  }

  return {
    ...q,
    options: indexedOptions.map((item) => item.text),
    answer: indexedOptions.findIndex((item) => item.isCorrect)
  };
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// --- LATAR BELAKANG SIMBOL SIHIR & GEAR MEKANIS BERPUTAR NONSTOP (SAMAR) ---
function ArcaneMechanicalBackdrop({ isGlow }: { isGlow: boolean }) {
  // Buat 16 gigi roda mekanis secara matematis
  const renderGearTeeth = (cx: number, cy: number, radius: number, count: number, w: number, h: number) => {
    return Array.from({ length: count }).map((_, i) => {
      const angle = (i * 360) / count;
      return (
        <rect
          key={i}
          x={cx - w / 2}
          y={cy - radius - h + 2}
          width={w}
          height={h}
          rx="1.5"
          transform={`rotate(${angle} ${cx} ${cy})`}
        />
      );
    });
  };

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-0 overflow-hidden transition-opacity duration-700 ${
        isGlow ? "opacity-[0.065]" : "opacity-[0.04]"
      }`}
      aria-hidden="true"
    >
      {/* Sudut Kiri Atas: Roda Gigi Mekanis Besar Latveria */}
      <svg
        viewBox="0 0 400 400"
        className="absolute -top-24 -left-24 w-[440px] h-[440px] text-slate-300 animate-gear-slow"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="200" cy="200" r="145" />
          <circle cx="200" cy="200" r="118" strokeDasharray="8 6" />
          <circle cx="200" cy="200" r="55" />
          <line x1="200" y1="55" x2="200" y2="345" />
          <line x1="55" y1="200" x2="345" y2="200" />
          <line x1="97" y1="97" x2="303" y2="303" />
          <line x1="303" y1="97" x2="97" y2="303" />
          {renderGearTeeth(200, 200, 145, 20, 12, 16)}
        </g>
      </svg>

      {/* Sudut Kanan Bawah: Segel Lingkaran Sihir Geometris */}
      <svg
        viewBox="0 0 500 500"
        className="absolute -bottom-32 -right-32 w-[560px] h-[560px] text-emerald-400 animate-rune-slow"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1.4">
          <circle cx="250" cy="250" r="215" />
          <circle cx="250" cy="250" r="195" strokeDasharray="4 6" />
          <circle cx="250" cy="250" r="130" />
          {/* Oktagram (2 Persegi Saling Silang) */}
          <rect x="112" y="112" width="276" height="276" />
          <rect x="112" y="112" width="276" height="276" transform="rotate(45 250 250)" />
          {/* Heksagram Dalam */}
          <polygon points="250,65 410,342 90,342" />
          <polygon points="250,435 410,158 90,158" />
        </g>
      </svg>

      {/* Tengah Kanan: Gear Sekunder Berputar Berlawanan Arah */}
      <svg
        viewBox="0 0 300 300"
        className="absolute top-1/3 right-[-90px] w-[280px] h-[280px] text-amber-300 animate-gear-reverse hidden md:block"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1.3">
          <circle cx="150" cy="150" r="95" />
          <circle cx="150" cy="150" r="72" strokeDasharray="5 5" />
          <polygon points="150,78 212,186 88,186" />
          {renderGearTeeth(150, 150, 95, 14, 10, 13)}
        </g>
      </svg>
    </div>
  );
}

// --- KOMPONEN ORNAMEN LATVERIAN CLASP ---
function LatverianDivider({ isGlow }: { isGlow: boolean }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-center gap-3 select-none">
      <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-slate-500/50 to-amber-500/70" />
      <div
        className={`w-7 h-7 rounded-full border-2 border-amber-400 bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 flex items-center justify-center text-[10px] font-bold text-black ${
          isGlow ? "shadow-[0_0_16px_rgba(250,204,21,0.75)]" : "shadow-md"
        }`}
      >
        ✦
      </div>
      <div className="w-16 h-[3px] border-y border-dashed border-amber-400/80" />
      <div
        className={`w-7 h-7 rounded-full border-2 border-amber-400 bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 flex items-center justify-center text-[10px] font-bold text-black ${
          isGlow ? "shadow-[0_0_16px_rgba(250,204,21,0.75)]" : "shadow-md"
        }`}
      >
        ✦
      </div>
      <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-slate-500/50 to-amber-500/70" />
    </div>
  );
}

export default function Home() {
  // --- MODE TAMPILAN & AUDIO ---
  const [isGlowMode, setIsGlowMode] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // --- STATE FOCUS & BLUR PADA KARTU SAAT DIKLIK ---
  const [focusedSejarahId, setFocusedSejarahId] = useState<string | null>(null);
  const [focusedEraId, setFocusedEraId] = useState<string | null>(null);
  const [focusedSilaId, setFocusedSilaId] = useState<number | null>(null);

  // --- STATE MODAL SILA & PENCARIAN ---
  const [selectedSila, setSelectedSila] = useState<SilaItem | null>(null);
  const [activeTabModal, setActiveTabModal] = useState<"materi" | "kuis">("materi");
  const [searchQuery, setSearchQuery] = useState("");

  // --- STATE BANK SOAL TERACAK ---
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [randomizedSilaData, setRandomizedSilaData] =
    useState<SilaItem[]>(SILA_DATA);
  const [randomizedFinalQuiz, setRandomizedFinalQuiz] =
    useState<QuizQuestion[]>(BASE_FINAL_QUIZ);

  useEffect(() => {
    startTransition(() => {
      setRandomizedSilaData(
        SILA_DATA.map((sila) => ({
          ...sila,
          quizzes: shuffleArray(sila.quizzes).map(shuffleQuestion)
        }))
      );
      setRandomizedFinalQuiz(
        shuffleArray(BASE_FINAL_QUIZ).map(shuffleQuestion)
      );
    });
  }, [shuffleSeed]);

  // --- STATE PROGRES KUIS ---
  const [completedSilaQuizzes, setCompletedSilaQuizzes] = useState<Record<string, boolean>>({});
  const [silaWrongFeedback, setSilaWrongFeedback] = useState<Record<string, string>>({});
  const [finalStep, setFinalStep] = useState<number>(0);
  const [finalCompleted, setFinalCompleted] = useState<boolean>(false);

  // --- STATE HUKUMAN DR. DOOM ---
  const [doomWipeActive, setDoomWipeActive] = useState<boolean>(false);
  const [doomVerdictMessage, setDoomVerdictMessage] = useState<string | null>(null);
  const [failureCount, setFailureCount] = useState<number>(0);

  // --- STATE REAKTOR LINGKARAN SIHIR (HIJAU -> KUNING KEEMASAN ANTI-SPAM) ---
  const [isGoldSurge, setIsGoldSurge] = useState<boolean>(false);
  const goldTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // --- REF CANVAS & PEMUTAR MP3 ELEVENLABS (ANTI-SPAM) ---
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ambientCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const ambientAudioRef = useRef<HTMLAudioElement | null>(null);
  const ambientStartedRef = useRef<boolean>(false);
  const lastSfxTimeRef = useRef<Record<string, number>>({});

  // Inisialisasi pemutar musik latar /audio/ambient.mp3
  useEffect(() => {
    if (typeof window === "undefined") return;
    const bgAudio = new Audio("/audio/ambient.mp3");
    bgAudio.loop = true;
    bgAudio.volume = 0.5;
    ambientAudioRef.current = bgAudio;

    return () => {
      bgAudio.pause();
      bgAudio.src = "";
    };
  }, []);

  // Kontrol mute / unmute untuk ambient.mp3
  useEffect(() => {
    const bgAudio = ambientAudioRef.current;
    if (!bgAudio) return;

    if (soundEnabled) {
      if (ambientStartedRef.current) {
        bgAudio.play().catch((error: unknown) => {
          console.error("Gagal memutar audio ambient:", error);
        });
      }
    } else {
      bgAudio.pause();
      ambientStartedRef.current = false;
    }
  }, [soundEnabled]);

  const startAmbientIfNeeded = useCallback(() => {
    if (!soundEnabled || ambientStartedRef.current || !ambientAudioRef.current) return;
    ambientAudioRef.current
      .play()
      .then(() => {
        ambientStartedRef.current = true;
      })
      .catch((error: unknown) => {
        console.error("Gagal memulai audio ambient:", error);
      });
  }, [soundEnabled]);

  // Pemutar 5 SFX Custom (/audio/*.mp3) dengan perlindungan anti-spam
  const playCustomSfx = useCallback(
    (name: "clank" | "pulse" | "correct" | "wrong" | "purge") => {
      if (!soundEnabled || typeof window === "undefined") return;
      startAmbientIfNeeded();

      const now = Date.now();
      const cooldown = name === "clank" ? 85 : 120;
      if (name !== "purge" && now - (lastSfxTimeRef.current[name] || 0) < cooldown) {
        return;
      }
      lastSfxTimeRef.current[name] = now;

      try {
        const sfx = new Audio(`/audio/${name}.mp3`);
        sfx.volume = name === "purge" ? 0.85 : name === "clank" ? 0.55 : 0.72;
        sfx.play().catch(() => {});
      } catch {
        // Abaikan jika file belum tersedia
      }
    },
    [soundEnabled, startAmbientIfNeeded]
  );

  // --- TRIGGER LINGKARAN SIHIR KUNING KEEMASAN (ANTI-SPAM) ---
  const triggerSealSurge = () => {
    setIsGoldSurge(true);
    playCustomSfx("pulse");

    if (goldTimeoutRef.current) {
      clearTimeout(goldTimeoutRef.current);
    }
    goldTimeoutRef.current = setTimeout(() => {
      setIsGoldSurge(false);
      goldTimeoutRef.current = null;
    }, 2500);
  };

  useEffect(() => {
    return () => {
      if (goldTimeoutRef.current) clearTimeout(goldTimeoutRef.current);
    };
  }, []);

  // --- HITUNG PROGRES ---
  const totalSilaQuestions = randomizedSilaData.reduce((acc, s) => acc + s.quizzes.length, 0);
  const totalSolvedSila = Object.keys(completedSilaQuizzes).length;
  const isFinalUnlocked = totalSolvedSila === totalSilaQuestions;

  const filteredSila = randomizedSilaData.filter(
    (item) =>
      item.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.ringkasan.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --- PARTIKEL BARA HIJAU MELAYANG DI LATAR BELAKANG ---
  useEffect(() => {
    const canvas = ambientCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const embers = Array.from({ length: 42 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1 + Math.random() * 2,
      vy: -0.22 - Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.18 + Math.random() * 0.45
    }));

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      embers.forEach((e) => {
        e.x += e.vx;
        e.y += e.vy;
        if (e.y < -10) {
          e.y = canvas.height + 10;
          e.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.globalAlpha = isGlowMode ? e.alpha : e.alpha * 0.45;
        if (isGlowMode) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = "#10b981";
        }
        ctx.fillStyle = "#34d399";
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [isGlowMode]);

  // --- LEDAKAN PARTIKEL SIHIR HIJAU DR. DOOM SAAT WIPE ---
  useEffect(() => {
    if (!doomWipeActive || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      color: string;
    }

    const particles: Particle[] = [];
    const colors = ["#10b981", "#34d399", "#059669", "#facc15", "#a7f3d0"];

    for (let i = 0; i < 200; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 11;
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 100,
        y: canvas.height / 2 + (Math.random() - 0.5) * 100,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        size: 3 + Math.random() * 6.5,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    let animationFrameId: number;
    let ringRadius = 10;

    const render = () => {
      ctx.fillStyle = "rgba(3, 8, 6, 0.24)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ringRadius += 16;
      ctx.beginPath();
      ctx.arc(canvas.width / 2, canvas.height / 2, ringRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(16, 185, 129, ${Math.max(0, 1 - ringRadius / 900)})`;
      ctx.lineWidth = 4;
      ctx.stroke();

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx += (Math.random() - 0.5) * 0.35;
        p.vy += (Math.random() - 0.5) * 0.35;
        p.alpha -= 0.012;

        if (p.alpha > 0) {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.shadowBlur = 14;
          ctx.shadowColor = "#10b981";
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [doomWipeActive]);

  // --- HANDLER KUIS SILA ---
  const handleAnswerSilaQuiz = (question: QuizQuestion, optIdx: number) => {
    if (completedSilaQuizzes[question.id]) return;

    if (optIdx === question.answer) {
      playCustomSfx("correct");
      setCompletedSilaQuizzes((prev) => ({ ...prev, [question.id]: true }));
      setSilaWrongFeedback((prev) => {
        const copy = { ...prev };
        delete copy[question.id];
        return copy;
      });
    } else {
      playCustomSfx("wrong");
      setSilaWrongFeedback((prev) => ({
        ...prev,
        [question.id]: question.doomLesson
      }));
    }
  };

  // --- HANDLER FINAL QUIZ (INSTANT WIPE + ACAK ULANG SOAL) ---
  const handleAnswerFinalQuiz = (optIdx: number) => {
    const currentQ = randomizedFinalQuiz[finalStep];

    if (optIdx === currentQ.answer) {
      playCustomSfx("correct");
      if (finalStep + 1 < randomizedFinalQuiz.length) {
        setFinalStep((prev) => prev + 1);
      } else {
        setFinalCompleted(true);
      }
    } else {
      playCustomSfx("purge");
      setFailureCount((prev) => prev + 1);
      setDoomVerdictMessage(currentQ.doomLesson);
      setDoomWipeActive(true);

      setCompletedSilaQuizzes({});
      setSilaWrongFeedback({});
      setFinalStep(0);
      setFinalCompleted(false);
      setSelectedSila(null);
      setFocusedSilaId(null);
      setShuffleSeed((prev) => prev + 1);
    }
  };

  // --- RENDER LAMBANG SILA (SILVER & EMAS) ---
  const renderSilaEmblem = (id: number) => {
    const iconColor = isGlowMode
      ? "text-amber-300 drop-shadow-[0_0_8px_rgba(250,204,21,0.75)]"
      : "text-amber-400";
    switch (id) {
      case 1:
        return (
          <svg viewBox="0 0 64 64" className={`w-10 h-10 ${iconColor}`}>
            <polygon
              points="32,6 39,24 58,24 43,36 48,54 32,43 16,54 21,36 6,24 25,24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <circle cx="32" cy="32" r="5" fill="currentColor" />
          </svg>
        );
      case 2:
        return (
          <svg viewBox="0 0 64 64" className={`w-10 h-10 ${iconColor}`}>
            <rect x="14" y="14" width="16" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="42" cy="42" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <line x1="27" y1="27" x2="36" y2="36" stroke="currentColor" strokeWidth="3" />
          </svg>
        );
      case 3:
        return (
          <svg viewBox="0 0 64 64" className={`w-10 h-10 ${iconColor}`}>
            <path d="M16 34 C12 20, 24 10, 32 12 C40 10, 52 20, 48 34 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <line x1="32" y1="34" x2="32" y2="54" stroke="currentColor" strokeWidth="3" />
            <line x1="22" y1="34" x2="20" y2="48" stroke="currentColor" strokeWidth="1.8" strokeDasharray="3 2" />
            <line x1="42" y1="34" x2="44" y2="48" stroke="currentColor" strokeWidth="1.8" strokeDasharray="3 2" />
          </svg>
        );
      case 4:
        return (
          <svg viewBox="0 0 64 64" className={`w-10 h-10 ${iconColor}`}>
            <path d="M12 16 C10 26, 18 30, 24 28 L40 28 C46 30, 54 26, 52 16" fill="none" stroke="currentColor" strokeWidth="2.8" />
            <polygon points="22,28 42,28 38,48 26,48" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="28" cy="36" r="1.8" fill="currentColor" />
            <circle cx="36" cy="36" r="1.8" fill="currentColor" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 64 64" className={`w-10 h-10 ${iconColor}`}>
            <path d="M26 52 C18 40, 18 24, 26 12" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <path d="M38 52 C46 40, 46 24, 38 12" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="42" cy="24" r="3.5" fill="currentColor" />
            <circle cx="43" cy="34" r="3.5" fill="currentColor" />
            <line x1="18" y1="22" x2="24" y2="26" stroke="currentColor" strokeWidth="2.2" />
            <line x1="17" y1="32" x2="23" y2="36" stroke="currentColor" strokeWidth="2.2" />
          </svg>
        );
    }
  };

  const activeModalSila = selectedSila
    ? randomizedSilaData.find((s) => s.id === selectedSila.id) || null
    : null;

  return (
    <div
      onClickCapture={startAmbientIfNeeded}
      className="min-h-screen doom-blueprint-bg text-slate-200 font-sans selection:bg-amber-400 selection:text-black overflow-x-hidden relative"
    >
      {/* FILTER SVG RIAK AIR UNTUK LINGKARAN SIHIR */}
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="water-ripple">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.025 0.04"
              numOctaves="2"
              seed="3"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                dur="6s"
                values="0.025 0.04;0.04 0.065;0.025 0.04"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" />
          </filter>
        </defs>
      </svg>

      {/* LATAR BELAKANG SIMBOL SIHIR & GEAR MEKANIS NONSTOP */}
      <ArcaneMechanicalBackdrop isGlow={isGlowMode} />

      {/* PARTIKEL BARA HIJAU LATAR BELAKANG */}
      <canvas ref={ambientCanvasRef} className="fixed inset-0 pointer-events-none z-0" />

      {/* OVERLAY SIHIR HIJAU DR. DOOM SAAT RESET TOTAL */}
      {doomWipeActive && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020504]/95 backdrop-blur-md">
          <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
          <div className="relative z-10 max-w-xl mx-4 armor-card border-2 border-emerald-400 bg-[#06110d]/95 p-8 text-center shadow-[0_0_80px_rgba(16,185,129,0.65)] space-y-5">
            <div className="inline-block px-4 py-1 border border-amber-400/70 bg-amber-950/60 text-amber-300 text-xs font-bold tracking-[0.25em] uppercase">
              ARCANE PURGE • KEGAGALAN KE-{failureCount}
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-wider doom-title-shadow">
              PROGRES DIHAPUS TOTAL
            </h2>
            <p className="text-sm text-slate-300">
              Satu celah ketidaktelitian meruntuhkan seluruh fondasi. Seluruh soal dan urutan jawaban telah diacak ulang:
            </p>
            <div className="p-4 border-l-4 border-emerald-400 bg-emerald-950/70 text-left text-sm text-emerald-100 leading-relaxed">
              {doomVerdictMessage}
            </div>
            <button
              onClick={() => {
                playCustomSfx("clank");
                setDoomWipeActive(false);
              }}
              className="mt-2 px-6 py-3 armor-btn bg-gradient-to-r from-amber-500 to-amber-400 text-black font-bold text-sm tracking-wider uppercase hover:brightness-110 transition-all cursor-pointer"
            >
              Bangkit & Mulai dari Sila 1 →
            </button>
          </div>
        </div>
      )}

      {/* NAVBAR ZIRAH SILVER - HIJAU - EMAS */}
      <nav className="sticky top-0 z-40 border-b border-slate-700/80 bg-[#050a08]/92 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Logo Brand */}
          <div className="flex items-center gap-2.5">
            <div
              className={`w-8 h-8 armor-btn border border-amber-400 bg-gradient-to-b from-slate-700 to-slate-900 flex items-center justify-center text-amber-400 font-bold ${
                isGlowMode ? "shadow-[0_0_14px_rgba(250,204,21,0.5)]" : ""
              }`}
            >
              ✦
            </div>
            <span className="font-serif tracking-[0.22em] font-bold text-base sm:text-lg text-slate-100">
              PANCASILA
            </span>
          </div>

          {/* Menu Navigasi */}
          <div className="hidden xl:flex items-center gap-5 text-xs tracking-wider uppercase text-slate-300">
            <a href="#beranda" className="hover:text-amber-300 transition-colors">Beranda</a>
            <a href="#sejarah" className="hover:text-amber-300 transition-colors">Sejarah</a>
            <a href="#era" className="hover:text-amber-300 transition-colors">Lintas Era</a>
            <a href="#hukum" className="hover:text-amber-300 transition-colors">Hukum & Ideologi</a>
            <a href="#sila" className="hover:text-amber-300 transition-colors">5 Sila & Kuis</a>
            <a href="#final-quiz" className="text-amber-400 font-bold hover:text-amber-300 transition-colors">
              Doom Trial
            </a>
          </div>

          {/* Kontrol Mode (Classic Armor vs Arcane Glow) & Audio */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                playCustomSfx("clank");
                setIsGlowMode(!isGlowMode);
              }}
              title="Ganti antara Mode Warna Asli (Classic Armor) dan Mode Menyala (Arcane Glow)"
              className={`px-2.5 py-1 armor-btn border text-[11px] font-bold tracking-wider uppercase cursor-pointer transition-all ${
                isGlowMode
                  ? "border-emerald-400 bg-emerald-950/90 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.45)]"
                  : "border-slate-500 bg-slate-800 text-slate-200"
              }`}
            >
              {isGlowMode ? "✦ Arcane Glow" : "🛡️ Classic Armor"}
            </button>

            <button
              onClick={() => {
                if (
                  soundEnabled &&
                  !ambientStartedRef.current &&
                  ambientAudioRef.current
                ) {
                  startAmbientIfNeeded();
                  return;
                }

                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next && ambientAudioRef.current) {
                  ambientAudioRef.current
                    .play()
                    .then(() => {
                      ambientStartedRef.current = true;
                    })
                    .catch((error: unknown) => {
                      console.error("Gagal memutar audio ambient:", error);
                    });
                }
              }}
              className={`px-2.5 py-1 armor-btn border text-[11px] font-bold tracking-wider uppercase cursor-pointer transition-all ${
                soundEnabled
                  ? "border-amber-500/70 bg-slate-900 text-amber-300"
                  : "border-slate-700 bg-slate-950 text-slate-500"
              }`}
              title="Aktif/Matikan Ambient & Efek Suara"
            >
              {soundEnabled ? "🔊 Audio On" : "🔇 Mute"}
            </button>

            <div className="px-2.5 py-1 armor-btn border border-amber-500/60 bg-slate-900/90 text-xs text-amber-300 font-semibold">
              {totalSolvedSila}/{totalSilaQuestions}
            </div>
          </div>
        </div>
      </nav>

      {/* HERO SECTION + REAKTOR LINGKARAN SIHIR RIAK AIR */}
      <header
        id="beranda"
        className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-10"
      >
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-slate-600 bg-slate-900/80 text-amber-300 text-xs font-bold tracking-[0.2em] uppercase">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            Arsip Ideologi • Zirah Konstitusi • Ujian Kedaulatan
          </div>

          <h1 className="gold-title font-serif text-5xl sm:text-6xl lg:text-7xl font-black tracking-[0.14em]">
            <span className="gold-title__face">
              <Image
                src="/pancasila-gold.png"
                alt="PANCASILA"
                width={1800}
                height={193}
                className="gold-title__image"
                unoptimized
              />
            </span>
            <span className="gold-title__reflection" aria-hidden="true" />
          </h1>

          <h2 className="text-xl sm:text-2xl font-bold text-emerald-300 tracking-wide">
            Fondasi Negara dalam Ujian Sejarah, Hukum & Era Digital
          </h2>

          <p className="text-slate-300/90 max-w-2xl leading-relaxed text-sm sm:text-base">
            Telusuri akar perumusan dasar negara, hierarki sumber hukum, perbandingan ideologi dunia, hingga penerapannya menghadapi algoritma modern. Taklukkan <span className="text-amber-300 font-semibold">15 soal di setiap Sila</span> untuk membuka gerbang <span className="text-emerald-400 font-semibold">Doom Trial</span>—satu kesalahan di ujian akhir akan memicu <em>Arcane Purge</em> yang menghapus seluruh progres dan mengacak ulang soalmu.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#sila"
              onClick={() => playCustomSfx("clank")}
              className={`px-6 py-3 armor-btn bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-500 border border-emerald-300/60 text-white font-bold text-xs sm:text-sm tracking-wider uppercase hover:brightness-110 transition-all ${
                isGlowMode ? "shadow-[0_0_24px_rgba(16,185,129,0.45)]" : "shadow-lg"
              }`}
            >
              Mulai Eksplorasi & Kuis
            </a>
            <a
              href="#sejarah"
              onClick={() => playCustomSfx("clank")}
              className="px-6 py-3 armor-btn border border-slate-500 bg-gradient-to-b from-slate-800 to-slate-950 text-slate-200 font-bold text-xs sm:text-sm tracking-wider uppercase hover:border-amber-400 hover:text-amber-300 transition-all"
            >
              Arsip Sejarah & Hukum
            </a>
          </div>
        </div>

        {/* REAKTOR LINGKARAN SIHIR RIAK AIR (HIJAU -> KUNING KEEMASAN SAAT DIKLIK) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center py-4">
          <button
            type="button"
            onClick={triggerSealSurge}
            aria-label="Aktifkan Resonansi Lingkaran Sihir"
            className={`doom-seal ${isGoldSurge ? "is-gold" : ""}`}
          >
            {/* 5 Lapisan Riak Permukaan Air */}
            <div className="ripple-layer">
              <div className="box" />
              <div className="box" />
              <div className="box" />
              <div className="box" />
              <div className="box" />
            </div>

            {/* Segel Geometris & Partikel Orbit Berputar */}
            <div className="arcane-orbit">
              <svg viewBox="0 0 200 200">
                <polygon
                  points="100,14 151,170 18,73 182,73 49,170"
                  fill="none"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <circle cx="100" cy="14" r="2.8" />
                <circle cx="182" cy="73" r="2.8" />
                <circle cx="151" cy="170" r="2.8" />
                <circle cx="49" cy="170" r="2.8" />
                <circle cx="18" cy="73" r="2.8" />
              </svg>
            </div>

            {/* Inti Perisai Garuda */}
            <div className="logo">
              <svg viewBox="0 0 80 90">
                <path
                  d="M12 10 L68 10 L68 46 C68 66, 40 80, 40 80 C40 80, 12 66, 12 46 Z"
                  fill="currentColor"
                  fillOpacity="0.16"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <line x1="40" y1="10" x2="40" y2="80" stroke="currentColor" strokeWidth="1.8" />
                <line x1="12" y1="42" x2="68" y2="42" stroke="currentColor" strokeWidth="1.8" />
                <polygon
                  points="40,30 43,38 51,38 45,43 47,51 40,46 33,51 35,43 29,38 37,38"
                  fill="currentColor"
                />
              </svg>
            </div>
          </button>

          <span
            className={`text-[11px] tracking-widest uppercase font-semibold mt-2 transition-colors ${
              isGoldSurge ? "text-amber-300" : "text-slate-400"
            }`}
          >
            {isGoldSurge
              ? "✦ Resonansi Emas Aktif (Klik Cepat Anti-Spam) ✦"
              : "Klik Perisai untuk Resonansi Emas"}
          </span>
        </div>
      </header>

      <LatverianDivider isGlow={isGlowMode} />

      {/* BAGIAN 1: KRONOLOGI SEJARAH (DENGAN EFEK FOCUS & BLUR SAAT DIKLIK) */}
      <section id="sejarah" className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold tracking-[0.22em] text-amber-400 uppercase">
              Arsip Historis • Klik Kartu untuk Fokus
            </span>
            <h2 className="font-serif text-3xl font-bold text-white mt-1 doom-title-shadow">
              Kronologi Lahirnya Pancasila
            </h2>
          </div>
          {focusedSejarahId && (
            <button
              onClick={() => {
                playCustomSfx("clank");
                setFocusedSejarahId(null);
              }}
              className="px-3 py-1.5 armor-btn border border-amber-400 bg-amber-950/60 text-amber-300 text-xs font-bold cursor-pointer"
            >
              Reset Fokus ✕
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SEJARAH_TIMELINE.map((item) => {
            const isFocused = focusedSejarahId === item.id;
            const isBlurred = focusedSejarahId !== null && !isFocused;

            return (
              <div
                key={item.id}
                onClick={() => {
                  playCustomSfx("clank");
                  setFocusedSejarahId(isFocused ? null : item.id);
                }}
                className={`armor-card border p-6 space-y-3 cursor-pointer transition-all duration-400 ${
                  isFocused
                    ? `scale-105 z-20 border-amber-400 bg-gradient-to-b from-[#0b241b] to-[#06110d] ${
                        isGlowMode ? "shadow-[0_0_35px_rgba(250,204,21,0.3)]" : "shadow-2xl"
                      }`
                    : isBlurred
                    ? "scale-95 opacity-40 blur-[5px] border-slate-800 bg-[#06110d]"
                    : "border-slate-700 bg-gradient-to-b from-[#091c15] to-[#050d0a] hover:border-slate-400"
                }`}
              >
                <div className="inline-block px-3 py-1 border border-amber-500/50 bg-slate-900 text-xs font-bold text-amber-300">
                  {item.tanggal}
                </div>
                <h3 className="text-lg font-bold text-white">{item.fase}</h3>
                <p className="text-xs text-emerald-400 font-semibold">Tokoh Kunci: {item.tokoh}</p>
                <p className="text-sm text-slate-300 leading-relaxed">{item.fakta}</p>
              </div>
            );
          })}
        </div>
      </section>

      <LatverianDivider isGlow={isGlowMode} />

      {/* BAGIAN 2: PERBANDINGAN LINTAS ERA + BUKTI KONKRET (FOCUS & BLUR SAAT DIKLIK) */}
      <section id="era" className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold tracking-[0.22em] text-amber-400 uppercase">
              Analisis Komparatif • Klik Kartu untuk Fokus
            </span>
            <h2 className="font-serif text-3xl font-bold text-white mt-1 doom-title-shadow">
              Penerapan Pancasila di Setiap Era
            </h2>
          </div>
          {focusedEraId && (
            <button
              onClick={() => {
                playCustomSfx("clank");
                setFocusedEraId(null);
              }}
              className="px-3 py-1.5 armor-btn border border-amber-400 bg-amber-950/60 text-amber-300 text-xs font-bold cursor-pointer"
            >
              Reset Fokus ✕
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PERBANDINGAN_ERA.map((item) => {
            const isFocused = focusedEraId === item.id;
            const isBlurred = focusedEraId !== null && !isFocused;

            return (
              <div
                key={item.id}
                onClick={() => {
                  playCustomSfx("clank");
                  setFocusedEraId(isFocused ? null : item.id);
                }}
                className={`armor-card border p-6 flex flex-col justify-between space-y-4 cursor-pointer transition-all duration-400 ${
                  isFocused
                    ? `scale-[1.03] z-20 border-emerald-400 bg-[#081d15] ${
                        isGlowMode ? "shadow-[0_0_35px_rgba(16,185,129,0.35)]" : "shadow-2xl"
                      }`
                    : isBlurred
                    ? "scale-95 opacity-40 blur-[5px] border-slate-800 bg-[#050e0b]"
                    : "border-slate-700 bg-[#071510] hover:border-slate-400"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-emerald-300">{item.era}</h3>
                    <span className="text-[11px] px-2.5 py-0.5 border border-slate-600 bg-slate-900 text-amber-300 font-semibold">
                      {item.fokus}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.implementasi}</p>
                </div>

                <div className="p-3.5 bg-[#040907] border-l-4 border-amber-400 text-xs text-slate-200 leading-relaxed">
                  <span className="font-bold text-amber-300 uppercase block mb-1">
                    Bukti Konkret / Produk Hukum:
                  </span>
                  {item.buktiKonkret}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <LatverianDivider isGlow={isGlowMode} />

      {/* BAGIAN 3: SUMBER HUKUM (UU NO. 12/2011) & PERBANDINGAN IDEOLOGI DUNIA */}
      <section id="hukum" className="relative z-10 max-w-7xl mx-auto px-6 py-12 space-y-12">
        <div>
          <span className="text-xs font-bold tracking-[0.22em] text-amber-400 uppercase">
            Landasan Yuridis (UU No. 12 Tahun 2011)
          </span>
          <h2 className="font-serif text-3xl font-bold text-white mt-1 mb-6 doom-title-shadow">
            Pancasila sebagai Sumber dari Segala Sumber Hukum
          </h2>

          <div className="space-y-3">
            {HIERARKI_HUKUM.map((item, idx) => (
              <div
                key={idx}
                className={`armor-card border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  idx === 0
                    ? `border-amber-400 bg-gradient-to-r from-[#0d291f] via-[#091c15] to-slate-900 ${
                        isGlowMode ? "shadow-[0_0_25px_rgba(250,204,21,0.2)]" : ""
                      }`
                    : "border-slate-700/80 bg-[#06120e]"
                }`}
              >
                <div className="sm:w-1/3">
                  <span
                    className={`text-[10px] font-bold tracking-widest uppercase block ${
                      idx === 0 ? "text-amber-300" : "text-emerald-400"
                    }`}
                  >
                    {item.level}
                  </span>
                  <h3 className="font-bold text-base text-white">{item.nama}</h3>
                </div>
                <p className="sm:w-2/3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.keterangan}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <span className="text-xs font-bold tracking-[0.22em] text-amber-400 uppercase">
            Dialektika Ideologi Global
          </span>
          <h2 className="font-serif text-3xl font-bold text-white mt-1 mb-6 doom-title-shadow">
            Pancasila vs. Liberalisme vs. Komunisme
          </h2>

          <div className="overflow-x-auto armor-card border border-slate-700 bg-[#06110d]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-900/90 text-amber-300 uppercase tracking-wider text-xs">
                  <th className="p-4">Aspek Uji</th>
                  <th className="p-4 text-emerald-300">Pancasila (Indonesia)</th>
                  <th className="p-4 text-slate-300">Liberalisme</th>
                  <th className="p-4 text-slate-300">Komunisme</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {PERBANDINGAN_IDEOLOGI.map((row, i) => (
                  <tr key={i} className="hover:bg-emerald-950/20 transition-colors">
                    <td className="p-4 font-bold text-white align-top">{row.aspek}</td>
                    <td className="p-4 text-emerald-100 bg-emerald-950/25 align-top leading-relaxed">
                      {row.pancasila}
                    </td>
                    <td className="p-4 text-slate-300 align-top leading-relaxed">{row.liberalisme}</td>
                    <td className="p-4 text-slate-300 align-top leading-relaxed">{row.komunisme}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <LatverianDivider isGlow={isGlowMode} />

      {/* BAGIAN 4: LIMA SILA (EFEK FOCUS & BLUR SAAT DIKLIK + MATERI MODERN + KUIS) */}
      <section id="sila" className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold tracking-[0.22em] text-amber-400 uppercase">
              Pilar Utama • Klik Kartu untuk Fokus atau Buka Detail
            </span>
            <h2 className="font-serif text-3xl font-bold text-white mt-1 doom-title-shadow">
              Lima Sila Pancasila & Implementasi Modern
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {focusedSilaId !== null && (
              <button
                onClick={() => {
                  playCustomSfx("clank");
                  setFocusedSilaId(null);
                }}
                className="px-3 py-2 armor-btn border border-amber-400 bg-amber-950/70 text-amber-300 text-xs font-bold cursor-pointer"
              >
                Reset Fokus ✕
              </button>
            )}
            <input
              type="text"
              placeholder="Cari kata kunci sila..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-[#06110d] border border-slate-600 px-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {filteredSila.map((sila) => {
            const solvedCount = sila.quizzes.filter((q) => completedSilaQuizzes[q.id]).length;
            const isSilaComplete = solvedCount === sila.quizzes.length;
            const isFocused = focusedSilaId === sila.id;
            const isBlurred = focusedSilaId !== null && !isFocused;

            return (
              <div
                key={sila.id}
                onClick={() => {
                  playCustomSfx("clank");
                  setFocusedSilaId(isFocused ? null : sila.id);
                }}
                className={`group relative armor-card border p-5 flex flex-col justify-between cursor-pointer transition-all duration-400 ${
                  isFocused
                    ? `scale-105 z-20 border-amber-400 bg-gradient-to-b from-[#0e291e] to-[#06120e] ${
                        isGlowMode ? "shadow-[0_0_35px_rgba(250,204,21,0.35)]" : "shadow-2xl"
                      }`
                    : isBlurred
                    ? "scale-95 opacity-35 blur-[6px] border-slate-800 bg-[#050c09]"
                    : isSilaComplete
                    ? `border-emerald-400 bg-gradient-to-b from-[#0b241b] to-[#050f0b] ${
                        isGlowMode ? "shadow-[0_0_20px_rgba(16,185,129,0.22)]" : ""
                      }`
                    : "border-slate-700 bg-gradient-to-b from-[#091c15] to-[#050c09] hover:border-slate-400"
                }`}
              >
                <div className="text-center">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 border border-slate-500 bg-slate-900 text-[10px] font-bold tracking-widest text-amber-300">
                      {sila.nomor}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 ${
                        isSilaComplete
                          ? "bg-emerald-500 text-black"
                          : "bg-slate-900 text-emerald-300 border border-slate-700"
                      }`}
                    >
                      {solvedCount}/3
                    </span>
                  </div>

                  <div className="my-5 w-16 h-16 mx-auto armor-btn border border-slate-600 bg-[#040a08] flex items-center justify-center group-hover:border-amber-400 transition-colors">
                    {renderSilaEmblem(sila.id)}
                  </div>

                  <h3 className="font-bold text-base text-white leading-snug mb-2">
                    {sila.judul}
                  </h3>
                  <p className="text-xs text-slate-300/80 leading-relaxed">
                    {sila.ringkasan}
                  </p>
                </div>

                <div className="mt-6 space-y-2" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => {
                      playCustomSfx("clank");
                      setFocusedSilaId(sila.id);
                      setSelectedSila(sila);
                      setActiveTabModal("materi");
                    }}
                    className="w-full py-2 px-3 armor-btn border border-slate-500 bg-slate-900/90 text-slate-200 text-xs font-semibold hover:border-amber-400 hover:text-amber-300 transition-all cursor-pointer"
                  >
                    Materi & Era Modern
                  </button>
                  <button
                    onClick={() => {
                      playCustomSfx("clank");
                      setFocusedSilaId(sila.id);
                      setSelectedSila(sila);
                      setActiveTabModal("kuis");
                    }}
                    className="w-full py-2 px-3 armor-btn bg-gradient-to-r from-emerald-600 to-emerald-500 text-white text-xs font-bold hover:brightness-110 transition-all cursor-pointer"
                  >
                    {isSilaComplete ? "Kuis Selesai ✓" : "Kerjakan 3 Kuis →"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <LatverianDivider isGlow={isGlowMode} />

      {/* BAGIAN 5: FINAL QUIZ (THE DOOM TRIAL OF PANCASILA) */}
      <section id="final-quiz" className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        <div
          className={`armor-card border-2 border-amber-500/80 bg-gradient-to-b from-[#081a13] via-[#050e0b] to-slate-950 p-8 ${
            isGlowMode ? "shadow-[0_0_50px_rgba(16,185,129,0.18)]" : "shadow-2xl"
          }`}
        >
          <div className="text-center space-y-2 mb-8">
            <span className="inline-block px-3 py-1 border border-amber-400/60 bg-slate-900 text-amber-300 text-xs font-bold tracking-[0.22em] uppercase">
              Ujian Akhir Kedaulatan • 5 Soal Teracak
            </span>
            <h2 className="font-serif text-3xl font-bold text-white doom-title-shadow">
              THE DOOM TRIAL OF PANCASILA
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
              Peringatan: Satu jawaban salah di tahap ini memicu <em>Arcane Purge</em>—menghapus seluruh progresmu ke <span className="text-amber-300 font-bold">0/15</span> dan mengacak ulang seluruh bank soal.
            </p>
          </div>

          {!isFinalUnlocked ? (
            <div className="armor-card border border-slate-700 bg-[#040a08] p-8 text-center space-y-4">
              <div className="text-4xl">🔒</div>
              <h3 className="text-lg font-bold text-slate-100">
                Gerbang Ujian Akhir Masih Terkunci
              </h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Selesaikan seluruh 15 soal kuis pada Sila 1 sampai Sila 5 untuk membuka gerbang ini. Progres saat ini:{" "}
                <span className="text-amber-300 font-bold">
                  {totalSolvedSila} / {totalSilaQuestions} soal
                </span>.
              </p>
              <a
                href="#sila"
                onClick={() => playCustomSfx("clank")}
                className="inline-block px-5 py-2.5 armor-btn bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-emerald-500 transition-all"
              >
                Kembali ke Lima Sila
              </a>
            </div>
          ) : finalCompleted ? (
            <div
              className={`armor-card border-2 border-amber-400 bg-gradient-to-b from-emerald-950/80 to-slate-900 p-8 text-center space-y-4 ${
                isGlowMode ? "shadow-[0_0_40px_rgba(250,204,21,0.35)]" : ""
              }`}
            >
              <div className="text-4xl">👑</div>
              <h3 className="font-serif text-2xl font-bold text-amber-300">
                PENAKLUK KEDAULATAN PANCASILA
              </h3>
              <p className="text-sm text-slate-200 max-w-lg mx-auto leading-relaxed">
                Kamu telah menaklukkan seluruh 15 soal Sila dan 5 soal Ujian Akhir tanpa satu pun kesalahan. Total kegagalan sebelum lulus:{" "}
                <span className="font-bold text-amber-300">{failureCount} kali</span>.
              </p>
              <button
                onClick={() => {
                  playCustomSfx("clank");
                  setCompletedSilaQuizzes({});
                  setFinalStep(0);
                  setFinalCompleted(false);
                  setShuffleSeed((prev) => prev + 1);
                }}
                className="px-5 py-2 armor-btn border border-amber-400 text-amber-300 text-xs font-bold hover:bg-amber-400 hover:text-black transition-all cursor-pointer"
              >
                Ulangi & Acak Soal Baru
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-amber-300">
                  PERTANYAAN {finalStep + 1} DARI {randomizedFinalQuiz.length}
                </span>
                <span className="text-emerald-400">STATUS: FULL WIPE AKTIF</span>
              </div>
              <div className="w-full h-2 bg-slate-900 overflow-hidden border border-slate-700">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all duration-300"
                  style={{ width: `${((finalStep + 1) / randomizedFinalQuiz.length) * 100}%` }}
                />
              </div>

              <div className="armor-card p-6 border border-slate-700 bg-[#040a08] space-y-5">
                <h3 className="text-base sm:text-lg font-semibold text-white leading-relaxed">
                  {randomizedFinalQuiz[finalStep].q}
                </h3>

                <div className="space-y-3">
                  {randomizedFinalQuiz[finalStep].options.map((option, idx) => {
                    const letters = ["A", "B", "C", "D"];
                    return (
                      <button
                        key={idx}
                        onClick={() => handleAnswerFinalQuiz(idx)}
                        className="w-full text-left p-4 armor-btn border border-slate-700 bg-[#071410] hover:border-amber-400 hover:bg-emerald-950/60 transition-all flex items-start gap-3.5 cursor-pointer group"
                      >
                        <span className="w-7 h-7 bg-slate-900 border border-slate-500 text-amber-300 font-bold text-xs flex items-center justify-center shrink-0 group-hover:bg-amber-400 group-hover:text-black">
                          {letters[idx]}
                        </span>
                        <span className="text-sm text-slate-200 leading-relaxed">
                          {option}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER ARSIP AKADEMIK */}
      <footer className="relative z-10 border-t border-slate-800 bg-[#030605] py-8 mt-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="text-amber-400 font-bold">✦ ARSIP PANCASILA</span>
            <span>•</span>
            <span>Pendidikan Pancasila & Kewarganegaraan</span>
          </div>
          <div className="text-center sm:text-right text-slate-300">
            <p className="font-semibold text-amber-300">Disusun oleh:</p>
            <ul className="mt-1 space-y-0.5">
              <li>
                <span className="font-semibold text-amber-300">
                  I Putu Bayu Pramana Kusuma
                </span>{" "}
                <span className="text-slate-400">(NIM: 260030046)</span>
              </li>
              <li>
                <span className="font-semibold text-amber-300">
                  I Wayan Wahyu Adinugraha
                </span>{" "}
                <span className="text-slate-400">(NIM: 260030051)</span>
              </li>
              <li>
                <span className="font-semibold text-amber-300">
                  Nathanael Gilbert Alfanrio
                </span>{" "}
                <span className="text-slate-400">(NIM: 260030038)</span>
              </li>
              <li>
                <span className="font-semibold text-amber-300">
                  Anak Agung Ngurah Ketut Nandika Bagaskara
                </span>{" "}
                <span className="text-slate-400">(NIM: 260030054)</span>
              </li>
            </ul>
            <p className="mt-1 text-slate-400">
              Sistem Informasi, ITB STIKOM Bali
            </p>
          </div>
        </div>
      </footer>

      {/* MODAL DETAIL SILA (MATERI & 3 KUIS TERACAK) */}
      {activeModalSila && (
        <div
          onClick={() => setSelectedSila(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-w-2xl w-full armor-card border-2 border-amber-400/80 bg-[#06120e] p-6 sm:p-8 space-y-5 my-8 max-h-[90vh] overflow-y-auto ${
              isGlowMode ? "shadow-[0_0_60px_rgba(16,185,129,0.3)]" : "shadow-2xl"
            }`}
          >
            {/* Header Modal */}
            <div className="flex items-center justify-between border-b border-slate-700 pb-4">
              <div className="flex items-center gap-3">
                {renderSilaEmblem(activeModalSila.id)}
                <div>
                  <span className="text-xs font-bold tracking-widest text-amber-300 block">
                    {activeModalSila.nomor} • {activeModalSila.lambangNama}
                  </span>
                  <h3 className="text-xl font-bold text-white">{activeModalSila.judul}</h3>
                </div>
              </div>
              <button
                onClick={() => {
                  playCustomSfx("clank");
                  setSelectedSila(null);
                }}
                className="armor-btn text-slate-300 hover:text-amber-300 text-xs font-bold px-3 py-1.5 border border-slate-600 bg-slate-900 cursor-pointer"
              >
                Tutup ✕
              </button>
            </div>

            {/* Tab Switcher */}
            <div className="flex gap-2 border-b border-slate-800 pb-3">
              <button
                onClick={() => {
                  playCustomSfx("clank");
                  setActiveTabModal("materi");
                }}
                className={`px-4 py-2 armor-btn text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                  activeTabModal === "materi"
                    ? "bg-amber-400 text-black"
                    : "bg-slate-900 text-slate-300 border border-slate-700"
                }`}
              >
                Filosofi & Era Modern
              </button>
              <button
                onClick={() => {
                  playCustomSfx("clank");
                  setActiveTabModal("kuis");
                }}
                className={`px-4 py-2 armor-btn text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                  activeTabModal === "kuis"
                    ? "bg-emerald-500 text-black"
                    : "bg-slate-900 text-slate-300 border border-slate-700"
                }`}
              >
                3 Kuis Sila (
                {activeModalSila.quizzes.filter((q) => completedSilaQuizzes[q.id]).length}/3)
              </button>
            </div>

            {activeTabModal === "materi" ? (
              <div className="space-y-4 text-sm text-slate-200 leading-relaxed">
                <div className="p-4 bg-slate-900/90 border-l-4 border-amber-400">
                  <span className="text-xs font-bold text-amber-300 uppercase block mb-1">
                    Makna Filosofis Lambang
                  </span>
                  {activeModalSila.maknaLambang}
                </div>

                <div>
                  <h4 className="font-bold text-emerald-300 mb-1">Esensi & Kedudukan</h4>
                  <p>{activeModalSila.detail}</p>
                </div>

                <div>
                  <h4 className="font-bold text-emerald-300 mb-2">
                    Penerapan Sehari-hari di Era Modern
                  </h4>
                  <ul className="space-y-2">
                    {activeModalSila.eraModern.map((poin, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 bg-[#040907] p-3 border border-slate-800"
                      >
                        <span className="text-amber-400 font-bold">✦</span>
                        <span>{poin}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {activeModalSila.quizzes.map((quiz, qIdx) => {
                  const isSolved = Boolean(completedSilaQuizzes[quiz.id]);
                  const wrongMsg = silaWrongFeedback[quiz.id];
                  const letters = ["A", "B", "C", "D"];

                  return (
                    <div
                      key={quiz.id}
                      className={`p-4 border space-y-3 ${
                        isSolved
                          ? "border-emerald-400/70 bg-emerald-950/25"
                          : "border-slate-700 bg-[#040907]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-300">
                          SOAL {qIdx + 1} DARI 3
                        </span>
                        {isSolved && (
                          <span className="text-xs font-bold text-emerald-300">
                            ✓ Terjawab Benar
                          </span>
                        )}
                      </div>

                      <p className="text-sm font-medium text-white leading-relaxed">
                        {quiz.q}
                      </p>

                      <div className="space-y-2">
                        {quiz.options.map((opt, optIdx) => {
                          const isCorrectOption = isSolved && optIdx === quiz.answer;
                          return (
                            <button
                              key={optIdx}
                              disabled={isSolved}
                              onClick={() => handleAnswerSilaQuiz(quiz, optIdx)}
                              className={`w-full text-left p-3 border text-xs flex items-start gap-3 transition-all ${
                                isCorrectOption
                                  ? "border-emerald-400 bg-emerald-500/20 text-white font-semibold"
                                  : isSolved
                                  ? "border-slate-800 bg-black/30 text-slate-500 cursor-not-allowed"
                                  : "border-slate-700 bg-[#071410] hover:border-amber-400 text-slate-200 cursor-pointer"
                              }`}
                            >
                              <span className="font-bold text-amber-300">{letters[optIdx]}.</span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {wrongMsg && !isSolved && (
                        <div className="p-3 border-l-4 border-red-500 bg-red-950/40 text-xs text-red-200 leading-relaxed">
                          <span className="font-bold text-red-400 block mb-0.5">
                            Keliru! Pelajari Celahmu:
                          </span>
                          {wrongMsg}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}