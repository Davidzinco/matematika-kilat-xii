import type { ChapterData } from '../types/math';

export const bab4Data: ChapterData = {
  id: 'bab-4',
  number: 4,
  shortTitle: 'Irisan Kerucut: Elips',
  title: 'Irisan Kerucut: Elips, Garis Singgung & Astronomi',
  soalRange: 'Soal No. 21–25',
  accentColor: 'rose',
  overview:
    'Bab penutup ujian yang penuh pola visual dan sangat mudah dikuasai jika kamu paham trik bacanya! Mulai dari membedakan elips tidur (horizontal) vs berdiri (vertikal) dalam 2 detik, menghitung fokus dengan tripel Pythagoras, menulis garis singgung dengan metode "Bagi Adil", hingga membongkar soal lintasan planet Hukum I Kepler (perihelion & aphelion).',
  learningGoals: [
    'Membedakan elips horizontal dan vertikal serta membaca pusat, sumbu mayor/minor, fokus, dan eksentrisitas secara instan.',
    'Mengubah persamaan umum elips ke bentuk baku dengan cepat.',
    'Menentukan persamaan garis singgung (PGS) melalui titik pada elips menggunakan Metode Bagi Adil.',
    'Menentukan PGS elips pusat $(h, k)$ yang sejajar atau tegak lurus garis tertentu.',
    'Menyusun persamaan elips dari unsur-unsurnya serta memecahkan soal astronomi Hukum I Kepler (Perihelion & Aphelion).'
  ],
  concepts: [
    {
      id: 'bab4-c1',
      title: 'Persamaan Baku Elips Pusat (0,0) dan (h,k)',
      soalRange: 'Soal No. 21, 24',
      summary:
        'Elips adalah tempat kedudukan titik-titik yang jumlah jaraknya terhadap dua titik tetap (fokus) selalu konstan sebesar $2a$. Dalam persamaan baku elips, selalu berlaku syarat mutlak $a > b > 0$: angka penyebut terbesar adalah $a^2$ dan menentukan arah sumbu panjang (mayor).',
      keyFormulas: [
        {
          label: 'Elips Horizontal (Tidur, a² di bawah x)',
          formula: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\qquad \\text{dan} \\qquad \\frac{(x - h)^2}{a^2} + \\frac{(y - k)^2}{b^2} = 1',
          note: 'Sumbu mayor sejajar sumbu-$X$, pusat di $(0,0)$ atau $(h,k)$.'
        },
        {
          label: 'Elips Vertikal (Berdiri, a² di bawah y)',
          formula: '\\frac{x^2}{b^2} + \\frac{y^2}{a^2} = 1 \\qquad \\text{dan} \\qquad \\frac{(x - h)^2}{b^2} + \\frac{(y - k)^2}{a^2} = 1',
          note: 'Sumbu mayor sejajar sumbu-$Y$, selalu ingat $a^2 > b^2$.'
        },
        {
          label: 'Hubungan a, b, dan c pada Elips',
          formula: 'c^2 = a^2 - b^2 \\iff a^2 = b^2 + c^2',
          note: 'Di elips, $a$ selalu menjadi sisi terpanjang (hipotenusa segitiga siku-siku $b, c, a$).'
        }
      ],
      howToApplySteps: [
        'Pastikan ruas kanan persamaan sudah bernilai $1$. Jika masih berbentuk $px^2 + qy^2 = r$, bagi semua suku dengan $r$.',
        'Jika berbentuk persamaan umum $Ax^2 + By^2 + Cx + Dy + E = 0$, kelompokkan suku $x$ dan $y$ lalu lengkapi kuadrat sempurna.',
        'Bandingkan kedua penyebut: penyebut yang lebih besar PASTI $a^2$, dan yang lebih kecil adalah $b^2$.',
        'Tentukan pusat $(h, k)$ dari pembuat nol $(x - h)$ dan $(y - k)$ (hati-hati tanda berlawanan: $(x + 2)$ berarti $h = -2$!).'
      ]
    },
    {
      id: 'bab4-c2',
      title: 'Unsur-Unsur Elips & Aplikasi Astronomi Hukum I Kepler',
      soalRange: 'Soal No. 21, 24, 25',
      summary:
        'Setiap unsur elips (puncak, fokus, panjang sumbu, kelonjongan/eksentrisitas) bergerak mengikuti arah sumbu mayornya. Hukum I Kepler menyatakan bahwa orbit setiap planet berbentuk elips dengan Matahari berada di salah satu fokusnya.',
      keyFormulas: [
        {
          label: 'Panjang Sumbu & Eksentrisitas',
          formula: '\\text{Mayor} = 2a, \\qquad \\text{Minor} = 2b, \\qquad e = \\frac{c}{a} \\; (0 < e < 1)',
          note: 'Semakin dekat $e$ ke $0$ semakin bulat; semakin dekat ke $1$ semakin lonjong.'
        },
        {
          label: 'Koordinat Fokus & Puncak Mayor',
          formula: '\\text{Horizontal: } F(h \\pm c, k), \\; P(h \\pm a, k) \\quad \\Big| \\quad \\text{Vertikal: } F(h, k \\pm c), \\; P(h, k \\pm a)',
          note: 'Fokus dan puncak mayor selalu bergeser pada koordinat yang sama dengan posisi $a^2$.'
        },
        {
          label: 'Hukum I Kepler: Perihelion & Aphelion',
          formula: '\\text{Perihelion } (P) = a - c = a(1 - e), \\qquad \\text{Aphelion } (A) = a + c = a(1 + e)',
          note: 'Perihelion = jarak terdekat planet ke Matahari; Aphelion = jarak terjauh planet ke Matahari.'
        }
      ],
      howToApplySteps: [
        'Tentukan orientasi elips (horizontal atau vertikal) serta nilai $a$, $b$, dan $c = \\sqrt{a^2 - b^2}$.',
        'Untuk koordinat fokus, geser koordinat pusat sejauh $\\pm c$ searah sumbu mayor ($x$ jika horizontal, $y$ jika vertikal).',
        'Untuk soal astronomi, identifikasi nilai Perihelion ($P$, jarak terdekat) dan Aphelion ($A$, jarak terjauh).',
        'Gunakan hubungan $a = \\frac{A+P}{2}$, $c = \\frac{A-P}{2}$, $b = \\sqrt{A \\cdot P}$, dan $e = \\frac{c}{a}$ untuk memperoleh seluruh parameter orbit.'
      ]
    },
    {
      id: 'bab4-c3',
      title: 'Persamaan Garis Singgung (PGS) melalui Titik pada Elips',
      soalRange: 'Soal No. 22',
      summary:
        'Jika titik $(x_1, y_1)$ terletak TEPAT PADA kurva elips, persamaan garis singgungnya tidak perlu dicari dengan turunan implisit yang panjang — cukup pecah bentuk kuadratnya menggunakan Metode Bagi Adil.',
      keyFormulas: [
        {
          label: 'PGS Pusat (0,0) di Titik (x₁, y₁)',
          formula: '\\frac{x_1 x}{a^2} + \\frac{y_1 y}{b^2} = 1 \\quad \\text{(horizontal)} \\qquad \\text{atau} \\qquad \\frac{x_1 x}{b^2} + \\frac{y_1 y}{a^2} = 1 \\quad \\text{(vertikal)}',
          note: 'Pada bentuk tanpa pecahan $px^2 + qy^2 = r$, langsung tulis $p x_1 x + q y_1 y = r$!'
        },
        {
          label: 'PGS Pusat (h,k) di Titik (x₁, y₁)',
          formula: '\\frac{(x_1 - h)(x - h)}{a^2} + \\frac{(y_1 - k)(y - k)}{b^2} = 1',
          note: 'Berlaku sama untuk elips vertikal dengan posisi $a^2$ dan $b^2$ menyesuaikan persamaan elips.'
        }
      ],
      howToApplySteps: [
        'Verifikasi sekilas bahwa titik $(x_1, y_1)$ benar-benar memenuhi persamaan elips (ruas kiri = ruas kanan).',
        'Terapkan Metode Bagi Adil: ganti $x^2 \\to x_1 x$ dan $y^2 \\to y_1 y$ (atau $(x-h)^2 \\to (x_1-h)(x-h)$).',
        'Kalikan kedua ruas dengan KPK penyebut (atau bagi dengan FPB koefisien) untuk menyederhanakan ke bentuk rapi $Ax + By = C$.'
      ]
    },
    {
      id: 'bab4-c4',
      title: 'Persamaan Garis Singgung (PGS) Bergradien m pada Pusat (h,k)',
      soalRange: 'Soal No. 23',
      summary:
        'Untuk setiap kemiringan (gradien) $m$, sebuah elips selalu memiliki tepat DUA garis singgung yang saling sejajar (ditandai dengan tanda $\\pm$). Gradien $m$ biasanya diberikan secara tidak langsung lewat syarat sejajar atau tegak lurus terhadap suatu garis lurus.',
      keyFormulas: [
        {
          label: 'PGS Elips Horizontal Pusat (h,k) Bergradien m',
          formula: 'y - k = m(x - h) \\pm \\sqrt{a^2 m^2 + b^2}',
          note: 'Perhatikan: yang menempel dengan $m^2$ selalu penyebutnya $x$ (yaitu $a^2$ pada elips horizontal).'
        },
        {
          label: 'PGS Elips Vertikal Pusat (h,k) Bergradien m',
          formula: 'y - k = m(x - h) \\pm \\sqrt{b^2 m^2 + a^2}',
          note: 'Penyebut $x$ sekarang adalah $b^2$, sehingga yang dikali $m^2$ adalah $b^2$!'
        },
        {
          label: 'Hubungan Gradien Garis Sejajar & Tegak Lurus',
          formula: 'Ax + By + C = 0 \\implies m = -\\frac{A}{B}; \\qquad m_{\\parallel} = m, \\qquad m_{\\perp} = -\\frac{1}{m}',
          note: 'Cek kata kunci soal: "sejajar" pakai $m$ yang sama; "tegak lurus" balik pecahan lalu ganti tanda.'
        }
      ],
      howToApplySteps: [
        'Tentukan gradien garis acuan $m = -\\frac{A}{B}$, lalu sesuaikan jika sejajar ($m_{\\text{PGS}} = m$) atau tegak lurus ($m_{\\text{PGS}} = -\\frac{1}{m}$).',
        'Baca pusat $(h, k)$, penyebut di bawah $x$ ($p_x$), dan penyebut di bawah $y$ ($p_y$) dari bentuk baku elips.',
        'Masukkan ke rumus universal $y - k = m(x - h) \\pm \\sqrt{p_x m^2 + p_y}$ (aman untuk horizontal maupun vertikal!).',
        'Jabarkan dua persamaan garis untuk tanda $+$ dan $-$, lalu cocokkan bentuknya dengan pilihan jawaban.'
      ]
    }
  ],
  fastTricks: [
    {
      id: 'bab4-t1',
      name: 'Trik "Penyebut Besar = Bosnya (a²)"',
      tagline: 'Tentukan orientasi elips dan nilai a, b dalam 2 detik tanpa bingung tertukar',
      whenToUse:
        'Setiap kali kamu melihat persamaan elips baku $\\frac{x^2}{p} + \\frac{y^2}{q} = 1$ atau bentuk $px^2 + qy^2 = r$.',
      formula:
        'a^2 = \\max(p, q) \\quad \\Big| \\quad a^2 \\text{ di bawah } x \\implies \\text{Horizontal (Tidur)}, \\quad a^2 \\text{ di bawah } y \\implies \\text{Vertikal (Berdiri)}',
      explanation:
        'Jangan pernah menghafal "$a^2$ selalu di kiri"! Di elips, $a^2$ adalah penyebut yang PALING BESAR. Jika yang besar di bawah $x$, elipsnya memanjang ke samping (horizontal). Jika yang besar di bawah $y$, elipsnya memanjang ke atas (vertikal). Untuk $px^2 + qy^2 = r$, cukup bagi langsung dengan $r$.',
      pitfall:
        'Pada bentuk $16x^2 + 9y^2 = 144$, jangan tertipu angka $16$ di depan $x^2$! Setelah dibagi $144$, ia justru menjadi $\\frac{x^2}{9} + \\frac{y^2}{16} = 1$, sehingga penyebut terbesarnya $16$ ada di bawah $y$ (VERTIKAL)!',
      miniExample: {
        question: 'Tentukan orientasi, $a$, dan $b$ dari elips $16x^2 + 9y^2 = 144$.',
        instantAnswer: 'Bagi $144 \\implies \\frac{x^2}{9} + \\frac{y^2}{16} = 1$. Penyebut besar $16$ di bawah $y \\implies$ Vertikal, $a = 4$, $b = 3$.'
      }
    },
    {
      id: 'bab4-t2',
      name: 'Trik Tripel Pythagoras Fokus Elips',
      tagline: 'Tebak jarak fokus c tanpa menguadratkan angka ratusan',
      whenToUse:
        'Saat mencari $c$ dari $a$ dan $b$ (atau mencari $a$ / $b$ dari dua unsur lainnya) pada elips.',
      formula:
        'b^2 + c^2 = a^2 \\implies \\text{Tripel klasik: } (3, 4, 5), \\; (5, 12, 13), \\; (8, 15, 17), \\; (6, 8, 10), \\; (9, 12, 15)',
      explanation:
        'Karena $a$ selalu menjadi sisi miring terpanjang di persamaan $b^2 + c^2 = a^2$, sebagian besar soal ujian menggunakan tripel Pythagoras! Begitu melihat $a = 13$ dan $b = 12$, langsung tahu $c = 5$ tanpa perlu menghitung $\\sqrt{169 - 144}$.',
      pitfall:
        'Jangan sampai terbalik dengan hiperbola! Di **elips**, $c^2 = a^2 - b^2$ (sehingga $c < a$ dan $e < 1$). Di hiperbola barulah $c^2 = a^2 + b^2$.',
      miniExample: {
        question: 'Tentukan koordinat fokus elips $\\frac{x^2}{169} + \\frac{y^2}{144} = 1$.',
        instantAnswer: '$a = 13, b = 12 \\xrightarrow{\\text{tripel } 5,12,13} c = 5$. Karena horizontal, fokus di $(\\pm 5, 0)$.'
      }
    },
    {
      id: 'bab4-t3',
      name: 'Trik Astronomi Kepler Kilat dari Perihelion (P) & Aphelion (A)',
      tagline: 'P = Pendek (a - c), A = Ajauh (a + c) — bongkar semua parameter orbit dalam 10 detik',
      whenToUse:
        'Pada semua soal astronomi lintasan planet, satelit, atau komet yang menyebutkan jarak terdekat (perihelion/perigee) dan terjauh (aphelion/apogee).',
      formula:
        'a = \\frac{A + P}{2}, \\qquad c = \\frac{A - P}{2}, \\qquad e = \\frac{A - P}{A + P}, \\qquad b = \\sqrt{A \\cdot P}',
      explanation:
        'Ingat singkatan gampang: **P = Pendek ($a - c$)** dan **A = Ajauh ($a + c$)**. Dari kedua persamaan itu, setengah sumbu mayor $a$ adalah rata-rata $A$ dan $P$, jarak fokus $c$ adalah setengah selisihnya, dan setengah sumbu minor $b$ adalah akar perkaliannya (karena $A \\cdot P = (a+c)(a-c) = a^2 - c^2 = b^2$)!',
      pitfall:
        'Pastikan satuan jarak $A$ dan $P$ sudah sama (misal sama-sama dalam Satuan Astronomi / SA atau juta km). Jika soal menyebut "jarak dari permukaan bumi" untuk satelit, tambahkan jari-jari bumi $R$ dulu sebelum menghitung $A$ dan $P$ dari pusat bumi.',
      miniExample: {
        question: 'Orbit planet memiliki perihelion $P = 4\\text{ SA}$ dan aphelion $A = 16\\text{ SA}$. Cari $a, c, b,$ dan $e$.',
        instantAnswer: '$a = \\frac{16+4}{2} = 10$, $c = \\frac{16-4}{2} = 6$, $b = \\sqrt{16 \\cdot 4} = 8$, dan $e = \\frac{6}{10} = 0{,}6$.'
      }
    },
    {
      id: 'bab4-t4',
      name: 'Trik "Bagi Adil" PGS Elips',
      tagline: 'Tulis persamaan garis singgung tanpa turunan implisit — cukup pecah kuadratnya!',
      whenToUse:
        'Saat diminta PGS elips yang melalui titik $(x_1, y_1)$ yang terletak PADA elips.',
      formula:
        'x^2 \\longrightarrow x_1 x, \\qquad y^2 \\longrightarrow y_1 y, \\qquad (x - h)^2 \\longrightarrow (x_1 - h)(x - h)',
      explanation:
        'Seperti membagi dua faktor kembar secara adil: satu faktor diisi koordinat titik $(x_1, y_1)$, satu faktor lagi tetap variabel $(x, y)$. Jika elips masih dalam bentuk $px^2 + qy^2 = r$, langsung tulis $px_1 x + qy_1 y = r$ tanpa perlu dibagi $r$ dulu!',
      pitfall:
        'Metode Bagi Adil HANYA sah jika titik $(x_1, y_1)$ terletak tepat PADA elips! Selalu lakukan cek kilat substitusi $(x_1, y_1)$ ke persamaan elips selama 3 detik.',
      miniExample: {
        question: 'Tentukan PGS elips $4x^2 + 9y^2 = 72$ di titik $(3, 2)$.',
        instantAnswer: 'Cek: $4(9) + 9(4) = 72$ (pas!). Bagi adil: $4(3x) + 9(2y) = 72 \\implies 12x + 18y = 72 \\implies 2x + 3y = 12$.'
      }
    },
    {
      id: 'bab4-t5',
      name: 'Trik Anti-Tertukar PGS Bergradien m (Pusat h,k)',
      tagline: 'Satu rumus universal yang kebal tertukar antara elips horizontal dan vertikal',
      whenToUse:
        'Saat mencari PGS elips pusat $(h,k)$ yang diketahui gradiennya $m$, sejajar garis $Ax+By+C=0$, atau tegak lurus suatu garis.',
      formula:
        'm = -\\frac{A}{B}, \\qquad y - k = m(x - h) \\pm \\sqrt{(\\text{penyebut } x) \\cdot m^2 + (\\text{penyebut } y)}',
      explanation:
        'Daripada pusing menghafal kapan $a^2 m^2 + b^2$ dan kapan $b^2 m^2 + a^2$, ingat satu aturan visual saja: **penyebut di bawah $x$ SELALU dikali $m^2$**, lalu ditambah **penyebut di bawah $y$**! Dijamin 100% akurat baik untuk elips tidur maupun berdiri.',
      pitfall:
        'Jangan lupa mengambil tanda berlawanan untuk pusat $(h, k)$! Pada $\\frac{(x+1)^2}{16} + \\frac{(y-3)^2}{9} = 1$, maka $h = -1$ dan $k = 3$, sehingga $y - 3 = m(x + 1) \\pm \\sqrt{16m^2 + 9}$.',
      miniExample: {
        question: 'Tentukan PGS elips $\\frac{(x - 1)^2}{16} + \\frac{(y + 2)^2}{9} = 1$ sejajar $y = 2x + 5$.',
        instantAnswer: '$m = 2$, penyebut $x = 16$, penyebut $y = 9 \\implies y + 2 = 2(x - 1) \\pm \\sqrt{16(4) + 9} = 2x - 2 \\pm \\sqrt{73}$.'
      }
    }
  ],
  examples: [
    {
      id: 'bab4-ex1',
      soalRef: 'Kisi-Kisi No. 21',
      title: 'Menentukan Unsur-Unsur Lengkap Elips dari Persamaan',
      difficulty: 'Dasar',
      problem:
        'Diketahui persamaan elips $9x^2 + 25y^2 = 225$. Tentukan orientasi elips, panjang sumbu mayor, panjang sumbu minor, koordinat titik fokus, dan eksentrisitasnya!',
      given: ['Persamaan elips $9x^2 + 25y^2 = 225$ (pusat di $(0,0)$)'],
      fastMethod: {
        summary: 'Bagi langsung dengan $225$, gunakan Trik "Penyebut Besar = Bosnya" dan Tripel Pythagoras $(3,4,5)$.',
        estimatedTime: '~20 detik',
        steps: [
          {
            title: 'Ubah ke bentuk baku dengan membagi 225',
            explanation: 'Bagi setiap suku dengan ruas kanan $225$.',
            math: '\\frac{9x^2}{225} + \\frac{25y^2}{225} = 1 \\implies \\frac{x^2}{25} + \\frac{y^2}{9} = 1'
          },
          {
            title: 'Baca orientasi, a, b, dan c dengan Tripel (3,4,5)',
            explanation:
              'Penyebut terbesar $25$ berada di bawah $x^2 \\implies$ elips horizontal dengan $a = 5$ dan $b = 3$. Dari tripel $(3,4,5)$, langsung dapat $c = 4$.',
            math: 'a = 5, \\quad b = 3, \\quad c = 4'
          },
          {
            title: 'Tulis seluruh unsur yang diminta',
            explanation: 'Karena horizontal pusat $(0,0)$, fokus berada di sumbu-$X$ yaitu $(\\pm c, 0)$.',
            math: '\\text{Mayor} = 2a = 10, \\quad \\text{Minor} = 2b = 6, \\quad F(\\pm 4, 0), \\quad e = \\frac{c}{a} = \\frac{4}{5} = 0{,}8'
          }
        ]
      },
      regularMethod: {
        summary: 'Konversi ke bentuk baku, hitung $c = \\sqrt{a^2 - b^2}$, lalu susun satu per satu unsur elips.',
        estimatedTime: '~1 menit',
        steps: [
          {
            title: 'Bagi kedua ruas dengan 225',
            explanation: 'Peroleh bentuk baku $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
            math: '\\frac{x^2}{25} + \\frac{y^2}{9} = 1 \\implies a^2 = 25 \\; (a = 5), \\quad b^2 = 9 \\; (b = 3)'
          },
          {
            title: 'Hitung jarak fokus c',
            explanation: 'Gunakan rumus $c = \\sqrt{a^2 - b^2}$.',
            math: 'c = \\sqrt{25 - 9} = \\sqrt{16} = 4'
          },
          {
            title: 'Hitung panjang sumbu, fokus, dan eksentrisitas',
            explanation: 'Substitusikan nilai $a, b, c$ ke masing-masing definisi.',
            math: '2a = 10, \\quad 2b = 6, \\quad F_1(-4, 0), \\; F_2(4, 0), \\quad e = \\frac{4}{5}'
          }
        ]
      },
      finalAnswer: 'Elips horizontal; sumbu mayor $= 10$, sumbu minor $= 6$, fokus $(-4, 0)$ dan $(4, 0)$, serta eksentrisitas $e = \\frac{4}{5} = 0{,}8$.',
      keyTakeaway:
        'Selalu bagi dulu dengan konstanta ruas kanan sebelum menentukan $a^2$ dan $b^2$! Pada $9x^2 + 25y^2 = 225$, penyebut akhirnya justru tertukar posisi ($25$ di bawah $x^2$, $9$ di bawah $y^2$).'
    },
    {
      id: 'bab4-ex2',
      soalRef: 'Kisi-Kisi No. 22',
      title: 'PGS Elips Pusat (0,0) melalui Titik pada Elips',
      difficulty: 'Dasar',
      problem:
        'Tentukan persamaan garis singgung elips $x^2 + 4y^2 = 20$ yang melalui titik $(2, 2)$!',
      given: ['Persamaan elips $x^2 + 4y^2 = 20$', 'Titik singgung $(x_1, y_1) = (2, 2)$'],
      fastMethod: {
        summary: 'Cek titik pada elips, lalu langsung gunakan Trik Bagi Adil $x_1 x + 4y_1 y = 20$.',
        estimatedTime: '~15 detik',
        steps: [
          {
            title: 'Cek apakah $(2, 2)$ terletak pada elips',
            explanation: 'Substitusi $x = 2, y = 2$ ke ruas kiri.',
            math: '2^2 + 4(2)^2 = 4 + 16 = 20 \\quad \\checkmark \\text{ (tepat pada elips)}'
          },
          {
            title: 'Terapkan Metode Bagi Adil & sederhanakan',
            explanation: 'Pecah $x^2 \\to 2x$ dan $y^2 \\to 2y$, lalu bagi kedua ruas dengan $2$.',
            math: '2x + 4(2y) = 20 \\implies 2x + 8y = 20 \\implies x + 4y = 10',
            tip: 'Kamu tidak perlu mengubah $x^2 + 4y^2 = 20$ ke bentuk pecahan $\\frac{x^2}{20} + \\frac{y^2}{5} = 1$ — langsung bagi adil jauh lebih cepat!'
          }
        ]
      },
      regularMethod: {
        summary: 'Cari gradien garis singgung dengan turunan implisit $\\frac{dy}{dx}$, lalu susun persamaan garis $y - y_1 = m(x - x_1)$.',
        estimatedTime: '~1,5 menit',
        steps: [
          {
            title: 'Turunkan persamaan elips secara implisit terhadap x',
            explanation: 'Ingat turunan $y^2$ terhadap $x$ adalah $2y \\frac{dy}{dx}$.',
            math: '2x + 8y \\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{2x}{8y} = -\\frac{x}{4y}'
          },
          {
            title: 'Hitung gradien di titik $(2, 2)$',
            explanation: 'Substitusikan $x = 2$ dan $y = 2$.',
            math: 'm = -\\frac{2}{4(2)} = -\\frac{1}{4}'
          },
          {
            title: 'Susun persamaan garis singgung',
            explanation: 'Gunakan rumus $y - y_1 = m(x - x_1)$ lalu kalikan $4$.',
            math: 'y - 2 = -\\frac{1}{4}(x - 2) \\implies 4y - 8 = -x + 2 \\implies x + 4y = 10'
          }
        ]
      },
      finalAnswer: '$x + 4y = 10$ (atau $x + 4y - 10 = 0$)',
      keyTakeaway:
        'Metode Bagi Adil langsung memberi hasil yang 100% identik dengan turunan implisit hanya dalam 2 baris hitung.'
    },
    {
      id: 'bab4-ex3',
      soalRef: 'Kisi-Kisi No. 23',
      title: 'PGS Elips Pusat (h,k) yang Sejajar Garis Tertentu',
      difficulty: 'Menengah',
      problem:
        'Tentukan persamaan garis singgung elips $\\frac{(x - 2)^2}{36} + \\frac{(y + 1)^2}{16} = 1$ yang sejajar dengan garis $x - 2y + 10 = 0$!',
      given: [
        'Elips horizontal pusat $(h, k) = (2, -1)$ dengan $a^2 = 36$ dan $b^2 = 16$',
        'Garis acuan: $x - 2y + 10 = 0$'
      ],
      fastMethod: {
        summary: 'Ambil gradien $m = -A/B$ lalu langsung masukkan ke rumus universal $y - k = m(x - h) \\pm \\sqrt{p_x m^2 + p_y}$.',
        estimatedTime: '~30 detik',
        steps: [
          {
            title: 'Tentukan gradien sejajar m',
            explanation: 'Dari $1x - 2y + 10 = 0$, didapat $A = 1$ dan $B = -2$.',
            math: 'm = -\\frac{A}{B} = -\\frac{1}{-2} = \\frac{1}{2}'
          },
          {
            title: 'Substitusi ke rumus PGS Pusat (h,k)',
            explanation: 'Masukkan $(h, k) = (2, -1)$, penyebut $x = 36$, penyebut $y = 16$, dan $m = \\frac{1}{2}$.',
            math: 'y - (-1) = \\frac{1}{2}(x - 2) \\pm \\sqrt{36\\left(\\frac{1}{2}\\right)^2 + 16} \\implies y + 1 = \\frac{1}{2}x - 1 \\pm \\sqrt{9 + 16}'
          },
          {
            title: 'Sederhanakan kedua persamaan garis singgung',
            explanation: 'Karena $\\sqrt{25} = 5$, pindahkan $+1$ ke ruas kanan lalu pisahkan tanda $+$ dan $-$.',
            math: 'y = \\frac{1}{2}x - 2 \\pm 5 \\implies y = \\frac{1}{2}x + 3 \\quad \\text{dan} \\quad y = \\frac{1}{2}x - 7',
            tip: 'Dalam bentuk implisit (kalikan $2$): $x - 2y + 6 = 0$ dan $x - 2y - 14 = 0$.'
          }
        ]
      },
      regularMethod: {
        summary: 'Misalkan garis sejajar $y + 1 = \\frac{1}{2}(x - 2) + c$, substitusikan ke persamaan elips, lalu terapkan syarat menyinggung $D = 0$.',
        estimatedTime: '~3 menit',
        steps: [
          {
            title: 'Lakukan translasi $X = x - 2$ dan $Y = y + 1$',
            explanation: 'Elips menjadi $\\frac{X^2}{36} + \\frac{Y^2}{16} = 1$ dan garis bergradien $\\frac{1}{2}$ menjadi $Y = \\frac{1}{2}X + c$.',
            math: '4X^2 + 9Y^2 = 144, \\qquad Y = \\frac{1}{2}X + c'
          },
          {
            title: 'Substitusikan garis ke elips hingga terbentuk persamaan kuadrat',
            explanation: 'Kalikan $4$ untuk menghilangkan pecahan.',
            math: '4X^2 + 9\\left(\\frac{1}{4}X^2 + cX + c^2\\right) = 144 \\implies 25X^2 + 36cX + (36c^2 - 576) = 0'
          },
          {
            title: 'Terapkan syarat garis menyinggung ($D = b^2 - 4ac = 0$)',
            explanation: 'Selesaikan untuk nilai $c$.',
            math: '(36c)^2 - 4(25)(36c^2 - 576) = 0 \\implies -2304c^2 + 57600 = 0 \\implies c^2 = 25 \\implies c = \\pm 5'
          },
          {
            title: 'Kembalikan ke variabel $x$ dan $y$',
            explanation: 'Substitusikan $X = x - 2$ dan $Y = y + 1$ ke $Y = \\frac{1}{2}X \\pm 5$.',
            math: 'y + 1 = \\frac{1}{2}(x - 2) \\pm 5 \\implies y = \\frac{1}{2}x + 3 \\quad \\text{dan} \\quad y = \\frac{1}{2}x - 7'
          }
        ]
      },
      finalAnswer: '$y = \\frac{1}{2}x + 3$ dan $y = \\frac{1}{2}x - 7$ (atau $x - 2y + 6 = 0$ dan $x - 2y - 14 = 0$)',
      keyTakeaway:
        'Rumus cepat $y - k = m(x - h) \\pm \\sqrt{p_x m^2 + p_y}$ menghemat lebih dari 2 menit dibanding harus menghitung diskriminan $D = 0$ dengan angka ribuan!'
    },
    {
      id: 'bab4-ex4',
      soalRef: 'Kisi-Kisi No. 24',
      title: 'Menyusun Persamaan Baku Elips dari Titik Fokus & Sumbu Mayor',
      difficulty: 'Menengah',
      problem:
        'Tentukan persamaan baku elips yang memiliki titik fokus di $F_1(-1, 2)$ dan $F_2(7, 2)$ serta panjang sumbu mayor $10$ satuan!',
      given: ['Fokus $F_1(-1, 2)$ dan $F_2(7, 2)$', 'Panjang sumbu mayor $2a = 10$'],
      fastMethod: {
        summary: 'Lihat koordinat yang tetap untuk tentukan arah, ambil titik tengah fokus sebagai pusat, lalu pakai tripel $(3,4,5)$.',
        estimatedTime: '~25 detik',
        steps: [
          {
            title: 'Tentukan orientasi, pusat (h,k), dan jarak fokus c',
            explanation:
              'Karena nilai $y = 2$ tetap (tidak berubah), fokus sejajar sumbu-$X \\implies$ elips HORIZONTAL. Pusat adalah titik tengah $F_1$ dan $F_2$.',
            math: '(h, k) = \\left(\\frac{-1 + 7}{2}, \\frac{2 + 2}{2}\\right) = (3, 2), \\qquad c = 7 - 3 = 4'
          },
          {
            title: 'Cari a dan b dengan Tripel Pythagoras (3,4,5)',
            explanation: 'Dari $2a = 10 \\implies a = 5$. Karena $a = 5$ dan $c = 4$, langsung dapat $b = 3$.',
            math: 'a = 5 \\implies a^2 = 25, \\qquad b = 3 \\implies b^2 = 9'
          },
          {
            title: 'Tulis persamaan baku elips horizontal',
            explanation: 'Letakkan $a^2 = 25$ di bawah $(x - 3)^2$ dan $b^2 = 9$ di bawah $(y - 2)^2$.',
            math: '\\frac{(x - 3)^2}{25} + \\frac{(y - 2)^2}{9} = 1'
          }
        ]
      },
      regularMethod: {
        summary: 'Hitung jarak antarfokus $2c$, tentukan pusat, hitung $b^2 = a^2 - c^2$, lalu substitusi ke bentuk baku.',
        estimatedTime: '~1 menit',
        steps: [
          {
            title: 'Hitung jarak kedua fokus ($2c$) dan titik tengahnya',
            explanation: 'Jarak $F_1(-1, 2)$ ke $F_2(7, 2)$ adalah $|7 - (-1)| = 8$.',
            math: '2c = 8 \\implies c = 4, \\qquad \\text{Pusat } (h, k) = (3, 2)'
          },
          {
            title: 'Hitung nilai $a^2$ dan $b^2$',
            explanation: 'Gunakan $2a = 10$ dan hubungan $b^2 = a^2 - c^2$.',
            math: 'a = 5 \\implies a^2 = 25, \\qquad b^2 = 25 - 16 = 9'
          },
          {
            title: 'Susun persamaan baku elips',
            explanation: 'Karena kedua fokus memiliki ordinat sama ($y = 2$), sumbu mayor horizontal.',
            math: '\\frac{(x - 3)^2}{25} + \\frac{(y - 2)^2}{9} = 1'
          }
        ]
      },
      finalAnswer: '$\\frac{(x - 3)^2}{25} + \\frac{(y - 2)^2}{9} = 1$',
      keyTakeaway:
        'Aturan baca fokus kilat: jika nilai **$y$ sama** $\\implies$ elips horizontal; jika nilai **$x$ sama** $\\implies$ elips vertikal.'
    },
    {
      id: 'bab4-ex5',
      soalRef: 'Kisi-Kisi No. 25',
      title: 'Aplikasi Hukum I Kepler: Orbit Planet dari Perihelion & Aphelion',
      difficulty: 'Menengah',
      problem:
        'Sebuah planet mengorbit Matahari dalam lintasan berbentuk elips dengan Matahari di salah satu titik fokusnya. Jika jarak terdekat planet ke Matahari (perihelion) adalah $2\\text{ SA}$ dan jarak terjauhnya (aphelion) adalah $8\\text{ SA}$, tentukan eksentrisitas orbit serta persamaan lintasan elips jika pusat orbit di $(0,0)$ dan sumbu mayor berimpit dengan sumbu-$X$!',
      given: ['Perihelion $P = 2\\text{ SA}$', 'Aphelion $A = 8\\text{ SA}$', 'Pusat $(0,0)$, sumbu mayor horizontal'],
      fastMethod: {
        summary: 'Gunakan paket rumus kilat Kepler: $a = \\frac{A+P}{2}$, $c = \\frac{A-P}{2}$, $e = \\frac{c}{a}$, dan $b = \\sqrt{A \\cdot P}$.',
        estimatedTime: '~20 detik',
        steps: [
          {
            title: 'Hitung a, c, dan b langsung dari P = 2 dan A = 8',
            explanation: 'Gunakan rata-rata, setengah selisih, dan akar hasil kali.',
            math: 'a = \\frac{8 + 2}{2} = 5, \\qquad c = \\frac{8 - 2}{2} = 3, \\qquad b = \\sqrt{8 \\cdot 2} = \\sqrt{16} = 4'
          },
          {
            title: 'Tentukan eksentrisitas dan persamaan lintasan',
            explanation: 'Masukkan $a^2 = 25$ di bawah $x^2$ (horizontal) dan $b^2 = 16$ di bawah $y^2$.',
            math: 'e = \\frac{c}{a} = \\frac{3}{5} = 0{,}6, \\qquad \\frac{x^2}{25} + \\frac{y^2}{16} = 1'
          }
        ]
      },
      regularMethod: {
        summary: 'Selesaikan sistem persamaan linear $a - c = 2$ dan $a + c = 8$ dengan eliminasi, lalu cari $b^2 = a^2 - c^2$.',
        estimatedTime: '~1 menit',
        steps: [
          {
            title: 'Susun sistem persamaan perihelion dan aphelion',
            explanation: 'Perihelion $= a - c$ dan Aphelion $= a + c$.',
            math: 'a - c = 2 \\quad \\text{dan} \\quad a + c = 8'
          },
          {
            title: 'Eliminasi untuk memperoleh a dan c',
            explanation: 'Jumlahkan kedua persamaan: $2a = 10 \\implies a = 5$, lalu substitusi untuk mendapat $c = 3$.',
            math: 'a = 5\\text{ SA}, \\qquad c = 3\\text{ SA}, \\qquad e = \\frac{3}{5} = 0{,}6'
          },
          {
            title: 'Cari b² dan susun persamaan elips',
            explanation: 'Hitung $b^2 = a^2 - c^2 = 25 - 9 = 16$.',
            math: '\\frac{x^2}{25} + \\frac{y^2}{16} = 1'
          }
        ]
      },
      finalAnswer: 'Eksentrisitas $e = 0{,}6$ dan persamaan orbit $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$.',
      keyTakeaway:
        'Rumus $b = \\sqrt{A \\cdot P}$ sangat sakti untuk soal astronomi karena langsung memberi nilai $b$ tanpa perlu menghitung $a^2 - c^2$ terlebih dahulu!'
    },
    {
      id: 'bab4-ex6',
      soalRef: 'Variasi HOTS (No. 21 & 24)',
      title: 'Mengubah Persamaan Umum Elips ke Bentuk Baku & Mencari Fokus',
      difficulty: 'HOTS',
      problem:
        'Ubahlah persamaan umum elips $9x^2 + 25y^2 - 36x + 150y + 36 = 0$ ke dalam bentuk baku, lalu tentukan koordinat pusat dan kedua titik fokusnya!',
      given: ['Persamaan umum $9x^2 + 25y^2 - 36x + 150y + 36 = 0$'],
      fastMethod: {
        summary: 'Trik Kuadrat Sempurna Terkelompok: keluarkan koefisien $x^2$ dan $y^2$, ambil setengah koefisien linear, dan seimbangkan ruas kanan.',
        estimatedTime: '~45 detik',
        steps: [
          {
            title: 'Kelompokkan suku x dan y lalu keluarkan koefisien kuadratnya',
            explanation: 'Pindahkan konstanta $+36$ ke ruas kanan menjadi $-36$.',
            math: '9(x^2 - 4x) + 25(y^2 + 6y) = -36'
          },
          {
            title: 'Lengkapi kuadrat sempurna & seimbangkan ruas kanan',
            explanation:
              'Setengah dari $-4$ adalah $-2$ (kuadratnya $4$); setengah dari $+6$ adalah $+3$ (kuadratnya $9$). Jangan lupa kalikan $4$ dengan $9$ dan $9$ dengan $25$ di ruas kanan!',
            math: '9(x - 2)^2 + 25(y + 3)^2 = -36 + 9(4) + 25(9) = -36 + 36 + 225 = 225',
            tip: 'Trik cepat cek pusat tanpa melengkapkan kuadrat: $h = -\\frac{C}{2A} = -\\frac{-36}{18} = 2$ dan $k = -\\frac{D}{2B} = -\\frac{150}{50} = -3$!'
          },
          {
            title: 'Bagi 225 dan baca koordinat fokus dengan Tripel (3,4,5)',
            explanation:
              'Penyebut $25$ di bawah $x \\implies$ horizontal dengan pusat $(2, -3)$, $a = 5, b = 3 \\implies c = 4$. Geser absis $h = 2$ sejauh $\\pm 4$.',
            math: '\\frac{(x - 2)^2}{25} + \\frac{(y + 3)^2}{9} = 1 \\implies F(2 \\pm 4, -3) \\implies F_1(-2, -3) \\text{ dan } F_2(6, -3)'
          }
        ]
      },
      regularMethod: {
        summary: 'Lengkapi kuadrat sempurna secara bertahap untuk variabel $x$ dan $y$, bagi dengan konstanta kanan, lalu hitung $c = \\sqrt{a^2 - b^2}$.',
        estimatedTime: '~2 menit',
        steps: [
          {
            title: 'Susun ulang dan faktorkan koefisien kuadrat',
            explanation: 'Pisahkan variabel $x$, variabel $y$, dan konstanta.',
            math: '9(x^2 - 4x) + 25(y^2 + 6y) = -36'
          },
          {
            title: 'Tambahkan konstanta kuadrat sempurna di dalam kurung',
            explanation: 'Tambahkan $+4$ pada kurung $x$ dan $+9$ pada kurung $y$, lalu sesuaikan ruas kanan.',
            math: '9(x^2 - 4x + 4) + 25(y^2 + 6y + 9) = -36 + 36 + 225 \\implies 9(x - 2)^2 + 25(y + 3)^2 = 225'
          },
          {
            title: 'Bagi kedua ruas dengan 225 dan hitung c',
            explanation: 'Peroleh bentuk baku dan nilai $c = \\sqrt{25 - 9} = 4$.',
            math: '\\frac{(x - 2)^2}{25} + \\frac{(y + 3)^2}{9} = 1 \\implies (h, k) = (2, -3), \\; c = 4'
          },
          {
            title: 'Tentukan koordinat kedua fokus',
            explanation: 'Gunakan rumus fokus horizontal $(h - c, k)$ dan $(h + c, k)$.',
            math: 'F_1(2 - 4, -3) = (-2, -3), \\qquad F_2(2 + 4, -3) = (6, -3)'
          }
        ]
      },
      finalAnswer: 'Bentuk baku $\\frac{(x - 2)^2}{25} + \\frac{(y + 3)^2}{9} = 1$, pusat $(2, -3)$, dan fokus $F_1(-2, -3)$ serta $F_2(6, -3)$.',
      keyTakeaway:
        'Kesalahan paling sering pada persamaan umum elips adalah lupa mengalikan angka penambah kuadrat sempurna dengan koefisien di luar kurung saat menambahkannya ke ruas kanan ($9 \\times 4$ dan $25 \\times 9$).'
    }
  ],
  labTitle: 'Lab Elips Interaktif, Fokus & Garis Singgung',
  labDescription:
    'Ubah nilai $a$, $b$, pusat $(h,k)$, serta posisi titik singgung atau gradien $m$ untuk mengamati pergeseran fokus, perubahan eksentrisitas, dan garis singgung elips secara visual.'
};
