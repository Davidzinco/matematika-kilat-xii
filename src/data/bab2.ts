import type { ChapterData } from '../types/math';

export const bab2Data: ChapterData = {
  id: 'bab-2',
  number: 2,
  shortTitle: 'Limit Tak Hingga',
  title: 'Limit di Ketakhinggaan Fungsi Aljabar',
  soalRange: 'Soal No. 6–8',
  accentColor: 'teal',
  overview:
    'Bab ini adalah "lumbung nilai cepat" (Soal No. 6–8)! Saat $x \\to \\infty$, suku berpangkat kecil menjadi tidak berarti. Kamu hanya perlu menguasai dua senjata utama: "Raja Pangkat" untuk bentuk rasional $\\frac{\\infty}{\\infty}$ dan rumus "B kurang Q bagi 2 akar A" untuk bentuk selisih akar $\\infty - \\infty$.',
  learningGoals: [
    'Menentukan limit tak hingga fungsi rasional polinomial ($\\frac{\\infty}{\\infty}$) dalam 5 detik hanya dengan membandingkan derajat tertinggi.',
    'Menyelesaikan limit tak hingga bentuk perkalian faktor berpangkat $(ax+b)^k$ dan bentuk akar rasional tanpa perlu menjabarkan semuanya.',
    'Menggunakan rumus kilat $\\frac{b - q}{2\\sqrt{a}}$ untuk limit selisih dua akar kuadrat ($\\infty - \\infty$).',
    'Mengubah suku non-akar menjadi bentuk akar ($u = \\sqrt{u^2}$) secara akurat tanpa terjebak kesalahan tanda kurung minus.',
    'Menentukan urutan Benar/Salah pada soal AKM limit tak hingga secara cepat dengan menguji pernyataan paling sederhana lalu mengeliminasi opsi yang tidak cocok.',
  ],
  concepts: [
    {
      id: 'bab2-rasional-polinomial',
      title: 'Limit Tak Hingga Fungsi Rasional Polinomial (∞/∞)',
      soalRange: 'Soal No. 6, 8',
      summary:
        'Pada pembagian dua polinomial saat $x \\to \\infty$, setiap pecahan $\\frac{c}{x^k}$ akan menyusut menjadi $0$. Oleh karena itu, nilai limit sepenuhnya ditentukan oleh "pertarungan" pangkat tertinggi pembilang ($n$) melawan pangkat tertinggi penyebut ($m$).',
      keyFormulas: [
        {
          label: 'Bentuk Umum Rasional Polinomial',
          formula: String.raw`\lim_{x \to \infty} \frac{a_n x^n + a_{n-1}x^{n-1} + \dots + a_0}{b_m x^m + b_{m-1}x^{m-1} + \dots + b_0}`,
          note: 'Pastikan $a_n$ adalah koefisien pangkat tertinggi pembilang dan $b_m$ koefisien pangkat tertinggi penyebut (waspadai urutan suku yang diacak!).',
        },
        {
          label: 'Aturan 3 Kondisi Derajat',
          formula: String.raw`L = \begin{cases} 0, & \text{jika } n < m \text{ (penyebut lebih kuat)} \\ \dfrac{a_n}{b_m}, & \text{jika } n = m \text{ (seimbang)} \\ \pm\infty, & \text{jika } n > m \text{ (pembilang lebih kuat)} \end{cases}`,
          note: 'Untuk $n > m$, tanda $+\\infty$ atau $-\\infty$ mengikuti tanda rasio $\\frac{a_n}{b_m}$.',
        },
        {
          label: 'Suku Berpangkat & Suku Akar di x → +∞',
          formula: String.raw`(ax + b)^k \approx a^k x^k, \qquad \sqrt{a x^2 + bx + c} \approx \sqrt{a}\,x \quad (x > 0)`,
          note: 'Cukup ambil "kepala" pangkat tertingginya saja — semua suku ekor boleh diabaikan saat $x \\to +\\infty$!',
        },
      ],
      howToApplySteps: [
        'Cari suku berpangkat paling tinggi di pembilang (termasuk jika masih terbungkus dalam kurung berpangkat atau di dalam akar).',
        'Cari suku berpangkat paling tinggi di penyebut dengan cara yang sama.',
        'Bandingkan derajat pembilang ($n$) dan penyebut ($m$): jika $n < m$ langsung $0$; jika $n = m$ ambil rasio koefisien kepalanya; jika $n > m$ hasilnya $\\pm\\infty$.',
        'Untuk cara reguler (uraian), bagi seluruh suku pembilang dan penyebut dengan variabel pangkat tertinggi dari penyebut (atau tertinggi keseluruhan), lalu jadikan setiap $\\frac{k}{x^r} = 0$.',
        'Trik AKM (Benar/Salah): langsung uji pernyataan yang paling mudah dihitung (misal perbandingan derajat $n < m \\to 0$ atau substitusi $t = 1$), lalu eliminasi kombinasi opsi Benar/Salah yang bertentangan!',
      ],
    },
    {
      id: 'bab2-selisih-akar',
      title: 'Limit Tak Hingga Bentuk Selisih Akar (∞ − ∞)',
      soalRange: 'Soal No. 7',
      summary:
        'Bentuk $\\sqrt{ax^2 + bx + c} - \\sqrt{px^2 + qx + r}$ saat $x \\to \\infty$ adalah bentuk tak tentu $\\infty - \\infty$. Secara reguler, kita harus mengalikan dengan bentuk sekawannya lalu membagi dengan $x$. Namun dengan pola rumus kilat, jawabannya langsung terlihat dari koefisien $a, b, p, q$!',
      keyFormulas: [
        {
          label: 'Rumus Kilat Selisih Dua Akar Kuadrat',
          formula: String.raw`\lim_{x \to \infty}\!\left(\sqrt{ax^2 + bx + c} - \sqrt{px^2 + qx + r}\right) = \begin{cases} +\infty, & \text{jika } a > p \\ \dfrac{b - q}{2\sqrt{a}}, & \text{jika } a = p \\ -\infty, & \text{jika } a < p \end{cases}`,
          note: 'Konstanta $c$ dan $r$ SAMA SEKALI tidak memengaruhi hasil limit!',
        },
        {
          label: 'Konversi Suku Non-Akar ke Bentuk Akar',
          formula: String.raw`px + q = \sqrt{(px + q)^2} = \sqrt{p^2 x^2 + 2pqx + q^2} \quad (\text{untuk } px + q > 0)`,
          note: 'Selalu bungkus dulu suku non-akar di belakang tanda minus dengan tanda kurung sebelum menguadratkannya!',
        },
      ],
      howToApplySteps: [
        'Pastikan kedua suku sudah berbentuk akar kuadrat $\\sqrt{\\dots} - \\sqrt{\\dots}$. Jika salah satu belum berakar (misal $-px + q$), faktorkan tanda minusnya dulu menjadi $-(px - q)$, lalu masukkan ke akar: $-\\sqrt{(px - q)^2}$.',
        'Bandingkan koefisien $x^2$ di akar kiri ($a$) dan akar kanan ($p$).',
        'Jika $a > p$ jawab $+\\infty$; jika $a < p$ jawab $-\\infty$; jika $a = p$ langsung hitung $\\frac{b - q}{2\\sqrt{a}}$.',
        'Periksa tanda negatif pada $b$ dan $q$ dengan sangat teliti ($b - (-q) = b + q$).',
      ],
    },
  ],
  fastTricks: [
    {
      id: 'trick-b2-raja-pangkat',
      name: 'Trik "Raja Pangkat" (Lihat Kepala Saja)',
      tagline: 'Coret semua suku kecil, adu pangkat tertinggi atas vs bawah!',
      whenToUse:
        'Pada semua limit $x \\to \\infty$ berbentuk pecahan polinomial $\\frac{P(x)}{Q(x)}$.',
      formula: String.raw`\lim_{x \to \infty} \frac{a_n x^n + \text{suku kecil}}{b_m x^m + \text{suku kecil}} = \lim_{x \to \infty} \frac{a_n x^n}{b_m x^m}`,
      explanation:
        'Saat $x$ mencapai miliaran, suku $x^3$ jauh mengalahkan $x^2$, $x$, apalagi konstanta. Cukup lingkari suku berpangkat tertinggi di atas dan di bawah, abaikan sisanya, lalu bagi!',
      pitfall:
        'Hati-hati jika penulis soal MENGACAK urutan suku! Contoh: $\\lim_{x \\to \\infty}\\frac{7 + 4x - 6x^2}{3x^2 + 1}$. Raja pangkat di atas adalah $-6x^2$ (bukan $7$), jadi hasilnya $\\frac{-6}{3} = -2$.',
      miniExample: {
        question: '$\\lim_{x \\to \\infty} \\frac{5x^3 - 99x^2 + 7}{2x^3 + 4x - 1}$',
        instantAnswer: 'Ambil kepala saja: $\\frac{5x^3}{2x^3} = \\frac{5}{2}$.',
      },
    },
    {
      id: 'trick-b2-pangkat-kurung',
      name: 'Trik Pangkat Kurung Kilat',
      tagline: 'Anti menjabarkan (2x − 5)³ — ambil kepalanya saja!',
      whenToUse:
        'Saat $x \\to \\infty$ pada pecahan yang mengandung perkalian faktor atau kurung berpangkat seperti $(ax + b)^k$.',
      formula: String.raw`(ax + b)^k \xrightarrow{x \to \infty} (ax)^k = a^k x^k`,
      explanation:
        'Jangan pernah menghabiskan 3 menit menjabarkan $(2x-5)^3(3x+1)$ secara lengkap! Di dalam setiap kurung, buang konstantanya, ambil hanya suku $x$ tertinggi beserta pangkat kurungnya.',
      pitfall:
        'Kesalahan paling umum: lupa ikut memangkatkan koefisien di depan $x$! Kepala dari $(2x - 5)^3$ adalah $2^3 x^3 = 8x^3$, BUKAN $2x^3$!',
      miniExample: {
        question: '$\\lim_{x \\to \\infty} \\frac{(2x - 5)^3(3x + 1)}{(x^2 + 2)^2}$',
        instantAnswer: '$\\frac{(2x)^3(3x)}{(x^2)^2} = \\frac{8x^3 \\cdot 3x}{x^4} = \\frac{24x^4}{x^4} = 24$.',
      },
    },
    {
      id: 'trick-b2-selisih-akar',
      name: 'Trik "B Kurang Q Bagi 2 Akar A"',
      tagline: 'Selesaikan limit selisih akar dalam 5 detik tanpa kali sekawan!',
      whenToUse:
        'Saat $x \\to \\infty$ berbentuk $\\sqrt{ax^2 + bx + c} - \\sqrt{ax^2 + qx + r}$ dengan koefisien $x^2$ sama ($a = p$).',
      formula: String.raw`\lim_{x \to \infty}\!\left(\sqrt{ax^2 + bx + c} - \sqrt{ax^2 + qx + r}\right) = \frac{b - q}{2\sqrt{a}}`,
      explanation:
        'Cukup baca koefisien $x$ di kiri ($b$), kurangi koefisien $x$ di kanan ($q$), lalu bagi dengan dua kali akar koefisien $x^2$ ($2\\sqrt{a}$). Suku konstanta $c$ dan $r$ langsung abaikan!',
      pitfall:
        'Tiga jebakan wajib diwaspadai: (1) Rumus ini hanya untuk tanda MINUS ($-$); jika tandanya PLUS ($+$) hasilnya langsung $+\\infty$. (2) Jika $q$ negatif, $b - (-|q|) = b + |q|$. (3) Jika tidak ada suku $x$, berarti koefisiennya $0$!',
      miniExample: {
        question: '$\\lim_{x \\to \\infty}\\left(\\sqrt{4x^2 + 6x - 1} - \\sqrt{4x^2 - 2x + 9}\\right)$',
        instantAnswer: '$a = 4, b = 6, q = -2 \\implies \\frac{6 - (-2)}{2\\sqrt{4}} = \\frac{8}{4} = 2$.',
      },
    },
    {
      id: 'trick-b2-kandang-akar',
      name: 'Trik "Masuk Kandang Akar"',
      tagline: 'Kurung dulu di belakang minus, baru kuadratkan masuk akar!',
      whenToUse:
        'Saat $x \\to \\infty$ berbentuk $\\sqrt{ax^2 + bx + c} - px + q$ atau $\\sqrt{ax^2 + bx + c} - px - q$ (satu berakar, satu tidak).',
      formula: String.raw`-px + q = -(px - q) = -\sqrt{(px - q)^2} = -\sqrt{p^2 x^2 - 2pqx + q^2}`,
      explanation:
        'Selalu keluarkan tanda minus di depan $px$ sehingga tanda konstanta di belakangnya ikut terbalik di dalam kurung. Setelah itu kuadratkan $(px \\mp q)^2$ ke dalam akar dan langsung pakai rumus $\\frac{b - q_{\\text{baru}}}{2\\sqrt{a}}$.',
      pitfall:
        'Jebakan nomor 1 di ujian! Mengubah $-3x + 2$ menjadi $-\\sqrt{(3x + 2)^2}$ adalah SALAH karena $-(3x + 2) = -3x - 2$. Yang benar: $-3x + 2 = -(3x - 2) = -\\sqrt{(3x - 2)^2}$!',
      miniExample: {
        question: '$\\lim_{x \\to \\infty}\\left(\\sqrt{x^2 + 6x} - x + 2\\right)$',
        instantAnswer: '$-x + 2 = -(x - 2) = -\\sqrt{x^2 - 4x + 4} \\implies \\frac{6 - (-4)}{2\\sqrt{1}} = \\frac{10}{2} = 5$.',
      },
    },
  ],
  examples: [
    {
      id: 'ex-b2-1',
      soalRef: 'Kisi-Kisi No. 6',
      title: 'Limit Tak Hingga Fungsi Rasional Polinomial Standar',
      difficulty: 'Dasar',
      problem:
        'Hitung nilai $\\lim_{x \\to \\infty} \\frac{6x^3 - 5x^2 + 4x - 1}{2x^3 + 7x - 9}$. (Bandingkan juga hasilnya jika pangkat tertinggi pembilang adalah $x^2$ atau $x^4$!)',
      fastMethod: {
        summary: 'Trik Raja Pangkat: ambil hanya suku pangkat tertinggi atas dan bawah.',
        estimatedTime: '5 detik',
        steps: [
          {
            title: 'Identifikasi Raja Pangkat Atas & Bawah',
            explanation: 'Pangkat tertinggi pembilang adalah $6x^3$ ($n = 3$) dan penyebut adalah $2x^3$ ($m = 3$).',
            math: String.raw`\lim_{x \to \infty} \frac{6x^3 - 5x^2 + 4x - 1}{2x^3 + 7x - 9} \longrightarrow \frac{6x^3}{2x^3}`,
          },
          {
            title: 'Bandingkan Derajat & Bagi Koefisien',
            explanation: 'Karena derajatnya sama ($n = m = 3$), langsung bagi koefisiennya.',
            math: String.raw`\frac{6x^3}{2x^3} = \frac{6}{2} = 3`,
            tip: 'Perbandingan cepat: jika pembilangnya hanya $6x^2$ ($n < m$), hasilnya langsung $0$; jika pembilangnya $6x^4$ ($n > m$), hasilnya langsung $+\\infty$!',
          },
        ],
      },
      regularMethod: {
        summary: 'Membagi seluruh suku pembilang dan penyebut dengan variabel pangkat tertinggi ($x^3$).',
        estimatedTime: '45 detik',
        steps: [
          {
            title: 'Bagi Semua Suku dengan x³',
            explanation: 'Pangkat tertinggi pada pecahan adalah $x^3$, maka bagi setiap suku dengan $x^3$.',
            math: String.raw`\lim_{x \to \infty} \frac{\frac{6x^3}{x^3} - \frac{5x^2}{x^3} + \frac{4x}{x^3} - \frac{1}{x^3}}{\frac{2x^3}{x^3} + \frac{7x}{x^3} - \frac{9}{x^3}} = \lim_{x \to \infty} \frac{6 - \frac{5}{x} + \frac{4}{x^2} - \frac{1}{x^3}}{2 + \frac{7}{x^2} - \frac{9}{x^3}}`,
          },
          {
            title: 'Terapkan Sifat lim (k/xʳ) = 0',
            explanation: 'Saat $x \\to \\infty$, seluruh pecahan yang masih memuat $x$ di penyebut bernilai $0$.',
            math: String.raw`= \frac{6 - 0 + 0 - 0}{2 + 0 - 0} = \frac{6}{2} = 3`,
          },
        ],
      },
      finalAnswer: '$3$',
      keyTakeaway:
        'Untuk soal polinomial rasional $\\frac{\\infty}{\\infty}$, cukup bandingkan derajat tertinggi: $n < m \\to 0$, $n = m \\to \\frac{a_n}{b_m}$, $n > m \\to \\pm\\infty$.',
    },
    {
      id: 'ex-b2-2',
      soalRef: 'Kisi-Kisi No. 7',
      title: 'Limit Tak Hingga Selisih Dua Akar Kuadrat',
      difficulty: 'Menengah',
      problem:
        'Hitung nilai dari $\\lim_{x \\to \\infty} \\left(\\sqrt{4x^2 + 8x - 3} - \\sqrt{4x^2 - 4x + 5}\\right)$.',
      fastMethod: {
        summary: 'Langsung terapkan rumus kilat $\\frac{b - q}{2\\sqrt{a}}$ setelah memastikan $a = p$.',
        estimatedTime: '8 detik',
        steps: [
          {
            title: 'Baca Koefisien a, b, p, q',
            explanation: 'Dari $\\sqrt{4x^2 + 8x - 3} - \\sqrt{4x^2 - 4x + 5}$, kita peroleh $a = 4$, $b = 8$, $p = 4$, dan $q = -4$. Karena $a = p = 4$, rumus kilat berlaku!',
            math: String.raw`a = p = 4, \qquad b = 8, \qquad q = -4`,
          },
          {
            title: 'Masukkan ke Rumus (b − q) / (2√a)',
            explanation: 'Hati-hati dengan tanda negatif ganda pada $8 - (-4) = 8 + 4$.',
            math: String.raw`L = \frac{b - q}{2\sqrt{a}} = \frac{8 - (-4)}{2\sqrt{4}} = \frac{12}{2 \cdot 2} = \frac{12}{4} = 3`,
            tip: 'Angka $-3$ dan $+5$ di ujung masing-masing akar sama sekali tidak perlu dipikirkan!',
          },
        ],
      },
      regularMethod: {
        summary: 'Mengalikan dengan bentuk sekawan lalu membagi pembilang dan penyebut dengan $x = \\sqrt{x^2}$.',
        estimatedTime: '2 menit',
        steps: [
          {
            title: 'Kalikan dengan Bentuk Sekawan',
            explanation: 'Gunakan $(A - B)(A + B) = A^2 - B^2$ untuk menghilangkan akar di pembilang.',
            math: String.raw`\lim_{x \to \infty} \frac{(4x^2 + 8x - 3) - (4x^2 - 4x + 5)}{\sqrt{4x^2 + 8x - 3} + \sqrt{4x^2 - 4x + 5}}`,
          },
          {
            title: 'Sederhanakan Pembilang',
            explanation: 'Suku $4x^2$ saling menghabiskan, tersisa fungsi linear di pembilang.',
            math: String.raw`= \lim_{x \to \infty} \frac{12x - 8}{\sqrt{4x^2 + 8x - 3} + \sqrt{4x^2 - 4x + 5}}`,
          },
          {
            title: 'Bagi Pembilang dan Penyebut dengan x (atau √x²)',
            explanation: 'Karena $x \\to +\\infty$, maka $x = \\sqrt{x^2}$ masuk ke dalam tanda akar sebagai pembagi $x^2$.',
            math: String.raw`= \lim_{x \to \infty} \frac{12 - \frac{8}{x}}{\sqrt{4 + \frac{8}{x} - \frac{3}{x^2}} + \sqrt{4 - \frac{4}{x} + \frac{5}{x^2}}} = \frac{12 - 0}{\sqrt{4} + \sqrt{4}} = \frac{12}{2 + 2} = 3`,
          },
        ],
      },
      finalAnswer: '$3$',
      keyTakeaway:
        'Rumus $\\frac{b - q}{2\\sqrt{a}}$ sebenarnya adalah bentuk jadi dari perkalian sekawan! Pastikan $a = p$ dan teliti tanda minus pada $q$.',
    },
    {
      id: 'ex-b2-3',
      soalRef: 'Kisi-Kisi No. 7 (Variasi)',
      title: 'Limit Akar Dikurang Non-Akar & Jebakan Tanda Kurung',
      difficulty: 'Menengah',
      problem:
        'Hitung nilai dari $\\lim_{x \\to \\infty} \\left(\\sqrt{9x^2 - 6x + 4} - (3x + 2)\\right)$. (Perhatikan bedanya dengan soal tanpa kurung $-3x + 2$!)',
      fastMethod: {
        summary: 'Gunakan Trik "Masuk Kandang Akar" untuk mengubah $(3x + 2)$ lalu pakai rumus $\\frac{b - q}{2\\sqrt{a}}$.',
        estimatedTime: '15 detik',
        steps: [
          {
            title: 'Masukkan (3x + 2) ke Kandang Akar',
            explanation: 'Karena sudah ada tanda kurung di belakang minus, langsung kuadratkan $(3x + 2)^2 = 9x^2 + 12x + 4$.',
            math: String.raw`\lim_{x \to \infty} \left(\sqrt{9x^2 - 6x + 4} - \sqrt{9x^2 + 12x + 4}\right)`,
            tip: 'Bandingkan! Jika soalnya tertulis $-3x + 2$ TANPA kurung, maka harus dikurung dulu jadi $-(3x - 2) = -\\sqrt{9x^2 - 12x + 4}$ (nilai $q$ berubah tanda!).',
          },
          {
            title: 'Terapkan Rumus (b − q) / (2√a)',
            explanation: 'Kita punya $a = p = 9$, $b = -6$, dan $q = 12$.',
            math: String.raw`L = \frac{-6 - 12}{2\sqrt{9}} = \frac{-18}{2 \cdot 3} = \frac{-18}{6} = -3`,
          },
        ],
      },
      regularMethod: {
        summary: 'Mengalikan bentuk sekawan dengan menganggap $(3x + 2)$ sebagai satu kesatuan suku kedua.',
        estimatedTime: '2 menit',
        steps: [
          {
            title: 'Kalikan dengan Bentuk Sekawan',
            explanation: 'Kalikan dengan $\\frac{\\sqrt{9x^2 - 6x + 4} + (3x + 2)}{\\sqrt{9x^2 - 6x + 4} + (3x + 2)}$.',
            math: String.raw`\lim_{x \to \infty} \frac{(9x^2 - 6x + 4) - (3x + 2)^2}{\sqrt{9x^2 - 6x + 4} + (3x + 2)}`,
          },
          {
            title: 'Jabarkan (3x + 2)² dan Sederhanakan Pembilang',
            explanation: 'Peroleh $(9x^2 - 6x + 4) - (9x^2 + 12x + 4) = -18x$.',
            math: String.raw`= \lim_{x \to \infty} \frac{-18x}{\sqrt{9x^2 - 6x + 4} + 3x + 2}`,
          },
          {
            title: 'Bagi Pembilang & Penyebut dengan x',
            explanation: 'Substitusikan $x \\to \\infty$ setelah membagi dengan $x$.',
            math: String.raw`= \lim_{x \to \infty} \frac{-18}{\sqrt{9 - \frac{6}{x} + \frac{4}{x^2}} + 3 + \frac{2}{x}} = \frac{-18}{3 + 3} = \frac{-18}{6} = -3`,
          },
        ],
      },
      finalAnswer: '$-3$',
      keyTakeaway:
        'Bisa juga dicek cepat secara terpisah: $\\lim_{x\\to\\infty}(\\sqrt{9x^2 - 6x + 4} - 3x) - 2 = \\frac{-6}{2\\sqrt{9}} - 2 = -1 - 2 = -3$. Cara cek ganda yang super ampuh!',
    },
    {
      id: 'ex-b2-4',
      soalRef: 'Kisi-Kisi No. 8',
      title: 'Limit Tak Hingga Polinomial Perkalian Faktor Berpangkat',
      difficulty: 'Menengah',
      problem:
        'Hitung nilai dari $\\lim_{x \\to \\infty} \\frac{(2x - 1)^2(3x + 4)}{(x + 2)(2x^2 - 5)}$.',
      fastMethod: {
        summary: 'Trik Pangkat Kurung Kilat: ambil hanya kepala tiap kurung tanpa menjabarkan polinomial.',
        estimatedTime: '8 detik',
        steps: [
          {
            title: 'Ambil Kepala Setiap Faktor Kurung',
            explanation: 'Buang semua konstanta di dalam kurung: $(2x - 1)^2 \\to (2x)^2$, $(3x + 4) \\to 3x$, $(x + 2) \\to x$, dan $(2x^2 - 5) \\to 2x^2$.',
            math: String.raw`\frac{(2x - 1)^2(3x + 4)}{(x + 2)(2x^2 - 5)} \longrightarrow \frac{(2x)^2 \cdot (3x)}{(x)(2x^2)}`,
          },
          {
            title: 'Kalikan Kepala & Coret Pangkat x',
            explanation: 'Hati-hati: $(2x)^2 = 4x^2$, jangan lupa kuadratkan angka $2$-nya!',
            math: String.raw`= \frac{4x^2 \cdot 3x}{2x^3} = \frac{12x^3}{2x^3} = 6`,
            tip: 'Menghemat minimal 1,5 menit dibanding menjabarkan semua faktor!',
          },
        ],
      },
      regularMethod: {
        summary: 'Menjabarkan seluruh perkalian faktor di pembilang dan penyebut lalu membagi dengan $x^3$.',
        estimatedTime: '2 menit',
        steps: [
          {
            title: 'Jabarkan Pembilang',
            explanation: 'Kuadratkan $(2x - 1)^2 = 4x^2 - 4x + 1$, lalu kalikan dengan $(3x + 4)$.',
            math: String.raw`(4x^2 - 4x + 1)(3x + 4) = 12x^3 + 4x^2 - 13x + 4`,
          },
          {
            title: 'Jabarkan Penyebut',
            explanation: 'Kalikan $(x + 2)(2x^2 - 5)$ suku demi suku.',
            math: String.raw`(x + 2)(2x^2 - 5) = 2x^3 + 4x^2 - 5x - 10`,
          },
          {
            title: 'Bagi dengan x³ dan Evaluasi Limit',
            explanation: 'Bagi setiap suku dengan $x^3$, seluruh suku pecahan menjadi $0$.',
            math: String.raw`\lim_{x \to \infty} \frac{12 + \frac{4}{x} - \frac{13}{x^2} + \frac{4}{x^3}}{2 + \frac{4}{x} - \frac{5}{x^2} - \frac{10}{x^3}} = \frac{12}{2} = 6`,
          },
        ],
      },
      finalAnswer: '$6$',
      keyTakeaway:
        'Pada bentuk pecahan kurung berpangkat saat $x \\to \\infty$, cukup ambil suku kepala tiap kurung dan pangkatkan koefisiennya.',
    },
    {
      id: 'ex-b2-5',
      soalRef: 'Variasi HOTS Bab 2',
      title: 'Limit Tak Hingga Rasional dengan Akar di Pembilang',
      difficulty: 'HOTS',
      problem:
        'Hitung nilai dari $\\lim_{x \\to \\infty} \\frac{\\sqrt{16x^2 + 5x} + 2x}{3x - 1}$.',
      fastMethod: {
        summary: 'Ambil kepala suku di dalam akar ($\\sqrt{16x^2} = 4x$ untuk $x > 0$), lalu jumlahkan koefisien $x$.',
        estimatedTime: '8 detik',
        steps: [
          {
            title: 'Tarik Kepala dari Dalam Akar',
            explanation: 'Saat $x \\to +\\infty$, suku $5x$ jauh lebih kecil daripada $16x^2$, sehingga $\\sqrt{16x^2 + 5x} \\approx \\sqrt{16x^2} = 4x$.',
            math: String.raw`\frac{\sqrt{16x^2 + 5x} + 2x}{3x - 1} \longrightarrow \frac{4x + 2x}{3x}`,
            tip: 'Ingat: untuk $x \\to +\\infty$ nilai $\\sqrt{x^2} = +x$ (positif). Hati-hati jika suatu saat menemui $x \\to -\\infty$, karena $\\sqrt{x^2} = -x$!',
          },
          {
            title: 'Jumlahkan dan Bagi',
            explanation: 'Gabungkan suku sejenis di pembilang lalu coret $x$.',
            math: String.raw`= \frac{6x}{3x} = 2`,
          },
        ],
      },
      regularMethod: {
        summary: 'Membagi pembilang dan penyebut dengan $x$ (masuk ke dalam akar sebagai $x^2$).',
        estimatedTime: '1 menit',
        steps: [
          {
            title: 'Bagi Pembilang & Penyebut dengan x',
            explanation: 'Karena $x > 0$, kita dapat menulis $x = \\sqrt{x^2}$ untuk membagi ekspresi di dalam akar.',
            math: String.raw`\lim_{x \to \infty} \frac{\frac{\sqrt{16x^2 + 5x}}{\sqrt{x^2}} + \frac{2x}{x}}{\frac{3x}{x} - \frac{1}{x}} = \lim_{x \to \infty} \frac{\sqrt{16 + \frac{5}{x}} + 2}{3 - \frac{1}{x}}`,
          },
          {
            title: 'Substitusi Batas x → ∞',
            explanation: 'Setiap suku $\\frac{k}{x}$ bernilai $0$.',
            math: String.raw`= \frac{\sqrt{16 + 0} + 2}{3 - 0} = \frac{4 + 2}{3} = \frac{6}{3} = 2`,
          },
        ],
      },
      finalAnswer: '$2$',
      keyTakeaway:
        'Akar kuadrat dari $x^2$ berderajat sama dengan $x^1$! Jadi pada $x \\to +\\infty$, $\\sqrt{ax^2 + bx + c}$ berperilaku persis seperti $\\sqrt{a}\\,x$.',
    },
  ],
  labTitle: 'Lab Visual: Adu Pangkat & Selisih Akar di Tak Hingga',
  labDescription:
    'Ubah koefisien serta derajat polinomial atau bentuk selisih akar, lalu amati bagaimana kurva $f(x)$ menempel pada asimtot horizontalnya saat $x$ membesar menuju tak hingga.',
};
