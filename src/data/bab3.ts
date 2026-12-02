import type { ChapterData } from '../types/math';

export const bab3Data: ChapterData = {
  id: 'bab-3',
  number: 3,
  shortTitle: 'Turunan & Aplikasi',
  title: 'Turunan Fungsi Aljabar & Trigonometri serta Aplikasinya',
  soalRange: 'Soal No. 9–20',
  accentColor: 'amber',
  overview:
    'Bab terbesar di ASAS Semester 1 (12 soal sekaligus — hampir separuh ujian!). Di sini kamu tidak hanya belajar menurunkan fungsi aljabar dan trigonometri, tetapi juga memakai turunan pertama dan kedua sebagai "radar" untuk membaca grafik naik-turun cosinus, kecekungan sinus, laju perubahan balon bola, tinggi optimal balok, untung pabrik, hingga gerak parabola dan lambungan trigonometri dalam hitungan detik.',
  learningGoals: [
    'Menguasai rumus dasar turunan aljabar, trigonometri, perkalian, pembagian, aturan rantai, serta strategi cek cepat pernyataan AKM Multiple Response.',
    'Menentukan titik stasioner maksimum fungsi cosinus dan interval fungsi naik cosinus pada $0 < x < \\pi$ tanpa salah tanda.',
    'Menentukan interval kecekungan fungsi sinus dan titik belok polinomial dalam hitungan detik.',
    'Menyelesaikan soal laju terkait (related rates) pada bola menggunakan hubungan turunan volume = luas permukaan.',
    'Memecahkan soal optimasi tinggi & volume balok, kotak tanpa tutup, keuntungan maksimum, serta diferensial trigonometri pada gerak parabola & tinggi lambungan.'
  ],
  concepts: [
    {
      id: 'bab3-c1',
      title: 'Rumus Dasar Turunan, Perkalian, Pembagian & Aturan Rantai',
      soalRange: 'Soal No. 9',
      summary:
        'Turunan $f\'(x)$ menyatakan laju perubahan sesaat atau gradien garis singgung kurva di titik $x$. Pada soal cerita AKM Multiple Response (No. 9), kamu biasanya diminta mengecek beberapa pernyataan nilai turunan di titik $t$ tertentu — selalu turunkan dulu fungsinya baru substitusi angka!',
      keyFormulas: [
        {
          label: 'Aturan Pangkat Aljabar',
          formula: 'f(x) = a x^n \\implies f\'(x) = a n x^{n-1}',
          note: 'Turunan konstanta selalu $0$; turunan $ax$ selalu $a$.'
        },
        {
          label: 'Turunan Trigonometri Dasar',
          formula: '(\\sin x)\' = \\cos x, \\quad (\\cos x)\' = -\\sin x, \\quad (\\tan x)\' = \\sec^2 x',
          note: 'Hafalan tanda: fungsi yang diawali huruf "co-" ($\\cos, \\cot, \\csc$) turunannya selalu bertanda negatif!'
        },
        {
          label: 'Aturan Perkalian & Pembagian',
          formula: '(u \\cdot v)\' = u\'v + uv\', \\qquad \\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}',
          note: 'Pada pembagian, urutan pembilang wajib $u\'v - uv\'$ (jangan terbalik!).'
        },
        {
          label: 'Aturan Rantai (Fungsi Komposisi)',
          formula: 'y = f(g(x)) \\implies y\' = f\'(g(x)) \\cdot g\'(x)',
          note: 'Turunkan lapisan terluar dulu (biarkan isi utuh), lalu kalikan dengan turunan bagian dalamnya.'
        }
      ],
      howToApplySteps: [
        'Identifikasi bentuk utama fungsi: apakah polinomial, perkalian $u \\cdot v$, pembagian $\\frac{u}{v}$, atau fungsi bersarang $f(g(x))$.',
        'Terapkan rumus turunan (gunakan trik pecahan linear $\\frac{ad-bc}{(cx+d)^2}$ jika berbentuk $\\frac{ax+b}{cx+d}$).',
        'Substitusikan nilai $x$ atau $t$ yang diminta SETELAH selesai menurunkan — jangan pernah memasukkan angka sebelum diturunkan!',
        'Untuk soal AKM Multiple Response (beberapa pernyataan I, II, III), cek pernyataan dengan angka substitusi paling kecil dulu (misal $t = 1$ atau $t = 2$) untuk langsung mengeliminasi opsi yang salah.'
      ]
    },
    {
      id: 'bab3-c2',
      title: 'Fungsi Naik, Fungsi Turun & Titik Stasioner (Aljabar & Cosinus)',
      soalRange: 'Soal No. 11, 15',
      summary:
        'Tanda dari turunan pertama $f\'(x)$ menentukan arah gerak grafik: naik jika positif, turun jika negatif, dan mendatar (stasioner) tepat saat nol. Pada fungsi cosinus $f(x) = A\\cos(kx - \\alpha) + C$, sifat periodik sinus-cosinus membuat puncak dan interval naiknya bisa dibaca instan dari kuadran sudut!',
      keyFormulas: [
        {
          label: 'Syarat Fungsi Naik, Turun & Stasioner',
          formula: 'f\'(x) > 0 \\text{ (naik)}, \\qquad f\'(x) < 0 \\text{ (turun)}, \\qquad f\'(x) = 0 \\text{ (stasioner)}',
          note: 'Pada fungsi cosinus $(A\\cos(kx-\\alpha))\' = -Ak\\sin(kx-\\alpha)$, tanda naik/turun langsung ditentukan oleh tanda $\\sin(kx-\\alpha)$.'
        },
        {
          label: 'Uji Turunan Kedua (Jenis Ekstrem)',
          formula: 'f\'\'(x_1) < 0 \\implies \\text{Maksimum}, \\qquad f\'\'(x_1) > 0 \\implies \\text{Minimum}',
          note: 'Ingat kebalikannya: $f\'\' < 0$ seperti wajah cemberut ($\\cap$, ada puncak = maks), $f\'\' > 0$ seperti wajah tersenyum ($\\cup$, ada lembah = min).'
        }
      ],
      howToApplySteps: [
        'Cari turunan pertama $f\'(x)$, lalu selesaikan $f\'(x) = 0$ sesuai batas interval soal (misalnya $0 < x < \\pi$).',
        'Untuk fungsi cosinus $A\\cos(kx - \\alpha) + C$ ($A > 0$), cek cepat titik maksimum saat $\\cos = 1$ (sudut $0$ atau $2\\pi$) dan interval naik saat $\\sin(kx - \\alpha) < 0$.',
        'Iris selalu interval sudut yang diperoleh dengan domain soal ($0 < x < \\pi$ atau $a < x < b$).',
        'Untuk menuliskan **titik** stasioner maksimum, substitusikan $x$ kembali ke fungsi awal $f(x)$ agar memperoleh pasangan koordinat $(x, y)$.'
      ]
    },
    {
      id: 'bab3-c3',
      title: 'Kecekungan Kurva & Titik Belok (Polinomial & Sinus)',
      soalRange: 'Soal No. 12',
      summary:
        'Turunan kedua $f\'\'(x)$ membaca kelengkungan grafik — apakah melengkung terbuka ke atas ($\\cup$) atau ke bawah ($\\cap$). Pada fungsi sinus, turunan keduanya selalu berlawanan tanda dengan fungsi aslinya sehingga interval kecekungan bisa langsung ditebak dari kuadran sinus!',
      keyFormulas: [
        {
          label: 'Syarat Kecekungan Kurva',
          formula: 'f\'\'(x) > 0 \\implies \\text{Cekung ke Atas } (\\cup), \\qquad f\'\'(x) < 0 \\implies \\text{Cekung ke Bawah } (\\cap)',
          note: 'Cekung ke atas menahan air seperti mangkuk; cekung ke bawah menumpahkan air seperti payung.'
        },
        {
          label: 'Turunan Kedua Fungsi Sinus',
          formula: 'f(x) = A\\sin(kx - \\alpha) \\implies f\'\'(x) = -A k^2 \\sin(kx - \\alpha)',
          note: 'Untuk $A > 0$: cekung bawah saat $\\sin > 0$ (Kuadran I–II), cekung atas saat $\\sin < 0$ (Kuadran III–IV).'
        },
        {
          label: 'Syarat Titik Belok',
          formula: 'f\'\'(x_b) = 0 \\text{ disertai perubahan tanda } f\'\'(x)',
          note: 'Koordinat titik belok adalah $(x_b, f(x_b))$.'
        }
      ],
      howToApplySteps: [
        'Turunkan fungsi dua kali untuk memperoleh $f\'\'(x)$ (atau langsung gunakan trik kebalikan tanda sinus untuk $A\\sin(kx - \\alpha)$).',
        'Selesaikan $f\'\'(x) > 0$ (cekung atas) atau $f\'\'(x) < 0$ (cekung bawah) pada interval sudut yang diminta.',
        'Ubah batas sudut $u = kx - \\alpha$ kembali menjadi batas variabel $x$ dengan membagi $k$ dan mencocokkannya dengan domain soal.'
      ]
    },
    {
      id: 'bab3-c4',
      title: 'Laju Terkait (Related Rates) pada Bola',
      soalRange: 'Soal No. 13',
      summary:
        'Soal laju terkait menanyakan seberapa cepat suatu besaran berubah terhadap waktu ($t$) jika laju besaran lain diketahui. Pada bola yang mengembang atau mencair, volume $V$, luas permukaan $L$, dan jari-jari $r$ saling terhubung melalui aturan rantai terhadap waktu $t$.',
      keyFormulas: [
        {
          label: 'Laju Volume Bola terhadap Waktu',
          formula: 'V = \\frac{4}{3}\\pi r^3 \\implies \\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}',
          note: 'Perhatikan bahwa $4\\pi r^2$ tepat sama dengan luas permukaan bola $L$!'
        },
        {
          label: 'Laju Luas Permukaan Bola',
          formula: 'L = 4\\pi r^2 \\implies \\frac{dL}{dt} = 8\\pi r \\frac{dr}{dt}',
          note: 'Tanda positif artinya membesar/mengembang, tanda negatif artinya menyusut/mencair.'
        },
        {
          label: 'Hubungan Langsung Laju Luas & Volume',
          formula: '\\frac{dL}{dt} = \\frac{2}{r} \\cdot \\frac{dV}{dt}',
          note: 'Sangat cepat jika soal langsung menanyakan $\\frac{dL}{dt}$ dari $\\frac{dV}{dt}$ tanpa perlu mencari $\\frac{dr}{dt}$ dulu.'
        }
      ],
      howToApplySteps: [
        'Tulis semua data yang diketahui dalam notasi laju: misal $\\frac{dV}{dt}$ (positif jika dipompa, negatif jika mencair/bocor) dan nilai $r$ pada saat tertentu.',
        'Hubungkan volume dan jari-jari dengan rumus turunan implisit $\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$.',
        'Substitusikan nilai $r$ dan $\\frac{dV}{dt}$ pada saat yang ditanyakan (ingat: $r$ adalah variabel, jangan disubstitusi sebelum diturunkan!).',
        'Selesaikan untuk memperoleh $\\frac{dr}{dt}$ beserta satuan yang sesuai (misalnya $\\text{cm/detik}$).'
      ]
    },
    {
      id: 'bab3-c5',
      title: 'Aplikasi Optimasi: Balok, Keuntungan & Diferensial Trigonometri Gerak Lambungan',
      soalRange: 'Soal No. 10, 14, 16–20',
      summary:
        'Inti seluruh soal cerita optimasi hanya satu: nyatakan besaran sasaran sebagai fungsi satu variabel, lalu cari titik stasionernya saat turunan pertama sama dengan nol — baik untuk bangun ruang balok, keuntungan produksi, maupun gerak parabola sudut elevasi dan tinggi lambungan trigonometri.',
      keyFormulas: [
        {
          label: 'Optimasi Balok Beralas Persegi',
          formula: '\\text{Tertutup } (L): x = t = \\sqrt{\\frac{L}{6}} \\quad \\Big| \\quad \\text{Tanpa Tutup } (L): x = \\sqrt{\\frac{L}{3}}, \\; t = \\frac{x}{2}',
          note: 'Selalu baca teliti apakah soal menanyakan **tinggi $t$**, **rusuk alas $x$**, atau **volume maksimum $V$**!'
        },
        {
          label: 'Optimasi Keuntungan Produksi',
          formula: 'U(x) = R(x) - B(x), \\qquad U\'(x) = 0 \\iff R\'(x) = B\'(x)',
          note: 'Keuntungan maksimum tercapai saat Pendapatan Marginal ($R\'$) sama dengan Biaya Marginal ($B\'$).'
        },
        {
          label: 'Gerak Parabola & Lambungan Trigonometri',
          formula: 'h(t) = (v_0 \\sin\\theta)t - \\frac{1}{2}gt^2 \\implies h_{\\text{maks}} = \\frac{v_0^2 \\sin^2\\theta}{2g} \\quad \\Big| \\quad h(t) = A\\sin(\\omega t) + B \\implies t_{\\text{maks}} = \\frac{\\pi}{2\\omega}',
          note: 'Pada titik tertinggi (stasioner maksimum), kecepatan vertikal sesaat $v(t) = h\'(t) = 0$.'
        }
      ],
      howToApplySteps: [
        'Tentukan besaran sasaran yang ditanya: tinggi balok $t$, volume $V$, keuntungan $U$, waktu $t_{\\text{maks}}$, atau ketinggian $h_{\\text{maks}}$.',
        'Ubah kendala menjadi fungsi satu variabel (atau langsung gunakan trik kilat balok / parabola / sinus).',
        'Cari titik stasioner $f\' = 0$, lalu pastikan nilainya memenuhi domain fisik ($x > 0$, $t \\ge 0$).',
        'Untuk soal AKM Benar/Salah (No. 20), uji tiap pernyataan (rumus $h\'(t)$, waktu $t_{\\text{maks}}$, dan nilai $h_{\\text{maks}}$) satu per satu secara cermat!'
      ]
    }
  ],
  fastTricks: [
    {
      id: 'bab3-t1',
      name: 'Trik Rantai "Luar × Dalam" & Pecahan Linear Kilat',
      tagline: 'Turunkan pecahan linear & trigonometri komposisi dalam 1 baris tanpa coretan panjang',
      whenToUse:
        'Saat diminta mencari turunan fungsi berbentuk $\\frac{ax+b}{cx+d}$, $\\sqrt{u}$, atau trigonometri $\\sin(ax+b)$ / $\\cos(ax+b)$.',
      formula:
        '\\left(\\frac{ax+b}{cx+d}\\right)\' = \\frac{ad - bc}{(cx+d)^2}, \\qquad (\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}}, \\qquad (\\sin(ax+b))\' = a\\cos(ax+b)',
      explanation:
        'Untuk pecahan linear $\\frac{ax+b}{cx+d}$, kamu tidak perlu menulis rumus $u\'v - uv\'$ yang rawan salah tanda. Cukup hitung determinan koefisiennya $ad - bc$ lalu bagi dengan penyebut dikuadratkan! Untuk trigonometri sudut linear $(ax+b)$, cukup turunkan fungsi luarnya lalu kalikan koefisien $a$ di depan.',
      pitfall:
        'Pastikan posisi $x$ sudah di depan pada pembilang dan penyebut sebelum memakai $ad - bc$! Misalnya $\\frac{5 - 2x}{x + 3}$ harus dibaca sebagai $\\frac{-2x + 5}{1x + 3}$, sehingga $a = -2, b = 5, c = 1, d = 3$.',
      miniExample: {
        question: 'Tentukan turunan dari $f(x) = \\frac{3x - 1}{2x + 5}$.',
        instantAnswer: '$f\'(x) = \\frac{3(5) - (-1)(2)}{(2x + 5)^2} = \\frac{15 + 2}{(2x + 5)^2} = \\frac{17}{(2x + 5)^2}$.'
      }
    },
    {
      id: 'bab3-t8',
      name: 'Trik Stasioner Maksimum Cosinus 5 Detik (No. 11)',
      tagline: 'Langsung tembak puncak cosinus saat sudut = 0 atau 2π tanpa uji turunan kedua',
      whenToUse:
        'Saat mencari titik stasioner maksimum dari $f(x) = A\\cos(kx - \\alpha) + C$ ($A > 0$) pada interval $a < x < b$.',
      formula:
        '\\cos(kx - \\alpha) = 1 \\implies kx - \\alpha = 0 \\text{ atau } 2\\pi, \\qquad f_{\\text{maks}} = A + C',
      explanation:
        'Nilai terbesar $\\cos$ selalu $+1$ (tepat ketika sudutnya $0, 2\\pi, 4\\pi, \\dots$). Untuk $A > 0$, kamu tidak perlu mencari $f\'(x) = 0$ lalu menguji $f\'\'(x) < 0$! Langsung samakan sudut $(kx - \\alpha)$ dengan $0$ atau $2\\pi$ yang masuk ke interval soal, dan ordinatnya langsung $A + C$.',
      pitfall:
        'Hati-hati jika $A < 0$ (koefisien depan negatif)! Nilai maksimum justru terjadi saat $\\cos(kx - \\alpha) = -1$ (sudut $= \\pi, 3\\pi$) dengan nilai maksimum $|A| + C$.',
      miniExample: {
        question: 'Cari titik stasioner maksimum $f(x) = 4\\cos\\left(2x - \\frac{\\pi}{3}\\right) + 5$ pada $0 < x < \\pi$.',
        instantAnswer: '$2x - \\frac{\\pi}{3} = 0 \\implies x = \\frac{\\pi}{6} \\in (0, \\pi)$, $y = 4 + 5 = 9 \\implies \\left(\\frac{\\pi}{6}, 9\\right)$.'
      }
    },
    {
      id: 'bab3-t9',
      name: 'Trik Kecekungan Sinus "Kebalikan Tanda" (No. 12)',
      tagline: 'Tentukan cekung atas/bawah fungsi sinus langsung dari kuadran tanpa turunan panjang',
      whenToUse:
        'Saat diminta interval cekung ke atas atau cekung ke bawah dari fungsi sinus $f(x) = A\\sin(kx - \\alpha) + C$ pada interval $a < x < b$.',
      formula:
        'f\'\'(x) = -A k^2 \\sin(kx - \\alpha) \\implies \\text{Untuk } A > 0: \\; \\sin u > 0 \\;(\\cap \\text{ bawah}), \\; \\sin u < 0 \\;(\\cup \\text{ atas})',
      explanation:
        'Karena turunan kedua sinus adalah minus $k^2$ kali dirinya sendiri, tanda $f\'\'(x)$ SELALU kebalikan dari tanda $\\sin u$! Jadi begitu $A > 0$: di Kuadran I–II ($0 < u < \\pi$, sinus positif) kurva **cekung ke bawah**; di Kuadran III–IV ($\\pi < u < 2\\pi$, sinus negatif) kurva **cekung ke atas**.',
      pitfall:
        'Jangan lupa jika $A < 0$, tanda minus bertemu minus menjadi plus sehingga arah kecekungannya kembali searah dengan tanda $\\sin u$.',
      miniExample: {
        question: 'Tentukan interval cekung ke atas dari $f(x) = 3\\sin(2x)$ pada $0 < x < \\pi$.',
        instantAnswer: 'Cekung atas $\\iff \\sin(2x) < 0 \\iff \\pi < 2x < 2\\pi \\iff \\frac{\\pi}{2} < x < \\pi$.'
      }
    },
    {
      id: 'bab3-t10',
      name: 'Trik Fungsi Naik Cosinus "Lawan Tanda Sinus" (No. 15)',
      tagline: 'Baca interval fungsi naik cosinus pada 0 < x < π langsung dari Kuadran III–IV',
      whenToUse:
        'Saat diminta menentukan interval fungsi naik/turun dari fungsi cosinus $f(x) = A\\cos(kx - \\alpha) + C$ pada $0 < x < \\pi$.',
      formula:
        '(A\\cos(kx - \\alpha))\' = -Ak\\sin(kx - \\alpha) > 0 \\iff \\sin(kx - \\alpha) < 0 \\quad (A, k > 0)',
      explanation:
        'Turunan cosinus mengandung tanda minus ($-\\sin$). Jadi untuk $A, k > 0$, fungsi cosinus **NAIK** saat sudut $(kx - \\alpha)$ berada di wilayah sinus negatif (Kuadran III–IV: $\\pi < u < 2\\pi$), dan **TURUN** di wilayah sinus positif (Kuadran I–II: $0 < u < \\pi$).',
      pitfall:
        'Setelah memecahkan pertidaksamaan untuk $x$, wajib iris hasilnya dengan interval soal ($0 < x < \\pi$) agar tidak ada bagian di luar domain yang terbawa!',
      miniExample: {
        question: 'Pada $0 < x < \\pi$, di interval mana $f(x) = 2\\cos(2x)$ naik?',
        instantAnswer: 'Naik $\\iff \\sin(2x) < 0 \\iff \\pi < 2x < 2\\pi \\iff \\frac{\\pi}{2} < x < \\pi$.'
      }
    },
    {
      id: 'bab3-t2',
      name: 'Trik Cek Tanda Instan Fungsi Naik/Turun Polinomial',
      tagline: 'Tentukan daerah naik-turun & jenis ekstrem tanpa uji titik satu per satu',
      whenToUse:
        'Saat menentukan interval naik/turun atau membedakan titik balik maksimum vs minimum pada polinomial.',
      formula:
        'a > 0 \\implies \\text{Ujung kanan selalu } (+), \\quad \\text{lalu selang-seling } (+ \\mid - \\mid +)',
      explanation:
        'Setelah memfaktorkan $f\'(x)$ menjadi faktor-faktor linear berpangkat ganjil (akar tunggal), lihat tanda koefisien pangkat tertinggi $f\'(x)$. Jika positif, daerah paling kanan garis bilangan PASTI `+`, lalu bergerak ke kiri cukup ganti tanda selang-seling. Perubahan `+` ke `-` = maksimum; `-` ke `+` = minimum!',
      pitfall:
        'Jika ada faktor berpangkat GENAP seperti $(x - 2)^2$, tanda TIDAK berubah saat melewati $x = 2$! Jika koefisien depan negatif, ujung paling kanan bertanda `-`.',
      miniExample: {
        question: 'Diketahui $f\'(x) = 3(x - 1)(x - 4)$. Di mana $f(x)$ naik dan turun?',
        instantAnswer: 'Koefisien $+3 > 0 \\implies$ pola tanda $+ \\mid - \\mid +$. Naik di $x < 1$ atau $x > 4$, turun di $1 < x < 4$.'
      }
    },
    {
      id: 'bab3-t3',
      name: 'Trik Titik Belok & Kecekungan Kubik 5 Detik',
      tagline: 'Langsung tembak absis titik belok kubik tanpa menurunkan dua kali',
      whenToUse:
        'Saat menghadapi fungsi kubik $f(x) = ax^3 + bx^2 + cx + d$ dan ditanya titik belok atau interval cekung ke atas/bawah.',
      formula:
        'x_{\\text{belok}} = -\\frac{b}{3a} \\quad \\text{(jika } a > 0: \\; x > x_{\\text{belok}} \\text{ cekung atas, } x < x_{\\text{belok}} \\text{ cekung bawah)}',
      explanation:
        'Turunan kedua fungsi kubik selalu $f\'\'(x) = 6ax + 2b$, sehingga pembuat nolnya pasti $x = -\\frac{2b}{6a} = -\\frac{b}{3a}$. Jika $a > 0$, sisi kanan titik belok selalu cekung ke atas dan sisi kiri cekung ke bawah (jika $a < 0$, tinggal dibalik!).',
      pitfall:
        'Jangan lupa bagi dengan $3a$, bukan $2a$ (rumus $-\\frac{b}{2a}$ adalah untuk puncak parabola kuadrat, sedangkan $-\\frac{b}{3a}$ untuk titik belok kubik).',
      miniExample: {
        question: 'Tentukan absis titik belok dan interval cekung atas $f(x) = 2x^3 - 12x^2 + 5x - 1$.',
        instantAnswer: '$x_{\\text{belok}} = -\\frac{-12}{3(2)} = 2$. Karena $a = 2 > 0$, cekung ke atas untuk $x > 2$.'
      }
    },
    {
      id: 'bab3-t4',
      name: 'Trik Laju Bola "Turunan Volume = Luas Permukaan"',
      tagline: 'Hitung laju jari-jari balon cukup dengan membagi laju volume oleh luas bola',
      whenToUse:
        'Pada semua soal laju terkait (related rates) balon, gelembung, atau bola es yang mengembang/mencair.',
      formula:
        '\\frac{dr}{dt} = \\frac{dV/dt}{4\\pi r^2}, \\qquad \\frac{dL}{dt} = \\frac{2}{r} \\cdot \\frac{dV}{dt}',
      explanation:
        'Secara geometris, penambahan tipis volume kulit bola adalah luas permukaan dikali ketebalan kulit ($dV = L \\cdot dr$). Jadi untuk mencari $\\frac{dr}{dt}$, kamu tidak perlu menghafal ulang penurunan pecahan $\\frac{4}{3}\\pi r^3$ — langsung bagi $\\frac{dV}{dt}$ dengan $4\\pi r^2$!',
      pitfall:
        'Hati-hati jika soal memberikan DIAMETER ($d$), bukan jari-jari ($r$)! Bagi diameter dengan $2$ terlebih dahulu.',
      miniExample: {
        question: 'Volume balon bola bertambah $100\\pi\\text{ cm}^3/\\text{s}$. Cari $\\frac{dr}{dt}$ saat $r = 5\\text{ cm}$.',
        instantAnswer: '$\\frac{dr}{dt} = \\frac{100\\pi}{4\\pi(5)^2} = \\frac{100\\pi}{100\\pi} = 1\\text{ cm/s}$.'
      }
    },
    {
      id: 'bab3-t5',
      name: 'Trik Kotak Tanpa Tutup "Potong 1/6 Sisi"',
      tagline: 'Tebak ukuran potongan pojok optimal kotak tanpa perlu menjabarkan polinomial kubik',
      whenToUse:
        'Saat selembar karton persegi ($S \\times S$) atau persegi panjang ($P \\times L$) dipotong persegi $x \\times x$ di 4 sudutnya untuk dibuat kotak tanpa tutup bervolume maksimum.',
      formula:
        '\\text{Persegi: } x_{\\text{opt}} = \\frac{S}{6}, \\; V_{\\text{maks}} = \\frac{2S^3}{27} \\quad \\Big| \\quad \\text{Persegi Panjang: } x_{\\text{opt}} = \\frac{(P+L) - \\sqrt{P^2 - PL + L^2}}{6}',
      explanation:
        'Persamaan $V\'(x) = 12x^2 - 4(P+L)x + PL = 0$ selalu menghasilkan rumus tertutup yang indah ini. Khusus karton persegi $S \\times S$, potongan optimalnya SELALU tepat seperenam dari panjang sisi!',
      pitfall:
        'Pada persegi panjang, selalu ambil tanda MINUS ($-$) sebelum akar, karena tanda plus akan menghasilkan $x > \\frac{L}{2}$ yang membuat lebar kotak menjadi negatif.',
      miniExample: {
        question: 'Karton persegi $12\\text{ cm} \\times 12\\text{ cm}$ dipotong pojok $x$ untuk kotak tanpa tutup. Cari $V_{\\text{maks}}$.',
        instantAnswer: '$x = \\frac{12}{6} = 2\\text{ cm} \\implies$ alas $8 \\times 8$, tinggi $2 \\implies V_{\\text{maks}} = 8 \\times 8 \\times 2 = 128\\text{ cm}^3$.'
      }
    },
    {
      id: 'bab3-t6',
      name: 'Trik Untung Maksimum x = -b/(2a) & R\'(x) = B\'(x)',
      tagline: 'Selesaikan optimasi keuntungan pabrik dalam 2 baris aljabar',
      whenToUse:
        'Saat fungsi keuntungan berbentuk kuadrat $U(x) = ax^2 + bx + c$ ($a < 0$), atau diketahui fungsi pendapatan $R(x)$ dan biaya $B(x)$.',
      formula:
        'x_{\\text{opt}} = -\\frac{b}{2a}, \\qquad U_{\\text{maks}} = c - \\frac{b^2}{4a} \\qquad \\text{atau} \\qquad R\'(x) = B\'(x)',
      explanation:
        'Jika $U(x)$ kuadrat terbuka ke bawah, puncaknya pasti di sumbu simetri $x = -\\frac{b}{2a}$. Jika soal hanya meminta jumlah unit optimal $x$ dari $R(x)$ dan $B(x)$, langsung samakan $R\'(x) = B\'(x)$!',
      pitfall:
        'Teliti apakah soal memberi **biaya per unit** atau **biaya total**! Jika diberi biaya per unit $b(x)$, maka biaya totalnya adalah $B(x) = x \\cdot b(x)$.',
      miniExample: {
        question: 'Keuntungan $U(x) = -2x^2 + 120x - 500$ (ribu rupiah). Tentukan untung maksimumnya.',
        instantAnswer: '$x = -\\frac{120}{2(-2)} = 30 \\implies U_{\\text{maks}} = -500 - \\frac{120^2}{4(-2)} = -500 + 1800 = 1.300$ (ribu rupiah).'
      }
    },
    {
      id: 'bab3-t7',
      name: 'Trik Puncak Parabola & Lambungan Trigonometri (No. 18–20)',
      tagline: 'Cari waktu puncak dan tinggi maksimum gerak parabola sudut elevasi & gelombang sinus',
      whenToUse:
        'Pada gerak parabola fisika $h(t) = (v_0 \\sin\\theta)t - \\frac{1}{2}gt^2$ maupun tinggi lambungan $h(t) = A\\sin(\\omega t) + B$.',
      formula:
        '\\text{Parabola: } t_{\\text{maks}} = \\frac{v_0 \\sin\\theta}{g}, \\; h_{\\text{maks}} = \\frac{v_0^2 \\sin^2\\theta}{2g} \\quad \\Big| \\quad \\text{Sinus: } t_{\\text{maks}} = \\frac{\\pi}{2\\omega}, \\; h_{\\text{maks}} = A + B',
      explanation:
        'Pada gerak parabola sudut elevasi $\\theta$, komponen kecepatan vertikal awal adalah $v_0 \\sin\\theta$, sehingga puncak terjadi saat $t = \\frac{v_0 \\sin\\theta}{g}$. Pada lambungan sinus $A\\sin(\\omega t) + B$ ($A > 0$), tinggi maksimum langsung tercapai ketika sudut $\\omega t = \\frac{\\pi}{2}$!',
      pitfall:
        'Jangan tertukar antara $\\sin\\theta$ dan $\\cos\\theta$! Komponen vertikal (ketinggian) memakai $\\sin\\theta$, sedangkan komponen horizontal memakai $\\cos\\theta$. Pada $h(t) = A\\sin(\\omega t) + B$, jangan lupa menambahkan konstanta $B$!',
      miniExample: {
        question: 'Tinggi lambungan $h(t) = 10\\sin\\left(\\frac{\\pi}{4}t\\right) + 5$. Cari $t_{\\text{maks}}$ dan $h_{\\text{maks}}$.',
        instantAnswer: '$\\frac{\\pi}{4}t = \\frac{\\pi}{2} \\implies t_{\\text{maks}} = 2\\text{ s}$, dan $h_{\\text{maks}} = 10 + 5 = 15\\text{ m}$.'
      }
    }
  ],
  examples: [
    {
      id: 'bab3-ex1',
      soalRef: 'Kisi-Kisi No. 9',
      title: 'Nilai Turunan Fungsi Pembagian & Trigonometri dengan Substitusi Langsung',
      difficulty: 'Menengah',
      problem:
        'Diketahui fungsi $f(x) = \\frac{3x - 2}{x + 1} + \\sin(2x)$. Tentukan nilai dari $f\'(0)$!',
      given: [
        'Suku pecahan linear: $\\frac{3x - 2}{1x + 1}$ ($a = 3, b = -2, c = 1, d = 1$)',
        'Suku trigonometri komposisi: $\\sin(2x)$',
        'Titik evaluasi: $x = 0$'
      ],
      fastMethod: {
        summary: 'Gabungkan Trik Pecahan Linear Kilat $\\frac{ad-bc}{(cx+d)^2}$ dan Trik Rantai Luar×Dalam.',
        estimatedTime: '~20 detik',
        steps: [
          {
            title: 'Turunkan pecahan linear dengan determinan koefisien',
            explanation:
              'Pakai rumus $\\frac{ad - bc}{(cx + d)^2}$ dengan $a = 3, b = -2, c = 1, d = 1$.',
            math: '\\left(\\frac{3x - 2}{x + 1}\\right)\' = \\frac{3(1) - (-2)(1)}{(x + 1)^2} = \\frac{3 + 2}{(x + 1)^2} = \\frac{5}{(x + 1)^2}',
            tip: 'Hati-hati minus ketemu minus: $-(-2)(1) = +2$.'
          },
          {
            title: 'Turunkan $\\sin(2x)$ dengan Trik Luar × Dalam',
            explanation: 'Turunan $\\sin$ adalah $\\cos$, lalu kalikan koefisien sudutnya yaitu $2$.',
            math: '(\\sin(2x))\' = 2\\cos(2x)'
          },
          {
            title: 'Gabungkan dan substitusi $x = 0$',
            explanation: 'Masukkan $x = 0$ ke $f\'(x)$ (ingat $\\cos 0 = 1$).',
            math: 'f\'(0) = \\frac{5}{(0 + 1)^2} + 2\\cos(0) = 5 + 2(1) = 7'
          }
        ]
      },
      regularMethod: {
        summary: 'Gunakan aturan pembagian $\\frac{u\'v - uv\'}{v^2}$ dan pemisalan substitusi aturan rantai $w = 2x$.',
        estimatedTime: '~1,5 menit',
        steps: [
          {
            title: 'Definisikan $u$ dan $v$ untuk suku pertama',
            explanation: 'Misalkan $u = 3x - 2$ dan $v = x + 1$, lalu cari masing-masing turunannya.',
            math: 'u\' = 3, \\qquad v\' = 1'
          },
          {
            title: 'Terapkan rumus pembagian secara lengkap',
            explanation: 'Jabarkan $u\'v - uv\'$ lalu sederhanakan suku yang sejenis.',
            math: '\\frac{u\'v - uv\'}{v^2} = \\frac{3(x + 1) - (3x - 2)(1)}{(x + 1)^2} = \\frac{3x + 3 - 3x + 2}{(x + 1)^2} = \\frac{5}{(x + 1)^2}'
          },
          {
            title: 'Terapkan aturan rantai untuk $\\sin(2x)$',
            explanation: 'Misalkan $w = 2x$ sehingga $\\frac{dw}{dx} = 2$.',
            math: '\\frac{d}{dx}(\\sin w) = \\frac{d}{dw}(\\sin w) \\cdot \\frac{dw}{dx} = \\cos(2x) \\cdot 2 = 2\\cos(2x)'
          },
          {
            title: 'Substitusi $x = 0$',
            explanation: 'Jumlahkan kedua hasil turunan pada $x = 0$.',
            math: 'f\'(0) = \\frac{5}{1^2} + 2\\cos(0) = 5 + 2 = 7'
          }
        ]
      },
      finalAnswer: '$f\'(0) = 7$',
      keyTakeaway:
        'Trik $\\frac{ad-bc}{(cx+d)^2}$ memangkas risiko salah tanda saat membuka kurung $-(3x-2)$ sekaligus menghemat waktu lebih dari 1 menit.'
    },
    {
      id: 'bab3-ex2',
      soalRef: 'Kisi-Kisi No. 10',
      title: 'Menentukan Tinggi Balok agar Volume Maksimum',
      difficulty: 'Menengah',
      problem:
        'Sebuah balok tanpa tutup beralas persegi mempunyai luas permukaan $108\\text{ cm}^2$. Tentukan **tinggi** balok tersebut agar volumenya mencapai maksimum!',
      given: [
        'Balok tanpa tutup beralas persegi: rusuk alas $= x\\text{ cm}$, tinggi $= t\\text{ cm}$',
        'Luas permukaan total (alas + 4 sisi tegak): $L = x^2 + 4xt = 108\\text{ cm}^2$'
      ],
      fastMethod: {
        summary: 'Gunakan Trik Balok Tanpa Tutup Beralas Persegi: $x = \\sqrt{\\frac{L}{3}}$ dan tinggi optimal SELALU $t = \\frac{x}{2}$.',
        estimatedTime: '~15 detik',
        steps: [
          {
            title: 'Hitung rusuk alas optimal $x$',
            explanation: 'Untuk balok tanpa tutup beralas persegi dengan luas tetap $L$, rusuk alas optimalnya selalu $\\sqrt{L/3}$.',
            math: 'x = \\sqrt{\\frac{L}{3}} = \\sqrt{\\frac{108}{3}} = \\sqrt{36} = 6\\text{ cm}'
          },
          {
            title: 'Tentukan tinggi balok $t = \\frac{x}{2}$',
            explanation: 'Tinggi optimal balok tanpa tutup selalu tepat setengah dari panjang sisi alasnya.',
            math: 't = \\frac{x}{2} = \\frac{6}{2} = 3\\text{ cm}',
            tip: 'Cek cepat: luas alas $= 36$, luas 4 dinding $= 4(6)(3) = 72$, total $= 36 + 72 = 108\\text{ cm}^2$ (pas!). Volume maks $= 6 \\times 6 \\times 3 = 108\\text{ cm}^3$.'
          }
        ]
      },
      regularMethod: {
        summary: 'Nyatakan $t$ dalam $x$ dari persamaan luas permukaan, bentuk fungsi $V(x)$, lalu selesaikan $V\'(x) = 0$.',
        estimatedTime: '~2 menit',
        steps: [
          {
            title: 'Nyatakan tinggi $t$ dalam $x$',
            explanation: 'Dari kendala luas permukaan tanpa tutup $x^2 + 4xt = 108$.',
            math: '4xt = 108 - x^2 \\implies t = \\frac{108 - x^2}{4x}'
          },
          {
            title: 'Bentuk fungsi volume satu variabel $V(x)$',
            explanation: 'Substitusikan $t$ ke rumus volume $V = x^2 t$.',
            math: 'V(x) = x^2 \\cdot \\frac{108 - x^2}{4x} = \\frac{108x - x^3}{4} = 27x - \\frac{1}{4}x^3'
          },
          {
            title: 'Cari $x$ optimal dari $V\'(x) = 0$',
            explanation: 'Turunkan $V(x)$ lalu pilih $x > 0$.',
            math: 'V\'(x) = 27 - \\frac{3}{4}x^2 = 0 \\implies \\frac{3}{4}x^2 = 27 \\implies x^2 = 36 \\implies x = 6\\text{ cm}'
          },
          {
            title: 'Substitusi $x = 6$ untuk memperoleh tinggi $t$',
            explanation: 'Masukkan kembali $x = 6$ ke persamaan tinggi $t$.',
            math: 't = \\frac{108 - 6^2}{4(6)} = \\frac{72}{24} = 3\\text{ cm}'
          }
        ]
      },
      finalAnswer: 'Tinggi balok agar volume maksimum adalah $t = 3\\text{ cm}$.',
      keyTakeaway:
        'Bandingkan dua pola balok beralas persegi: **tertutup** ($L$ tetap) $\\implies$ kubus ($x = t = \\sqrt{L/6}$); **tanpa tutup** ($L$ tetap) $\\implies$ $x = \\sqrt{L/3}$ dan $t = \\frac{x}{2}$. Selalu cek apakah soal meminta $t$, $x$, atau $V$!'
    },
    {
      id: 'bab3-ex3',
      soalRef: 'Kisi-Kisi No. 11',
      title: 'Titik Stasioner Maksimum Fungsi Cosinus pada Interval',
      difficulty: 'Menengah',
      problem:
        'Tentukan koordinat titik stasioner maksimum dari fungsi $f(x) = 3\\cos\\left(2x - \\frac{\\pi}{3}\\right) + 4$ pada interval $0 < x < \\pi$!',
      given: [
        'Fungsi cosinus $f(x) = 3\\cos\\left(2x - \\frac{\\pi}{3}\\right) + 4$ ($A = 3 > 0$, $C = 4$)',
        'Interval domain: $0 < x < \\pi$'
      ],
      fastMethod: {
        summary: 'Pakai Trik Stasioner Cosinus 5 Detik: karena $A > 0$, maksimum terjadi instan saat sudut $= 0$ atau $2\\pi$ dan $y_{\\text{maks}} = A + C$.',
        estimatedTime: '~15 detik',
        steps: [
          {
            title: 'Samakan sudut cosinus dengan $0$ (atau $2\\pi$)',
            explanation: 'Nilai terbesar $\\cos$ adalah $1$, tercapai saat sudutnya $0$ atau $2\\pi$. Cek mana yang masuk $0 < x < \\pi$.',
            math: '2x - \\frac{\\pi}{3} = 0 \\implies x = \\frac{\\pi}{6} \\in (0, \\pi) \\; \\checkmark \\qquad \\Big| \\qquad 2x - \\frac{\\pi}{3} = 2\\pi \\implies x = \\frac{7\\pi}{6} \\notin (0, \\pi)'
          },
          {
            title: 'Langsung tulis ordinat maksimum $A + C$',
            explanation: 'Karena $\\cos(0) = 1$, nilai maksimumnya langsung $3(1) + 4 = 7$.',
            math: 'y_{\\text{maks}} = 3 + 4 = 7 \\implies \\text{Titik stasioner maksimum } \\left(\\frac{\\pi}{6}, 7\\right)'
          }
        ]
      },
      regularMethod: {
        summary: 'Cari semua pembuat nol $f\'(x) = 0$ pada $0 < x < \\pi$, uji jenis ekstrem dengan turunan kedua $f\'\'(x)$, lalu hitung $f(x)$.',
        estimatedTime: '~1,5 menit',
        steps: [
          {
            title: 'Cari titik stasioner dari $f\'(x) = 0$',
            explanation: 'Turunkan dengan aturan rantai: $f\'(x) = -6\\sin\\left(2x - \\frac{\\pi}{3}\\right) = 0$.',
            math: '\\sin\\left(2x - \\frac{\\pi}{3}\\right) = 0 \\implies 2x - \\frac{\\pi}{3} = 0 \\text{ atau } \\pi \\implies x = \\frac{\\pi}{6} \\text{ atau } x = \\frac{2\\pi}{3}'
          },
          {
            title: 'Uji kedua titik dengan turunan kedua $f\'\'(x)$',
            explanation: 'Hitung $f\'\'(x) = -12\\cos\\left(2x - \\frac{\\pi}{3}\\right)$ untuk membedakan maksimum dan minimum.',
            math: 'f\'\'\\left(\\frac{\\pi}{6}\\right) = -12\\cos(0) = -12 < 0 \\text{ (maks)}, \\qquad f\'\'\\left(\\frac{2\\pi}{3}\\right) = -12\\cos(\\pi) = 12 > 0 \\text{ (min)}'
          },
          {
            title: 'Hitung ordinat $y$ pada $x = \\frac{\\pi}{6}$',
            explanation: 'Substitusikan $x = \\frac{\\pi}{6}$ kembali ke fungsi awal $f(x)$.',
            math: 'f\\left(\\frac{\\pi}{6}\\right) = 3\\cos(0) + 4 = 7 \\implies \\left(\\frac{\\pi}{6}, 7\\right)'
          }
        ]
      },
      finalAnswer: 'Koordinat titik stasioner maksimum adalah $\\left(\\frac{\\pi}{6}, 7\\right)$.',
      keyTakeaway:
        'Untuk fungsi cosinus tunggal $A\\cos(kx - \\alpha) + C$ ($A > 0$), trik $\\cos = 1$ (sudut $0$ atau $2\\pi$) memberi absis dan ordinat maksimum 6× lebih cepat daripada uji turunan kedua.'
    },
    {
      id: 'bab3-ex4',
      soalRef: 'Kisi-Kisi No. 12',
      title: 'Daerah Interval Kecekungan Fungsi Sinus pada Interval',
      difficulty: 'Menengah',
      problem:
        'Tentukan daerah interval di mana grafik fungsi $f(x) = 4\\sin\\left(2x - \\frac{\\pi}{3}\\right)$ cekung ke atas dan cekung ke bawah pada interval $\\frac{\\pi}{6} < x < \\frac{7\\pi}{6}$!',
      given: [
        'Fungsi sinus $f(x) = 4\\sin\\left(2x - \\frac{\\pi}{3}\\right)$ ($A = 4 > 0$)',
        'Interval domain: $\\frac{\\pi}{6} < x < \\frac{7\\pi}{6}$ (setara dengan sudut $0 < 2x - \\frac{\\pi}{3} < 2\\pi$)'
      ],
      fastMethod: {
        summary: 'Gunakan Trik Kebalikan Tanda Sinus: karena $A > 0$, cekung ke atas saat $\\sin u < 0$ (Kuadran III–IV) dan cekung ke bawah saat $\\sin u > 0$ (Kuadran I–II).',
        estimatedTime: '~25 detik',
        steps: [
          {
            title: 'Tentukan daerah cekung ke atas ($\\sin u < 0$)',
            explanation: 'Pada $0 < u < 2\\pi$, sinus bernilai negatif di Kuadran III–IV ($\\pi < u < 2\\pi$).',
            math: '\\pi < 2x - \\frac{\\pi}{3} < 2\\pi \\implies \\frac{4\\pi}{3} < 2x < \\frac{7\\pi}{3} \\implies \\frac{2\\pi}{3} < x < \\frac{7\\pi}{6}'
          },
          {
            title: 'Tentukan daerah cekung ke bawah ($\\sin u > 0$)',
            explanation: 'Pada $0 < u < 2\\pi$, sinus bernilai positif di Kuadran I–II ($0 < u < \\pi$).',
            math: '0 < 2x - \\frac{\\pi}{3} < \\pi \\implies \\frac{\\pi}{3} < 2x < \\frac{4\\pi}{3} \\implies \\frac{\\pi}{6} < x < \\frac{2\\pi}{3}'
          }
        ]
      },
      regularMethod: {
        summary: 'Turunkan fungsi dua kali untuk memperoleh $f\'\'(x) = -16\\sin\\left(2x - \\frac{\\pi}{3}\\right)$, cari titik belok, lalu uji tanda tiap interval.',
        estimatedTime: '~1,5 menit',
        steps: [
          {
            title: 'Hitung $f\'(x)$ dan $f\'\'(x)$',
            explanation: 'Gunakan aturan rantai dua kali berturut-turut.',
            math: 'f\'(x) = 8\\cos\\left(2x - \\frac{\\pi}{3}\\right) \\implies f\'\'(x) = -16\\sin\\left(2x - \\frac{\\pi}{3}\\right)'
          },
          {
            title: 'Cari pembuat nol $f\'\'(x) = 0$ di dalam interval',
            explanation: 'Selesaikan $\\sin\\left(2x - \\frac{\\pi}{3}\\right) = 0$ untuk $\\frac{\\pi}{6} < x < \\frac{7\\pi}{6}$.',
            math: '2x - \\frac{\\pi}{3} = \\pi \\implies 2x = \\frac{4\\pi}{3} \\implies x = \\frac{2\\pi}{3}'
          },
          {
            title: 'Uji tanda $f\'\'(x)$ di kiri dan kanan $x = \\frac{2\\pi}{3}$',
            explanation: 'Ambil titik uji $x = \\frac{\\pi}{2}$ dan $x = \\frac{5\\pi}{6}$.',
            math: 'f\'\'\\left(\\frac{\\pi}{2}\\right) = -16\\sin\\left(\\frac{2\\pi}{3}\\right) < 0 \\; (\\cap), \\qquad f\'\'\\left(\\frac{5\\pi}{6}\\right) = -16\\sin\\left(\\frac{4\\pi}{3}\\right) > 0 \\; (\\cup)'
          }
        ]
      },
      finalAnswer: 'Cekung ke atas pada $\\frac{2\\pi}{3} < x < \\frac{7\\pi}{6}$ dan cekung ke bawah pada $\\frac{\\pi}{6} < x < \\frac{2\\pi}{3}$.',
      keyTakeaway:
        'Ingat prinsip visual gelombang sinus: gunung sinus (bagian atas, $\\sin > 0$) selalu **cekung ke bawah ($\\cap$)**, sedangkan lembah sinus (bagian bawah, $\\sin < 0$) selalu **cekung ke atas ($\\cup$)**!'
    },
    {
      id: 'bab3-ex5',
      soalRef: 'Kisi-Kisi No. 13',
      title: 'Laju Pertambahan Jari-Jari Balon Berbentuk Bola',
      difficulty: 'Menengah',
      problem:
        'Udara dipompa ke dalam sebuah balon berbentuk bola sehingga volumenya bertambah dengan laju tetap $36\\pi\\text{ cm}^3/\\text{detik}$. Tentukan laju pertambahan jari-jari balon pada saat jari-jarinya $3\\text{ cm}$!',
      given: [
        'Laju pertambahan volume $\\frac{dV}{dt} = 36\\pi\\text{ cm}^3/\\text{detik}$',
        'Jari-jari saat ditanyakan: $r = 3\\text{ cm}$'
      ],
      fastMethod: {
        summary: 'Langsung bagi laju volume dengan luas permukaan bola $4\\pi r^2$.',
        estimatedTime: '~15 detik',
        steps: [
          {
            title: 'Gunakan rumus kilat $\\frac{dr}{dt} = \\frac{dV/dt}{4\\pi r^2}$',
            explanation: 'Substitusikan $\\frac{dV}{dt} = 36\\pi$ dan $r = 3$ secara langsung.',
            math: '\\frac{dr}{dt} = \\frac{36\\pi}{4\\pi (3)^2} = \\frac{36\\pi}{36\\pi} = 1\\text{ cm/detik}',
            tip: 'Perhatikan betapa cepatnya $\\pi$ saling mencoret!'
          }
        ]
      },
      regularMethod: {
        summary: 'Turunkan rumus volume bola $V = \\frac{4}{3}\\pi r^3$ secara implisit terhadap waktu $t$ dengan aturan rantai.',
        estimatedTime: '~1 menit',
        steps: [
          {
            title: 'Tulis rumus volume bola',
            explanation: 'Hubungkan volume $V$ dan jari-jari $r$.',
            math: 'V = \\frac{4}{3}\\pi r^3'
          },
          {
            title: 'Turunkan kedua ruas terhadap waktu $t$',
            explanation: 'Gunakan aturan rantai $\\frac{dV}{dt} = \\frac{dV}{dr} \\cdot \\frac{dr}{dt}$.',
            math: '\\frac{dV}{dt} = \\frac{4}{3}\\pi (3r^2) \\frac{dr}{dt} = 4\\pi r^2 \\frac{dr}{dt}'
          },
          {
            title: 'Substitusi nilai yang diketahui',
            explanation: 'Masukkan $\\frac{dV}{dt} = 36\\pi$ dan $r = 3$, lalu selesaikan untuk $\\frac{dr}{dt}$.',
            math: '36\\pi = 4\\pi (9) \\frac{dr}{dt} \\implies 36\\pi = 36\\pi \\frac{dr}{dt} \\implies \\frac{dr}{dt} = 1\\text{ cm/detik}'
          }
        ]
      },
      finalAnswer: '$1\\text{ cm/detik}$',
      keyTakeaway:
        'Ingat prinsip emas bola: turunan volume adalah luas permukaan ($\\frac{dV}{dr} = 4\\pi r^2$). Jadi $\\frac{dr}{dt}$ selalu tinggal bagi laju volume dengan $4\\pi r^2$.'
    },
    {
      id: 'bab3-ex6',
      soalRef: 'Kisi-Kisi No. 14',
      title: 'Volume Maksimum Kotak Tanpa Tutup dari Karton Persegi Panjang',
      difficulty: 'HOTS',
      problem:
        'Selembar karton berbentuk persegi panjang berukuran $24\\text{ cm} \\times 15\\text{ cm}$ akan dibuat kotak tanpa tutup dengan memotong persegi berukuran $x\\text{ cm} \\times x\\text{ cm}$ pada keempat pojoknya, lalu melipat sisi-sisinya ke atas. Tentukan volume maksimum kotak tersebut!',
      given: ['Panjang karton $P = 24\\text{ cm}$', 'Lebar karton $L = 15\\text{ cm}$', 'Ukuran potongan pojok $= x\\text{ cm}$'],
      fastMethod: {
        summary: 'Langsung tembak $x_{\\text{opt}}$ menggunakan rumus tertutup kotak persegi panjang $\\frac{(P+L)-\\sqrt{P^2-PL+L^2}}{6}$.',
        estimatedTime: '~35 detik',
        steps: [
          {
            title: 'Masukkan $P = 24$ dan $L = 15$ ke rumus kilat',
            explanation: 'Hitung bagian dalam akar $P^2 - PL + L^2$ lalu kurangkan dari $P + L$.',
            math: 'x_{\\text{opt}} = \\frac{(24 + 15) - \\sqrt{24^2 - 24(15) + 15^2}}{6} = \\frac{39 - \\sqrt{576 - 360 + 225}}{6} = \\frac{39 - \\sqrt{441}}{6} = \\frac{39 - 21}{6} = 3\\text{ cm}',
            tip: 'Kamu bisa faktorkan $3$ dulu dari $(24, 15) = 3(8, 5)$ agar angkanya kecil: $\\sqrt{8^2 - 40 + 5^2} = \\sqrt{49} = 7$, lalu kali $3$ jadi $21$!'
          },
          {
            title: 'Hitung dimensi kotak dan volume maksimum',
            explanation: 'Kurangi panjang dan lebar dengan $2x = 6\\text{ cm}$, tinggi $= x = 3\\text{ cm}$.',
            math: 'p = 24 - 6 = 18, \\quad l = 15 - 6 = 9, \\quad t = 3 \\implies V_{\\text{maks}} = 18 \\times 9 \\times 3 = 486\\text{ cm}^3'
          }
        ]
      },
      regularMethod: {
        summary: 'Jabarkan fungsi kubik $V(x) = x(24-2x)(15-2x)$, turunkan, faktorkan, dan pilih $x$ yang memenuhi domain.',
        estimatedTime: '~2,5 menit',
        steps: [
          {
            title: 'Susun fungsi volume $V(x)$',
            explanation: 'Setiap sisi berkurang $2x$ karena dipotong di dua ujung.',
            math: 'V(x) = x(24 - 2x)(15 - 2x) = x(360 - 78x + 4x^2) = 4x^3 - 78x^2 + 360x'
          },
          {
            title: 'Turunkan dan samakan dengan nol',
            explanation: 'Bagi seluruh persamaan dengan $12$ untuk menyederhanakan pemfaktoran.',
            math: 'V\'(x) = 12x^2 - 156x + 360 = 0 \\implies x^2 - 13x + 30 = 0 \\implies (x - 3)(x - 10) = 0'
          },
          {
            title: 'Seleksi nilai $x$ yang memenuhi syarat fisik',
            explanation: 'Syarat $15 - 2x > 0 \\implies x < 7{,}5$. Jadi $x = 10$ tidak memenuhi, yang valid hanya $x = 3\\text{ cm}$.',
            math: 'x = 3\\text{ cm}'
          },
          {
            title: 'Hitung volume maksimum',
            explanation: 'Substitusikan $x = 3$ ke bentuk terfaktor $V(x)$.',
            math: 'V(3) = 3(24 - 6)(15 - 6) = 3 \\times 18 \\times 9 = 486\\text{ cm}^3'
          }
        ]
      },
      finalAnswer: '$486\\text{ cm}^3$',
      keyTakeaway:
        'Saat menghitung volume akhir, selalu substitusi $x$ ke bentuk terfaktor $x(P - 2x)(L - 2x)$ agar perkaliannya jauh lebih mudah dan bebas salah hitung.'
    },
    {
      id: 'bab3-ex7',
      soalRef: 'Kisi-Kisi No. 15',
      title: 'Daerah Interval Fungsi Naik Fungsi Cosinus pada 0 < x < π',
      difficulty: 'Menengah',
      problem:
        'Tentukan daerah interval nilai $x$ di mana fungsi trigonometri $f(x) = 3\\cos\\left(x + \\frac{\\pi}{6}\\right)$ naik pada interval $0 < x < \\pi$!',
      given: [
        'Fungsi cosinus $f(x) = 3\\cos\\left(x + \\frac{\\pi}{6}\\right)$ ($A = 3 > 0$)',
        'Interval domain: $0 < x < \\pi$ (setara dengan $\\frac{\\pi}{6} < x + \\frac{\\pi}{6} < \\frac{7\\pi}{6}$)'
      ],
      fastMethod: {
        summary: 'Gunakan Trik Fungsi Naik Cosinus "Lawan Tanda Sinus": naik tepat saat $\\sin\\left(x + \\frac{\\pi}{6}\\right) < 0$ lalu iris dengan $0 < x < \\pi$.',
        estimatedTime: '~20 detik',
        steps: [
          {
            title: 'Tulis syarat naik $\\sin u < 0$ pada rentang sudut domain',
            explanation: 'Karena $0 < x < \\pi$, sudut $u = x + \\frac{\\pi}{6}$ berada pada $\\frac{\\pi}{6} < u < \\frac{7\\pi}{6}$. Di rentang ini, sinus negatif tepat di Kuadran III ($\\pi < u < \\frac{7\\pi}{6}$).',
            math: '\\pi < x + \\frac{\\pi}{6} < \\frac{7\\pi}{6}'
          },
          {
            title: 'Kurangi semua ruas dengan $\\frac{\\pi}{6}$',
            explanation: 'Langsung diperoleh interval fungsi naik dalam variabel $x$.',
            math: '\\frac{5\\pi}{6} < x < \\pi',
            tip: 'Cek cepat: di $x = \\frac{5\\pi}{6}$, $\\cos(\\pi) = -1$ (lembah minimum), lalu dari $\\frac{5\\pi}{6}$ menuju $\\pi$ kurva bergerak naik!'
          }
        ]
      },
      regularMethod: {
        summary: 'Cari pembuat nol $f\'(x) = 0$ pada $0 < x < \\pi$, buat garis bilangan, lalu uji tanda $f\'(x)$ di setiap subinterval.',
        estimatedTime: '~1,5 menit',
        steps: [
          {
            title: 'Turunkan fungsi dan cari titik stasioner',
            explanation: 'Hitung $f\'(x) = -3\\sin\\left(x + \\frac{\\pi}{6}\\right) = 0$ pada $0 < x < \\pi$.',
            math: 'x + \\frac{\\pi}{6} = \\pi \\implies x = \\frac{5\\pi}{6}'
          },
          {
            title: 'Uji tanda $f\'(x)$ pada $(0, \\frac{5\\pi}{6})$ dan $(\\frac{5\\pi}{6}, \\pi)$',
            explanation: 'Ambil titik uji $x = \\frac{\\pi}{2}$ (kiri) dan $x = \\frac{11\\pi}{12}$ (kanan).',
            math: 'f\'\\left(\\frac{\\pi}{2}\\right) = -3\\sin\\left(\\frac{2\\pi}{3}\\right) < 0 \\; (-), \\qquad f\'\\left(\\frac{11\\pi}{12}\\right) = -3\\sin\\left(\\frac{13\\pi}{12}\\right) > 0 \\; (+)'
          },
          {
            title: 'Ambil daerah bertanda positif ($f\'(x) > 0$)',
            explanation: 'Fungsi naik pada interval sebelah kanan $\\frac{5\\pi}{6}$ hingga batas $\\pi$.',
            math: '\\frac{5\\pi}{6} < x < \\pi'
          }
        ]
      },
      finalAnswer: 'Fungsi naik pada interval $\\frac{5\\pi}{6} < x < \\pi$.',
      keyTakeaway:
        'Mengubah domain $0 < x < \\pi$ menjadi rentang sudut $u = kx - \\alpha$ di langkah pertama mencegah hampir semua kesalahan terlewat akar atau kelebihan interval!'
    },
    {
      id: 'bab3-ex8',
      soalRef: 'Kisi-Kisi No. 16–17',
      title: 'Keuntungan Maksimum Produksi Pabrik',
      difficulty: 'Menengah',
      problem:
        'Suatu pabrik memproduksi $x$ unit barang per hari dengan biaya total $B(x) = x^2 + 40x + 200$ (dalam ribu rupiah). Jika seluruh barang habis terjual dengan harga jual per unit $h(x) = 160 - 2x$ (dalam ribu rupiah), tentukan keuntungan maksimum yang diperoleh pabrik tersebut!',
      given: [
        'Biaya total $B(x) = x^2 + 40x + 200$ (ribu rupiah)',
        'Harga jual per unit $h(x) = 160 - 2x$ (ribu rupiah)'
      ],
      fastMethod: {
        summary: 'Bentuk $U(x) = R(x) - B(x)$ lalu langsung gunakan rumus puncak kuadrat $x = -\\frac{b}{2a}$ dan $U_{\\text{maks}} = c - \\frac{b^2}{4a}$.',
        estimatedTime: '~30 detik',
        steps: [
          {
            title: 'Susun fungsi pendapatan $R(x)$ dan keuntungan $U(x)$',
            explanation: 'Pendapatan total adalah jumlah unit dikali harga per unit: $R(x) = x \\cdot h(x) = 160x - 2x^2$.',
            math: 'U(x) = (160x - 2x^2) - (x^2 + 40x + 200) = -3x^2 + 120x - 200'
          },
          {
            title: 'Cari unit optimal & keuntungan maksimum dengan rumus kilat',
            explanation: 'Dengan $a = -3$, $b = 120$, $c = -200$, langsung hitung $x_{\\text{opt}}$ dan $U_{\\text{maks}}$.',
            math: 'x_{\\text{opt}} = -\\frac{120}{2(-3)} = 20\\text{ unit}, \\qquad U_{\\text{maks}} = -200 - \\frac{120^2}{4(-3)} = -200 + 1.200 = 1.000',
            tip: 'Jangan lupa kembalikan satuan "dalam ribu rupiah": $1.000 \\text{ ribu} = \\text{Rp}1.000.000,00$!'
          }
        ]
      },
      regularMethod: {
        summary: 'Susun $U(x)$, turunkan $U\'(x) = 0$ untuk mencari $x$, uji turunan kedua, lalu hitung $U(20)$.',
        estimatedTime: '~1,5 menit',
        steps: [
          {
            title: 'Hitung fungsi keuntungan $U(x)$',
            explanation: 'Kurangkan pendapatan total $x(160 - 2x)$ dengan biaya total $B(x)$.',
            math: 'U(x) = 160x - 2x^2 - x^2 - 40x - 200 = -3x^2 + 120x - 200'
          },
          {
            title: 'Turunkan $U(x)$ dan samakan dengan nol',
            explanation: 'Cari titik stasioner dan pastikan $U\'\'(x) < 0$.',
            math: 'U\'(x) = -6x + 120 = 0 \\implies x = 20, \\qquad U\'\'(x) = -6 < 0 \\text{ (maksimum)}'
          },
          {
            title: 'Substitusi $x = 20$ ke $U(x)$',
            explanation: 'Hitung keuntungan dalam ribu rupiah lalu konversi ke rupiah penuh.',
            math: 'U(20) = -3(400) + 120(20) - 200 = -1.200 + 2.400 - 200 = 1.000 \\text{ (ribu rupiah)}'
          }
        ]
      },
      finalAnswer: '$\\text{Rp}1.000.000,00$ (tercapai saat memproduksi $20$ unit)',
      keyTakeaway:
        'Cek cepat: alternatif mencari $x_{\\text{opt}}$ adalah menyamakan $R\'(x) = B\'(x) \\implies 160 - 4x = 2x + 40 \\implies 6x = 120 \\implies x = 20$.'
    },
    {
      id: 'bab3-ex9',
      soalRef: 'Kisi-Kisi No. 18',
      title: 'Tinggi Maksimum Bola pada Gerak Parabola (Sudut Elevasi)',
      difficulty: 'Menengah',
      problem:
        'Sebuah bola ditendang dari tanah dengan kecepatan awal $v_0 = 40\\text{ m/s}$ dan sudut elevasi $\\theta = 30^\\circ$ ($g = 10\\text{ m/s}^2$). Ketinggian bola setelah $t$ detik dinyatakan oleh $h(t) = (v_0 \\sin\\theta)t - \\frac{1}{2}gt^2$. Tentukan waktu puncak dan tinggi maksimum bola tersebut!',
      given: [
        'Kecepatan awal $v_0 = 40\\text{ m/s}$, sudut elevasi $\\theta = 30^\\circ$ ($\\sin 30^\\circ = \\frac{1}{2}$)',
        'Percepatan gravitasi $g = 10\\text{ m/s}^2$'
      ],
      fastMethod: {
        summary: 'Langsung pakai rumus puncak parabola trigonometri $t_{\\text{maks}} = \\frac{v_0 \\sin\\theta}{g}$ dan $h_{\\text{maks}} = \\frac{v_0^2 \\sin^2\\theta}{2g}$.',
        estimatedTime: '~15 detik',
        steps: [
          {
            title: 'Hitung waktu puncak dan tinggi maksimum secara langsung',
            explanation: 'Substitusikan $v_0 = 40$, $\\sin 30^\\circ = \\frac{1}{2}$, dan $g = 10$.',
            math: 't_{\\text{maks}} = \\frac{40 \\cdot \\frac{1}{2}}{10} = 2\\text{ detik}, \\qquad h_{\\text{maks}} = \\frac{40^2 \\cdot \\left(\\frac{1}{2}\\right)^2}{2(10)} = \\frac{1.600 \\cdot \\frac{1}{4}}{20} = \\frac{400}{20} = 20\\text{ meter}'
          }
        ]
      },
      regularMethod: {
        summary: 'Susun fungsi $h(t)$, turunkan $h\'(t) = 0$ untuk mencari $t$, lalu substitusikan kembali ke $h(t)$.',
        estimatedTime: '~1 menit',
        steps: [
          {
            title: 'Substitusi parameter fisika ke $h(t)$',
            explanation: 'Hitung $v_0 \\sin 30^\\circ = 40(\\frac{1}{2}) = 20$ dan $\\frac{1}{2}g = 5$.',
            math: 'h(t) = 20t - 5t^2'
          },
          {
            title: 'Cari titik stasioner dari $h\'(t) = 0$',
            explanation: 'Pada titik tertinggi, kecepatan vertikal $v_y(t) = h\'(t) = 0$.',
            math: 'h\'(t) = 20 - 10t = 0 \\implies t = 2\\text{ detik}'
          },
          {
            title: 'Hitung ketinggian maksimum $h(2)$',
            explanation: 'Substitusikan $t = 2$ ke $h(t)$.',
            math: 'h(2) = 20(2) - 5(2)^2 = 40 - 20 = 20\\text{ meter}'
          }
        ]
      },
      finalAnswer: 'Waktu mencapai puncak $2\\text{ detik}$ dengan tinggi maksimum $20\\text{ meter}$.',
      keyTakeaway:
        'Rumus fisika $h_{\\text{maks}} = \\frac{v_0^2 \\sin^2\\theta}{2g}$ sejatinya lahir langsung dari turunan pertama $h\'(t) = 0$!'
    },
    {
      id: 'bab3-ex10',
      soalRef: 'Kisi-Kisi No. 19–20',
      title: 'Waktu Stasioner & Tinggi Maksimum Lambungan Trigonometri',
      difficulty: 'Menengah',
      problem:
        'Ketinggian suatu benda yang melambung pada interval $0 \\le t \\le 8$ detik dimodelkan oleh fungsi trigonometri $h(t) = 12\\sin\\left(\\frac{\\pi}{8}t\\right) + 6$ (dalam meter). Tentukan waktu stasioner saat mencapai puncak dan ketinggian maksimumnya!',
      given: [
        'Fungsi tinggi lambungan $h(t) = 12\\sin\\left(\\frac{\\pi}{8}t\\right) + 6$',
        'Interval waktu $0 \\le t \\le 8$ detik'
      ],
      fastMethod: {
        summary: 'Pakai Trik Gelombang Sinus: tinggi maksimum terjadi instan saat sudut $\\omega t = \\frac{\\pi}{2}$ dengan nilai $h_{\\text{maks}} = A + B$.',
        estimatedTime: '~15 detik',
        steps: [
          {
            title: 'Samakan sudut sinus dengan $\\frac{\\pi}{2}$ untuk waktu puncak',
            explanation: 'Nilai $\\sin$ mencapai puncak $+1$ tepat saat sudutnya $\\frac{\\pi}{2}$.',
            math: '\\frac{\\pi}{8}t = \\frac{\\pi}{2} \\implies t = 4\\text{ detik} \\in [0, 8]'
          },
          {
            title: 'Langsung jumlahkan $A + B$ untuk tinggi maksimum',
            explanation: 'Substitusi $\\sin(\\frac{\\pi}{2}) = 1$ memberi $12(1) + 6$.',
            math: 'h_{\\text{maks}} = 12 + 6 = 18\\text{ meter}'
          }
        ]
      },
      regularMethod: {
        summary: 'Cari $h\'(t) = 0$ menggunakan turunan sinus dan aturan rantai, uji $h\'\'(t) < 0$, lalu hitung $h(t)$.',
        estimatedTime: '~1,5 menit',
        steps: [
          {
            title: 'Turunkan $h(t)$ dan selesaikan $h\'(t) = 0$',
            explanation: 'Gunakan aturan rantai untuk $\\sin\\left(\\frac{\\pi}{8}t\\right)$.',
            math: 'h\'(t) = 12 \\cdot \\frac{\\pi}{8}\\cos\\left(\\frac{\\pi}{8}t\\right) = \\frac{3\\pi}{2}\\cos\\left(\\frac{\\pi}{8}t\\right) = 0 \\implies \\frac{\\pi}{8}t = \\frac{\\pi}{2} \\implies t = 4\\text{ detik}'
          },
          {
            title: 'Pastikan maksimum dengan turunan kedua $h\'\'(4)$',
            explanation: 'Hitung $h\'\'(t) = -\\frac{3\\pi^2}{16}\\sin\\left(\\frac{\\pi}{8}t\\right)$ pada $t = 4$.',
            math: 'h\'\'(4) = -\\frac{3\\pi^2}{16}\\sin\\left(\\frac{\\pi}{2}\\right) = -\\frac{3\\pi^2}{16} < 0 \\text{ (maksimum)}'
          },
          {
            title: 'Hitung ketinggian maksimum $h(4)$',
            explanation: 'Substitusikan $t = 4$ ke fungsi ketinggian awal.',
            math: 'h(4) = 12\\sin\\left(\\frac{\\pi}{2}\\right) + 6 = 12(1) + 6 = 18\\text{ meter}'
          }
        ]
      },
      finalAnswer: 'Waktu stasioner maksimum $t = 4\\text{ detik}$ dengan tinggi maksimum $18\\text{ meter}$.',
      keyTakeaway:
        'Pada soal AKM Benar/Salah (No. 20), kamu bisa memeriksa 3 hal sekaligus dalam 20 detik: (1) koefisien turunan $h\'(t) = A\\omega\\cos(\\omega t)$, (2) waktu puncak $\\omega t = \\frac{\\pi}{2}$, dan (3) tinggi puncak $A + B$.'
    }
  ],
  labTitle: 'Lab Grafik Turunan, Ekstrem & Optimasi Kotak',
  labDescription:
    'Geser koefisien fungsi polinomial dan parameter ukuran karton untuk melihat perubahan titik stasioner, titik belok, kurva kecekungan, serta volume maksimum kotak secara real-time.'
};
