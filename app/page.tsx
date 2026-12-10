"use client";
import React, { useState, useEffect, useRef } from "react";

// --- TIPE DATA ---
interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  doomLesson: string; // Pelajaran tajam saat pengguna salah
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

// --- DATA LENGKAP PANCASILA (SEJARAH, ERA, MODERN, KUIS) ---
const SEJARAH_TIMELINE = [
  {
    tanggal: "29 Mei – 1 Juni 1945",
    fase: "Sidang BPUPKI Pertama",
    tokoh: "Moh. Yamin, Soepomo, Ir. Soekarno",
    fakta:
      "Perumusan dasar negara Indonesia merdeka. Pada 1 Juni 1945, Ir. Soekarno menyampaikan pidato spontan tanpa teks yang pertama kali memperkenalkan istilah 'Pancasila' (Lima Prinsip) sebagai Weltanschauung atau pandangan hidup bangsa."
  },
  {
    tanggal: "22 Juni 1945",
    fase: "Piagam Jakarta (Jakarta Charter)",
    tokoh: "Panitia Sembilan",
    fakta:
      "Kompromi historis antara golongan nasionalis dan golongan Islam menghasilkan rumusan awal pembukaan UUD. Sila pertama berbunyi 'Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya'."
  },
  {
    tanggal: "18 Agustus 1945",
    fase: "Pengesahan Resmi PPKI",
    tokoh: "Moh. Hatta & Tokoh Lintas Agama",
    fakta:
      "Sehari setelah Proklamasi, demi menjaga keutuhan wilayah Indonesia Timur yang majemuk, tujuh kata pada Sila Pertama diubah menjadi 'Ketuhanan Yang Maha Esa' atas usulan Moh. Hatta setelah berkonsultasi dengan tokoh-tokoh bangsa."
  }
];

const PERBANDINGAN_ERA = [
  {
    era: "Orde Lama (1945–1966)",
    fokus: "Ideologi Revolusioner & Pemersatu Bangsa",
    implementasi:
      "Pancasila diposisikan sebagai alat pemersatu di tengah ancaman disintegrasi (DI/TII, PRRI/Permesta) serta fondasi politik luar negeri Bebas-Aktif melalui Konferensi Asia-Afrika 1955.",
    buktiKonkret:
      "Dekrit Presiden 5 Juli 1959 yang mengembalikan UUD 1945 dan Pancasila setelah Konstituante gagal menyepakati dasar negara, serta penyatuan konsep Nasakom."
  },
  {
    era: "Orde Baru (1966–1998)",
    fokus: "Asas Tunggal & Stabilitas Pembangunan",
    implementasi:
      "Pancasila dijadikan satu-satunya asas bagi seluruh organisasi politik dan kemasyarakatan untuk meredam konflik ideologi, disertai program penataran masif.",
    buktiKonkret:
      "Ketetapan MPR No. II/MPR/1978 tentang Pedoman Penghayatan dan Pengamalan Pancasila (P4) dan UU No. 8 Tahun 1985 tentang Asas Tunggal Ormas."
  },
  {
    era: "Era Reformasi (1998–2015)",
    fokus: "Demokratisasi, HAM & Desentralisasi",
    implementasi:
      "Pencabutan P4 dan Asas Tunggal, penegakan kebebasan pers, pemilu langsung, serta penguatan Sila ke-4 dan ke-5 melalui otonomi daerah.",
    buktiKonkret:
      "Amandemen UUD 1945 (1999–2002) yang memasukkan bab khusus Hak Asasi Manusia (Pasal 28A–28J) dan pembentukan Mahkamah Konstitusi (MK) sebagai pengawal konstitusi."
  },
  {
    era: "Era Digital & AI (2016–Sekarang)",
    fokus: "Etika Algoritma, Toleransi Siber & Kedaulatan Data",
    implementasi:
      "Tantangan berpindah ke ruang digital: polarisasi media sosial, disinformasi berbasis AI, kesenjangan akses internet, hingga literasi digital.",
    buktiKonkret:
      "Pembentukan BPIP (Perpres No. 7/2018), UU Perlindungan Data Pribadi (UU No. 27/2022), serta penerapan literasi digital nasional untuk menangkal hoaks SARA."
  }
];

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
      "Negara Indonesia bukan negara teokrasi (berdasarkan satu agama tertentu) dan bukan pula negara sekuler yang memisahkan nilai ketuhanan dari kehidupan publik. Sila ke-1 menuntut pengakuan hak kebebasan beribadah sekaligus larangan menggunakan sentimen agama untuk merendahkan martabat sesama warga.",
    eraModern: [
      "Menolak penyebaran ujaran kebencian berbasis SARA di kolom komentar media sosial dan grup pesan instan.",
      "Menghormati ruang ibadah dan hari besar keagamaan rekan kerja/kampus di lingkungan digital maupun fisik.",
      "Memanfaatkan teknologi untuk memperluas edukasi lintas iman, bukan memproduksi konten provokatif."
    ],
    quizzes: [
      {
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
        q: "Manakah praktik di era digital yang paling selaras dengan pengamalan Sila Pertama?",
        options: [
          "Memblokir akun teman yang berbeda keyakinan tanpa alasan jelas",
          "Menyebarkan potongan ceramah provokatif demi mengejar engagement",
          "Memverifikasi kebenaran informasi sebelum membagikan isu sensitif keagamaan",
          "Memaksakan aturan ibadah pribadi kepada seluruh anggota komunitas daring"
        ],
        answer: 2,
        doomLesson:
          "Ketuhanan tanpa akal sehat dan tabayyun (verifikasi) hanya melahirkan fitnah digital."
      },
      {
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

const FINAL_QUIZ: QuizQuestion[] = [
  {
    q: "1. [SINTESIS SEJARAH & SILA 1] Perubahan rumusan Sila Pertama pada 18 Agustus 1945 membuktikan bahwa para pendiri bangsa menerapkan dialektika nilai antara...",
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
    q: "2. [ANALISIS LINTAS ERA] Apa perbedaan mendasar pendekatan penerapan Pancasila pada masa Orde Baru dibandingkan Era Digital saat ini?",
    options: [
      "Orde Baru memakai indoktrinasi terpusat (P4 & Asas Tunggal), sedangkan Era Digital menuntut literasi kritis menghadapi disinformasi & algoritma",
      "Orde Baru menghapus Pancasila dari UUD 1945, sedangkan Era Digital mengembalikannya",
      "Orde Baru fokus pada etika kecerdasan buatan, sedangkan Era Digital fokus pada penataran P4",
      "Tidak ada perbedaan regulasi maupun pendekatan antara kedua era tersebut"
    ],
    answer: 0,
    doomLesson:
      "DOOM'S VERDICT: Hafalan tanpa analisis sejarah membuatmu lengah! Orde Baru mengandalkan penyeragaman terpusat (P4), sementara hari ini medan tempurnya adalah literasi digital melawan polarisasi algoritma."
  },
  {
    q: "3. [STUDI KASUS ETIKA DIGITAL] Sebuah akun anonim menyebarkan berita palsu berbasis AI yang memfitnah kelompok minoritas sehingga memicu kerusuhan fisik. Pelanggaran berantai yang terjadi mencakup...",
    options: [
      "Hanya pelanggaran teknis terhadap syarat layanan platform media sosial",
      "Pelanggaran Sila ke-1 (toleransi), Sila ke-2 (martabat manusia), dan Sila ke-3 (persatuan bangsa)",
      "Pelanggaran Sila ke-4 saja karena tidak melalui mekanisme pemilu",
      "Bentuk kebebasan berekspresi yang dilindungi sepenuhnya oleh konstitusi"
    ],
    answer: 1,
    doomLesson:
      "DOOM'S VERDICT: Fitnah SARA berbasis AI menghancurkan toleransi (Sila 1), menginjak martabat manusia (Sila 2), dan merobek persatuan (Sila 3) sekaligus!"
  },
  {
    q: "4. [FILOSOFI DEMOKRASI] Mengapa dalam sistem Demokrasi Pancasila (Sila ke-4), keputusan yang diambil melalui voting tetap harus dipertanggungjawabkan secara moral kepada Tuhan Yang Maha Esa?",
    options: [
      "Karena jumlah suara terbanyak selalu menjamin kebenaran mutlak tanpa cela",
      "Karena kekuasaan rakyat dibatasi oleh nilai ketuhanan (Sila 1) dan kemanusiaan yang adil (Sila 2) agar tidak menjadi tirani mayoritas",
      "Karena hasil voting dapat dibatalkan sewaktu-waktu tanpa dasar hukum",
      "Karena perwakilan rakyat tidak memiliki wewenang membuat undang-undang"
    ],
    answer: 1,
    doomLesson:
      "DOOM'S VERDICT: Suara terbanyak tanpa moralitas ketuhanan dan kemanusiaan hanyalah tirani mayoritas. Kelima sila Pancasila adalah satu kesatuan hierarkis-piramidal!"
  },
  {
    q: "5. [UJIAN KEDAULATAN SILA 5] Pembangunan infrastruktur internet berkecepatan tinggi yang hanya dipusatkan di kota besar sementara wilayah 3T dibiarkan tertinggal bertentangan langsung dengan prinsip...",
    options: [
      "Keadilan sosial bagi seluruh rakyat Indonesia dan pemerataan akses kesejahteraan",
      "Kebebasan mutlak pasar bebas tanpa campur tangan negara",
      "Pemusatan modal ekonomi demi efisiensi anggaran negara",
      "Sistem perwakilan politik berbasis jumlah penduduk kota"
    ],
    answer: 0,
    doomLesson:
      "DOOM'S VERDICT: Keadilan sosial (Sila 5) berarti pemerataan akses bagi SELURUH rakyat, bukan monopoli kemajuan bagi segelintir wilayah elit!"
  }
];

export default function Home() {
  // State Navigasi & Modal
  const [selectedSila, setSelectedSila] = useState<SilaItem | null>(null);
  const [activeTabModal, setActiveTabModal] = useState<"materi" | "kuis">("materi");
  const [searchQuery, setSearchQuery] = useState("");

  // State Progres Kuis Sila (Format key: "silaId-qIndex" -> true jika sudah dijawab benar)
  const [completedSilaQuizzes, setCompletedSilaQuizzes] = useState<Record<string, boolean>>({});
  // Feedback salah sementara pada kuis Sila
  const [silaWrongFeedback, setSilaWrongFeedback] = useState<Record<string, string>>({});

  // State Final Quiz
  const [finalStep, setFinalStep] = useState<number>(0);
  const [finalCompleted, setFinalCompleted] = useState<boolean>(false);

  // State Hukuman & Animasi Sihir Hijau Dr. Doom
  const [doomWipeActive, setDoomWipeActive] = useState<boolean>(false);
  const [doomVerdictMessage, setDoomVerdictMessage] = useState<string | null>(null);
  const [failureCount, setFailureCount] = useState<number>(0);
  const [arcanePulse, setArcanePulse] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Hitung Progres Keseluruhan
  const totalSilaQuestions = SILA_DATA.reduce((acc, s) => acc + s.quizzes.length, 0); // 15 soal
  const totalSolvedSila = Object.keys(completedSilaQuizzes).length;
  const isFinalUnlocked = totalSolvedSila === totalSilaQuestions;

  const filteredSila = SILA_DATA.filter(
    (item) =>
      item.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.ringkasan.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --- EFEK PARTIKEL SIHIR HIJAU DR. DOOM (HTML5 CANVAS) ---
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
    const colors = ["#10b981", "#34d399", "#059669", "#a7f3d0", "#047857"];

    // Ledakan partikel dari pusat layar + pusaran arcane
    for (let i = 0; i < 220; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 11;
      particles.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 120,
        y: canvas.height / 2 + (Math.random() - 0.5) * 120,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 3 + Math.random() * 7,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    let animationFrameId: number;
    let ringRadius = 10;

    const render = () => {
      ctx.fillStyle = "rgba(3, 10, 7, 0.22)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Gelombang energi arcane Dr. Doom
      ringRadius += 16;
      ctx.beginPath();
      ctx.arc(canvas.width / 2, canvas.height / 2, ringRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(16, 185, 129, ${Math.max(0, 1 - ringRadius / 900)})`;
      ctx.lineWidth = 4;
      ctx.stroke();

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        // Efek pusaran magis
        p.vx += (Math.random() - 0.5) * 0.4;
        p.vy += (Math.random() - 0.5) * 0.4;
        p.alpha -= 0.012;

        if (p.alpha > 0) {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.shadowBlur = 15;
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

  // --- HANDLER KUIS TIAP SILA ---
  const handleAnswerSilaQuiz = (silaId: number, qIdx: number, optIdx: number, question: QuizQuestion) => {
    const key = `${silaId}-${qIdx}`;
    if (completedSilaQuizzes[key]) return;

    if (optIdx === question.answer) {
      setCompletedSilaQuizzes((prev) => ({ ...prev, [key]: true }));
      setSilaWrongFeedback((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    } else {
      // Salah di Sila biasa: beri pelajaran tajam & wajib coba lagi
      setSilaWrongFeedback((prev) => ({
        ...prev,
        [key]: question.doomLesson
      }));
    }
  };

  // --- HANDLER FINAL QUIZ (HUKUMAN WIPE TOTAL JIKA SALAH) ---
  const handleAnswerFinalQuiz = (optIdx: number) => {
    const currentQ = FINAL_QUIZ[finalStep];

    if (optIdx === currentQ.answer) {
      if (finalStep + 1 < FINAL_QUIZ.length) {
        setFinalStep((prev) => prev + 1);
      } else {
        setFinalCompleted(true);
      }
    } else {
      // HUKUMAN DR. DOOM: AKTIFKAN PARTIKEL SIHIR HIJAU + RESET SEMUA PROGRES!
      setFailureCount((prev) => prev + 1);
      setDoomVerdictMessage(currentQ.doomLesson);
      setDoomWipeActive(true);

      // Hapus seluruh progres 15 soal Sila dan Final Quiz
      setCompletedSilaQuizzes({});
      setSilaWrongFeedback({});
      setFinalStep(0);
      setFinalCompleted(false);
      setSelectedSila(null);
    }
  };

  // Render SVG Lambang Sila Kustom Bergaya Arcane-Metallic
  const renderSilaEmblem = (id: number) => {
    switch (id) {
      case 1: // Bintang
        return (
          <svg viewBox="0 0 64 64" className="w-10 h-10 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]">
            <polygon
              points="32,6 39,24 58,24 43,36 48,54 32,43 16,54 21,36 6,24 25,24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <circle cx="32" cy="32" r="5" fill="currentColor" />
          </svg>
        );
      case 2: // Rantai
        return (
          <svg viewBox="0 0 64 64" className="w-10 h-10 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]">
            <rect x="14" y="14" width="16" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="42" cy="42" r="9" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <line x1="27" y1="27" x2="36" y2="36" stroke="currentColor" strokeWidth="3" />
          </svg>
        );
      case 3: // Pohon Beringin
        return (
          <svg viewBox="0 0 64 64" className="w-10 h-10 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]">
            <path d="M16 34 C12 20, 24 10, 32 12 C40 10, 52 20, 48 34 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <line x1="32" y1="34" x2="32" y2="54" stroke="currentColor" strokeWidth="3" />
            <line x1="22" y1="34" x2="20" y2="48" stroke="currentColor" strokeWidth="1.8" strokeDasharray="3 2" />
            <line x1="42" y1="34" x2="44" y2="48" stroke="currentColor" strokeWidth="1.8" strokeDasharray="3 2" />
          </svg>
        );
      case 4: // Kepala Banteng
        return (
          <svg viewBox="0 0 64 64" className="w-10 h-10 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]">
            <path d="M12 16 C10 26, 18 30, 24 28 L40 28 C46 30, 54 26, 52 16" fill="none" stroke="currentColor" strokeWidth="2.8" />
            <polygon points="22,28 42,28 38,48 26,48" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="28" cy="36" r="1.8" fill="currentColor" />
            <circle cx="36" cy="36" r="1.8" fill="currentColor" />
          </svg>
        );
      default: // Padi & Kapas
        return (
          <svg viewBox="0 0 64 64" className="w-10 h-10 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]">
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

  return (
    <div className="min-h-screen bg-[#040b08] text-emerald-50 font-sans selection:bg-emerald-500 selection:text-black overflow-x-hidden">
      {/* OVERLAY SIHIR HIJAU DR. DOOM SAAT RESET */}
      {doomWipeActive && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020805]/95 backdrop-blur-md">
          <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
          <div className="relative z-10 max-w-xl mx-4 rounded-2xl border-2 border-emerald-400 bg-[#06140e]/95 p-8 text-center shadow-[0_0_80px_rgba(16,185,129,0.65)] space-y-5 animate-pulse">
            <div className="inline-block px-4 py-1 rounded-full border border-emerald-400/60 bg-emerald-950 text-emerald-300 text-xs font-bold tracking-[0.25em] uppercase">
              ARCANE PURGE • KEGAGALAN KE-{failureCount}
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-wider">
              PROGRES DIHAPUS TOTAL
            </h2>
            <p className="text-sm text-emerald-200/80">
              Satu celah ketidaktelitian di Ujian Akhir cukup untuk meruntuhkan seluruh fondasi. Pelajari kesalahanmu sebelum bangkit kembali:
            </p>
            <div className="p-4 rounded-xl border border-emerald-500/50 bg-emerald-950/70 text-left text-sm text-emerald-100 leading-relaxed">
              {doomVerdictMessage}
            </div>
            <button
              onClick={() => setDoomWipeActive(false)}
              className="mt-2 px-6 py-3 rounded-lg bg-emerald-500 text-black font-bold text-sm tracking-wider uppercase hover:bg-emerald-400 transition-all shadow-[0_0_25px_rgba(16,185,129,0.6)] cursor-pointer"
            >
              Mulai Ulang dari Sila 1 →
            </button>
          </div>
        </div>
      )}

      {/* Latar Cahaya Ambient */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_75%_20%,rgba(16,185,129,0.14),transparent_55%)]" />

      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 border-b border-emerald-900/70 bg-[#040b08]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded border border-emerald-400/70 bg-emerald-950 flex items-center justify-center text-emerald-400 font-bold shadow-[0_0_15px_rgba(16,185,129,0.45)]">
              ✦
            </div>
            <span className="font-serif tracking-[0.2em] font-bold text-lg text-emerald-100">
              PANCASILA
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-6 text-xs tracking-wider uppercase text-emerald-300/80">
            <a href="#beranda" className="hover:text-emerald-300 transition-colors">Beranda</a>
            <a href="#sejarah" className="hover:text-emerald-300 transition-colors">Sejarah</a>
            <a href="#era" className="hover:text-emerald-300 transition-colors">Lintas Era</a>
            <a href="#sila" className="hover:text-emerald-300 transition-colors">5 Sila & Kuis</a>
            <a href="#final-quiz" className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors">
              Final Trial
            </a>
          </div>

          {/* Indikator Progres Sila */}
          <div className="flex items-center gap-3">
            <div className="px-3 py-1 rounded border border-emerald-700/70 bg-emerald-950/70 text-xs text-emerald-300">
              Kuis Sila: <span className="font-bold text-white">{totalSolvedSila}/{totalSilaQuestions}</span>
            </div>
            {failureCount > 0 && (
              <div className="hidden sm:block px-2.5 py-1 rounded border border-red-500/40 bg-red-950/40 text-xs text-red-300">
                Reset: {failureCount}x
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* HERO SECTION + EMBLEM SVG INTERAKTIF */}
      <header id="beranda" className="relative max-w-7xl mx-auto px-6 pt-12 pb-16 grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        <div className="lg:col-span-7 space-y-5 z-10">
          <div className="inline-block px-3 py-1 rounded-full border border-emerald-500/40 bg-emerald-950/60 text-emerald-400 text-xs tracking-widest uppercase">
            Arsip Ideologi • Sejarah • Ujian Kedaulatan
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold tracking-[0.12em] text-transparent bg-clip-text bg-gradient-to-b from-white via-emerald-100 to-emerald-500 drop-shadow-[0_4px_20px_rgba(16,185,129,0.25)]">
            PANCASILA
          </h1>
          <h2 className="text-xl sm:text-2xl font-semibold text-emerald-200">
            Fondasi Negara dalam Ujian Sejarah & Era Digital
          </h2>
          <p className="text-emerald-100/75 max-w-2xl leading-relaxed text-sm sm:text-base">
            Pelajari akar sejarah perumusan dasar negara, perbandingan implementasinya di tiap rezim beserta bukti konkret, hingga penerapannya menghadapi algoritma zaman modern. Selesaikan 15 soal di setiap Sila untuk membuka <span className="text-emerald-400 font-semibold">Ujian Akhir</span>—satu kesalahan di ujian akhir akan menghapus seluruh progresmu.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#sila"
              className="px-5 py-2.5 rounded bg-gradient-to-r from-emerald-600 to-emerald-400 text-black font-bold text-sm hover:brightness-110 transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)]"
            >
              Mulai Eksplorasi & Kuis
            </a>
            <a
              href="#sejarah"
              className="px-5 py-2.5 rounded border border-emerald-600/70 bg-emerald-950/50 text-emerald-200 font-medium text-sm hover:border-emerald-400 transition-all"
            >
              Pelajari Kronologi Sejarah
            </a>
          </div>
        </div>

        {/* Lingkaran Arcane SVG Interaktif (Klik untuk memicu denyut energi) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative py-4">
          <button
            onClick={() => {
              setArcanePulse(true);
              setTimeout(() => setArcanePulse(false), 700);
            }}
            title="Klik untuk mengaktifkan Resonansi Arcane"
            className={`relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center cursor-pointer group transition-transform duration-300 ${
              arcanePulse ? "scale-110" : "hover:scale-105"
            }`}
          >
            {/* SVG Geometris Arcane Berputar */}
            <svg viewBox="0 0 300 300" className="absolute inset-0 w-full h-full animate-[spin_35s_linear_infinite]">
              <circle cx="150" cy="150" r="140" fill="none" stroke="rgba(16,185,129,0.35)" strokeWidth="1.5" strokeDasharray="8 6" />
              <circle cx="150" cy="150" r="122" fill="none" stroke="rgba(52,211,153,0.5)" strokeWidth="1" />
              <polygon
                points="150,18 264,216 36,216"
                fill="none"
                stroke="rgba(16,185,129,0.28)"
                strokeWidth="1.2"
              />
              <polygon
                points="150,282 264,84 36,84"
                fill="none"
                stroke="rgba(16,185,129,0.28)"
                strokeWidth="1.2"
              />
            </svg>

            {/* Inti Perisai Garuda SVG */}
            <div
              className={`relative z-10 w-44 h-44 rounded-full bg-gradient-to-b from-[#0e291e] to-[#05100b] border-2 flex flex-col items-center justify-center transition-all duration-300 ${
                arcanePulse
                  ? "border-white shadow-[0_0_70px_rgba(52,211,153,0.9)]"
                  : "border-emerald-400/80 shadow-[0_0_45px_rgba(16,185,129,0.45)] group-hover:shadow-[0_0_65px_rgba(16,185,129,0.75)]"
              }`}
            >
              {/* Perisai 5 Sekat Pancasila */}
              <svg viewBox="0 0 80 90" className="w-20 h-20 text-emerald-300 drop-shadow-[0_0_10px_rgba(16,185,129,0.85)]">
                <path
                  d="M12 10 L68 10 L68 46 C68 66, 40 80, 40 80 C40 80, 12 66, 12 46 Z"
                  fill="rgba(16,185,129,0.12)"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
                <line x1="40" y1="10" x2="40" y2="80" stroke="currentColor" strokeWidth="1.5" />
                <line x1="12" y1="42" x2="68" y2="42" stroke="currentColor" strokeWidth="1.5" />
                <polygon
                  points="40,30 43,38 51,38 45,43 47,51 40,46 33,51 35,43 29,38 37,38"
                  fill="currentColor"
                />
              </svg>
              <span className="mt-1 text-[9px] tracking-[0.22em] text-emerald-300 font-bold uppercase">
                Bhinneka Tunggal Ika
              </span>
            </div>
          </button>
          <span className="text-[11px] text-emerald-500/80 mt-2">
            Klik Perisai untuk Resonansi Energi
          </span>
        </div>
      </header>

      {/* BAGIAN 1: KRONOLOGI SEJARAH PERUMUSAN PANCASILA */}
      <section id="sejarah" className="max-w-7xl mx-auto px-6 py-14 border-t border-emerald-900/50">
        <div className="mb-8">
          <span className="text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase">
            Arsip Historis
          </span>
          <h2 className="font-serif text-3xl font-bold text-white mt-1">
            Kronologi Lahirnya Pancasila
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SEJARAH_TIMELINE.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-emerald-800/70 bg-gradient-to-b from-[#0a1c14] to-[#050f0b] p-6 space-y-3 hover:border-emerald-400/70 transition-all"
            >
              <div className="inline-block px-3 py-1 rounded bg-emerald-950 border border-emerald-600/40 text-xs font-bold text-emerald-300">
                {item.tanggal}
              </div>
              <h3 className="text-lg font-bold text-emerald-50">{item.fase}</h3>
              <p className="text-xs text-emerald-400 font-medium">Tokoh Kunci: {item.tokoh}</p>
              <p className="text-sm text-emerald-100/75 leading-relaxed">{item.fakta}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BAGIAN 2: PERBANDINGAN PENERAPAN LINTAS ERA + BUKTI KONKRET */}
      <section id="era" className="max-w-7xl mx-auto px-6 py-14 border-t border-emerald-900/50">
        <div className="mb-8">
          <span className="text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase">
            Analisis Komparatif & Bukti Nyata
          </span>
          <h2 className="font-serif text-3xl font-bold text-white mt-1">
            Penerapan Pancasila di Setiap Era
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PERBANDINGAN_ERA.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-emerald-800/80 bg-[#07150f] p-6 flex flex-col justify-between space-y-4 hover:border-emerald-400/70 transition-all"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-emerald-300">{item.era}</h3>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-950 border border-emerald-700 text-emerald-200">
                    {item.fokus}
                  </span>
                </div>
                <p className="text-sm text-emerald-100/80 leading-relaxed">{item.implementasi}</p>
              </div>

              <div className="p-3.5 rounded-lg bg-[#040c08] border-l-4 border-emerald-500 text-xs text-emerald-200/90 leading-relaxed">
                <span className="font-bold text-emerald-400 uppercase block mb-1">
                  Bukti Konkret / Produk Hukum:
                </span>
                {item.buktiKonkret}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BAGIAN 3: 5 KARTU SILA + MATERI MODERN + KUIS PER SILA */}
      <section id="sila" className="max-w-7xl mx-auto px-6 py-14 border-t border-emerald-900/50">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase">
              Pilar Utama & Uji Pemahaman
            </span>
            <h2 className="font-serif text-3xl font-bold text-white mt-1">
              Lima Sila Pancasila & Implementasi Modern
            </h2>
          </div>

          <input
            type="text"
            placeholder="Cari kata kunci sila..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-[#081711] border border-emerald-800 rounded-lg px-4 py-2 text-sm text-emerald-100 placeholder-emerald-600 focus:outline-none focus:border-emerald-400"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {filteredSila.map((sila) => {
            const solvedCount = sila.quizzes.filter(
              (_, idx) => completedSilaQuizzes[`${sila.id}-${idx}`]
            ).length;
            const isSilaComplete = solvedCount === sila.quizzes.length;

            return (
              <div
                key={sila.id}
                className={`group relative rounded-xl border p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 ${
                  isSilaComplete
                    ? "border-emerald-400 bg-gradient-to-b from-[#0e2b1f] to-[#06130d] shadow-[0_0_25px_rgba(16,185,129,0.2)]"
                    : "border-emerald-800/80 bg-gradient-to-b from-[#0b1f17] to-[#06110c] hover:border-emerald-400"
                }`}
              >
                <div className="text-center">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded border border-emerald-600/50 bg-emerald-950 text-[10px] font-bold tracking-widest text-emerald-300">
                      {sila.nomor}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                        isSilaComplete
                          ? "bg-emerald-500 text-black"
                          : "bg-emerald-950 text-emerald-400 border border-emerald-800"
                      }`}
                    >
                      {solvedCount}/3 Kuis
                    </span>
                  </div>

                  <div className="my-5 w-16 h-16 mx-auto rounded-xl border border-emerald-500/40 bg-[#06140e] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {renderSilaEmblem(sila.id)}
                  </div>

                  <h3 className="font-semibold text-base text-emerald-50 leading-snug mb-2">
                    {sila.judul}
                  </h3>
                  <p className="text-xs text-emerald-200/65 leading-relaxed">
                    {sila.ringkasan}
                  </p>
                </div>

                <div className="mt-6 space-y-2">
                  <button
                    onClick={() => {
                      setSelectedSila(sila);
                      setActiveTabModal("materi");
                    }}
                    className="w-full py-2 px-3 rounded border border-emerald-600/60 bg-emerald-950/60 text-emerald-200 text-xs font-medium hover:border-emerald-400 transition-all cursor-pointer"
                  >
                    Materi & Era Modern
                  </button>
                  <button
                    onClick={() => {
                      setSelectedSila(sila);
                      setActiveTabModal("kuis");
                    }}
                    className="w-full py-2 px-3 rounded bg-emerald-500/90 text-black text-xs font-bold hover:bg-emerald-400 transition-all cursor-pointer"
                  >
                    {isSilaComplete ? "Kuis Selesai ✓" : "Kerjakan 3 Kuis →"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* BAGIAN 4: FINAL QUIZ (5 SOAL DENGAN HUKUMAN WIPE TOTAL) */}
      <section id="final-quiz" className="max-w-4xl mx-auto px-6 py-16 border-t border-emerald-900/50">
        <div className="rounded-2xl border-2 border-emerald-600/70 bg-gradient-to-b from-[#091c14] to-[#040c08] p-8 shadow-[0_0_50px_rgba(16,185,129,0.18)]">
          <div className="text-center space-y-2 mb-8">
            <span className="inline-block px-3 py-1 rounded-full border border-emerald-400/50 bg-emerald-950 text-emerald-300 text-xs font-bold tracking-[0.2em] uppercase">
              Ujian Akhir Kedaulatan • 5 Soal
            </span>
            <h2 className="font-serif text-3xl font-bold text-white">
              THE DOOM TRIAL OF PANCASILA
            </h2>
            <p className="text-xs sm:text-sm text-emerald-200/75 max-w-xl mx-auto">
              Peringatan: Satu jawaban salah di tahap ini akan memicu ledakan sihir hijau yang menghapus seluruh progresmu dan memaksamu mengulang dari Sila 1.
            </p>
          </div>

          {!isFinalUnlocked ? (
            <div className="rounded-xl border border-emerald-800 bg-[#05100b] p-8 text-center space-y-4">
              <div className="text-4xl">🔒</div>
              <h3 className="text-lg font-bold text-emerald-200">
                Ujian Akhir Masih Terkunci
              </h3>
              <p className="text-sm text-emerald-100/70 max-w-md mx-auto">
                Selesaikan seluruh 15 soal kuis pada Sila 1 sampai Sila 5 terlebih dahulu untuk membuka gerbang Ujian Akhir. Progres saat ini:{" "}
                <span className="text-emerald-400 font-bold">
                  {totalSolvedSila} / {totalSilaQuestions} soal
                </span>.
              </p>
              <a
                href="#sila"
                className="inline-block px-5 py-2.5 rounded bg-emerald-600 text-black font-bold text-xs uppercase tracking-wider hover:bg-emerald-500 transition-all"
              >
                Kembali ke Kartu Sila
              </a>
            </div>
          ) : finalCompleted ? (
            <div className="rounded-xl border-2 border-emerald-400 bg-emerald-950/60 p-8 text-center space-y-4 shadow-[0_0_40px_rgba(16,185,129,0.4)]">
              <div className="text-4xl">👑</div>
              <h3 className="font-serif text-2xl font-bold text-white">
                PENAKLUK UJIAN PANCASILA
              </h3>
              <p className="text-sm text-emerald-100/85 max-w-lg mx-auto leading-relaxed">
                Selamat! Kamu telah menaklukkan seluruh 15 soal Sila dan 5 soal Ujian Akhir tanpa celah. Total kegagalan sebelum lulus:{" "}
                <span className="font-bold text-emerald-300">{failureCount} kali</span>.
              </p>
              <button
                onClick={() => {
                  setCompletedSilaQuizzes({});
                  setFinalStep(0);
                  setFinalCompleted(false);
                }}
                className="px-5 py-2 rounded border border-emerald-400 text-emerald-300 text-xs font-bold hover:bg-emerald-500 hover:text-black transition-all cursor-pointer"
              >
                Ulangi Tantangan dari Awal
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Bar Progres Soal Final */}
              <div className="flex items-center justify-between text-xs text-emerald-400 font-bold">
                <span>PERTANYAAN {finalStep + 1} DARI {FINAL_QUIZ.length}</span>
                <span>RISIKO: FULL WIPE AKTIF</span>
              </div>
              <div className="w-full h-2 rounded-full bg-emerald-950 overflow-hidden">
                <div
                  className="h-full bg-emerald-400 transition-all duration-300"
                  style={{ width: `${((finalStep + 1) / FINAL_QUIZ.length) * 100}%` }}
                />
              </div>

              <div className="p-6 rounded-xl border border-emerald-700/70 bg-[#05110c] space-y-5">
                <h3 className="text-base sm:text-lg font-semibold text-white leading-relaxed">
                  {FINAL_QUIZ[finalStep].q}
                </h3>

                <div className="space-y-3">
                  {FINAL_QUIZ[finalStep].options.map((option, idx) => {
                    const letters = ["A", "B", "C", "D"];
                    return (
                      <button
                        key={idx}
                        onClick={() => handleAnswerFinalQuiz(idx)}
                        className="w-full text-left p-4 rounded-lg border border-emerald-800/80 bg-[#081912] hover:border-emerald-400 hover:bg-emerald-950/80 transition-all flex items-start gap-3.5 cursor-pointer group"
                      >
                        <span className="w-7 h-7 rounded bg-emerald-950 border border-emerald-600 text-emerald-300 font-bold text-xs flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-black">
                          {letters[idx]}
                        </span>
                        <span className="text-sm text-emerald-100/90 leading-relaxed">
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

      {/* MODAL DETAIL SILA (TAB MATERI MODERN & TAB 3 KUIS) */}
      {selectedSila && (
        <div
          onClick={() => setSelectedSila(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full rounded-2xl border border-emerald-500/80 bg-[#07150f] p-6 sm:p-8 shadow-[0_0_60px_rgba(16,185,129,0.35)] space-y-5 my-8 max-h-[90vh] overflow-y-auto"
          >
            {/* Header Modal */}
            <div className="flex items-center justify-between border-b border-emerald-800/70 pb-4">
              <div className="flex items-center gap-3">
                {renderSilaEmblem(selectedSila.id)}
                <div>
                  <span className="text-xs font-bold tracking-widest text-emerald-400 block">
                    {selectedSila.nomor} • {selectedSila.lambangNama}
                  </span>
                  <h3 className="text-xl font-bold text-white">{selectedSila.judul}</h3>
                </div>
              </div>
              <button
                onClick={() => setSelectedSila(null)}
                className="text-emerald-400 hover:text-white text-sm px-3 py-1 rounded border border-emerald-800 cursor-pointer"
              >
                Tutup ✕
              </button>
            </div>

            {/* Switch Tab Materi vs Kuis */}
            <div className="flex gap-2 border-b border-emerald-900/80 pb-3">
              <button
                onClick={() => setActiveTabModal("materi")}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                  activeTabModal === "materi"
                    ? "bg-emerald-500 text-black"
                    : "bg-emerald-950/60 text-emerald-300 border border-emerald-800"
                }`}
              >
                Filosofi & Era Modern
              </button>
              <button
                onClick={() => setActiveTabModal("kuis")}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                  activeTabModal === "kuis"
                    ? "bg-emerald-500 text-black"
                    : "bg-emerald-950/60 text-emerald-300 border border-emerald-800"
                }`}
              >
                3 Kuis Sila ({selectedSila.quizzes.filter((_, i) => completedSilaQuizzes[`${selectedSila.id}-${i}`]).length}/3)
              </button>
            </div>

            {activeTabModal === "materi" ? (
              <div className="space-y-4 text-sm text-emerald-100/85 leading-relaxed">
                <div className="p-4 rounded-xl bg-emerald-950/50 border border-emerald-700/50">
                  <span className="text-xs font-bold text-emerald-400 uppercase block mb-1">
                    Makna Filosofis Lambang
                  </span>
                  {selectedSila.maknaLambang}
                </div>

                <div>
                  <h4 className="font-bold text-emerald-300 mb-1">Esensi & Kedudukan</h4>
                  <p>{selectedSila.detail}</p>
                </div>

                <div>
                  <h4 className="font-bold text-emerald-300 mb-2">
                    Penerapan Sehari-hari di Tengah Perkembangan Zaman
                  </h4>
                  <ul className="space-y-2">
                    {selectedSila.eraModern.map((poin, i) => (
                      <li key={i} className="flex items-start gap-2.5 bg-[#040d09] p-3 rounded-lg border border-emerald-900/70">
                        <span className="text-emerald-400 font-bold">✦</span>
                        <span>{poin}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {selectedSila.quizzes.map((quiz, qIdx) => {
                  const key = `${selectedSila.id}-${qIdx}`;
                  const isSolved = Boolean(completedSilaQuizzes[key]);
                  const wrongMsg = silaWrongFeedback[key];
                  const letters = ["A", "B", "C", "D"];

                  return (
                    <div
                      key={qIdx}
                      className={`p-4 rounded-xl border space-y-3 ${
                        isSolved
                          ? "border-emerald-400/70 bg-emerald-950/30"
                          : "border-emerald-800 bg-[#040d09]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-400">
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
                              onClick={() => handleAnswerSilaQuiz(selectedSila.id, qIdx, optIdx, quiz)}
                              className={`w-full text-left p-3 rounded-lg border text-xs flex items-start gap-3 transition-all ${
                                isCorrectOption
                                  ? "border-emerald-400 bg-emerald-500/20 text-white font-semibold"
                                  : isSolved
                                  ? "border-emerald-900/40 bg-black/30 text-emerald-100/40 cursor-not-allowed"
                                  : "border-emerald-800/80 bg-[#081711] hover:border-emerald-400 text-emerald-100 cursor-pointer"
                              }`}
                            >
                              <span className="font-bold text-emerald-400">{letters[optIdx]}.</span>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {wrongMsg && !isSolved && (
                        <div className="p-3 rounded-lg border border-red-500/50 bg-red-950/40 text-xs text-red-200 leading-relaxed">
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