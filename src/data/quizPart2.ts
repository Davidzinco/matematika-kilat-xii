import type { QuizQuestion } from '../types/math';

export const quizPart2: QuizQuestion[] = [
  {
    id: 9,
    chapterId: 'bab-3',
    subtopic: 'Nilai Turunan Substitusi Langsung (AKM Multiple Response)',
    difficulty: 'Menengah',
    question:
      'Jumlah produksi harian (dalam unit) suatu bengkel setelah $t$ jam beroperasi dimodelkan oleh $P(t) = t^3 - 6t^2 + 15t + 20$, sehingga laju produksi sesaatnya adalah $P\'(t)$. Perhatikan pernyataan berikut:\n(I) Laju produksi sesaat pada saat $t = 2$ jam adalah $3$ unit/jam.\n(II) Laju produksi sesaat pada saat $t = 4$ jam adalah $15$ unit/jam.\n(III) Laju produksi sesaat pada saat $t = 1$ jam adalah $12$ unit/jam.\nPernyataan yang benar adalah ...',
    options: [
      '(I) saja',
      '(I) dan (II) saja',
      '(I) dan (III) saja',
      '(II) dan (III) saja',
      '(I), (II), dan (III)'
    ],
    correctIndex: 1,
    fastTrickUsed: 'Trik Eliminasi AKM: turunkan sekali $P\'(t) = 3t^2 - 12t + 15$, lalu cek angka terkecil $t = 1$ dulu!',
    fastSteps: [
      {
        title: 'Turunkan $P(t)$ sekali saja untuk semua pernyataan',
        explanation: 'Gunakan aturan pangkat pada tiap suku.',
        math: 'P\'(t) = 3t^2 - 12t + 15'
      },
      {
        title: 'Cek pernyataan (III) terlebih dahulu ($t = 1$) untuk eliminasi cepat',
        explanation: 'Angka $t = 1$ paling cepat dihitung dan langsung menggugurkan 3 opsi sekaligus!',
        math: 'P\'(1) = 3(1)^2 - 12(1) + 15 = 6 \\neq 12 \\quad \\text{(III SALAH)}'
      },
      {
        title: 'Verifikasi pernyataan (I) dan (II)',
        explanation: 'Substitusikan $t = 2$ dan $t = 4$ ke $P\'(t)$.',
        math: 'P\'(2) = 12 - 24 + 15 = 3 \\; (\\text{I BENAR}), \\qquad P\'(4) = 48 - 48 + 15 = 15 \\; (\\text{II BENAR})'
      }
    ],
    regularNote:
      'Cara reguler: turunkan $P(t)$ menjadi $P\'(t) = 3t^2 - 12t + 15$, lalu hitung satu per satu $P\'(2) = 3$, $P\'(4) = 15$, dan $P\'(1) = 6$, sehingga pernyataan yang benar adalah (I) dan (II) saja.'
  },
  {
    id: 10,
    chapterId: 'bab-3',
    subtopic: 'Tinggi Balok untuk Volume Maksimum',
    difficulty: 'Menengah',
    question:
      'Sebuah kotak penyimpanan berbentuk balok tanpa tutup beralas persegi dibuat dari bahan akrilik seluas $192\\text{ cm}^2$. Agar volume balok tersebut maksimum, **tinggi** balok yang harus dibuat adalah ...',
    options: [
      '$2\\text{ cm}$',
      '$3\\text{ cm}$',
      '$4\\text{ cm}$',
      '$6\\text{ cm}$',
      '$8\\text{ cm}$'
    ],
    correctIndex: 2,
    fastTrickUsed: 'Trik Balok Tanpa Tutup Beralas Persegi: $x = \\sqrt{\\frac{L}{3}}$ dan tinggi optimal $t = \\frac{x}{2}$',
    fastSteps: [
      {
        title: 'Cari rusuk alas optimal $x$',
        explanation: 'Untuk balok tanpa tutup beralas persegi dengan luas permukaan tetap $L = 192$, langsung hitung $x = \\sqrt{L/3}$.',
        math: 'x = \\sqrt{\\frac{192}{3}} = \\sqrt{64} = 8\\text{ cm}'
      },
      {
        title: 'Hitung tinggi optimal $t = \\frac{x}{2}$',
        explanation: 'Jangan berhenti di $x = 8$! Soal menanyakan **tinggi** balok, yaitu setengah dari rusuk alasnya.',
        math: 't = \\frac{x}{2} = \\frac{8}{2} = 4\\text{ cm}'
      }
    ],
    regularNote:
      'Cara reguler: dari $x^2 + 4xt = 192 \\implies t = \\frac{192 - x^2}{4x}$, susun $V(x) = x^2 t = 48x - \\frac{1}{4}x^3$, lalu $V\'(x) = 48 - \\frac{3}{4}x^2 = 0 \\implies x = 8\\text{ cm}$, sehingga $t = \\frac{192 - 64}{32} = 4\\text{ cm}$.'
  },
  {
    id: 11,
    chapterId: 'bab-3',
    subtopic: 'Titik Stasioner Maksimum Fungsi Cosinus',
    difficulty: 'Menengah',
    question:
      'Titik stasioner maksimum dari fungsi $f(x) = 4\\cos\\left(2x - \\frac{\\pi}{2}\\right) + 3$ pada interval $0 < x < \\pi$ adalah ...',
    options: [
      '$\\left(\\frac{\\pi}{4}, 4\\right)$',
      '$\\left(\\frac{3\\pi}{4}, 7\\right)$',
      '$\\left(\\frac{\\pi}{2}, 7\\right)$',
      '$\\left(\\frac{\\pi}{4}, 7\\right)$',
      '$\\left(\\frac{3\\pi}{4}, -1\\right)$'
    ],
    correctIndex: 3,
    fastTrickUsed: 'Trik Stasioner Cosinus 5 Detik: $A > 0 \\implies$ maks saat $\\cos(kx - \\alpha) = 1$ (sudut $= 0$ atau $2\\pi$)',
    fastSteps: [
      {
        title: 'Samakan sudut cosinus dengan $0$ (nilai $\\cos = +1$)',
        explanation: 'Karena $A = 4 > 0$, maksimum terjadi tepat saat $2x - \\frac{\\pi}{2} = 0$ (masuk interval $0 < x < \\pi$).',
        math: '2x - \\frac{\\pi}{2} = 0 \\implies 2x = \\frac{\\pi}{2} \\implies x = \\frac{\\pi}{4} \\in (0, \\pi)'
      },
      {
        title: 'Hitung ordinat maksimum $A + C$',
        explanation: 'Substitusikan $\\cos(0) = 1$ untuk memperoleh koordinat titik maksimum.',
        math: 'y_{\\text{maks}} = 4(1) + 3 = 7 \\implies \\left(\\frac{\\pi}{4}, 7\\right)'
      }
    ],
    regularNote:
      'Cara reguler: $f\'(x) = -8\\sin(2x - \\frac{\\pi}{2}) = 0 \\implies x = \\frac{\\pi}{4}$ atau $\\frac{3\\pi}{4}$. Uji $f\'\'(x) = -16\\cos(2x - \\frac{\\pi}{2})$: $f\'\'(\\frac{\\pi}{4}) = -16 < 0$ (maksimum), sehingga titik stasioner maksimumnya $(\\frac{\\pi}{4}, 7)$.'
  },
  {
    id: 12,
    chapterId: 'bab-3',
    subtopic: 'Interval Kecekungan Fungsi Sinus',
    difficulty: 'Menengah',
    question:
      'Grafik fungsi $f(x) = 3\\sin(2x)$ pada interval $0 < x < \\pi$ cekung ke bawah pada interval ...',
    options: [
      '$0 < x < \\frac{\\pi}{2}$',
      '$\\frac{\\pi}{2} < x < \\pi$',
      '$0 < x < \\frac{\\pi}{4}$',
      '$\\frac{\\pi}{4} < x < \\frac{3\\pi}{4}$',
      '$\\frac{3\\pi}{4} < x < \\pi$'
    ],
    correctIndex: 0,
    fastTrickUsed: 'Trik Kecekungan Sinus "Kebalikan Tanda": $A > 0 \\implies$ cekung bawah saat $\\sin(2x) > 0$',
    fastSteps: [
      {
        title: 'Gunakan aturan kebalikan tanda sinus',
        explanation: 'Karena $f\'\'(x) = -12\\sin(2x)$, kurva cekung ke bawah ($f\'\'(x) < 0$) tepat saat $\\sin(2x) > 0$ (Kuadran I–II).',
        math: '0 < 2x < \\pi'
      },
      {
        title: 'Bagi kedua ruas dengan $2$',
        explanation: 'Peroleh interval $x$ yang sesuai domain $0 < x < \\pi$.',
        math: '0 < x < \\frac{\\pi}{2}'
      }
    ],
    regularNote:
      'Cara reguler: cari $f\'(x) = 6\\cos(2x)$, lalu $f\'\'(x) = -12\\sin(2x)$. Syarat cekung bawah $f\'\'(x) < 0 \\iff \\sin(2x) > 0 \\iff 0 < 2x < \\pi \\iff 0 < x < \\frac{\\pi}{2}$.'
  },
  {
    id: 13,
    chapterId: 'bab-3',
    subtopic: 'Laju Terkait (Related Rates) pada Bola',
    difficulty: 'Menengah',
    question:
      'Sebuah bola es mencair sehingga volumenya berkurang dengan laju $200\\pi\\text{ cm}^3/\\text{menit}$. Laju berkurangnya jari-jari bola es pada saat jari-jarinya $5\\text{ cm}$ adalah ...',
    options: [
      '$0{,}5\\text{ cm/menit}$',
      '$1\\text{ cm/menit}$',
      '$2\\text{ cm/menit}$',
      '$4\\text{ cm/menit}$',
      '$5\\text{ cm/menit}$'
    ],
    correctIndex: 2,
    fastTrickUsed: 'Trik Laju Bola: $\\frac{dr}{dt} = \\frac{dV/dt}{4\\pi r^2}$',
    fastSteps: [
      {
        title: 'Bagi laju volume dengan luas permukaan bola $4\\pi r^2$',
        explanation: 'Substitusikan $\\left|\\frac{dV}{dt}\\right| = 200\\pi$ dan $r = 5$ secara langsung.',
        math: '\\left|\\frac{dr}{dt}\\right| = \\frac{200\\pi}{4\\pi (5)^2} = \\frac{200\\pi}{100\\pi} = 2\\text{ cm/menit}'
      }
    ],
    regularNote:
      'Cara reguler: turunkan $V = \\frac{4}{3}\\pi r^3$ terhadap $t$ menjadi $\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$, substitusi $-200\\pi = 4\\pi(25)\\frac{dr}{dt} \\implies \\frac{dr}{dt} = -2\\text{ cm/menit}$ (berkurang $2\\text{ cm/menit}$).'
  },
  {
    id: 14,
    chapterId: 'bab-3',
    subtopic: 'Volume Maksimum Kotak Tanpa Tutup',
    difficulty: 'HOTS',
    question:
      'Dari selembar karton berbentuk persegi berukuran $18\\text{ cm} \\times 18\\text{ cm}$ akan dibuat kotak tanpa tutup dengan memotong persegi berukuran $x\\text{ cm} \\times x\\text{ cm}$ di keempat sudutnya lalu melipat sisinya. Volume maksimum kotak yang terbentuk adalah ...',
    options: [
      '$324\\text{ cm}^3$',
      '$384\\text{ cm}^3$',
      '$400\\text{ cm}^3$',
      '$432\\text{ cm}^3$',
      '$486\\text{ cm}^3$'
    ],
    correctIndex: 3,
    fastTrickUsed: 'Trik Kotak Tanpa Tutup "Potong 1/6 Sisi": $x = \\frac{S}{6}$',
    fastSteps: [
      {
        title: 'Cari ukuran potongan pojok optimal',
        explanation: 'Untuk karton persegi $S = 18\\text{ cm}$, potongan pojok optimal selalu $x = \\frac{S}{6}$.',
        math: 'x = \\frac{18}{6} = 3\\text{ cm}'
      },
      {
        title: 'Hitung ukuran alas dan volume maksimum',
        explanation: 'Panjang sisi alas $= 18 - 2(3) = 12\\text{ cm}$ dan tinggi $= 3\\text{ cm}$.',
        math: 'V_{\\text{maks}} = 12 \\times 12 \\times 3 = 432\\text{ cm}^3'
      }
    ],
    regularNote:
      'Cara reguler: jabarkan $V(x) = x(18 - 2x)^2 = 4x^3 - 72x^2 + 324x$, lalu $V\'(x) = 12x^2 - 144x + 324 = 12(x - 3)(x - 9) = 0$. Karena $x < 9$, pilih $x = 3$ sehingga $V(3) = 432\\text{ cm}^3$.'
  },
  {
    id: 15,
    chapterId: 'bab-3',
    subtopic: 'Interval Fungsi Naik Fungsi Cosinus (0 < x < π)',
    difficulty: 'Menengah',
    question:
      'Fungsi trigonometri $f(x) = 5\\cos(2x) - 2$ naik pada interval $0 < x < \\pi$ untuk nilai $x$ yang memenuhi ...',
    options: [
      '$0 < x < \\frac{\\pi}{2}$',
      '$0 < x < \\frac{\\pi}{4}$',
      '$\\frac{\\pi}{2} < x < \\pi$',
      '$\\frac{\\pi}{4} < x < \\frac{3\\pi}{4}$',
      '$\\frac{\\pi}{3} < x < \\frac{2\\pi}{3}$'
    ],
    correctIndex: 2,
    fastTrickUsed: 'Trik Fungsi Naik Cosinus "Lawan Tanda Sinus": naik saat $\\sin(2x) < 0$ (Kuadran III–IV)',
    fastSteps: [
      {
        title: 'Gunakan syarat naik $\\sin(2x) < 0$',
        explanation: 'Karena $f\'(x) = -10\\sin(2x) > 0 \\iff \\sin(2x) < 0$, pada $0 < 2x < 2\\pi$ sinus negatif di Kuadran III–IV.',
        math: '\\pi < 2x < 2\\pi'
      },
      {
        title: 'Bagi kedua ruas dengan $2$',
        explanation: 'Diperoleh interval fungsi naik yang tepat berada di dalam $0 < x < \\pi$.',
        math: '\\frac{\\pi}{2} < x < \\pi'
      }
    ],
    regularNote:
      'Cara reguler: cari pembuat nol $f\'(x) = -10\\sin(2x) = 0$ pada $0 < x < \\pi$, yaitu $x = \\frac{\\pi}{2}$. Uji titik $x = \\frac{\\pi}{4}$ ($f\' < 0$, turun) dan $x = \\frac{3\\pi}{4}$ ($f\' > 0$, naik), sehingga naik pada $\\frac{\\pi}{2} < x < \\pi$.'
  },
  {
    id: 16,
    chapterId: 'bab-3',
    subtopic: 'Keuntungan Maksimum Produksi',
    difficulty: 'Menengah',
    question:
      'Fungsi keuntungan sebuah usaha katering untuk memproduksi $x$ paket dinyatakan oleh $U(x) = -2x^2 + 200x - 1.500$ (dalam ribu rupiah). Keuntungan maksimum yang dapat diperoleh adalah ...',
    options: [
      '$\\text{Rp}2.500.000,00$',
      '$\\text{Rp}3.000.000,00$',
      '$\\text{Rp}3.250.000,00$',
      '$\\text{Rp}3.500.000,00$',
      '$\\text{Rp}5.000.000,00$'
    ],
    correctIndex: 3,
    fastTrickUsed: 'Trik Untung Maksimum Kuadrat: $x_{\\text{opt}} = -\\frac{b}{2a}$ dan $U_{\\text{maks}} = c - \\frac{b^2}{4a}$',
    fastSteps: [
      {
        title: 'Hitung jumlah paket optimal $x_{\\text{opt}}$',
        explanation: 'Dengan $a = -2, b = 200, c = -1.500$, langsung hitung $x_{\\text{opt}}$.',
        math: 'x_{\\text{opt}} = -\\frac{200}{2(-2)} = 50\\text{ paket}'
      },
      {
        title: 'Hitung keuntungan maksimum $U_{\\text{maks}}$',
        explanation: 'Gunakan $c - \\frac{b^2}{4a}$ lalu konversi dari ribu rupiah ke rupiah penuh.',
        math: 'U_{\\text{maks}} = -1.500 - \\frac{200^2}{4(-2)} = -1.500 + 5.000 = 3.500 \\text{ (ribu)} = \\text{Rp}3.500.000,00'
      }
    ],
    regularNote:
      'Cara reguler: selesaikan $U\'(x) = -4x + 200 = 0 \\implies x = 50$, lalu hitung $U(50) = -2(2.500) + 200(50) - 1.500 = 3.500$ ribu rupiah $= \\text{Rp}3.500.000,00$.'
  },
  {
    id: 17,
    chapterId: 'bab-3',
    subtopic: 'Keuntungan Maksimum (Biaya & Harga per Unit)',
    difficulty: 'HOTS',
    question:
      'Sebuah konveksi memproduksi $x$ potong kemeja dengan biaya produksi total $B(x) = \\frac{1}{2}x^2 + 30x + 400$ (dalam ribu rupiah). Jika setiap kemeja dijual dengan harga Rp$90.000,00$ ($90$ ribu rupiah per potong), banyak kemeja yang harus diproduksi agar keuntungannya maksimum adalah ...',
    options: [
      '$30\\text{ potong}$',
      '$40\\text{ potong}$',
      '$45\\text{ potong}$',
      '$50\\text{ potong}$',
      '$60\\text{ potong}$'
    ],
    correctIndex: 4,
    fastTrickUsed: 'Trik Marginal Kilat: $R\'(x) = B\'(x)$ (tanpa perlu menyusun $U(x)$ dulu)',
    fastSteps: [
      {
        title: 'Samakan Pendapatan Marginal $R\'(x)$ dengan Biaya Marginal $B\'(x)$',
        explanation: 'Pendapatan $R(x) = 90x \\implies R\'(x) = 90$, sedangkan $B\'(x) = x + 30$.',
        math: 'R\'(x) = B\'(x) \\implies 90 = x + 30 \\implies x = 60\\text{ potong}'
      }
    ],
    regularNote:
      'Cara reguler: susun $U(x) = 90x - (\\frac{1}{2}x^2 + 30x + 400) = -\\frac{1}{2}x^2 + 60x - 400$, lalu turunkan $U\'(x) = -x + 60 = 0 \\implies x = 60$ potong.'
  },
  {
    id: 18,
    chapterId: 'bab-3',
    subtopic: 'Tinggi Maksimum Gerak Parabola (Diferensial Trigonometri)',
    difficulty: 'Menengah',
    question:
      'Sebuah bola ditendang dari permukaan tanah dengan kecepatan awal $v_0 = 20\\text{ m/s}$ dan sudut elevasi $\\theta = 60^\\circ$ ($g = 10\\text{ m/s}^2$). Ketinggian bola setelah $t$ detik memenuhi $h(t) = (v_0 \\sin\\theta)t - \\frac{1}{2}gt^2$. Tinggi maksimum yang dicapai bola tersebut adalah ...',
    options: [
      '$10\\text{ meter}$',
      '$15\\text{ meter}$',
      '$20\\text{ meter}$',
      '$15\\sqrt{3}\\text{ meter}$',
      '$30\\text{ meter}$'
    ],
    correctIndex: 1,
    fastTrickUsed: 'Trik Puncak Parabola Trigonometri: $h_{\\text{maks}} = \\frac{v_0^2 \\sin^2\\theta}{2g}$',
    fastSteps: [
      {
        title: 'Substitusi langsung $v_0 = 20$, $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$, dan $g = 10$',
        explanation: 'Kuadratkan $\\sin 60^\\circ$ menjadi $\\frac{3}{4}$ sehingga bentuk akarnya langsung hilang!',
        math: 'h_{\\text{maks}} = \\frac{20^2 \\cdot \\left(\\frac{\\sqrt{3}}{2}\\right)^2}{2(10)} = \\frac{400 \\cdot \\frac{3}{4}}{20} = \\frac{300}{20} = 15\\text{ meter}'
      }
    ],
    regularNote:
      'Cara reguler: $h(t) = 10\\sqrt{3}\\,t - 5t^2 \\implies h\'(t) = 10\\sqrt{3} - 10t = 0 \\implies t = \\sqrt{3}$ detik, lalu substitusi $h(\\sqrt{3}) = 10\\sqrt{3}(\\sqrt{3}) - 5(3) = 30 - 15 = 15\\text{ meter}$.'
  },
  {
    id: 19,
    chapterId: 'bab-3',
    subtopic: 'Waktu Stasioner Tinggi Lambungan Trigonometri',
    difficulty: 'Menengah',
    question:
      'Ketinggian sebuah benda yang melambung dalam satuan meter setelah $t$ detik dimodelkan oleh fungsi trigonometri $h(t) = 8\\sin\\left(\\frac{\\pi}{6}t\\right) + 4$ pada interval $0 \\le t \\le 6$ detik. Waktu $t$ saat benda mencapai tinggi maksimum (nilai stasioner maksimum) adalah ...',
    options: [
      '$1{,}5\\text{ detik}$',
      '$2\\text{ detik}$',
      '$3\\text{ detik}$',
      '$4\\text{ detik}$',
      '$6\\text{ detik}$'
    ],
    correctIndex: 2,
    fastTrickUsed: 'Trik Gelombang Sinus: puncak maksimum $A\\sin(\\omega t) + B$ terjadi saat $\\omega t = \\frac{\\pi}{2}$',
    fastSteps: [
      {
        title: 'Samakan sudut sinus dengan $\\frac{\\pi}{2}$',
        explanation: 'Karena $A = 8 > 0$, nilai maksimum tercapai saat $\\sin\\left(\\frac{\\pi}{6}t\\right) = 1$, yaitu ketika sudutnya $\\frac{\\pi}{2}$.',
        math: '\\frac{\\pi}{6}t = \\frac{\\pi}{2} \\implies t = \\frac{6}{2} = 3\\text{ detik}'
      }
    ],
    regularNote:
      'Cara reguler: turunkan $h\'(t) = \\frac{4\\pi}{3}\\cos\\left(\\frac{\\pi}{6}t\\right) = 0 \\implies \\frac{\\pi}{6}t = \\frac{\\pi}{2} \\implies t = 3\\text{ detik}$, dengan $h\'\'(3) = -\\frac{2\\pi^2}{9} < 0$ (maksimum).'
  },
  {
    id: 20,
    chapterId: 'bab-3',
    subtopic: 'Evaluasi Nilai Stasioner Lambungan Trigonometri (AKM Benar/Salah)',
    difficulty: 'HOTS',
    question:
      'Ketinggian sebuah drone saat bermanuver pada $0 \\le t \\le 4$ detik dimodelkan oleh $h(t) = 10\\sin\\left(\\frac{\\pi}{4}t\\right) + 15$ (dalam meter). Tentukan kebenaran tiga pernyataan berikut secara berurutan:\n(1) Laju perubahan ketinggian drone adalah $h\'(t) = \\frac{5\\pi}{2}\\cos\\left(\\frac{\\pi}{4}t\\right)$.\n(2) Drone mencapai ketinggian maksimum pada saat $t = 2$ detik.\n(3) Ketinggian maksimum drone adalah $30$ meter.',
    options: [
      'Benar – Benar – Salah',
      'Benar – Salah – Benar',
      'Salah – Benar – Benar',
      'Benar – Benar – Benar',
      'Salah – Benar – Salah'
    ],
    correctIndex: 0,
    fastTrickUsed: 'Trik Cek 3 Pilar Sinus: (1) $A\\omega\\cos(\\omega t)$, (2) $\\omega t = \\frac{\\pi}{2}$, (3) $h_{\\text{maks}} = A + B$',
    fastSteps: [
      {
        title: 'Cek pernyataan (1): turunan pertama $h\'(t)$',
        explanation: 'Kalikan amplitudo $10$ dengan koefisien sudut $\\frac{\\pi}{4}$.',
        math: 'h\'(t) = 10 \\cdot \\frac{\\pi}{4}\\cos\\left(\\frac{\\pi}{4}t\\right) = \\frac{5\\pi}{2}\\cos\\left(\\frac{\\pi}{4}t\\right) \\quad (\\text{BENAR})'
      },
      {
        title: 'Cek pernyataan (2): waktu puncak stasioner',
        explanation: 'Samakan sudut $\\frac{\\pi}{4}t = \\frac{\\pi}{2}$.',
        math: '\\frac{\\pi}{4}t = \\frac{\\pi}{2} \\implies t = 2\\text{ detik} \\quad (\\text{BENAR})'
      },
      {
        title: 'Cek pernyataan (3): nilai tinggi maksimum $A + B$',
        explanation: 'Jumlahkan amplitudo $10$ dengan konstanta $15$.',
        math: 'h_{\\text{maks}} = 10(1) + 15 = 25\\text{ meter} \\neq 30\\text{ meter} \\quad (\\text{SALAH})'
      }
    ],
    regularNote:
      'Cara reguler: $h\'(t) = \\frac{5\\pi}{2}\\cos(\\frac{\\pi}{4}t) = 0 \\implies t = 2$, uji $h\'\'(2) < 0$ (maks), dan $h(2) = 10\\sin(\\frac{\\pi}{2}) + 15 = 25\\text{ m}$, sehingga urutannya Benar – Benar – Salah.'
  },
  {
    id: 21,
    chapterId: 'bab-4',
    subtopic: 'Unsur Elips & Aplikasi Astronomi (AKM Multiple Response)',
    difficulty: 'Menengah',
    question:
      'Lintasan satelit pengamat berbentuk elips dengan persamaan $\\frac{x^2}{25} + \\frac{y^2}{169} = 1$ (satuan dalam ribu km), dengan pusat planet berada di salah satu fokusnya. Perhatikan pernyataan berikut:\n(I) Orbit satelit berbentuk elips vertikal dengan panjang sumbu mayor $26$ ribu km.\n(II) Koordinat kedua titik fokus orbit berada di $(0, -12)$ dan $(0, 12)$.\n(III) Eksentrisitas orbit satelit tersebut adalah $e = \\frac{5}{13}$.\nPernyataan yang benar adalah ...',
    options: [
      '(I) saja',
      '(I) dan (II) saja',
      '(I) dan (III) saja',
      '(II) dan (III) saja',
      '(I), (II), dan (III)'
    ],
    correctIndex: 1,
    fastTrickUsed: 'Trik "Penyebut Besar = Bosnya" & Tripel Pythagoras $(5, 12, 13)$',
    fastSteps: [
      {
        title: 'Baca orientasi, $a$, $b$, dan sumbu mayor (Cek I)',
        explanation: 'Penyebut terbesar $169$ ada di bawah $y^2 \\implies$ elips VERTIKAL dengan $a = 13$ dan $b = 5$.',
        math: '\\text{Sumbu mayor} = 2a = 2(13) = 26\\text{ ribu km} \\quad (\\text{I BENAR})'
      },
      {
        title: 'Gunakan Tripel $(5, 12, 13)$ untuk fokus dan eksentrisitas (Cek II & III)',
        explanation: 'Diperoleh $c = 12$. Karena vertikal pusat $(0,0)$, fokus di $(0, \\pm 12)$ dan $e = \\frac{c}{a} = \\frac{12}{13}$.',
        math: 'F(0, \\pm 12) \\; (\\text{II BENAR}), \\qquad e = \\frac{12}{13} \\neq \\frac{5}{13} \\; (\\text{III SALAH})'
      }
    ],
    regularNote:
      'Cara reguler: $a^2 = 169 \\implies a = 13$, $b^2 = 25 \\implies b = 5$, $c = \\sqrt{169 - 25} = 12$. Sumbu mayor $26$, fokus vertikal $(0, \\pm 12)$, dan $e = \\frac{c}{a} = \\frac{12}{13}$, jadi yang benar adalah (I) dan (II) saja.'
  },
  {
    id: 22,
    chapterId: 'bab-4',
    subtopic: 'PGS melalui Titik pada Elips Pusat (0,0)',
    difficulty: 'Dasar',
    question: 'Persamaan garis singgung elips $9x^2 + 16y^2 = 288$ yang melalui titik $(4, 3)$ adalah ...',
    options: [
      '$4x + 3y = 25$',
      '$3x - 4y = 0$',
      '$3x + 4y = 24$',
      '$4x + 3y = 24$',
      '$3x + 4y = 12$'
    ],
    correctIndex: 2,
    fastTrickUsed: 'Trik "Bagi Adil" PGS Elips: $px_1 x + qy_1 y = r$',
    fastSteps: [
      {
        title: 'Cek titik $(4, 3)$ terletak pada elips',
        explanation: 'Substitusi $x = 4, y = 3$ ke ruas kiri untuk memastikan Metode Bagi Adil sah.',
        math: '9(4)^2 + 16(3)^2 = 144 + 144 = 288 \\quad \\checkmark'
      },
      {
        title: 'Terapkan Bagi Adil dan sederhanakan',
        explanation: 'Ganti $x^2 \\to 4x$ dan $y^2 \\to 3y$, lalu bagi kedua ruas dengan FPB-nya ($12$).',
        math: '9(4x) + 16(3y) = 288 \\implies 36x + 48y = 288 \\implies 3x + 4y = 24'
      }
    ],
    regularNote:
      'Cara reguler: turunan implisit $18x + 32y y\' = 0 \\implies m = -\\frac{9(4)}{16(3)} = -\\frac{3}{4}$, lalu $y - 3 = -\\frac{3}{4}(x - 4) \\implies 3x + 4y = 24$.'
  },
  {
    id: 23,
    chapterId: 'bab-4',
    subtopic: 'PGS Elips Pusat (h,k) Sejajar Garis',
    difficulty: 'Menengah',
    question:
      'Salah satu persamaan garis singgung elips $\\frac{(x + 1)^2}{16} + \\frac{(y - 3)^2}{9} = 1$ yang sejajar dengan garis $x - y + 4 = 0$ adalah ...',
    options: ['$y = x + 5$', '$y = x + 7$', '$y = x - 5$', '$y = x + 9$', '$y = x + 4$'],
    correctIndex: 3,
    fastTrickUsed: 'Trik PGS Bergradien Universal: $y - k = m(x - h) \\pm \\sqrt{p_x m^2 + p_y}$',
    fastSteps: [
      {
        title: 'Ambil gradien sejajar $m$ dan pusat $(h, k)$',
        explanation: 'Dari garis $1x - 1y + 4 = 0$, didapat $m = -\\frac{1}{-1} = 1$. Pusat elips adalah $(-1, 3)$.',
        math: 'm = 1, \\quad (h, k) = (-1, 3), \\quad p_x = 16, \\quad p_y = 9'
      },
      {
        title: 'Substitusi ke rumus cepat PGS Pusat (h,k)',
        explanation: 'Hitung bagian akar $\\sqrt{16(1)^2 + 9} = \\sqrt{25} = 5$.',
        math: 'y - 3 = 1(x + 1) \\pm \\sqrt{16(1)^2 + 9} \\implies y = x + 4 \\pm 5'
      },
      {
        title: 'Cocokkan kedua garis singgung dengan opsi',
        explanation: 'Diperoleh $y = x + 9$ atau $y = x - 1$. Yang tersedia di pilihan adalah $y = x + 9$.',
        math: 'y = x + 9'
      }
    ],
    regularNote:
      'Cara reguler: misalkan $y = x + c$, substitusi ke persamaan elips, jabarkan menjadi persamaan kuadrat dalam $x$, lalu selesaikan syarat diskriminan $D = 0$ untuk memperoleh $c = 9$ dan $c = -1$.'
  },
  {
    id: 24,
    chapterId: 'bab-4',
    subtopic: 'Menyusun Persamaan Elips dari Fokus & Unsur',
    difficulty: 'Menengah',
    question:
      'Persamaan elips yang berpusat di $(0, 0)$, memiliki salah satu fokus di $(0, 6)$, dan panjang sumbu minor $16$ satuan adalah ...',
    options: [
      '$\\frac{x^2}{100} + \\frac{y^2}{64} = 1$',
      '$\\frac{x^2}{36} + \\frac{y^2}{64} = 1$',
      '$\\frac{x^2}{64} + \\frac{y^2}{36} = 1$',
      '$\\frac{x^2}{28} + \\frac{y^2}{64} = 1$',
      '$\\frac{x^2}{64} + \\frac{y^2}{100} = 1$'
    ],
    correctIndex: 4,
    fastTrickUsed: 'Trik Tripel Pythagoras $(6, 8, 10)$ & Aturan Posisi Fokus Vertikal',
    fastSteps: [
      {
        title: 'Tentukan arah elips, c, dan b',
        explanation:
          'Fokus di $(0, 6)$ berada pada sumbu-$Y \\implies$ elips VERTIKAL dengan $c = 6$. Panjang sumbu minor $2b = 16 \\implies b = 8$.',
        math: 'c = 6, \\qquad b = 8'
      },
      {
        title: 'Hitung $a$ dengan Tripel $(6, 8, 10)$ dan tulis persamaan',
        explanation:
          'Karena $a^2 = b^2 + c^2$, tripel $(6, 8, 10)$ langsung memberi $a = 10$. Karena vertikal, taruh $a^2 = 100$ di bawah $y^2$!',
        math: 'a = 10 \\implies \\frac{x^2}{64} + \\frac{y^2}{100} = 1'
      }
    ],
    regularNote:
      'Cara reguler: hitung $a^2 = b^2 + c^2 = 8^2 + 6^2 = 64 + 36 = 100$, lalu masukkan ke rumus baku elips vertikal $\\frac{x^2}{b^2} + \\frac{y^2}{a^2} = 1$.'
  },
  {
    id: 25,
    chapterId: 'bab-4',
    subtopic: 'Lintasan Planet & Persamaan Orbit (AKM Benar/Salah)',
    difficulty: 'HOTS',
    question:
      'Sebuah komet mengorbit Matahari dalam lintasan elips berpusat di $(0, 0)$ dengan sumbu mayor pada sumbu-$X$ dan Matahari di salah satu fokusnya. Jarak terdekat komet ke Matahari (perihelion) adalah $3\\text{ SA}$ dan jarak terjauhnya (aphelion) adalah $27\\text{ SA}$. Tentukan kebenaran tiga pernyataan berikut secara berurutan:\n(1) Panjang setengah sumbu mayor orbit adalah $a = 15\\text{ SA}$ dan eksentrisitasnya $e = 0{,}8$.\n(2) Panjang setengah sumbu minor orbit adalah $b = 12\\text{ SA}$.\n(3) Persamaan lintasan orbit komet tersebut adalah $\\frac{x^2}{225} + \\frac{y^2}{81} = 1$.',
    options: [
      'Benar – Salah – Benar',
      'Benar – Benar – Salah',
      'Salah – Benar – Benar',
      'Benar – Benar – Benar',
      'Salah – Salah – Benar'
    ],
    correctIndex: 0,
    fastTrickUsed: 'Trik Astronomi Kepler Kilat: $a = \\frac{A+P}{2}$, $b = \\sqrt{A \\cdot P}$, dan $e = \\frac{A - P}{A + P}$',
    fastSteps: [
      {
        title: 'Cek pernyataan (1): hitung $a$ dan $e$ langsung dari $P = 3, A = 27$',
        explanation: 'Gunakan rumus rata-rata untuk $a$ dan selisih bagi jumlah untuk $e$.',
        math: 'a = \\frac{27 + 3}{2} = 15\\text{ SA}, \\qquad e = \\frac{27 - 3}{27 + 3} = \\frac{24}{30} = 0{,}8 \\quad (\\text{BENAR})'
      },
      {
        title: 'Cek pernyataan (2): hitung $b = \\sqrt{A \\cdot P}$',
        explanation: 'Hati-hati jebakan: $12\\text{ SA}$ adalah jarak fokus $c$, bukan $b$!',
        math: 'b = \\sqrt{27 \\cdot 3} = \\sqrt{81} = 9\\text{ SA} \\neq 12\\text{ SA} \\quad (\\text{SALAH})'
      },
      {
        title: 'Cek pernyataan (3): susun persamaan elips horizontal',
        explanation: 'Dengan $a^2 = 15^2 = 225$ (di bawah $x^2$) dan $b^2 = 9^2 = 81$ (di bawah $y^2$).',
        math: '\\frac{x^2}{225} + \\frac{y^2}{81} = 1 \\quad (\\text{BENAR})'
      }
    ],
    regularNote:
      'Cara reguler: dari $a - c = 3$ dan $a + c = 27$ didapat $a = 15$ dan $c = 12$, sehingga $e = \\frac{12}{15} = 0{,}8$, $b = \\sqrt{15^2 - 12^2} = 9$, dan persamaan lintasan $\\frac{x^2}{225} + \\frac{y^2}{81} = 1$. Urutan kebenaran: Benar – Salah – Benar.'
  }
];
