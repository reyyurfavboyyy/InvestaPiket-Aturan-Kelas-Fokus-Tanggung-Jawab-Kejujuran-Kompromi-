import { CharacterId, PhaseId, PhaseInfo, Scenario } from "@/types/game";

export const PHASES: Record<PhaseId, PhaseInfo> = {
  pagi: {
    id: "pagi",
    title: "Pagi Hari",
    timeLabel: "06.45 WIB",
    subtitle: "Persiapan kelas sebelum bel masuk berbunyi",
    bellProgress: 25,
  },
  istirahat: {
    id: "istirahat",
    title: "Jam Istirahat",
    timeLabel: "09.30 WIB",
    subtitle: "Waktu bermain dan saling meminjam alat tulis",
    bellProgress: 60,
  },
  pulang: {
    id: "pulang",
    title: "Siang Hari",
    timeLabel: "12.00 WIB",
    subtitle: "Menjelang bel pulang, cek kerapian kelas bersama",
    bellProgress: 90,
  },
};

export const PHASE_ORDER: PhaseId[] = ["pagi", "istirahat", "pulang"];

export const CHARACTERS: Record<
  CharacterId,
  { name: string; role: string; color: string; avatarEmoji: string }
> = {
  raka: {
    name: "Raka",
    role: "Teman Sekelas",
    color: "#0284C7",
    avatarEmoji: "🧒🏽",
  },
  sari: {
    name: "Sari",
    role: "Teman Sebangku",
    color: "#D97706",
    avatarEmoji: "👧🏻",
  },
  dini: {
    name: "Dini",
    role: "Teman Sekelas",
    color: "#DB2777",
    avatarEmoji: "👧🏽",
  },
  edo: {
    name: "Edo",
    role: "Teman Sekelas",
    color: "#7C3AED",
    avatarEmoji: "👦🏻",
  },
  bu_guru: {
    name: "Bu Maya",
    role: "Wali Kelas",
    color: "#059669",
    avatarEmoji: "👩🏻‍🏫",
  },
};

export const SCENARIOS: Scenario[] = [
  {
    id: "piket-papan-tulis",
    phase: "pagi",
    level: 1,
    zone: "papan_tulis",
    zoneLabel: "Papan Tulis",
    title: "Piket Pagi Tergoda Bermain",
    speaker: "raka",
    storyText:
      "Hari ini giliranmu piket menghapus papan tulis. Tiba-tiba Raka datang mengajak main tebak-tebakan di luar kelas sebelum bel masuk.",
    choices: [
      {
        id: "piket-jujur",
        label:
          "\"Maaf Raka, aku hapus papan tulis dulu ya. Nanti istirahat kita main bareng!\"",
        icon: "🧽",
        quality: "best",
        delta: { kerapian: 15, kepercayaan: 10, tanggungJawab: 15 },
        reactionSpeaker: "raka",
        reactionText:
          "\"Oke deh! Aku tunggu di bangku ya, semangat piketnya!\" kata Raka sambil tersenyum.",
        reflectionNote:
          "Kamu mendahulukan tugas piket sebelum bermain. Papan tulis jadi bersih dan Raka tetap senang.",
        needsRepair: false,
      },
      {
        id: "piket-main-dulu",
        label:
          "\"Ayo main sebentar saja! Nanti kalau Bu Maya datang baru aku hapus.\"",
        icon: "🏃",
        quality: "moderate",
        delta: { kerapian: -10, kepercayaan: -5, tanggungJawab: -10 },
        reactionSpeaker: "bu_guru",
        reactionText:
          "Teng! Bel berbunyi. Bu Maya masuk dan melihat papan tulis masih penuh coretan kemarin.",
        reflectionNote:
          "Kamu sempat menunda piket untuk bermain, tapi kamu mau meminta maaf dan langsung menghapus papan tulis.",
        needsRepair: true,
        repairPrompt:
          "Bu Maya bertanya siapa yang piket hari ini. Apa yang kamu lakukan?",
        repairOptions: [
          {
            id: "repair-piket-1",
            label:
              "Minta maaf kepada Bu Maya dan segera hapus papan tulis sampai bersih.",
            icon: "🙏",
            delta: { kerapian: 12, tanggungJawab: 12 },
            outcomeText:
              "\"Terima kasih sudah jujur dan langsung tanggung jawab,\" kata Bu Maya ramah.",
            reflectionNote:
              "Kamu sempat menunda tugas piket, lalu meminta maaf dan menyelesaikannya dengan baik.",
          },
          {
            id: "repair-piket-2",
            label:
              "Minta maaf dan ajak Raka membantu merapikan kapur biar cepat selesai.",
            icon: "🤝",
            delta: { kerapian: 12, kepercayaan: 8, tanggungJawab: 10 },
            outcomeText:
              "Raka ikut membantu menata penghapus. Papan tulis pun siap dipakai belajar!",
            reflectionNote:
              "Kamu mengakui kesalahan dan bekerja sama dengan Raka untuk membereskan papan tulis.",
          },
        ],
      },
      {
        id: "piket-titip",
        label:
          "\"Aku capek nih, kamu saja ya yang hapus papan tulisnya.\"",
        icon: "😴",
        quality: "poor",
        delta: { kerapian: -12, kepercayaan: -15, tanggungJawab: -15 },
        reactionSpeaker: "raka",
        reactionText:
          "Raka terlihat bingung. \"Lho, kan hari ini jadwal piketmu. Kalau aku yang kerjakan, tidak adil dong.\"",
        reflectionNote:
          "Kamu sempat meminta teman menggantikan piketmu, lalu menyadari kesalahan dan melakukannya sendiri.",
        needsRepair: true,
        repairPrompt:
          "Raka benar, piket adalah tanggung jawabmu. Bagaimana caramu memperbaiki ini?",
        repairOptions: [
          {
            id: "repair-titip-1",
            label:
              "\"Iya maaf Raka, aku salah. Ayo aku hapus sendiri sekarang!\"",
            icon: "🧹",
            delta: { kerapian: 12, kepercayaan: 12, tanggungJawab: 14 },
            outcomeText:
              "Raka mengangguk senang. Kamu menghapus papan tulis dengan rapi sebelum pelajaran dimulai.",
            reflectionNote:
              "Kamu mau mendengar teman, meminta maaf, dan menjalankan tugas piketmu sendiri.",
          },
          {
            id: "repair-titip-2",
            label:
              "\"Maaf ya Raka. Aku hapus papan tulis, nanti kita baca buku bareng.\"",
            icon: "😊",
            delta: { kerapian: 10, kepercayaan: 14, tanggungJawab: 12 },
            outcomeText:
              "Suasana kembali hangat! Papan tulis bersih dan kalian tetap berteman baik.",
            reflectionNote:
              "Kamu memperbaiki ucapanmu dengan meminta maaf dan menyelesaikan piket.",
          },
        ],
      },
    ],
  },
  {
    id: "meja-air-tumpah",
    phase: "pagi",
    level: 2,
    zone: "meja_belajar",
    zoneLabel: "Meja Belajar",
    title: "Air Tumpah di Dekat Meja",
    speaker: "sari",
    storyText:
      "Saat merapikan barisan meja belajar, kamu melihat botol minum Sari terbuka dan airnya membasahi lantai.",
    choices: [
      {
        id: "meja-lap-air",
        label:
          "Ambil tisu atau kain lap untuk mengeringkan lantai, lalu beri tahu Sari pelan-pelan.",
        icon: "🧻",
        quality: "best",
        delta: { kerapian: 15, kepercayaan: 12, tanggungJawab: 12 },
        reactionSpeaker: "sari",
        reactionText:
          "\"Wah, makasih banyak sudah bantu lap dan kasih tahu aku!\" ucap Sari lega.",
        reflectionNote:
          "Kamu sigap menjaga kebersihan meja belajar dan mengingatkan Sari dengan ramah.",
        needsRepair: false,
      },
      {
        id: "meja-biarkan",
        label:
          "Biarkan saja karena itu bukan botol minummu. Lagipula cuma sedikit air.",
        icon: "🙈",
        quality: "moderate",
        delta: { kerapian: -12, kepercayaan: -5, tanggungJawab: -10 },
        reactionSpeaker: "sari",
        reactionText:
          "Aduh! Sari hampir terpeleset saat berjalan ke mejanya. \"Eh, ada genangan air!\"",
        reflectionNote:
          "Kamu sempat membiarkan air tumpah, lalu segera membantu mengeringkannya agar aman.",
        needsRepair: true,
        repairPrompt:
          "Untung Sari tidak jatuh. Yuk perbaiki keadaan sekarang!",
        repairOptions: [
          {
            id: "repair-meja-1",
            label:
              "Cepat ambil lap, keringkan lantai bersama Sari, dan tutup botolnya.",
            icon: "🤝",
            delta: { kerapian: 14, kepercayaan: 10, tanggungJawab: 12 },
            outcomeText:
              "Lantai kembali kering dan aman! Sari berterima kasih karena kamu mau membantu.",
            reflectionNote:
              "Kamu segera membantu mengeringkan lantai saat melihat teman hampir terpeleset.",
          },
          {
            id: "repair-meja-2",
            label:
              "Minta maaf karena tadi tidak langsung memberi tahu, lalu buang tisu basahnya.",
            icon: "🗑️",
            delta: { kerapian: 12, kepercayaan: 10, tanggungJawab: 10 },
            outcomeText:
              "Sari tersenyum. \"Tidak apa-apa, terima kasih sudah bantu bersihkan!\"",
            reflectionNote:
              "Kamu belajar bahwa menjaga keselamatan kelas adalah tugas bersama.",
          },
        ],
      },
      {
        id: "meja-dorong",
        label:
          "Geser meja sedikit ke atas genangan air supaya tidak kelihatan dari depan.",
        icon: "🪑",
        quality: "poor",
        delta: { kerapian: -15, kepercayaan: -10, tanggungJawab: -12 },
        reactionSpeaker: "bu_guru",
        reactionText:
          "Bu Maya melihat tas teman di bawah meja jadi basah. \"Airnya harus dilap, bukan ditutup meja ya.\"",
        reflectionNote:
          "Kamu sempat menyembunyikan air tumpah, lalu memperbaikinya dengan mengelap lantai.",
        needsRepair: true,
        repairPrompt:
          "Tas teman hampir basah semua. Apa yang sebaiknya kamu lakukan?",
        repairOptions: [
          {
            id: "repair-dorong-1",
            label:
              "Geser kembali mejanya, lap lantai sampai kering, dan minta maaf.",
            icon: "🧽",
            delta: { kerapian: 15, kepercayaan: 10, tanggungJawab: 14 },
            outcomeText:
              "Lantai kering dan tas aman. Bu Maya senang kamu mau langsung memperbaikinya.",
            reflectionNote:
              "Kamu mengakui cara tadi keliru dan langsung membersihkan lantai dengan benar.",
          },
          {
            id: "repair-dorong-2",
            label:
              "Minta maaf ke Sari dan bantu mengeringkan bagian bawah tasnya.",
            icon: "💛",
            delta: { kerapian: 12, kepercayaan: 12, tanggungJawab: 12 },
            outcomeText:
              "Sari tidak marah dan kalian merapikan meja bersama-sama.",
            reflectionNote:
              "Kamu bertanggung jawab membantu Sari membereskan air yang tumpah.",
          },
        ],
      },
    ],
  },
  {
    id: "krayon-dini-patah",
    phase: "istirahat",
    level: 1,
    zone: "rak_alat",
    zoneLabel: "Tempat Alat Tulis",
    title: "Krayon Pinjaman Patah",
    speaker: "dini",
    storyText:
      "Saat istirahat, kamu meminjam krayon merah milik Dini untuk mewarnai. Tidak sengaja kamu menekan terlalu kuat sampai krayonnya patah dua!",
    choices: [
      {
        id: "krayon-jujur",
        label:
          "Jujur bilang ke Dini, minta maaf, dan tawarkan pakai krayon merahmu bersama.",
        icon: "🖍️",
        quality: "best",
        delta: { kerapian: 5, kepercayaan: 18, tanggungJawab: 18 },
        reactionSpeaker: "dini",
        reactionText:
          "Dini menghela napas sebentar lalu tersenyum. \"Tidak apa-apa, kan tidak sengaja. Makasih sudah jujur ya!\"",
        reflectionNote:
          "Kamu berani jujur saat krayon Dini patah. Dini jadi semakin percaya padamu!",
        needsRepair: false,
      },
      {
        id: "krayon-sembunyi",
        label:
          "Masukkan pelan-pelan ke kotak krayon Dini tanpa bilang apa-apa.",
        icon: "🤫",
        quality: "poor",
        delta: { kerapian: 0, kepercayaan: -15, tanggungJawab: -15 },
        reactionSpeaker: "dini",
        reactionText:
          "Dini membuka kotaknya dan terlihat sedih. \"Lho, kenapa krayon merahku patah? Tadi kan baru kupinjamkan...\"",
        reflectionNote:
          "Kamu sempat diam saat krayon patah, lalu berani jujur dan meminta maaf kepada Dini.",
        needsRepair: true,
        repairPrompt:
          "Dini terlihat sedih melihat krayonnya patah. Ayo perbaiki dengan jujur!",
        repairOptions: [
          {
            id: "repair-krayon-1",
            label:
              "Datangi Dini, akui kalau kamu yang tidak sengaja mematahkannya, dan minta maaf.",
            icon: "🙏",
            delta: { kepercayaan: 15, tanggungJawab: 15 },
            outcomeText:
              "\"Terima kasih sudah berani mengaku. Lain kali lebih hati-hati ya,\" kata Dini lembut.",
            reflectionNote:
              "Walau sempat takut, kamu akhirnya jujur dan meminta maaf kepada Dini.",
          },
          {
            id: "repair-krayon-2",
            label:
              "Minta maaf dan pinjamkan krayon merah milikmu agar Dini tetap bisa mewarnai.",
            icon: "🤝",
            delta: { kepercayaan: 16, tanggungJawab: 14 },
            outcomeText:
              "Dini tersenyum lagi! Kalian mewarnai gambar bersama di meja alat tulis.",
            reflectionNote:
              "Kamu bertanggung jawab dengan meminta maaf dan berbagi krayonmu dengan Dini.",
          },
        ],
      },
      {
        id: "krayon-salahkan",
        label:
          "\"Dini, krayonmu kayaknya memang sudah rapuh dari tadi pagi deh.\"",
        icon: "😬",
        quality: "moderate",
        delta: { kerapian: 0, kepercayaan: -12, tanggungJawab: -12 },
        reactionSpeaker: "dini",
        reactionText:
          "Dini mengerutkan kening. \"Tapi tadi pagi masih utuh kok waktu aku pakai.\"",
        reflectionNote:
          "Kamu sempat mencari alasan, lalu belajar mengakui kesalahan tanpa menyalahkan barang.",
        needsRepair: true,
        repairPrompt:
          "Menyalahkan barang membuat Dini kurang nyaman. Bagaimana kamu memperbaikinya?",
        repairOptions: [
          {
            id: "repair-alasan-1",
            label:
              "\"Maaf Dini, tadi aku menekannya terlalu keras. Aku tanggung jawab ya.\"",
            icon: "💛",
            delta: { kepercayaan: 14, tanggungJawab: 14 },
            outcomeText:
              "Dini mengangguk lega. \"Iya, tidak apa-apa. Masih bisa dipakai kok dua bagiannya!\"",
            reflectionNote:
              "Kamu berhenti mencari alasan dan berani jujur atas kesalahan kecilmu.",
          },
          {
            id: "repair-alasan-2",
            label:
              "Minta maaf dan rapikan krayon yang patah ke tempat khusus di kotak Dini.",
            icon: "✨",
            delta: { kerapian: 6, kepercayaan: 12, tanggungJawab: 12 },
            outcomeText:
              "Kotak alat tulis rapi lagi dan Dini memaafkanmu dengan senang hati.",
            reflectionNote:
              "Kamu meminta maaf dengan tulus dan membantu merapikan kotak krayon Dini.",
          },
        ],
      },
    ],
  },
  {
    id: "sudut-buku-hilang",
    phase: "pulang",
    level: 1,
    zone: "sudut_buku",
    zoneLabel: "Sudut Buku",
    title: "Barang Kelas Belum Kembali",
    speaker: "bu_guru",
    storyText:
      "Sebentar lagi bel pulang! Bu Maya meminta cek sudut buku. Ternyata 2 buku cerita dan gunting kelas belum ada di rak, tadi kamu lihat Edo memakainya di belakang.",
    choices: [
      {
        id: "buku-ajak-baik",
        label:
          "Datangi Edo dengan ramah, ingatkan aturan kelas, dan bantu kembalikan ke rak.",
        icon: "📚",
        quality: "best",
        delta: { kerapian: 18, kepercayaan: 15, tanggungJawab: 15 },
        reactionSpeaker: "edo",
        reactionText:
          "\"Astaga, aku lupa taruh lagi! Makasih sudah ingatkan ya,\" kata Edo sambil menata buku di rak.",
        reflectionNote:
          "Kamu mengingatkan Edo dengan sopan dan membantu mengembalikan barang kelas sebelum pulang.",
        needsRepair: false,
      },
      {
        id: "buku-teriak-lapor",
        label:
          "Langsung teriak keras ke Bu Maya: \"Bu! Edo menghilangkan gunting dan buku!\"",
        icon: "📣",
        quality: "moderate",
        delta: { kerapian: 5, kepercayaan: -12, tanggungJawab: -5 },
        reactionSpeaker: "edo",
        reactionText:
          "Edo kaget dan malu. \"Aku tidak menghilangkan, cuma lupa menaruhnya kembali...\"",
        reflectionNote:
          "Kamu sempat menegur teman dengan suara keras, lalu belajar berbicara lebih ramah.",
        needsRepair: true,
        repairPrompt:
          "Bu Maya mengingatkan agar menegur teman dengan lembut. Yuk perbaiki!",
        repairOptions: [
          {
            id: "repair-buku-1",
            label:
              "Minta maaf ke Edo karena tadi berteriak, lalu bantu dia merapikan rak buku.",
            icon: "🤝",
            delta: { kerapian: 12, kepercayaan: 14, tanggungJawab: 10 },
            outcomeText:
              "Edo tersenyum lega. Gunting dan buku cerita kini tersimpan rapi di tempatnya.",
            reflectionNote:
              "Kamu meminta maaf karena nada bicaramu dan bekerja sama merapikan sudut buku.",
          },
          {
            id: "repair-buku-2",
            label:
              "\"Maaf ya Edo, ayo kita taruh gunting dan bukunya bareng sebelum bel pulang.\"",
            icon: "😊",
            delta: { kerapian: 12, kepercayaan: 15, tanggungJawab: 10 },
            outcomeText:
              "Sudut buku rapi kembali dan kalian bersiap pulang dengan hati senang.",
            reflectionNote:
              "Kamu memilih cara yang lebih ramah untuk mengajak teman menaati aturan kelas.",
          },
        ],
      },
      {
        id: "buku-abaikan",
        label:
          "Biarkan saja, yang penting mejamu sudah rapi dan kamu ingin cepat pulang.",
        icon: "🎒",
        quality: "poor",
        delta: { kerapian: -15, kepercayaan: -8, tanggungJawab: -15 },
        reactionSpeaker: "bu_guru",
        reactionText:
          "Bu Maya melihat rak masih kosong. \"Kelas adalah milik kita bersama. Yuk kita pastikan semua barang kembali dulu.\"",
        reflectionNote:
          "Kamu sempat terburu-buru pulang, lalu ikut membantu memastikan sudut buku lengkap.",
        needsRepair: true,
        repairPrompt:
          "Bel pulang tinggal sebentar lagi. Apa yang kamu lakukan sekarang?",
        repairOptions: [
          {
            id: "repair-abaikan-1",
            label:
              "Hampiri Edo dan ajak mengembalikan gunting serta buku ke rak bersama.",
            icon: "📚",
            delta: { kerapian: 16, kepercayaan: 10, tanggungJawab: 15 },
            outcomeText:
              "Semua barang kelas kembali lengkap! Bu Maya mengacungkan jempol.",
            reflectionNote:
              "Kamu peduli pada barang kelas dan mengajak Edo merapikannya sebelum pulang.",
          },
          {
            id: "repair-abaikan-2",
            label:
              "Minta maaf ke Bu Maya dan bantu cek sudut buku sampai semuanya rapi.",
            icon: "✨",
            delta: { kerapian: 15, kepercayaan: 8, tanggungJawab: 14 },
            outcomeText:
              "Sudut buku bersih dan rapi. Sekarang kelas siap ditinggal pulang!",
            reflectionNote:
              "Kamu mau menunda pulang sebentar demi memastikan aturan kelas terjaga.",
          },
        ],
      },
    ],
  },
  {
    id: "pagi-tas-menghalangi",
    phase: "pagi",
    level: 3,
    zone: "sudut_buku",
    zoneLabel: "Sudut Buku",
    title: "Tas Menghalangi Jalan",
    speaker: "edo",
    storyText:
      "Beberapa teman menaruh tas di lantai depan sudut buku sehingga teman lain susah lewat. Sebentar lagi bel masuk berbunyi.",
    choices: [
      {
        id: "tas-ajak-rapikan",
        label:
          "Ajak Edo dan teman-teman memindahkan tas ke gantungan atau samping meja supaya jalan aman.",
        icon: "🎒",
        quality: "best",
        delta: { kerapian: 12, kepercayaan: 10, tanggungJawab: 12 },
        reactionSpeaker: "edo",
        reactionText:
          "\"Wah iya, nanti ada yang tersandung! Ayo kita rapikan bareng,\" kata Edo semangat.",
        reflectionNote:
          "Kamu peduli keselamatan jalan di kelas dan mengajak teman menaruh tas di tempatnya.",
        needsRepair: false,
      },
      {
        id: "tas-tendang-minggir",
        label:
          "Dorong saja tas teman pakai kaki ke pinggir agar cepat lewat.",
        icon: "👟",
        quality: "poor",
        delta: { kerapian: -8, kepercayaan: -12, tanggungJawab: -10 },
        reactionSpeaker: "edo",
        reactionText:
          "Edo kaget melihat tasnya terdorong. \"Hei, nanti bukuku di dalam tas kotor lho!\"",
        reflectionNote:
          "Kamu sempat mendorong tas teman, lalu meminta maaf dan merapikannya dengan sopan.",
        needsRepair: true,
        repairPrompt:
          "Edo kurang nyaman tasnya didorong. Bagaimana kamu memperbaikinya?",
        repairOptions: [
          {
            id: "repair-tas-1",
            label:
              "Minta maaf ke Edo dan bantu angkat tasnya ke tempat yang rapi.",
            icon: "🙏",
            delta: { kerapian: 10, kepercayaan: 12, tanggungJawab: 10 },
            outcomeText:
              "Edo memaafkanmu dan jalan menuju sudut buku kembali lega.",
            reflectionNote:
              "Kamu meminta maaf karena terburu-buru dan membantu menata tas teman.",
          },
          {
            id: "repair-tas-2",
            label:
              "Ajak Edo membuat barisan tas yang rapi di dekat bangku masing-masing.",
            icon: "🤝",
            delta: { kerapian: 12, kepercayaan: 10, tanggungJawab: 10 },
            outcomeText:
              "Kelas tampak jauh lebih rapi dan aman dilewati!",
            reflectionNote:
              "Kamu dan Edo bekerja sama merapikan tas sebelum pelajaran dimulai.",
          },
        ],
      },
      {
        id: "tas-lewati-saja",
        label:
          "Lompati saja tumpukan tas itu tanpa memberi tahu siapa-siapa.",
        icon: "🦘",
        quality: "moderate",
        delta: { kerapian: -10, kepercayaan: -5, tanggungJawab: -8 },
        reactionSpeaker: "bu_guru",
        reactionText:
          "Bu Maya melihat ada teman yang hampir tersandung. \"Yuk, tas jangan ditaruh di jalan ya.\"",
        reflectionNote:
          "Kamu sempat membiarkan tas di jalan, lalu ikut membantu memindahkannya.",
        needsRepair: true,
        repairPrompt:
          "Bu Maya mengajak anak-anak merapikan jalan kelas. Apa tindakanmu?",
        repairOptions: [
          {
            id: "repair-lewati-1",
            label:
              "Segera bantu memindahkan tas ke samping meja bersama teman.",
            icon: "✨",
            delta: { kerapian: 12, kepercayaan: 8, tanggungJawab: 10 },
            outcomeText:
              "Jalan kelas kembali lapang dan Bu Maya berterima kasih.",
            reflectionNote:
              "Kamu sigap membantu merapikan tas agar teman tidak tersandung.",
          },
          {
            id: "repair-lewati-2",
            label:
              "Ingatkan teman dengan ramah untuk menggantung tasnya.",
            icon: "😊",
            delta: { kerapian: 10, kepercayaan: 10, tanggungJawab: 10 },
            outcomeText:
              "Teman-teman langsung menggantung tasnya dengan tertib.",
            reflectionNote:
              "Kamu belajar mengingatkan aturan kelas dengan cara yang sopan.",
          },
        ],
      },
    ],
  },
  {
    id: "istirahat-remah-roti",
    phase: "istirahat",
    level: 2,
    zone: "meja_belajar",
    zoneLabel: "Meja Belajar",
    title: "Remah Roti di Meja Teman",
    speaker: "edo",
    storyText:
      "Saat istirahat, kamu makan roti di dekat meja Edo. Tidak sengaja remah roti berjatuhan ke atas buku gambar milik Edo.",
    choices: [
      {
        id: "roti-bersihkan-jujur",
        label:
          "Segera bersihkan remah roti dengan hati-hati dan minta maaf kepada Edo.",
        icon: "🍞",
        quality: "best",
        delta: { kerapian: 12, kepercayaan: 12, tanggungJawab: 12 },
        reactionSpeaker: "edo",
        reactionText:
          "\"Wah, untung bukuku tidak kotor! Makasih sudah langsung bersihkan ya,\" kata Edo ramah.",
        reflectionNote:
          "Kamu menjaga kebersihan meja teman dan jujur meminta maaf saat remah roti jatuh.",
        needsRepair: false,
      },
      {
        id: "roti-tiup-pergi",
        label:
          "Tiup saja remahnya ke lantai lalu cepat pergi bermain ke halaman.",
        icon: "💨",
        quality: "moderate",
        delta: { kerapian: -10, kepercayaan: -8, tanggungJawab: -10 },
        reactionSpeaker: "edo",
        reactionText:
          "Edo kembali ke meja dan melihat lantai penuh remah roti. \"Lho, kenapa jadi banyak remah di sini?\"",
        reflectionNote:
          "Kamu sempat meniup remah ke lantai, lalu kembali membersihkannya ke tempat sampah.",
        needsRepair: true,
        repairPrompt:
          "Lantai di dekat meja Edo jadi kotor. Yuk perbaiki sekarang!",
        repairOptions: [
          {
            id: "repair-roti-1",
            label:
              "Mengaku ke Edo, lalu sapu remah roti dan buang ke tempat sampah.",
            icon: "🧹",
            delta: { kerapian: 12, kepercayaan: 10, tanggungJawab: 12 },
            outcomeText:
              "Lantai bersih lagi dan Edo menghargai kejujuranmu.",
            reflectionNote:
              "Kamu bertanggung jawab membersihkan remah roti yang jatuh ke lantai.",
          },
          {
            id: "repair-roti-2",
            label:
              "Minta maaf ke Edo dan lap meja serta lantai pakai tisu.",
            icon: "🧻",
            delta: { kerapian: 12, kepercayaan: 12, tanggungJawab: 10 },
            outcomeText:
              "Meja dan lantai kembali bersih. Kalian pun lanjut istirahat dengan senang.",
            reflectionNote:
              "Kamu meminta maaf dan memastikan meja teman tetap bersih.",
          },
        ],
      },
      {
        id: "roti-tutup-buku",
        label:
          "Tutup saja buku gambar Edo supaya remahnya tidak kelihatan.",
        icon: "📕",
        quality: "poor",
        delta: { kerapian: -12, kepercayaan: -12, tanggungJawab: -12 },
        reactionSpeaker: "edo",
        reactionText:
          "Saat Edo membuka bukunya, remah roti menempel di gambarnya. Edo tampak kecewa.",
        reflectionNote:
          "Kamu sempat menutup buku untuk menyembunyikan remah, lalu membersihkannya dan meminta maaf.",
        needsRepair: true,
        repairPrompt:
          "Buku gambar Edo jadi kotor karena remah terjepit. Bagaimana kamu memperbaikinya?",
        repairOptions: [
          {
            id: "repair-buku-roti-1",
            label:
              "Minta maaf tulus ke Edo dan bantu bersihkan bukunya pelan-pelan.",
            icon: "🙏",
            delta: { kerapian: 10, kepercayaan: 12, tanggungJawab: 12 },
            outcomeText:
              "Gambar Edo masih aman! Edo memaafkanmu karena kamu mau membantu.",
            reflectionNote:
              "Kamu berani mengaku dan membantu membersihkan buku gambar Edo.",
          },
          {
            id: "repair-buku-roti-2",
            label:
              "Janji makan di tempat duduk sendiri dan bantu rapikan meja Edo.",
            icon: "🤝",
            delta: { kerapian: 12, kepercayaan: 10, tanggungJawab: 12 },
            outcomeText:
              "Edo mengangguk senang dan meja kembali rapi.",
            reflectionNote:
              "Kamu belajar makan di tempat yang tepat agar barang teman tidak kotor.",
          },
        ],
      },
    ],
  },
  {
    id: "istirahat-coretan-papan",
    phase: "istirahat",
    level: 3,
    zone: "papan_tulis",
    zoneLabel: "Papan Tulis",
    title: "Coretan Lucu di Papan Tulis",
    speaker: "raka",
    storyText:
      "Saat istirahat hampir selesai, Raka dan teman-teman menggambar kartun di papan tulis. Bel masuk sebentar lagi berbunyi.",
    choices: [
      {
        id: "coret-hapus-bersama",
        label:
          "Ikut tertawa sebentar, lalu ajak Raka menghapus papan tulis sebelum Bu Maya masuk.",
        icon: "🧽",
        quality: "best",
        delta: { kerapian: 14, kepercayaan: 10, tanggungJawab: 12 },
        reactionSpeaker: "raka",
        reactionText:
          "\"Betul juga, ayo kita hapus bareng biar papan tulis siap dipakai belajar!\" seru Raka.",
        reflectionNote:
          "Kamu menjaga aturan kelas dengan mengajak teman menghapus papan tulis tepat waktu.",
        needsRepair: false,
      },
      {
        id: "coret-tambah-gambar",
        label:
          "Ikut menambah gambar besar di tengah papan tulis sampai bel berbunyi.",
        icon: "🖍️",
        quality: "moderate",
        delta: { kerapian: -12, kepercayaan: -5, tanggungJawab: -10 },
        reactionSpeaker: "bu_guru",
        reactionText:
          "Bu Maya masuk dan tersenyum sabar. \"Wah gambarnya lucu, tapi sekarang waktunya belajar ya.\"",
        reflectionNote:
          "Kamu sempat asyik menggambar di papan tulis, lalu segera menghapusnya sebelum pelajaran.",
        needsRepair: true,
        repairPrompt:
          "Pelajaran akan segera dimulai. Apa yang kamu lakukan?",
        repairOptions: [
          {
            id: "repair-coret-1",
            label:
              "Minta maaf ke Bu Maya dan cepat hapus papan tulis bersama Raka.",
            icon: "🧹",
            delta: { kerapian: 14, kepercayaan: 8, tanggungJawab: 12 },
            outcomeText:
              "Papan tulis bersih dalam sekejap! Bu Maya memuji sikap tanggung jawab kalian.",
            reflectionNote:
              "Kamu langsung menghapus papan tulis agar pelajaran tidak tertunda.",
          },
          {
            id: "repair-coret-2",
            label:
              "Hapus papan tulis sampai bersih dan rapikan spidol atau kapurnya.",
            icon: "✨",
            delta: { kerapian: 14, kepercayaan: 6, tanggungJawab: 12 },
            outcomeText:
              "Papan tulis rapi kembali dan kelas siap belajar.",
            reflectionNote:
              "Kamu membereskan papan tulis dan alat tulisnya dengan tertib.",
          },
        ],
      },
      {
        id: "coret-biarkan-kotor",
        label:
          "Duduk diam saja dan biarkan papan tulis penuh coretan saat Bu Maya datang.",
        icon: "🤐",
        quality: "poor",
        delta: { kerapian: -12, kepercayaan: -8, tanggungJawab: -12 },
        reactionSpeaker: "bu_guru",
        reactionText:
          "Bu Maya perlu waktu menulis karena papan penuh. \"Siapa yang mau bantu hapus papan dulu?\"",
        reflectionNote:
          "Kamu sempat membiarkan papan kotor, lalu langsung maju membantu menghapusnya.",
        needsRepair: true,
        repairPrompt:
          "Bu Maya butuh papan tulis yang bersih. Yuk bantu sekarang!",
        repairOptions: [
          {
            id: "repair-biar-coret-1",
            label:
              "Segera angkat tangan, maju ke depan, dan hapus papan tulis sampai bersih.",
            icon: "🙋",
            delta: { kerapian: 14, kepercayaan: 8, tanggungJawab: 12 },
            outcomeText:
              "\"Terima kasih sudah sigap membantu!\" kata Bu Maya senang.",
            reflectionNote:
              "Kamu mau sigap membantu guru menyiapkan papan tulis.",
          },
          {
            id: "repair-biar-coret-2",
            label:
              "Ajak Raka maju bersama untuk menghapus papan tulis dengan rapi.",
            icon: "🤝",
            delta: { kerapian: 14, kepercayaan: 10, tanggungJawab: 10 },
            outcomeText:
              "Kalian berdua menghapus papan dengan cepat dan kompak.",
            reflectionNote:
              "Kamu mengajak teman bertanggung jawab bersama atas kebersihan papan tulis.",
          },
        ],
      },
    ],
  },
  {
    id: "siang-pensil-tertukar",
    phase: "pulang",
    level: 2,
    zone: "rak_alat",
    zoneLabel: "Tempat Alat Tulis",
    title: "Pensil Warna Tertukar",
    speaker: "sari",
    storyText:
      "Saat merapikan tempat pensil menjelang pulang, kamu melihat pensil warna birumu ternyata tertukar dengan milik Sari.",
    choices: [
      {
        id: "pensil-tukar-jujur",
        label:
          "Hampiri Sari dengan ramah, tunjukkan pensilnya, dan tukar kembali ke pemiliknya.",
        icon: "✏️",
        quality: "best",
        delta: { kerapian: 10, kepercayaan: 14, tanggungJawab: 14 },
        reactionSpeaker: "sari",
        reactionText:
          "\"Astaga, aku juga lagi cari pensil biruku! Makasih banyak sudah jujur ya,\" ucap Sari gembira.",
        reflectionNote:
          "Kamu jujur mengembalikan pensil yang tertukar sehingga Sari tidak kehilangan barangnya.",
        needsRepair: false,
      },
      {
        id: "pensil-masukkan-tas",
        label:
          "Masukkan saja ke tasmu karena warnanya mirip dan Sari belum sadar.",
        icon: "🎒",
        quality: "poor",
        delta: { kerapian: 0, kepercayaan: -14, tanggungJawab: -14 },
        reactionSpeaker: "sari",
        reactionText:
          "Sari tampak bingung mencari di rak alat tulis. \"Pensil biruku ke mana ya? Padahal tadi ada di sini.\"",
        reflectionNote:
          "Kamu sempat menyimpan pensil yang tertukar, lalu jujur mengembalikannya kepada Sari.",
        needsRepair: true,
        repairPrompt:
          "Sari kebingungan mencari pensilnya. Ayo jujur dan kembalikan!",
        repairOptions: [
          {
            id: "repair-pensil-1",
            label:
              "Keluarkan dari tas, minta maaf, dan kembalikan pensil milik Sari.",
            icon: "🙏",
            delta: { kepercayaan: 14, tanggungJawab: 14 },
            outcomeText:
              "Sari tersenyum lega. \"Terima kasih sudah mengembalikan!\"",
            reflectionNote:
              "Kamu berani jujur mengembalikan barang teman yang terbawa.",
          },
          {
            id: "repair-pensil-2",
            label:
              "Minta maaf ke Sari dan bantu cek tempat alat tulis agar tidak ada yang tertinggal.",
            icon: "🤝",
            delta: { kerapian: 8, kepercayaan: 14, tanggungJawab: 12 },
            outcomeText:
              "Semua alat tulis kini kembali lengkap ke pemilik masing-masing.",
            reflectionNote:
              "Kamu mengembalikan pensil Sari dan membantu merapikan tempat alat tulis.",
          },
        ],
      },
      {
        id: "pensil-taruh-sembarang",
        label:
          "Taruh saja pensil Sari di meja kosong tanpa bilang ke siapa-siapa.",
        icon: "😶",
        quality: "moderate",
        delta: { kerapian: -8, kepercayaan: -8, tanggungJawab: -8 },
        reactionSpeaker: "sari",
        reactionText:
          "Sari masih mencari di dekat rak alat tulis karena tidak tahu pensilnya ada di meja lain.",
        reflectionNote:
          "Kamu sempat menaruh pensil sembarangan, lalu memberikannya langsung ke Sari.",
        needsRepair: true,
        repairPrompt:
          "Sari masih mencari pensilnya. Bagaimana cara terbaik membantunya?",
        repairOptions: [
          {
            id: "repair-taruh-1",
            label:
              "Ambil pensil itu dan serahkan langsung ke Sari sambil tersenyum.",
            icon: "😊",
            delta: { kerapian: 8, kepercayaan: 12, tanggungJawab: 10 },
            outcomeText:
              "Sari senang sekali pensilnya ketemu sebelum pulang!",
            reflectionNote:
              "Kamu mengantarkan barang yang tertukar langsung kepada pemiliknya.",
          },
          {
            id: "repair-taruh-2",
            label:
              "Beritahu Sari di mana pensilnya dan minta maaf tadi tidak langsung bilang.",
            icon: "💛",
            delta: { kerapian: 6, kepercayaan: 12, tanggungJawab: 10 },
            outcomeText:
              "Sari berterima kasih dan kalian bersiap pulang bersama.",
            reflectionNote:
              "Kamu belajar berkomunikasi jelas agar teman tidak bingung.",
          },
        ],
      },
    ],
  },
  {
    id: "siang-kursi-meja",
    phase: "pulang",
    level: 3,
    zone: "meja_belajar",
    zoneLabel: "Meja Belajar",
    title: "Kursi Belum Dinaikkan",
    speaker: "bu_guru",
    storyText:
      "Aturan kelas menjelang pulang adalah menaikkan kursi ke atas meja agar petugas piket besok pagi mudah menyapu. Beberapa kursi masih di bawah.",
    choices: [
      {
        id: "kursi-naikkan-ajak",
        label:
          "Naikkan kursimu dengan rapi lalu ajak teman sebangku melakukan hal yang sama.",
        icon: "🪑",
        quality: "best",
        delta: { kerapian: 15, kepercayaan: 10, tanggungJawab: 15 },
        reactionSpeaker: "bu_guru",
        reactionText:
          "\"Wah, barisan meja ini rapi sekali! Terima kasih sudah patuh aturan kelas,\" puji Bu Maya.",
        reflectionNote:
          "Kamu menepati aturan pulang sekolah dengan menaikkan kursi secara rapi.",
        needsRepair: false,
      },
      {
        id: "kursi-lupa-lari",
        label:
          "Langsung keluar kelas karena sudah tidak sabar dijemput di gerbang.",
        icon: "🏃",
        quality: "moderate",
        delta: { kerapian: -12, kepercayaan: -5, tanggungJawab: -12 },
        reactionSpeaker: "bu_guru",
        reactionText:
          "Bu Maya memanggil lembut dari pintu. \"Jangan lupa naikkan kursimu dulu sebelum pulang ya.\"",
        reflectionNote:
          "Kamu sempat terburu-buru keluar kelas, lalu kembali menaikkan kursi dengan tertib.",
        needsRepair: true,
        repairPrompt:
          "Bu Maya mengingatkan aturan sebelum pulang. Yuk perbaiki!",
        repairOptions: [
          {
            id: "repair-kursi-1",
            label:
              "Kembali ke meja, naikkan kursi dengan pelan, dan pamit ke Bu Maya.",
            icon: "🙏",
            delta: { kerapian: 14, kepercayaan: 6, tanggungJawab: 14 },
            outcomeText:
              "Barisan meja tampak rapi! Bu Maya tersenyum dan mengucapkan hati-hati di jalan.",
            reflectionNote:
              "Kamu mau kembali merapikan kursimu sebelum meninggalkan kelas.",
          },
          {
            id: "repair-kursi-2",
            label:
              "Minta maaf karena terburu-buru dan bantu rapikan kursi di barisanku.",
            icon: "✨",
            delta: { kerapian: 15, kepercayaan: 8, tanggungJawab: 12 },
            outcomeText:
              "Satu barisan meja jadi rapi semua. Siap pulang dengan hati lega!",
            reflectionNote:
              "Kamu memperbaiki ketergesaanmu dengan membantu merapikan barisan kursi.",
          },
        ],
      },
      {
        id: "kursi-suruh-piket",
        label:
          "Biarkan saja di bawah, biar anak piket besok pagi yang membereskan.",
        icon: "🙈",
        quality: "poor",
        delta: { kerapian: -14, kepercayaan: -10, tanggungJawab: -14 },
        reactionSpeaker: "sari",
        reactionText:
          "Sari mengingatkan pelan. \"Kasihan yang piket besok kalau semua kursi masih di bawah...\"",
        reflectionNote:
          "Kamu sempat mengandalkan petugas piket besok, lalu ikut menaikkan kursimu.",
        needsRepair: true,
        repairPrompt:
          "Sari benar, menjaga kerapian adalah tugas bersama. Apa yang kamu lakukan?",
        repairOptions: [
          {
            id: "repair-piket-kursi-1",
            label:
              "\"Iya ya, maaf! Ayo kita naikkan kursi kita bareng-bareng.\"",
            icon: "🤝",
            delta: { kerapian: 14, kepercayaan: 12, tanggungJawab: 14 },
            outcomeText:
              "Kalian menaikkan kursi bersama dan kelas tampak siap untuk besok pagi.",
            reflectionNote:
              "Kamu mau menerima masukan teman dan menjalankan aturan bersama.",
          },
          {
            id: "repair-piket-kursi-2",
            label:
              "Langsung naikkan kursimu dan cek apakah masih ada sampah di laci.",
            icon: "🧹",
            delta: { kerapian: 15, kepercayaan: 8, tanggungJawab: 14 },
            outcomeText:
              "Laci dan kursi bersih rapi! Sekarang waktunya pulang sekolah.",
            reflectionNote:
              "Kamu merapikan kursi serta memastikan laci mejamu bersih sebelum pulang.",
          },
        ],
      },
    ],
  },
];

export function getBadgeForMetrics(metrics: {
  kerapian: number;
  kepercayaan: number;
  tanggungJawab: number;
}): { title: string; emoji: string; description: string } {
  const avg =
    (metrics.kerapian + metrics.kepercayaan + metrics.tanggungJawab) / 3;

  if (avg >= 85) {
    return {
      title: "Bintang Piket Teladan",
      emoji: "🌟",
      description:
        "Hebat sekali! Kamu menjaga kelas tetap rapi, jujur kepada teman, dan sangat bertanggung jawab.",
    };
  }
  if (avg >= 70) {
    return {
      title: "Teman Baik & Jujur",
      emoji: "🏅",
      description:
        "Bagus! Kamu mau menjalankan aturan kelas dan berani memperbaiki keadaan saat ada kesalahan kecil.",
    };
  }
  return {
    title: "Pelajar Hebat yang Terus Belajar",
    emoji: "🌱",
    description:
      "Terima kasih sudah menyelesaikan satu hari di kelas! Terus berlatih jujur dan bekerja sama ya.",
  };
}
