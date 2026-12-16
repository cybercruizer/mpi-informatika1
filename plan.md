# Rencana Media Pembelajaran: Informatika Kelas 1 SD — Berpikir Komputasional (Interactive Flat Panel)

## Goal Description
Membangun media pembelajaran interaktif berbasis web (dapat dijalankan secara lokal/offline maupun di browser dalam mode *fullscreen*) untuk mata pelajaran **Informatika Kelas 1 SD (Fase A)** dengan elemen **Berpikir Komputasional**.

Media ini dirancang khusus untuk **Interactive Flat Panel (IFP)** di ruang kelas, sehingga dapat digunakan oleh guru sebagai alat bantu ajar sekaligus dimainkan langsung oleh peserta didik (usia 6–7 tahun) dengan menyentuh layar (*touchscreen*).

**Capaian Pembelajaran (CP) Fase A:**
> *"Pada akhir fase A, peserta didik mampu menerapkan berpikir komputasional dalam menyelesaikan persoalan sehari-hari yang dialami dengan mengidentifikasi, membandingkan, memilih, memilah, mengelompokkan, dan mengurutkan objek konkret."*

---

## Keputusan Desain yang Disepakati
1. **Stack Teknologi:** **Vite + React + TypeScript + Tailwind CSS**, dengan aset ilustrasi **SVG kustom** agar tajam di layar 4K IFP dan dapat dijalankan sepenuhnya offline.
2. **Audio (Tanpa Narasi):** Menggunakan **Web Audio API** untuk menghasilkan **backsound** ceria berulang yang lembut serta efek suara (*SFX* klik, benar, coba lagi) tanpa narasi suara/TTS, dilengkapi tombol **Mute/Unmute** terpisah atau global di bilah atas.
3. **Fitur Papan Kelompok:** Tersedia papan skor/bintang untuk **2–4 kelompok** di kelas (dengan ikon hewan/warna ceria, pilihan kelompok aktif saat bermain, dan tombol reset di Mode Guru/Papan Kelompok).
4. **Struktur Level:** Setiap dari 6 modul memiliki **3 level bertahap** (Level 1: Mudah → Level 2: Sedang → Level 3: Tantangan).

> [!NOTE]
> **Prinsip Desain Khusus Interactive Flat Panel (IFP) & Anak Kelas 1 SD:**
> 1. **Target Sentuh Besar:** Tombol dan objek interaktif minimal `72x72px` (idealnya `96x96px`+) agar mudah disentuh jari anak-anak maupun stylus di layar 65"–86".
> 2. **Dual Interaction (Drag & Drop + Tap-to-Select/Place):** Setiap aktivitas mendukung **seret-lepas (*pointer events*)** sekaligus **ketuk objek lalu ketuk tujuan (*tap-to-move*)** sebagai cadangan jika drag terputus di layar sentuh.
> 3. **Visual Jelas & Minim Teks:** Instruksi menggunakan kata-kata pendek, ikon visual, dan contoh animasi singkat agar mudah dipahami siswa kelas 1 SD tanpa bergantung pada kemampuan membaca panjang.
> 4. **Rasio Layar 16:9 & Tanpa Scroll:** Seluruh aktivitas muat dalam satu layar penuh (`100vw x 100vh`) dengan area interaksi utama di bagian tengah-bawah layar agar mudah dijangkau tangan anak.

---

## Pemetaan Capaian Pembelajaran ke Aktivitas Interaktif

| No | Kompetensi CP | Konteks Sehari-hari | Mekanik Permainan di IFP | Contoh Tugas Siswa (3 Level) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Mengidentifikasi** | Mengenal benda di rumah & sekolah | *Tap / Cari Objek* berdasarkan ciri | Sentuh benda **bulat**, temukan **alat tulis**, identifikasi **benda berwarna tertentu** |
| 2 | **Membandingkan** | Mengamati perbedaan 2 objek | *Pilih / Bandingkan 2 Sisi* | Mana yang **lebih panjang**, keranjang buah **lebih banyak**, benda **lebih berat/besar** |
| 3 | **Memilih** | Menyelesaikan masalah harian | *Problem-Solution Selection* | Cuaca **hujan** (pilih payung/jas hujan), **pergi sekolah** (pilih tas/buku), **mencuci tangan** |
| 4 | **Memilah** | Memisahkan benda ke 2 kategori | *Drag / Tap* ke 2 wadah terpisah | **Sampah Organik vs Anorganik**, **Buah vs Sayur**, **Alat Tulis vs Mainan** |
| 5 | **Mengelompokkan** | Mengumpulkan benda berdasar kesamaan | *Grouping* ke 3 kotak kategori | Kelompokkan berdasarkan **warna**, **bentuk geometri**, atau **ruangan** (Dapur/Kelas/Taman) |
| 6 | **Mengurutkan** | Menyusun urutan logis & pola | *Sequencing Slots* (1–2–3–4) | Urutkan **ukuran** (kecil → besar), **kegiatan pagi** (bangun → mandi → sarapan → sekolah), **pola ABAB/ABC** |

---

## Proposed Changes

```mermaid
flowchart TD
    Home["Beranda (6 Modul + Papan Kelompok)"] --> GroupBoard["Papan Kelompok (2-4 Tim & Bintang)"]
    Home --> M1["1. Mengidentifikasi (3 Level)"]
    Home --> M2["2. Membandingkan (3 Level)"]
    Home --> M3["3. Memilih (3 Level)"]
    Home --> M4["4. Memilah (3 Level)"]
    Home --> M5["5. Mengelompokkan (3 Level)"]
    Home --> M6["6. Mengurutkan (3 Level)"]
    Home --> Guide["Mode Guru (Panduan CP & Reset)"]
    M1 & M2 & M3 & M4 & M5 & M6 --> Engine["Shared IFP Engine (Drag/Tap, Backsound/SFX, Reward ke Kelompok)"]
```

### 1. Inisialisasi Proyek & Konfigurasi IFP
#### [NEW] `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/index.css`
- Setup Vite + React + TypeScript + Tailwind CSS + Vitest.
- Konfigurasi viewport `user-scalable=no` dan CSS `touch-action: none; user-select: none;` pada area permainan agar sentuhan jari di IFP tidak memicu zoom/scroll/seleksi teks.

---

### 2. Core Engine, Audio (Backsound + SFX), & Papan Kelompok
#### [NEW] `src/utils/audio.ts`
- **Web Audio API Synthesizer** (tanpa file eksternal agar 100% andal offline):
  - **Backsound:** Melodi ceria ringan berulang (*pentatonic loop* lembut) yang mulai otomatis setelah interaksi pertama di IFP.
  - **SFX:** Suara klik lembut, nada naik ceria saat jawaban benar/level selesai, dan nada lembut saat jawaban keliru.
  - Kontrol **Mute Backsound** dan **Mute Semua Audio** yang persisten di `localStorage`.

#### [NEW] `src/context/GameContext.tsx`
- State global untuk:
  - **Papan Kelompok:** Konfigurasi 2–4 kelompok (mis. Tim Singa, Tim Panda, Tim Kelinci, Tim Gajah dengan warna & ikon SVG), skor bintang per kelompok, dan pemilihan kelompok yang sedang aktif bermain.
  - **Progres Modul:** Bintang/status selesai per modul & level (tersimpan di `localStorage`, dapat di-reset dari Mode Guru).
  - **Status Audio:** Mute/unmute backsound & SFX.

#### [NEW] `src/components/common/GroupScoreboard.tsx`
- Komponen **Papan Kelompok** yang tampil ringkas di Beranda dan dapat dibuka/diubah jumlah kelompoknya (2, 3, atau 4 kelompok), mengganti giliran tim aktif dengan 1 ketukan besar, serta otomatis menambah bintang ke tim aktif saat menyelesaikan level.

#### [NEW] `src/components/common/IFPLayout.tsx`
- Kerangka layar penuh 16:9 dengan bilah atas: tombol **Beranda**, judul modul & level (1–3), badge **Kelompok Aktif**, tombol **Mute Backsound / Audio**, dan **Fullscreen**.

#### [NEW] `src/components/common/DraggableItem.tsx` & `DropZone.tsx`
- Komponen interaksi ganda berbasis **Pointer Events** (`onPointerDown`, `onPointerMove`, `onPointerUp`) + fallback **Tap-to-Select & Tap-to-Place**.

#### [NEW] `src/components/common/FeedbackOverlay.tsx`
- Umpan balik visual bintang/konfeti saat benar atau selesai level, dengan tombol lanjut ke level berikutnya atau kembali ke beranda.

---

### 3. Aset Visual SVG & Data 3 Level per Modul
#### [NEW] `src/data/objects.ts`
- Katalog objek konkret sehari-hari dengan ilustrasi **SVG kustom** berwarna cerah dan atribut terstruktur (nama, warna, bentuk, ukuran, kategori).

#### [NEW] `src/data/levels/` (`identify.ts`, `compare.ts`, `choose.ts`, `sort.ts`, `group.ts`, `sequence.ts`)
- Masing-masing berisi tepat **3 level bertahap** (Level 1, Level 2, Level 3).

---

### 4. Halaman Utama, Mode Guru, & 6 Modul Permainan
#### [NEW] `src/pages/HomePage.tsx` & `src/components/common/TeacherModal.tsx`
- Beranda dengan 6 kartu modul besar, Papan Kelompok interaktif di sisi atas/samping, dan tombol **Mode Guru** (info CP Fase A + tombol reset progres & reset bintang kelompok).

#### [NEW] `src/modules/` (`IdentifyModule.tsx`, `CompareModule.tsx`, `ChooseModule.tsx`, `SortModule.tsx`, `GroupModule.tsx`, `SequenceModule.tsx`)
- Implementasi 6 modul permainan sesuai pemetaan CP di atas.

---

## Verification Plan

### Automated Tests
1. `npx vitest run` — unit test untuk validasi data 3 level pada seluruh 6 modul (memastikan setiap level memiliki target valid, tidak ada ID objek hilang) dan logika state Papan Kelompok.
2. `npm run build` — memastikan kompilasi TypeScript dan bundling Vite berhasil tanpa error.

### Manual Verification
1. Uji di browser mode layar penuh 16:9 (`1920x1080` dan `1280x720`) dengan *touch simulation*.
2. Verifikasi **Dual Interaction** (drag-and-drop dan tap-to-place) di modul Memilah, Mengelompokkan, dan Mengurutkan.
3. Verifikasi **Backsound & SFX** dapat dinyalakan dan di-mute dengan lancar.
4. Verifikasi **Papan Kelompok** (pilih 2–4 kelompok, ganti tim aktif, selesaikan level, bintang bertambah ke tim aktif, dan reset bekerja).
