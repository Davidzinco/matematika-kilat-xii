import type { ChapterData } from '../types/math';

export const bab1Data: ChapterData = {
  id: 'bab-1',
  number: 1,
  shortTitle: 'Limit Aljabar & Trig',
  title: 'Limit Fungsi Aljabar & Trigonometri di Suatu Titik',
  soalRange: 'Soal No. 1–5',
  accentColor: 'blue',
  overview:
    'Bab ini adalah fondasi kalkulus dan menyumbang 5 soal awal ujian. Kamu akan menguasai cara membaca limit dalam soal cerita, mengecek sambungan fungsi tangga (piecewise), jurus kilat "coret sin/tan" dan kosinus instan saat $x \\to 0$, hingga mengubah limit tak hingga trigonometri lewat pemisalan $y = \\frac{1}{x}$.',
  learningGoals: [
    'Menentukan nilai limit fungsi aljabar dengan substitusi langsung maupun mengatasi bentuk tak tentu $\\frac{0}{0}$ secara kilat.',
    'Menerjemahkan model matematika pada soal cerita limit (suhu, biaya, konsentrasi, kecepatan) dalam hitungan detik.',
    'Menguji eksistensi limit fungsi tangga (piecewise) dan menentukan nilai konstanta agar limit kiri sama dengan limit kanan.',
    'Menyelesaikan limit trigonometri $x \\to 0$ (termasuk $1 - \\cos ax$ dan $\\cos ax - \\cos bx$) menggunakan jurus koefisien instan.',
    'Mengubah limit tak hingga trigonometri ($x \\to \\infty$) menjadi limit menuju nol dengan pemisalan $y = \\frac{1}{x}$.',
    'Menguasai strategi kilat soal AKM (Multiple Response & 3 Pernyataan) dengan mengecek dan mengeliminasi pernyataan yang paling cepat dinilai salah terlebih dahulu.',
  ],
  concepts: [
    {
      id: 'bab1-substitusi-cerita',
      title: 'Substitusi Langsung, Bentuk Tak Tentu 0/0 & Soal Cerita',
      soalRange: 'Soal No. 1, 4, 5',
      summary:
        'Langkah PERTAMA pada semua soal limit di suatu titik $x \\to a$ adalah substitusi langsung $x = a$. Jika langsung keluar angka tentu (termasuk $\\frac{0}{k} = 0$), itulah jawabannya! Baru jika muncul bentuk tak tentu $\\frac{0}{0}$, kita pakai pemfaktoran atau jurus kilat L\'Hôpital.',
      keyFormulas: [
        {
          label: 'Substitusi Langsung (Bentuk Tentu)',
          formula: String.raw`\lim_{x \to a} f(x) = f(a), \quad \text{asalkan penyebut } \neq 0`,
          note: 'Jika hasilnya $\\frac{0}{5} = 0$, itu SUDAH bentuk tentu (bukan tak tentu).',
        },
        {
          label: 'Bentuk Tak Tentu 0/0 (Aljabar)',
          formula: String.raw`\lim_{x \to a} \frac{f(x)}{g(x)} = \frac{0}{0} \implies \text{Faktorkan } (x - a) \text{ atau gunakan L'Hôpital}`,
          note: 'Faktor $(x - a)$ adalah "pembuat nol" yang harus dihilangkan.',
        },
        {
          label: "Aturan L'Hôpital Kilat",
          formula: String.raw`\lim_{x \to a} \frac{f(x)}{g(x)} \xrightarrow{\frac{0}{0}} \lim_{x \to a} \frac{f'(x)}{g'(x)}`,
          note: 'Turunkan pembilang dan penyebut secara TERPISAH (bukan pakai rumus turunan hasil bagi $u/v$).',
        },
      ],
      howToApplySteps: [
        'Pada soal cerita, langsung cari rumus fungsi (misal $T(t)$, $C(x)$, $K(t)$) dan kata kunci "saat mendekati $a$" — abaikan narasi panjang yang tidak memuat angka.',
        'Substitusikan $x = a$ ke penyebut terlebih dahulu. Jika penyebut $\\neq 0$, langsung masukkan $x = a$ ke pembilang dan selesai!',
        'Jika hasil substitusi adalah $\\frac{0}{0}$, pilih jalur tercepat: faktorkan pembuat nol $(x - a)$ atau turunkan pembilang & penyebut (L\'Hôpital) lalu substitusi $x = a$ lagi.',
        'Cek kembali satuan jawaban pada soal cerita (misal juta rupiah, $^\\circ\\text{C}$, mg/L).',
        'Trik AKM (Multiple Response / Complete): jangan cek pernyataan urut dari (1) jika ada pernyataan konseptual singkat — uji dan eliminasi pernyataan yang jelas SALAH dulu untuk memangkas opsi jawaban secara instan!',
      ],
    },
    {
      id: 'bab1-piecewise',
      title: 'Limit Fungsi Tangga (Piecewise Function)',
      soalRange: 'Soal No. 2',
      summary:
        'Fungsi tangga memiliki rumus berbeda di kiri ($x < a$) dan di kanan ($x > a$) titik batas $a$. Limit di $x = a$ dikatakan ADA jika dan hanya jika grafik dari kiri dan kanan menuju ketinggian yang sama persis — nilai titik tepat di $x = a$ tidak memengaruhi limit!',
      keyFormulas: [
        {
          label: 'Syarat Mutlak Limit Ada',
          formula: String.raw`\lim_{x \to a} f(x) = L \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L`,
          note: 'Jika limit kiri $\\neq$ limit kanan, maka $\\lim_{x \\to a} f(x)$ TIDAK ADA.',
        },
        {
          label: 'Pemilihan Cabang Kiri & Kanan',
          formula: String.raw`\lim_{x \to a^-} f(x) \to \text{cabang } x < a, \qquad \lim_{x \to a^+} f(x) \to \text{cabang } x > a`,
          note: 'Nilai $f(a)$ pada cabang khusus $x = a$ sering dipasang sebagai pengecoh — abaikan untuk urusan limit!',
        },
      ],
      howToApplySteps: [
        'Identifikasi titik batas $a$ yang ditanyakan (misal $x \\to 2$).',
        'Hitung limit kiri dengan memasukkan $x = a$ ke rumus cabang $x < a$ (atau $x \\le a$).',
        'Hitung limit kanan dengan memasukkan $x = a$ ke rumus cabang $x > a$ (atau $x \\ge a$).',
        'Jika soal meminta cek eksistensi: bandingkan keduanya (sama = limit ada; beda = limit tidak ada). Jika soal mencari konstanta $k$ atau $p$: langsung samakan hasil cabang kiri = hasil cabang kanan!',
      ],
    },
    {
      id: 'bab1-trig-dasar',
      title: 'Rumus Dasar Limit Trigonometri (x → 0) & Identitas Kosinus',
      soalRange: 'Soal No. 5',
      summary:
        'Untuk sudut mendekati nol ($x \\to 0$), perbandingan sinus dan tangen terhadap sudutnya selalu menyisakan perbandingan koefisien saja. Sementara bentuk kosinus ($1 - \\cos ax$ atau $\\cos ax - \\cos bx$) harus diubah dulu ke sinus kuadrat — atau langsung pakai rumus kilat $\\frac{1}{2}a^2 x^2$!',
      keyFormulas: [
        {
          label: 'Rumus Dasar Sinus & Tangen',
          formula: String.raw`\lim_{x \to 0} \frac{\sin ax}{bx} = \lim_{x \to 0} \frac{\tan ax}{bx} = \lim_{x \to 0} \frac{\sin ax}{\tan bx} = \frac{a}{b}`,
          note: 'Berlaku juga kebalikannya: $\\frac{ax}{\\sin bx} = \\frac{a}{b}$ dan $\\frac{ax}{\\tan bx} = \\frac{a}{b}$.',
        },
        {
          label: 'Identitas Sudut Rangkap (1 − cos ax)',
          formula: String.raw`1 - \cos ax = 2\sin^2\!\left(\frac{a}{2}x\right) \implies \lim_{x \to 0} \frac{1 - \cos ax}{x^2} = \frac{1}{2}a^2`,
          note: 'Jika posisinya terbalik $\\cos ax - 1$, hasilnya menjadi negatif: $-\\frac{1}{2}a^2 x^2$.',
        },
        {
          label: 'Identitas Selisih Dua Kosinus',
          formula: String.raw`\cos ax - \cos bx = -2\sin\!\left(\frac{a+b}{2}x\right)\sin\!\left(\frac{a-b}{2}x\right) \implies \lim_{x \to 0}\frac{\cos ax - \cos bx}{x^2} = \frac{b^2 - a^2}{2}`,
          note: 'Perhatikan urutan kuadratnya: $(b^2 - a^2)$, belakang kuadrat dikurang depan kuadrat!',
        },
      ],
      howToApplySteps: [
        'Pastikan limitnya menuju $0$ ($x \\to 0$). Jika ada $\\cos(kx)$ berdiri sendiri dalam perkalian, langsung ganti dengan $\\cos 0 = 1$.',
        'Ubah semua bentuk $1 - \\cos ax$ menjadi $\\frac{1}{2}a^2 x^2$ (cara cepat) atau $2\\sin^2(\\frac{1}{2}ax)$ (cara reguler).',
        'Pasangkan setiap $\\sin$ atau $\\tan$ dengan faktor $x$ di penyebut/pembilang, lalu ambil rasio koefisiennya.',
        'Hitung perkalian/pembagian koefisiennya dengan teliti.',
      ],
    },
    {
      id: 'bab1-trig-takhingga',
      title: 'Limit Tak Hingga Trigonometri dengan Pemisalan y = 1/x',
      soalRange: 'Soal No. 3',
      summary:
        'Saat $x \\to \\infty$, sudut berbentuk $\\frac{k}{x}$ justru mengecil mendekati $0$. Dengan memisalkan $y = \\frac{1}{x}$, soal limit tak hingga trigonometri seketika berubah menjadi soal limit $y \\to 0$ biasa yang bisa diselesaikan dengan jurus coret $\\sin/\\tan$!',
      keyFormulas: [
        {
          label: 'Transformasi Pemisalan',
          formula: String.raw`y = \frac{1}{x} \iff x = \frac{1}{y}, \qquad x \to \infty \implies y \to 0`,
          note: 'Ganti semua $\\frac{1}{x}$ menjadi $y$, dan semua $x$ di luar menjadi $\\frac{1}{y}$.',
        },
        {
          label: 'Pola Kilat Perkalian Sinus/Tangen',
          formula: String.raw`\lim_{x \to \infty} a x \cdot \sin\!\left(\frac{b}{x}\right) = \lim_{x \to \infty} a x \cdot \tan\!\left(\frac{b}{x}\right) = a \cdot b`,
          note: 'Seolah-olah $x$ di luar mencoret $\\frac{1}{x}$ di dalam sudut.',
        },
        {
          label: 'Pola Kilat Kuadrat & Kosinus',
          formula: String.raw`\lim_{x \to \infty} a x^2 \left(1 - \cos\!\left(\frac{b}{x}\right)\right) = \frac{1}{2} a b^2`,
          note: 'Sama persis dengan rumus kosinus instan $\\frac{1}{2}b^2 y^2$ dibagi $y^2$!',
        },
      ],
      howToApplySteps: [
        'Kenali ciri soal: $x \\to \\infty$ disertai fungsi trigonometri bersudut $\\frac{\\text{angka}}{x}$.',
        'Untuk cara reguler, tulis pemisalan $y = \\frac{1}{x}$ sehingga $x = \\frac{1}{y}$ dan batas berubah menjadi $y \\to 0$.',
        'Untuk cara cepat, langsung terapkan pendekatan $\\sin(\\frac{b}{x}) \\approx \\frac{b}{x}$, $\\tan(\\frac{b}{x}) \\approx \\frac{b}{x}$, $\\cos(\\frac{b}{x}) \\to 1$, dan $1 - \\cos(\\frac{b}{x}) \\approx \\frac{1}{2}(\\frac{b}{x})^2$.',
        'Coret variabel $x$ yang tersisa untuk memperoleh angka akhir.',
      ],
    },
  ],
  fastTricks: [
    {
      id: 'trick-b1-substitusi-lhopital',
      name: "Trik Cek 3 Detik & L'Hôpital Kilat",
      tagline: 'Tembus soal 0/0 tanpa pusing memfaktorkan polinomial',
      whenToUse:
        'Saat $x \\to a$ pada fungsi pecahan aljabar dan hasil substitusi langsung menghasilkan $\\frac{0}{0}$.',
      formula: String.raw`\lim_{x \to a} \frac{f(x)}{g(x)} \xrightarrow{\frac{0}{0}} \lim_{x \to a} \frac{f'(x)}{g'(x)}`,
      explanation:
        'Begitu hasil substitusi awal adalah $\\frac{0}{0}$, jangan habiskan waktu mencari faktor $(x-a)$ kalau angkanya besar. Cukup turunkan pembilang sendiri dan penyebut sendiri, lalu langsung masukkan $x = a$.',
      pitfall:
        'JANGAN pakai L\'Hôpital jika hasil substitusi awal BUKAN $\\frac{0}{0}$! Misalnya $\\lim_{x \\to 2}\\frac{x^2+1}{x+1} = \\frac{5}{3}$. Jika kamu langsung menurunkannya, hasilnya menjadi $\\frac{2(2)}{1} = 4$ — SALAH BESAR!',
      miniExample: {
        question: '$\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$',
        instantAnswer: 'Cek $3 \\to \\frac{0}{0}$. Turunkan atas & bawah: $\\frac{2x}{1} \\to 2(3) = 6$.',
      },
    },
    {
      id: 'trick-b1-sambung-tangga',
      name: 'Trik Sambung Tangga Instan',
      tagline: 'Masukkan titik batas ke atas & bawah, langsung samakan!',
      whenToUse:
        'Pada soal fungsi tangga (piecewise) untuk mengecek apakah limit di $x = a$ ada, atau mencari konstanta $k$/$p$ agar limit ada.',
      formula: String.raw`f_{\text{kiri}}(a) = f_{\text{kanan}}(a) \implies \lim_{x \to a} f(x) \text{ ADA}`,
      explanation:
        'Cukup substitusikan $x = a$ ke rumus cabang $x < a$ dan rumus cabang $x > a$. Jika nilainya sama, itulah nilai limitnya. Jika ada variabel $k$, samakan saja kedua ekspresi itu!',
      pitfall:
        'Sering ada baris tengah bertuliskan "$c$ untuk $x = a$". ABAIKAN baris $x = a$ tersebut! Titik tunggal di $x = a$ hanya memengaruhi kekontinuan, TIDAK memengaruhi nilai limit.',
      miniExample: {
        question: '$f(x) = \\{2x + k \\text{ untuk } x < 3;\\; x^2 - 1 \\text{ untuk } x \\ge 3\\}$, cari $k$ agar limit di $x = 3$ ada.',
        instantAnswer: '$2(3) + k = 3^2 - 1 \\implies 6 + k = 8 \\implies k = 2$.',
      },
    },
    {
      id: 'trick-b1-coret-sin-tan',
      name: 'Trik Coret sin dan tan',
      tagline: 'Ganti sin(kotak) & tan(kotak) langsung jadi isinya saja!',
      whenToUse:
        'Khusus saat $x \\to 0$ (atau isi sudut $\\to 0$) pada bentuk perkalian dan pembagian murni.',
      formula: String.raw`\sin(\square) \to \square, \qquad \tan(\square) \to \square \quad (\text{saat } \square \to 0)`,
      explanation:
        'Karena $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$ dan $\\lim_{u \\to 0} \\frac{\\tan u}{u} = 1$, maka pada operasi perkalian/pembagian murni kamu bisa langsung "mencoret" kata $\\sin$ dan $\\tan$, menyisakan sudutnya saja.',
      pitfall:
        'HATI-HATI pada pengurangan/penjumlahan yang saling meniadakan (contoh $\\frac{\\tan x - \\sin x}{x^3}$: jika dicoret langsung jadi $\\frac{x - x}{x^3} = 0$, padahal jawaban aslinya $\\frac{1}{2}$!). Selain itu, JANGAN coret $\\cos x$, karena $\\cos 0 = 1$, bukan $0$!',
      miniExample: {
        question: '$\\lim_{x \\to 0} \\frac{\\sin 4x \\cdot \\tan 3x}{2x \\cdot \\sin 6x}$',
        instantAnswer: 'Coret $\\sin/\\tan$: $\\frac{4x \\cdot 3x}{2x \\cdot 6x} = \\frac{12}{12} = 1$.',
      },
    },
    {
      id: 'trick-b1-kosinus-instan',
      name: 'Trik Kosinus Instan ½a²x²',
      tagline: 'Lewati langkah 2 sin²(½ax), langsung dapat kuadrat koefisiennya!',
      whenToUse:
        'Saat $x \\to 0$ dan muncul bentuk $1 - \\cos(ax)$, $\\cos(ax) - 1$, atau selisih $\\cos(ax) - \\cos(bx)$.',
      formula: String.raw`1 - \cos(ax) \approx \frac{1}{2}a^2 x^2 \qquad \text{dan} \qquad \cos(ax) - \cos(bx) \approx \frac{1}{2}(b^2 - a^2)x^2`,
      explanation:
        'Daripada repot mengubah ke setengah sudut $2\\sin^2(\\frac{a}{2}x)$ lalu menguadratkan pecahan, cukup pakai "setengah kali koefisien kuadrat kali $x^2$". Waktu pengerjaan langsung turun dari 2 menit jadi 10 detik!',
      pitfall:
        'Perhatikan tanda! Untuk $\\cos(ax) - 1$ hasilnya NEGATIF ($-\\frac{1}{2}a^2 x^2$). Untuk $\\cos(ax) - \\cos(bx)$, ingat rumus "belakang kuadrat dikurang depan kuadrat": $\\frac{1}{2}(b^2 - a^2)x^2$, BUKAN $(a^2 - b^2)$!',
      miniExample: {
        question: '$\\lim_{x \\to 0} \\frac{1 - \\cos 4x}{x \\tan 2x}$',
        instantAnswer: '$\\frac{\\frac{1}{2}(4^2)x^2}{x \\cdot 2x} = \\frac{8x^2}{2x^2} = 4$.',
      },
    },
    {
      id: 'trick-b1-balik-seper-x',
      name: 'Trik Balik 1/x Tanpa Pemisalan Panjang',
      tagline: 'Coret x di luar dengan 1/x di dalam sudut trigonometri seketika',
      whenToUse:
        'Saat $x \\to \\infty$ pada bentuk $ax \\sin(\\frac{b}{x})$, $ax \\tan(\\frac{b}{x})$, atau $ax^2(1 - \\cos(\\frac{b}{x}))$.',
      formula: String.raw`\lim_{x \to \infty} ax \sin\!\left(\frac{b}{x}\right) = ab \qquad \text{dan} \qquad \lim_{x \to \infty} ax^2\!\left(1 - \cos\!\left(\frac{b}{x}\right)\right) = \frac{1}{2}ab^2`,
      explanation:
        'Karena saat $x \\to \\infty$ nilai $\\frac{b}{x} \\to 0$, kamu bisa langsung mencoret $\\sin/\\tan$ sehingga $ax \\cdot \\frac{b}{x} = ab$, dan untuk kosinus $ax^2 \\cdot \\frac{1}{2}(\\frac{b}{x})^2 = \\frac{1}{2}ab^2$.',
      pitfall:
        'Pastikan sudutnya benar-benar menuju $0$ (berbentuk $\\frac{\\text{angka}}{x}$). Jika soalnya $\\lim_{x \\to \\infty} \\sin(x)$ tanpa pecahan $\\frac{1}{x}$, trik ini TIDAK berlaku!',
      miniExample: {
        question: '$\\lim_{x \\to \\infty} 6x \\tan\\!\\left(\\frac{5}{3x}\\right)$',
        instantAnswer: 'Coret $\\tan$: $6x \\cdot \\frac{5}{3x} = 10$.',
      },
    },
  ],
  examples: [
    {
      id: 'ex-b1-1',
      soalRef: 'Kisi-Kisi No. 1',
      title: 'Soal Cerita Pendinginan Kopi (Substitusi Langsung)',
      difficulty: 'Dasar',
      problem:
        'Suhu secangkir kopi (dalam $^\\circ\\text{C}$) yang diletakkan di ruang ber-AC setelah $t$ menit dimodelkan oleh fungsi $T(t) = 24 + \\frac{60}{t + 2}$. Berapakah nilai pendekatan suhu kopi saat waktu mendekati $t = 4$ menit?',
      given: ['Fungsi suhu: $T(t) = 24 + \\frac{60}{t + 2}$', 'Target waktu: $t \\to 4$ menit'],
      fastMethod: {
        summary: 'Cek penyebut di $t = 4$ tidak nol, lalu substitusi kilat dalam satu baris.',
        estimatedTime: '10 detik',
        steps: [
          {
            title: 'Cek Penyebut (Anti Jebakan 0/0)',
            explanation: 'Masukkan $t = 4$ ke penyebut $t + 2$. Hasilnya $4 + 2 = 6 \\neq 0$, artinya aman untuk substitusi langsung!',
            math: String.raw`t + 2 = 4 + 2 = 6 \neq 0`,
          },
          {
            title: 'Substitusi Langsung & Hitung',
            explanation: 'Ganti $t$ dengan $4$ ke seluruh rumus $T(t)$.',
            math: String.raw`\lim_{t \to 4} T(t) = 24 + \frac{60}{4 + 2} = 24 + \frac{60}{6} = 24 + 10 = 34`,
            tip: 'Soal No. 1 biasanya langsung selesai lewat substitusi — jangan buang waktu mencoba memfaktorkan!',
          },
        ],
      },
      regularMethod: {
        summary: 'Menguraikan sifat-sifat limit penjumlahan dan hasil bagi secara formal.',
        estimatedTime: '45 detik',
        steps: [
          {
            title: 'Tuliskan Model Limit',
            explanation: 'Terjemahkan frasa "mendekati $t = 4$ menit" menjadi notasi limit.',
            math: String.raw`\lim_{t \to 4} \left(24 + \frac{60}{t + 2}\right)`,
          },
          {
            title: 'Gunakan Sifat Penjumlahan & Pembagian Limit',
            explanation: 'Pecah limit konstanta dan limit bentuk rasional.',
            math: String.raw`= \lim_{t \to 4} 24 + \frac{\lim_{t \to 4} 60}{\lim_{t \to 4} (t + 2)}`,
          },
          {
            title: 'Evaluasi Masing-Masing Limit',
            explanation: 'Substitusikan $t = 4$ ke penyebut dan sederhanakan.',
            math: String.raw`= 24 + \frac{60}{4 + 2} = 24 + 10 = 34`,
          },
        ],
      },
      finalAnswer: '$34^\\circ\\text{C}$',
      keyTakeaway:
        'Pada soal cerita limit, selalu cek penyebut dulu. Jika penyebut tidak nol saat disubstitusi, jawaban langsung keluar dalam 10 detik.',
    },
    {
      id: 'ex-b1-2',
      soalRef: 'Kisi-Kisi No. 2',
      title: 'Menentukan Konstanta p pada Limit Fungsi Tangga (Piecewise)',
      difficulty: 'Menengah',
      problem:
        'Diketahui fungsi tangga $f(x) = \\begin{cases} 3x + p, & x < 2 \\\\ 10, & x = 2 \\\\ x^2 + 2x - 1, & x > 2 \\end{cases}$. Tentukan nilai $p$ agar $\\lim_{x \\to 2} f(x)$ ada, serta tentukan nilai limitnya!',
      given: [
        'Cabang kiri ($x < 2$): $3x + p$',
        'Nilai titik ($x = 2$): $10$ (pengecoh untuk limit)',
        'Cabang kanan ($x > 2$): $x^2 + 2x - 1$',
      ],
      fastMethod: {
        summary: 'Gunakan Trik Sambung Tangga Instan: abaikan $x = 2$, masukkan $x = 2$ ke cabang atas & bawah lalu samakan.',
        estimatedTime: '15 detik',
        steps: [
          {
            title: 'Abaikan Cabang Khusus x = 2',
            explanation: 'Baris "$10$ untuk $x = 2$" tidak memengaruhi nilai limit. Fokus hanya pada cabang $x < 2$ dan $x > 2$.',
            tip: 'Banyak siswa terkecoh menyamakan $3(2) + p = 10$ — itu syarat kontinu, bukan syarat limit ada!',
          },
          {
            title: 'Sambungkan Cabang Kiri dan Kanan di x = 2',
            explanation: 'Substitusikan $x = 2$ ke cabang atas dan cabang bawah secara bersamaan, lalu samakan.',
            math: String.raw`3(2) + p = 2^2 + 2(2) - 1 \implies 6 + p = 4 + 4 - 1 \implies 6 + p = 7`,
          },
          {
            title: 'Peroleh Nilai p dan Nilai Limit',
            explanation: 'Selesaikan persamaan linear sederhana untuk $p$. Nilai limitnya adalah angka ruas kanan ($7$).',
            math: String.raw`p = 7 - 6 = 1, \qquad \lim_{x \to 2} f(x) = 7`,
          },
        ],
      },
      regularMethod: {
        summary: 'Menghitung limit kiri dan limit kanan secara terpisah berdasarkan definisi eksistensi limit.',
        estimatedTime: '1 menit',
        steps: [
          {
            title: 'Hitung Limit Kiri (x → 2⁻)',
            explanation: 'Karena $x$ mendekati $2$ dari kiri ($x < 2$), gunakan rumus $f(x) = 3x + p$.',
            math: String.raw`\lim_{x \to 2^-} f(x) = \lim_{x \to 2^-} (3x + p) = 3(2) + p = 6 + p`,
          },
          {
            title: 'Hitung Limit Kanan (x → 2⁺)',
            explanation: 'Karena $x$ mendekati $2$ dari kanan ($x > 2$), gunakan rumus $f(x) = x^2 + 2x - 1$.',
            math: String.raw`\lim_{x \to 2^+} f(x) = \lim_{x \to 2^+} (x^2 + 2x - 1) = 4 + 4 - 1 = 7`,
          },
          {
            title: 'Terapkan Syarat Eksistensi Limit',
            explanation: 'Limit ada jika dan hanya jika limit kiri sama dengan limit kanan.',
            math: String.raw`\lim_{x \to 2^-} f(x) = \lim_{x \to 2^+} f(x) \implies 6 + p = 7 \implies p = 1`,
          },
          {
            title: 'Simpulkan Nilai Limit',
            explanation: 'Dengan $p = 1$, baik limit kiri maupun kanan sama-sama bernilai $7$.',
            math: String.raw`\lim_{x \to 2} f(x) = 7`,
          },
        ],
      },
      finalAnswer: '$p = 1$ dan $\\lim_{x \\to 2} f(x) = 7$',
      keyTakeaway:
        'Syarat limit fungsi tangga ada adalah $f_{\\text{kiri}}(a) = f_{\\text{kanan}}(a)$. Jangan pernah terkecoh oleh nilai tunggal tepat di $x = a$.',
    },
    {
      id: 'ex-b1-3',
      soalRef: 'Kisi-Kisi No. 3',
      title: 'Limit Tak Hingga Trigonometri dengan Pemisalan y = 1/x',
      difficulty: 'Menengah',
      problem:
        'Hitunglah nilai dari $\\lim_{x \\to \\infty} 6x \\tan\\!\\left(\\frac{4}{3x}\\right) \\cdot \\cos\\!\\left(\\frac{2}{x}\\right)$.',
      fastMethod: {
        summary: 'Trik Balik $1/x$: coret $\\tan$ langsung dan substitusi $\\cos(0) = 1$.',
        estimatedTime: '10 detik',
        steps: [
          {
            title: 'Cek Sudut Saat x → ∞',
            explanation: 'Saat $x \\to \\infty$, sudut $\\frac{4}{3x} \\to 0$ dan $\\frac{2}{x} \\to 0$. Artinya trik coret $\\tan$ dan $\\cos 0 = 1$ siap dipakai!',
            math: String.raw`\tan\!\left(\frac{4}{3x}\right) \to \frac{4}{3x}, \qquad \cos\!\left(\frac{2}{x}\right) \to \cos 0 = 1`,
          },
          {
            title: 'Coret x dan Kalikan Koefisien',
            explanation: 'Variabel $x$ di pembilang dan penyebut langsung saling menghabiskan.',
            math: String.raw`6x \cdot \frac{4}{3x} \cdot 1 = \frac{24}{3} = 8`,
            tip: 'Jangan lupa faktor $\\cos(2/x)$ berubah jadi $1$, bukan $0$ dan bukan $2/x$!',
          },
        ],
      },
      regularMethod: {
        summary: 'Melakukan pemisalan resmi $y = \\frac{1}{x}$ sehingga batas berubah menjadi $y \\to 0$.',
        estimatedTime: '1,5 menit',
        steps: [
          {
            title: 'Buat Pemisalan y = 1/x',
            explanation: 'Ubah variabel $x$ menjadi $y$ agar batas tak hingga berubah menjadi menuju nol.',
            math: String.raw`\text{Misal } y = \frac{1}{x} \implies x = \frac{1}{y}. \quad \text{Saat } x \to \infty, \text{ maka } y \to 0.`,
          },
          {
            title: 'Substitusi ke Bentuk Limit',
            explanation: 'Gantikan $x$ dengan $\\frac{1}{y}$ dan setiap $\\frac{1}{x}$ dengan $y$.',
            math: String.raw`\lim_{y \to 0} 6\left(\frac{1}{y}\right) \tan\!\left(\frac{4}{3}y\right) \cdot \cos(2y) = \lim_{y \to 0} \left(6 \cdot \frac{\tan\!\left(\frac{4}{3}y\right)}{y} \cdot \cos(2y)\right)`,
          },
          {
            title: 'Gunakan Rumus Dasar Limit Trigonometri',
            explanation: 'Pecah menjadi hasil kali dua limit yang masing-masing ada nilainya.',
            math: String.raw`= 6 \cdot \left(\lim_{y \to 0} \frac{\tan\!\left(\frac{4}{3}y\right)}{y}\right) \cdot \left(\lim_{y \to 0} \cos(2y)\right) = 6 \cdot \frac{4}{3} \cdot \cos 0 = 8 \cdot 1 = 8`,
          },
        ],
      },
      finalAnswer: '$8$',
      keyTakeaway:
        'Pemisalan $y = \\frac{1}{x}$ membuat limit $x \\to \\infty$ berubah menjadi $y \\to 0$. Untuk soal pilihan ganda, langsung coret $\\sin/\\tan$ dan ganti $\\cos(k/x)$ dengan $1$.',
    },
    {
      id: 'ex-b1-4',
      soalRef: 'Kisi-Kisi No. 4',
      title: 'Soal Cerita Biaya Rata-Rata Bentuk Tak Tentu 0/0',
      difficulty: 'Menengah',
      problem:
        'Biaya rata-rata produksi (dalam juta rupiah) untuk menghasilkan $x$ unit komponen elektronik dimodelkan oleh $C(x) = \\frac{x^2 + 2x - 15}{x^2 - 9}$. Tentukan nilai pendekatan biaya rata-rata saat jumlah produksi mendekati $x = 3$ unit!',
      given: ['Fungsi biaya rata-rata: $C(x) = \\frac{x^2 + 2x - 15}{x^2 - 9}$', 'Target produksi: $x \\to 3$ unit'],
      fastMethod: {
        summary: 'Cek $x = 3$ menghasilkan $\\frac{0}{0}$, lalu tembak langsung pakai L\'Hôpital Kilat.',
        estimatedTime: '15 detik',
        steps: [
          {
            title: 'Verifikasi Bentuk 0/0',
            explanation: 'Substitusi $x = 3$: pembilang $3^2 + 2(3) - 15 = 0$ dan penyebut $3^2 - 9 = 0$. Terbukti bentuk $\\frac{0}{0}$!',
            math: String.raw`\frac{9 + 6 - 15}{9 - 9} = \frac{0}{0}`,
          },
          {
            title: "Turunkan Atas & Bawah (L'Hôpital Kilat)",
            explanation: 'Turunan $x^2 + 2x - 15$ adalah $2x + 2$, turunan $x^2 - 9$ adalah $2x$. Langsung masukkan $x = 3$.',
            math: String.raw`\lim_{x \to 3} \frac{2x + 2}{2x} = \frac{2(3) + 2}{2(3)} = \frac{8}{6} = \frac{4}{3}`,
            tip: 'Lebih cepat dan anti-salah tanda dibanding mencari faktor kuadrat!',
          },
        ],
      },
      regularMethod: {
        summary: 'Memfaktorkan pembilang dan penyebut untuk mencoret faktor pembuat nol $(x - 3)$.',
        estimatedTime: '1 menit',
        steps: [
          {
            title: 'Cek Substitusi Langsung',
            explanation: 'Substitusi $x = 3$ menghasilkan $\\frac{0}{0}$ (bentuk tak tentu), sehingga perlu pemfaktoran.',
            math: String.raw`\lim_{x \to 3} \frac{x^2 + 2x - 15}{x^2 - 9} = \frac{0}{0}`,
          },
          {
            title: 'Faktorkan Pembilang & Penyebut',
            explanation: 'Cari dua bilangan berjumlah $2$ dan hasil kali $-15$ (yaitu $+5$ dan $-3$), serta gunakan $a^2 - b^2 = (a-b)(a+b)$.',
            math: String.raw`= \lim_{x \to 3} \frac{(x - 3)(x + 5)}{(x - 3)(x + 3)}`,
          },
          {
            title: 'Coret Pembuat Nol (x − 3) lalu Substitusi',
            explanation: 'Karena $x \\to 3$ berarti $x \\neq 3$, faktor $(x - 3)$ boleh dicoret.',
            math: String.raw`= \lim_{x \to 3} \frac{x + 5}{x + 3} = \frac{3 + 5}{3 + 3} = \frac{8}{6} = \frac{4}{3}`,
          },
        ],
      },
      finalAnswer: '$\\frac{4}{3}$ juta rupiah',
      keyTakeaway:
        'Jika soal cerita aljabar menghasilkan $\\frac{0}{0}$, L\'Hôpital (turunkan atas & bawah terpisah) memberi hasil identik dengan pemfaktoran dalam seperempat waktu.',
    },
    {
      id: 'ex-b1-5',
      soalRef: 'Kisi-Kisi No. 5',
      title: 'Limit Trigonometri Redaman Pegas (1 − cos ax & tan bx)',
      difficulty: 'Menengah',
      problem:
        'Pada analisis redaman pegas, rasio simpangan terhadap waktu $t$ saat $t \\to 0$ dinyatakan oleh $\\lim_{t \\to 0} \\frac{1 - \\cos 6t}{2t \\tan 3t}$. Tentukan nilai limit tersebut!',
      fastMethod: {
        summary: 'Gabungkan Trik Kosinus Instan $\\frac{1}{2}a^2 t^2$ dan Trik Coret $\\tan$.',
        estimatedTime: '10 detik',
        steps: [
          {
            title: 'Ubah 1 − cos 6t dan Coret tan 3t',
            explanation: 'Ganti $1 - \\cos 6t \\approx \\frac{1}{2}(6^2)t^2 = 18t^2$ dan ganti $\\tan 3t \\to 3t$.',
            math: String.raw`\frac{1 - \cos 6t}{2t \tan 3t} \longrightarrow \frac{\frac{1}{2}(6^2)t^2}{2t \cdot (3t)} = \frac{18t^2}{6t^2}`,
          },
          {
            title: 'Coret t² dan Sederhanakan',
            explanation: 'Langsung bagi koefisiennya!',
            math: String.raw`\frac{18t^2}{6t^2} = 3`,
            tip: 'Cek derajat $t$: atas $t^2$, bawah $t \\cdot t = t^2$. Karena derajatnya sama, hasilnya pasti bilangan real tak nol!',
          },
        ],
      },
      regularMethod: {
        summary: 'Mengubah $1 - \\cos 6t$ menggunakan identitas sudut rangkap $2\\sin^2(3t)$ lalu memecah pecahan.',
        estimatedTime: '1,5 menit',
        steps: [
          {
            title: 'Terapkan Identitas 1 − cos 2θ = 2 sin² θ',
            explanation: 'Untuk sudut $6t$, setengah sudutnya adalah $3t$, sehingga $1 - \\cos 6t = 2\\sin^2(3t)$.',
            math: String.raw`\lim_{t \to 0} \frac{2\sin^2(3t)}{2t \tan(3t)}`,
          },
          {
            title: 'Uraikan sin²(3t) dan Pasangkan',
            explanation: 'Pisahkan $\\sin^2(3t) = \\sin(3t) \\cdot \\sin(3t)$ agar berpasangan dengan $t$ dan $\\tan(3t)$.',
            math: String.raw`= \frac{2}{2} \cdot \left(\lim_{t \to 0} \frac{\sin 3t}{t}\right) \cdot \left(\lim_{t \to 0} \frac{\sin 3t}{\tan 3t}\right)`,
          },
          {
            title: 'Hitung Nilai Limit Dasar',
            explanation: 'Substitusi rasio koefisien untuk masing-masing faktor.',
            math: String.raw`= 1 \cdot 3 \cdot \frac{3}{3} = 3`,
          },
        ],
      },
      finalAnswer: '$3$',
      keyTakeaway:
        'Setiap melihat $1 - \\cos(ax)$ di limit $x \\to 0$, otakmu otomatis menggantinya dengan $\\frac{1}{2}a^2 x^2$.',
    },
    {
      id: 'ex-b1-6',
      soalRef: 'Variasi HOTS Bab 1',
      title: 'Limit Selisih Dua Kosinus (cos ax − cos bx)',
      difficulty: 'HOTS',
      problem:
        'Tentukan nilai dari $\\lim_{x \\to 0} \\frac{\\cos 2x - \\cos 6x}{4x \\tan 2x}$.',
      fastMethod: {
        summary: 'Gunakan rumus kilat $\\cos ax - \\cos bx \\approx \\frac{1}{2}(b^2 - a^2)x^2$ dan coret $\\tan 2x$.',
        estimatedTime: '12 detik',
        steps: [
          {
            title: 'Terapkan Rumus Kilat Selisih Kosinus',
            explanation: 'Di sini $a = 2$ dan $b = 6$. Ingat: belakang kuadrat dikurang depan kuadrat ($b^2 - a^2$)!',
            math: String.raw`\cos 2x - \cos 6x \approx \frac{1}{2}(6^2 - 2^2)x^2 = \frac{1}{2}(36 - 4)x^2 = 16x^2`,
            tip: 'Jangan sampai terbalik jadi $2^2 - 6^2$! Ingat: semakin besar sudut di dekat 0, nilai $\\cos$-nya makin kecil, jadi $\\cos 2x > \\cos 6x$ (hasilnya positif).',
          },
          {
            title: 'Coret tan 2x dan Bagi Koefisien',
            explanation: 'Penyebut $4x \\tan 2x$ menjadi $4x \\cdot 2x = 8x^2$.',
            math: String.raw`\frac{16x^2}{4x \cdot 2x} = \frac{16x^2}{8x^2} = 2`,
          },
        ],
      },
      regularMethod: {
        summary: 'Menggunakan rumus selisih kosinus menjadi perkalian sinus $-2\\sin\\frac{A+B}{2}\\sin\\frac{A-B}{2}$.',
        estimatedTime: '2 menit',
        steps: [
          {
            title: 'Ubah Selisih Kosinus Menjadi Perkalian Sinus',
            explanation: 'Gunakan identitas $\\cos A - \\cos B = -2\\sin\\frac{A+B}{2}\\sin\\frac{A-B}{2}$.',
            math: String.raw`\cos 2x - \cos 6x = -2\sin\!\left(\frac{2x + 6x}{2}\right)\sin\!\left(\frac{2x - 6x}{2}\right) = -2\sin(4x)\sin(-2x)`,
          },
          {
            title: 'Sederhanakan Sifat Fungsi Ganjil sin(−θ) = −sin θ',
            explanation: 'Tanda negatif saling menghilangkan.',
            math: String.raw`-2\sin(4x)(-\sin 2x) = 2\sin(4x)\sin(2x)`,
          },
          {
            title: 'Substitusi ke Limit & Pasangkan Faktor',
            explanation: 'Bagi dengan $4x \\tan 2x$ lalu gunakan rumus dasar limit trigonometri.',
            math: String.raw`\lim_{x \to 0} \frac{2\sin 4x \sin 2x}{4x \tan 2x} = \frac{2}{4} \cdot \left(\lim_{x \to 0}\frac{\sin 4x}{x}\right) \cdot \left(\lim_{x \to 0}\frac{\sin 2x}{\tan 2x}\right) = \frac{1}{2} \cdot 4 \cdot 1 = 2`,
          },
        ],
      },
      finalAnswer: '$2$',
      keyTakeaway:
        'Rumus $\\cos ax - \\cos bx \\approx \\frac{1}{2}(b^2 - a^2)x^2$ memangkas 4 baris identitas trigonometri panjang menjadi 1 baris hitung cepat.',
    },
  ],
  labTitle: 'Lab Visual: Limit Fungsi Tangga & Trigonometri',
  labDescription:
    'Geser nilai $x$ mendekati titik batas secara interaktif untuk melihat apakah cabang kiri dan kanan bertemu, serta amati mengapa $\\frac{\\sin(ax)}{bx} \\to \\frac{a}{b}$ saat $x \\to 0$.',
};
