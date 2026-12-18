# 🏫 Piket & Aturan Kelas — Laporan Fitur & Dokumentasi

Game edukasi web interaktif berbahasa Indonesia untuk siswa SD kelas 1–3 (usia 6–9 tahun) yang mengajarkan **tanggung jawab**, **kejujuran**, dan **kompromi** dalam kehidupan sehari-hari di ruang kelas.

Dibangun sepenuhnya di sisi klien menggunakan **Next.js (App Router, TypeScript)** tanpa backend terpisah, tanpa login, dan tanpa iklan.

---

## ✨ Daftar Fitur Utama

### 1. Alur Satu Hari Penuh di Sekolah (3 Fase Waktu)
Pemain mengelola kegiatan kelas dari pagi hingga bel pulang sekolah melalui 3 fase berurutan:
- **Pagi Hari (`06.45 WIB`)** — Persiapan kelas sebelum bel masuk berbunyi.
- **Jam Istirahat (`09.30 WIB`)** — Waktu bermain dan saling meminjam alat tulis.
- **Menjelang Pulang (`12.00 WIB`)** — Pengecekan kerapian kelas sebelum bel pulang berbunyi.

Dilengkapi komponen **PhaseHeader** yang menampilkan jam sekolah, status fase (*Pagi*, *Istirahat*, *Pulang*), serta bar progres menuju bel pulang sekolah.

### 2. Denah Ruang Kelas Interaktif (4 Zona Kelas)
Pada tampilan **Ruang Kelas 2B**, pemain berinteraksi langsung dengan 4 zona kelas yang dilengkapi ilustrasi SVG dinamis (berubah tampilan saat belum selesai dan sesudah beres):
1. **Papan Tulis** (`papan_tulis`) — Menampilkan papan tulis kapur yang masih kotor atau sudah bersih bertuliskan *"Kelas Bersih!"*.
2. **Meja Belajar** (`meja_belajar`) — Menampilkan meja, buku, botol minum, dan genangan air yang hilang setelah dibersihkan.
3. **Tempat Alat Tulis** (`rak_alat`) — Menampilkan kotak krayon warna-warni.
4. **Sudut Buku** (`sudut_buku`) — Menampilkan rak buku cerita dan tanda tanya sebelum barang yang hilang dikembalikan.

Zona yang aktif pada fase berjalan ditandai dengan animasi sorotan (**✨ Periksa Sekarang!**), zona yang sudah selesai ditandai **✓ Sudah Beres**, dan zona untuk fase berikutnya ditandai **🕒 Nanti**.

### 3. Skenario Dilema Sosial Realistis
Terdapat 4 skenario dilema yang dekat dengan keseharian anak kelas 1–3 SD:
- **Piket Pagi Tergoda Bermain** (*Pagi Hari — Papan Tulis*): Tugas piket menghapus papan tulis terhambat karena Raka mengajak bermain sebelum bel masuk.
- **Air Tumpah di Dekat Meja** (*Pagi Hari — Meja Belajar*): Botol minum Sari terbuka dan membasahi lantai di dekat meja belajar.
- **Krayon Pinjaman Patah** (*Jam Istirahat — Tempat Alat Tulis*): Krayon merah milik Dini tidak sengaja patah dua saat dipinjam untuk mewarnai.
- **Barang Kelas Belum Kembali** (*Menjelang Pulang — Sudut Buku*): Dua buku cerita dan gunting kelas belum dikembalikan oleh Edo ke rak sudut buku.

Setiap dilema menyajikan **3 pilihan respons singkat** (maksimal 1–2 kalimat ramah anak) lengkap dengan ikon ekspresi/aksi.

### 4. Konsekuensi Bertingkat & Kesempatan Memperbaiki Keadaan
Permainan tidak menggunakan sistem *game over* mendadak, melainkan konsekuensi bertingkat yang mendidik:
- **Pilihan Terbaik (Jujur & Bertanggung Jawab)**: Memberikan reaksi positif dari teman/guru dan langsung meningkatkan indikator kelas.
- **Pilihan Kurang Tepat**: Menampilkan reaksi wajar dari teman atau wali kelas (**Bu Maya**), menurunkan poin indikator secara terukur, lalu membuka tahap **💡 Kesempatan Memperbaiki Keadaan** dengan **2 pilihan kompromi atau permintaan maaf** agar pemain belajar memperbaiki kesalahannya sebelum melanjutkan ke tahap berikutnya.

### 5. Tiga Indikator Kemajuan Visual
Setiap keputusan memengaruhi 3 indikator utama (dimulai dari nilai awal `60`, dengan rentang `10–100`) disertai penanda perubahan skor (`+` / `-`):
- **🧹 Kerapian Kelas**
- **🤝 Kepercayaan Teman**
- **⭐ Tanggung Jawab**

### 6. Layar Ringkasan Akhir Hari & Refleksi
Setelah seluruh fase selesai dan bel pulang berbunyi (**🔔 Bel Pulang Berbunyi!**), pemain melihat:
- **Lencana Penghargaan** berdasarkan rata-rata nilai akhir:
  - `>= 85`: **🌟 Bintang Piket Teladan**
  - `>= 70`: **🏅 Teman Baik & Jujur**
  - `< 70`: **🌱 Pelajar Hebat yang Terus Belajar**
- **Skor Akhir** untuk ketiga indikator.
- **📝 Refleksi Hari Ini di Kelas**: Ringkasan sederhana setiap pilihan yang diambil beserta dampaknya terhadap teman dan kelas.
- **Tombol `🔄 Main Lagi`** untuk memulai hari baru di kelas.

### 7. Penyimpanan Progres & Riwayat (`localStorage`)
Seluruh progres permainan dan riwayat refleksi disimpan otomatis di browser menggunakan `localStorage` (`piket_kelas_current_v1` dan `piket_kelas_history_v1`):
- Progres hari yang sedang berjalan tetap terjaga jika halaman dimuat ulang.
- Riwayat hingga **5 sesi permainan terakhir** ditampilkan di layar ringkasan (dan pratinjau sesi terakhir muncul di layar pembuka), lengkap dengan tombol **Hapus Riwayat**.
- Tersedia tombol **🔄 Ulangi Hari** pada papan permainan untuk mengulang dari awal kapan saja.

### 8. Tampilan Ramah Anak & Background Ceria
- Tipografi jelas dan tebal dengan kontras tinggi serta tombol berukuran besar agar mudah disentuh/diklik anak usia 6–9 tahun.
- Background halaman menggunakan gradasi lembut biru langit ke krem hangat dengan pola titik-titik halus (*dot-grid*) serta aksen dekoratif ringan (awan, matahari, pensil, bintang).
- Kontainer ruang kelas dilengkapi hiasan bendera segitiga warna-warni (*bunting banner*).

---

## 🗂️ Arsitektur & Struktur Proyek

```text
src/
├── app/
│   ├── globals.css          # Tema warna, font, dan background pola gradasi
│   ├── layout.tsx           # Root layout, metadata Bahasa Indonesia, dan dekorasi latar
│   └── page.tsx             # Halaman utama yang membungkus GameBoard dengan GameProvider
├── components/
│   ├── ClassroomScene.tsx   # Denah Ruang Kelas 2B dengan 4 zona interaktif & ilustrasi SVG
│   ├── DilemmaModal.tsx     # Modal dilema 3 langkah (pilihan, reaksi, perbaikan keadaan)
│   ├── GameBoard.tsx        # Pengatur tampilan utama (welcome, playing, summary)
│   ├── MetricsBar.tsx       # 3 bar indikator visual + badge perubahan skor
│   ├── PhaseHeader.tsx      # Penunjuk fase waktu & progres menuju bel pulang
│   ├── SummaryScreen.tsx    # Layar akhir hari, lencana, refleksi, dan riwayat localStorage
│   └── WelcomeScreen.tsx    # Layar pembuka & penjelasan 3 pilar permainan
├── context/
│   └── GameContext.tsx      # Manajemen state klien & persistensi localStorage
├── data/
│   └── scenarios.ts         # Data fase waktu, karakter, 4 skenario dilema, dan logika lencana
└── types/
    └── game.ts              # Definisi tipe TypeScript seluruh entitas game
```

---

## 🛠️ Tech Stack & Cara Menjalankan

- **Framework**: Next.js 16 (App Router)
- **Bahasa**: TypeScript & React 19
- **Styling**: Tailwind CSS v4

### Menjalankan di Lokal
```bash
npm install
npm run dev
```
Buka `http://localhost:3000` di browser.

### Pemeriksaan TypeScript & Build Produksi
```bash
npx tsc --noEmit
npm run build
npm run start
```
