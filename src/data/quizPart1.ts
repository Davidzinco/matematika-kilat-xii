import type { QuizQuestion } from '../types/math';

export const quizPart1: QuizQuestion[] = [
  {
    id: 1,
    chapterId: 'bab-1',
    subtopic: 'Substitusi Langsung & Soal Cerita (AKM Multiple Response)',
    difficulty: 'Dasar',
    question:
      'Konsentrasi obat (dalam $\\text{mg/L}$) dalam aliran darah pasien setelah $t$ jam penyuntikan dimodelkan oleh $K(t) = \\frac{20t + 10}{t^2 + 1}$.\nPerhatikan empat pernyataan berikut:\n(1) Saat waktu mendekati $t = 3$ jam, nilai pendekatan konsentrasi obat adalah $7\\text{ mg/L}$.\n(2) Saat waktu mendekati $t = 0$ jam (awal penyuntikan), konsentrasi obat mendekati $10\\text{ mg/L}$.\n(3) Saat waktu mendekati $t = 2$ jam, nilai pendekatan konsentrasi obat adalah $10\\text{ mg/L}$.\n(4) Pada $t = 3$, substitusi langsung menghasilkan bentuk tak tentu $\\frac{0}{0}$ sehingga harus difaktorkan.\nPernyataan yang benar adalah ...',
    options: [
      '(1) dan (2) saja',
      '(1) dan (4) saja',
      '(1), (2), dan (3)',
      '(2), (3), dan (4)',
      '(1), (2), (3), dan (4)',
    ],
    correctIndex: 2,
    fastTrickUsed: 'Trik Cek Substitusi 3 Detik & Eliminasi AKM',
    fastSteps: [
      {
        title: 'Eliminasi Pernyataan (4) dalam 2 Detik!',
        explanation: 'Penyebut $t^2 + 1$ selalu bernilai $\\ge 1$ (di $t = 3$ nilainya $10 \\neq 0$), jadi TIDAK mungkin berbentuk $\\frac{0}{0}$. Pernyataan (4) jelas SALAH — langsung coret opsi B, D, dan E!',
        math: String.raw`t^2 + 1 = 3^2 + 1 = 10 \neq 0 \implies \text{Pernyataan (4) SALAH}`,
        tip: 'Pada soal AKM Multiple Response, selalu buru pernyataan yang jelas salah dulu untuk memangkas opsi secara kilat.',
      },
      {
        title: 'Cek Pembeda Opsi A vs C: Uji Pernyataan (3)',
        explanation: 'Tersisa opsi A "(1) dan (2)" atau C "(1), (2), dan (3)". Cukup cek pernyataan (3) dengan substitusi $t = 2$!',
        math: String.raw`K(2) = \frac{20(2) + 10}{2^2 + 1} = \frac{50}{5} = 10\text{ mg/L} \implies \text{Pernyataan (3) BENAR}`,
      },
      {
        title: 'Konfirmasi Pernyataan (1) dan (2)',
        explanation: 'Substitusi $t = 3$ dan $t = 0$ memastikan keduanya juga benar.',
        math: String.raw`K(3) = \frac{70}{10} = 7, \qquad K(0) = \frac{10}{1} = 10`,
      },
    ],
    regularNote:
      'Secara reguler, evaluasi satu per satu menggunakan sifat limit hasil bagi: $\\lim_{t \\to 3} K(t) = \\frac{70}{10} = 7$ (Benar), $\\lim_{t \\to 0} K(t) = \\frac{10}{1} = 10$ (Benar), $\\lim_{t \\to 2} K(t) = \\frac{50}{5} = 10$ (Benar), dan karena penyebut $t^2 + 1 \\neq 0$, tidak ada bentuk $\\frac{0}{0}$ (Salah).',
  },
  {
    id: 2,
    chapterId: 'bab-1',
    subtopic: 'Limit Fungsi Tangga / Piecewise (AKM Complete 3 Pernyataan)',
    difficulty: 'Menengah',
    question:
      'Tarif biaya layanan pengiriman paket (dalam ribu rupiah) berdasarkan berat $x$ (dalam $\\text{kg}$) dimodelkan oleh fungsi tangga:\n$f(x) = \\begin{cases} 4x + 5, & 0 < x < 3 \\\\ 20, & x = 3 \\\\ x^2 + 8, & x > 3 \\end{cases}$\nPerhatikan tiga pernyataan berikut terkait perilaku tarif saat berat paket mendekati $3\\text{ kg}$:\n(I) Limit kiri $\\lim_{x \\to 3^-} f(x) = 17$.\n(II) Limit kanan $\\lim_{x \\to 3^+} f(x) = 17$.\n(III) Karena $f(3) = 20 \\neq 17$, maka $\\lim_{x \\to 3} f(x)$ tidak ada.\nPernyataan yang benar adalah ...',
    options: [
      '(I) saja',
      '(II) saja',
      '(I) dan (III) saja',
      '(II) dan (III) saja',
      '(I) dan (II) saja',
    ],
    correctIndex: 4,
    fastTrickUsed: 'Trik Sambung Tangga Instan & Eliminasi AKM',
    fastSteps: [
      {
        title: 'Hitung Cabang Kiri & Kanan di x = 3',
        explanation: 'Masukkan $x = 3$ ke cabang atas ($x < 3$) dan cabang bawah ($x > 3$). Keduanya sama-sama menghasilkan $17$!',
        math: String.raw`\lim_{x \to 3^-} f(x) = 4(3) + 5 = 17, \qquad \lim_{x \to 3^+} f(x) = 3^2 + 8 = 17`,
      },
      {
        title: 'Deteksi Jebakan Pernyataan (III)',
        explanation: 'Karena limit kiri = limit kanan = $17$, maka $\\lim_{x \\to 3} f(x) = 17$ (ADA!). Nilai titik $f(3) = 20$ hanyalah pengecoh dan tidak membatalkan eksistensi limit — jadi (III) SALAH!',
        tip: 'Ingat! Nilai di $x = a$ hanya memengaruhi kekontinuan, BUKAN ada tidaknya limit. Maka hanya (I) dan (II) yang benar.',
      },
    ],
    regularNote:
      'Berdasarkan definisi eksistensi limit, $\\lim_{x \\to 3} f(x)$ ada jika dan hanya jika $\\lim_{x \\to 3^-} f(x) = \\lim_{x \\to 3^+} f(x)$. Karena keduanya bernilai $17$, limitnya ada dan sama dengan $17$ meskipun $f(3) = 20$. Jadi (I) Benar, (II) Benar, (III) Salah.',
  },
  {
    id: 3,
    chapterId: 'bab-1',
    subtopic: 'Limit Tak Hingga Trigonometri (y = 1/x)',
    difficulty: 'Menengah',
    question:
      'Nilai dari $\\lim_{x \\to \\infty} 8x^2 \\left(1 - \\cos\\!\\left(\\frac{3}{2x}\\right)\\right)$ adalah ...',
    options: ['$6$', '$9$', '$12$', '$16$', '$18$'],
    correctIndex: 1,
    fastTrickUsed: 'Trik Balik 1/x & Kosinus Instan',
    fastSteps: [
      {
        title: 'Gunakan Rumus Kilat ax²(1 − cos(b/x)) = ½ab²',
        explanation: 'Identifikasi $a = 8$ dan $b = \\frac{3}{2}$ (karena sudutnya $\\frac{3/2}{x}$).',
        math: String.raw`1 - \cos\!\left(\frac{3}{2x}\right) \approx \frac{1}{2}\left(\frac{3}{2x}\right)^2 = \frac{9}{8x^2}`,
      },
      {
        title: 'Kalikan dengan 8x² dan Coret x²',
        explanation: 'Faktor $8x^2$ langsung saling mencoret dengan penyebutnya!',
        math: String.raw`8x^2 \cdot \frac{9}{8x^2} = 9`,
      },
    ],
    regularNote:
      'Misalkan $y = \\frac{1}{x} \\implies y \\to 0$. Limit menjadi $\\lim_{y \\to 0} \\frac{8(1 - \\cos\\frac{3}{2}y)}{y^2} = \\lim_{y \\to 0} \\frac{8 \\cdot 2\\sin^2(\\frac{3}{4}y)}{y^2} = 16 \\cdot (\\frac{3}{4})^2 = 9$.',
  },
  {
    id: 4,
    chapterId: 'bab-1',
    subtopic: 'Merancang Model Pecahan & Substitusi Langsung',
    difficulty: 'Menengah',
    question:
      'Sebuah bengkel merancang model biaya rata-rata servis per motor (dalam ribu rupiah) untuk $x$ motor: total biaya adalah biaya tetap $120$ ribu rupiah ditambah $15$ ribu rupiah per motor, lalu dibagi $(x + 2)$ sebagai faktor penyesuaian kapasitas. Nilai pendekatan biaya rata-rata saat jumlah motor mendekati $x = 8$ unit adalah ...',
    options: [
      '$24\\text{ ribu rupiah}$',
      '$26\\text{ ribu rupiah}$',
      '$28\\text{ ribu rupiah}$',
      '$30\\text{ ribu rupiah}$',
      '$32\\text{ ribu rupiah}$',
    ],
    correctIndex: 0,
    fastTrickUsed: 'Rancang Model Pecahan + Cek Substitusi 3 Detik',
    fastSteps: [
      {
        title: 'Rancang Model Fungsi Pecahan B(x)',
        explanation: 'Total biaya $= 120 + 15x$, lalu dibagi $(x + 2)$ sehingga terbentuk fungsi pecahan rasional.',
        math: String.raw`B(x) = \frac{120 + 15x}{x + 2}`,
      },
      {
        title: 'Cek Penyebut & Substitusi Langsung x = 8',
        explanation: 'Di $x = 8$, penyebut $8 + 2 = 10 \\neq 0$ (aman!). Langsung masukkan $x = 8$.',
        math: String.raw`\lim_{x \to 8} \frac{120 + 15x}{x + 2} = \frac{120 + 15(8)}{8 + 2} = \frac{120 + 120}{10} = \frac{240}{10} = 24`,
        tip: 'Waspadai opsi pengecoh $30$ ribu rupiah jika lupa menambahkan $+2$ di penyebut ($240/8 = 30$)!',
      },
    ],
    regularNote:
      'Setelah menyusun model $B(x) = \\frac{120 + 15x}{x + 2}$, gunakan sifat limit hasil bagi $\\frac{\\lim_{x \\to 8}(120 + 15x)}{\\lim_{x \\to 8}(x + 2)} = \\frac{240}{10} = 24\\text{ ribu rupiah}$.',
  },
  {
    id: 5,
    chapterId: 'bab-1',
    subtopic: 'Limit Trigonometri Soal Cerita (Substitusi Langsung)',
    difficulty: 'Menengah',
    question:
      'Ketinggian permukaan air laut (dalam meter) di sebuah dermaga akibat pasang surut setelah $t$ jam dimodelkan oleh fungsi $h(t) = \\frac{8\\sin(t) + 4\\cos(2t)}{1 + 2\\sin(t)}$ (dengan $t$ dalam radian). Nilai pendekatan ketinggian air laut saat $t \\to \\frac{\\pi}{6}$ jam adalah ...',
    options: [
      '$1{,}5\\text{ meter}$',
      '$2\\text{ meter}$',
      '$2{,}5\\text{ meter}$',
      '$3\\text{ meter}$',
      '$4\\text{ meter}$',
    ],
    correctIndex: 3,
    fastTrickUsed: 'Trik Cek Substitusi Langsung Sudut Istimewa',
    fastSteps: [
      {
        title: 'Ingat Nilai Sudut Istimewa t = π/6 (30°)',
        explanation: 'Di $t = \\frac{\\pi}{6}$, kita punya $\\sin\\frac{\\pi}{6} = \\frac{1}{2}$ dan $2t = \\frac{\\pi}{3}$ ($60^\\circ$) sehingga $\\cos\\frac{\\pi}{3} = \\frac{1}{2}$.',
        math: String.raw`\sin\!\left(\frac{\pi}{6}\right) = \frac{1}{2}, \qquad \cos\!\left(2 \cdot \frac{\pi}{6}\right) = \cos\!\left(\frac{\pi}{3}\right) = \frac{1}{2}`,
      },
      {
        title: 'Cek Penyebut ≠ 0 lalu Substitusi Langsung',
        explanation: 'Penyebut $1 + 2(\\frac{1}{2}) = 2 \\neq 0$, artinya BUKAN bentuk $\\frac{0}{0}$ dan tidak perlu identitas rumit!',
        math: String.raw`\lim_{t \to \frac{\pi}{6}} \frac{8\sin(t) + 4\cos(2t)}{1 + 2\sin(t)} = \frac{8\left(\frac{1}{2}\right) + 4\left(\frac{1}{2}\right)}{1 + 2\left(\frac{1}{2}\right)} = \frac{4 + 2}{1 + 1} = \frac{6}{2} = 3`,
        tip: 'Jangan otomatis pakai trik coret $\\sin$ saat $t \\to \\frac{\\pi}{6}$! Trik coret hanya untuk sudut $\\to 0$; untuk sudut istimewa, selalu substitusi langsung dulu.',
      },
    ],
    regularNote:
      'Karena penyebut $1 + 2\\sin\\frac{\\pi}{6} = 2 \\neq 0$, evaluasi langsung menggunakan nilai trigonometri sudut istimewa: $\\frac{8(0{,}5) + 4(0{,}5)}{1 + 2(0{,}5)} = \\frac{6}{2} = 3\\text{ meter}$.',
  },
  {
    id: 6,
    chapterId: 'bab-2',
    subtopic: 'Limit Tak Hingga Rasional Polinomial',
    difficulty: 'Dasar',
    question:
      'Nilai dari $\\lim_{x \\to \\infty} \\frac{5 - 3x + 8x^3}{2x^3 - 7x^2 + 1}$ adalah ...',
    options: ['$-4$', '$\\frac{5}{2}$', '$4$', '$8$', '$\\infty$'],
    correctIndex: 2,
    fastTrickUsed: 'Trik "Raja Pangkat" (Lihat Kepala Saja)',
    fastSteps: [
      {
        title: 'Waspadai Urutan Suku yang Diacak!',
        explanation: 'Pada pembilang $5 - 3x + 8x^3$, suku berpangkat tertinggi berada di belakang, yaitu $8x^3$ (bukan $5$!). Di penyebut, raja pangkatnya $2x^3$.',
        math: String.raw`\lim_{x \to \infty} \frac{8x^3}{2x^3}`,
      },
      {
        title: 'Bagi Koefisien Pangkat Tertinggi',
        explanation: 'Karena pangkatnya sama ($x^3$), langsung bagi koefisiennya.',
        math: String.raw`\frac{8}{2} = 4`,
      },
    ],
    regularNote:
      'Bagi semua suku dengan $x^3$: $\\lim_{x \\to \\infty} \\frac{\\frac{5}{x^3} - \\frac{3}{x^2} + 8}{2 - \\frac{7}{x} + \\frac{1}{x^3}} = \\frac{0 - 0 + 8}{2 - 0 + 0} = 4$.',
  },
  {
    id: 7,
    chapterId: 'bab-2',
    subtopic: 'Limit Tak Hingga Selisih Akar',
    difficulty: 'Menengah',
    question:
      'Nilai dari $\\lim_{x \\to \\infty} \\left(\\sqrt{4x^2 + 10x - 3} - 2x + 1\\right)$ adalah ...',
    options: [
      '$\\frac{3}{2}$',
      '$\\frac{5}{2}$',
      '$3$',
      '$\\frac{7}{2}$',
      '$\\frac{9}{2}$',
    ],
    correctIndex: 3,
    fastTrickUsed: 'Trik "Masuk Kandang Akar" & (b − q) / (2√a)',
    fastSteps: [
      {
        title: 'Kurung Dulu di Belakang Minus!',
        explanation: 'Hati-hati tanda: $-2x + 1 = -(2x - 1)$. Masukkan $(2x - 1)$ ke kandang akar dengan menguadratkannya.',
        math: String.raw`\sqrt{4x^2 + 10x - 3} - \sqrt{(2x - 1)^2} = \sqrt{4x^2 + 10x - 3} - \sqrt{4x^2 - 4x + 1}`,
        tip: 'Jika lupa membalik tanda menjadi $(2x - 1)$, kamu akan terjebak di jawaban pengecoh $\\frac{3}{2}$!',
      },
      {
        title: 'Gunakan Rumus (b − q) / (2√a)',
        explanation: 'Substitusikan $a = 4$, $b = 10$, dan $q = -4$.',
        math: String.raw`L = \frac{10 - (-4)}{2\sqrt{4}} = \frac{14}{4} = \frac{7}{2}`,
      },
    ],
    regularNote:
      'Bisa juga diselesaikan secara reguler dengan mengalikan bentuk sekawan dari $\\sqrt{4x^2 + 10x - 3} - (2x - 1)$, atau memecah menjadi $\\lim_{x \\to \\infty}(\\sqrt{4x^2 + 10x - 3} - 2x) + 1 = \\frac{10}{4} + 1 = \\frac{7}{2}$.',
  },
  {
    id: 8,
    chapterId: 'bab-2',
    subtopic: 'Limit Tak Hingga Rasional & Substitusi (AKM Benar/Salah)',
    difficulty: 'HOTS',
    question:
      'Jumlah populasi ikan (dalam ribuan ekor) di sebuah waduk setelah $t$ bulan penebaran dimodelkan oleh $P(t) = \\frac{(3t + 2)(4t - 1)}{2t^2 + 5t + 3}$.\nTentukan kebenaran (Benar/Salah) dari tiga pernyataan berikut secara berurutan:\n(1) Untuk jangka waktu sangat lama ($t \\to \\infty$), populasi ikan akan mendekati $6$ ribu ekor.\n(2) Pada saat $t = 1$ bulan, populasi ikan mencapai $3$ ribu ekor.\n(3) Jika pembilang diubah menjadi berderajat $1$ (misalnya $3t + 2$) sementara penyebut tetap $2t^2 + 5t + 3$, maka saat $t \\to \\infty$ populasi ikan mendekati $0$.',
    options: [
      'Benar – Benar – Benar',
      'Benar – Salah – Benar',
      'Benar – Benar – Salah',
      'Salah – Benar – Benar',
      'Salah – Salah – Benar',
    ],
    correctIndex: 1,
    fastTrickUsed: 'Trik Pangkat Kurung Kilat + Eliminasi AKM Benar/Salah',
    fastSteps: [
      {
        title: 'Cek Pernyataan (1) Pakai Trik Kepala Kurung',
        explanation: 'Ambil kepala pembilang $(3t)(4t) = 12t^2$ dan kepala penyebut $2t^2$.',
        math: String.raw`\lim_{t \to \infty} P(t) = \frac{(3t)(4t)}{2t^2} = \frac{12t^2}{2t^2} = 6 \implies \text{(1) BENAR}`,
      },
      {
        title: 'Cek Pernyataan (2) dengan Substitusi t = 1',
        explanation: 'Masukkan $t = 1$ langsung ke $P(t)$. Hasilnya $1{,}5$ ribu ekor, bukan $3$ ribu ekor!',
        math: String.raw`P(1) = \frac{(3(1) + 2)(4(1) - 1)}{2(1)^2 + 5(1) + 3} = \frac{5 \cdot 3}{10} = \frac{15}{10} = 1{,}5 \neq 3 \implies \text{(2) SALAH}`,
        tip: 'Begitu tahu (1) Benar dan (2) Salah, dari semua pilihan hanya tersisa "Benar – Salah – Benar" — langsung kunci jawaban!',
      },
      {
        title: 'Konfirmasi Pernyataan (3) Pakai Aturan Derajat',
        explanation: 'Pembilang berderajat $n = 1$ lebih kecil dari penyebut $m = 2$ ($n < m$), sehingga limit tak hingganya pasti $0$.',
        math: String.raw`\lim_{t \to \infty} \frac{3t + 2}{2t^2 + 5t + 3} = 0 \implies \text{(3) BENAR}`,
      },
    ],
    regularNote:
      'Jabarkan pembilang $(3t + 2)(4t - 1) = 12t^2 + 5t - 2$. Membagi semua suku dengan $t^2$ menghasilkan $\\lim_{t \\to \\infty} P(t) = \\frac{12}{2} = 6$ (Benar). Substitusi $t = 1$ memberi $P(1) = \\frac{15}{10} = 1{,}5$ (Salah). Untuk derajat pembilang $1 < 2$, membagi dengan $t^2$ menghasilkan $\\frac{0}{2} = 0$ (Benar). Urutan: Benar – Salah – Benar.',
  },
];
