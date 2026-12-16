// Data 3 Level untuk masing-masing dari 6 modul Berpikir Komputasional Kelas 1 SD

export interface IdentifyLevel {
  level: number;
  instruction: string;
  hint: string;
  items: string[]; // object IDs
  targetIds: string[]; // correct object IDs to tap
}

export const IDENTIFY_LEVELS: IdentifyLevel[] = [
  {
    level: 1,
    instruction: 'Sentuh semua benda yang berbentuk BULAT!',
    hint: 'Cari benda yang bentuknya bundar seperti bola.',
    items: ['bola', 'buku', 'jam', 'pensil'],
    targetIds: ['bola', 'jam'],
  },
  {
    level: 2,
    instruction: 'Temukan semua ALAT TULIS untuk sekolah!',
    hint: 'Pilih benda yang dipakai untuk menulis dan menggambar.',
    items: ['apel', 'pensil', 'bola', 'buku', 'piring', 'penghapus'],
    targetIds: ['pensil', 'buku', 'penghapus'],
  },
  {
    level: 3,
    instruction: 'Sentuh semua benda yang berwarna MERAH!',
    hint: 'Perhatikan warna merah pada gambar.',
    items: ['apel', 'pisang', 'mobil', 'botol_plastik', 'kaleng', 'brokoli'],
    targetIds: ['apel', 'mobil', 'kaleng'],
  },
];

export interface CompareLevel {
  level: number;
  instruction: string;
  left: {
    label: string;
    objectId: string;
    count: number;
    scale: number; // visual scale factor
  };
  right: {
    label: string;
    objectId: string;
    count: number;
    scale: number;
  };
  correctSide: 'left' | 'right';
}

export const COMPARE_LEVELS: CompareLevel[] = [
  {
    level: 1,
    instruction: 'Mana bola yang ukurannya LEBIH BESAR?',
    left: { label: 'Bola Kiri', objectId: 'bola', count: 1, scale: 0.7 },
    right: { label: 'Bola Kanan', objectId: 'bola', count: 1, scale: 1.25 },
    correctSide: 'right',
  },
  {
    level: 2,
    instruction: 'Mana keranjang yang buah apelnya LEBIH BANYAK?',
    left: { label: '5 Apel', objectId: 'apel', count: 5, scale: 0.85 },
    right: { label: '2 Apel', objectId: 'apel', count: 2, scale: 0.85 },
    correctSide: 'left',
  },
  {
    level: 3,
    instruction: 'Mana pensil yang ukurannya LEBIH PANJANG?',
    left: { label: 'Pensil Pendek', objectId: 'pensil', count: 1, scale: 0.65 },
    right: { label: 'Penggaris Panjang', objectId: 'penggaris', count: 1, scale: 1.25 },
    correctSide: 'right',
  },
];

export interface ChooseLevel {
  level: number;
  scenarioEmoji: string;
  scenarioTitle: string;
  instruction: string;
  options: string[];
  correctIds: string[];
}

export const CHOOSE_LEVELS: ChooseLevel[] = [
  {
    level: 1,
    scenarioEmoji: '🌧️',
    scenarioTitle: 'Di luar sedang HUJAN DERAS!',
    instruction: 'Pilih 2 benda yang tepat agar tidak basah kehujanan!',
    options: ['payung', 'kacamata_hitam', 'jas_hujan', 'bola'],
    correctIds: ['payung', 'jas_hujan'],
  },
  {
    level: 2,
    scenarioEmoji: '🎒',
    scenarioTitle: 'Besok pagi kita berangkat SEKOLAH!',
    instruction: 'Pilih 3 benda yang harus dimasukkan ke dalam tas sekolah!',
    options: ['buku', 'pensil', 'piring', 'penggaris', 'kulit_pisang'],
    correctIds: ['buku', 'pensil', 'penggaris'],
  },
  {
    level: 3,
    scenarioEmoji: '🧼',
    scenarioTitle: 'Tangan kotor setelah bermain di taman!',
    instruction: 'Pilih benda yang tepat untuk menjaga kebersihan diri!',
    options: ['sabun', 'mobil', 'sikat_gigi', 'kaleng', 'wortel'],
    correctIds: ['sabun', 'sikat_gigi'],
  },
];

export interface SortBucket {
  id: string;
  label: string;
  emoji: string;
  colorClass: string;
}

export interface SortLevel {
  level: number;
  instruction: string;
  buckets: [SortBucket, SortBucket];
  items: { objectId: string; bucketId: string }[];
}

export const SORT_LEVELS: SortLevel[] = [
  {
    level: 1,
    instruction: 'Pilah BUAH dan ALAT TULIS ke dalam dua kotak!',
    buckets: [
      { id: 'buah', label: 'Buah-buahan', emoji: '🍎', colorClass: 'bg-rose-50 border-rose-300 text-rose-800' },
      { id: 'alat_tulis', label: 'Alat Tulis', emoji: '✏️', colorClass: 'bg-sky-50 border-sky-300 text-sky-800' },
    ],
    items: [
      { objectId: 'apel', bucketId: 'buah' },
      { objectId: 'pensil', bucketId: 'alat_tulis' },
      { objectId: 'pisang', bucketId: 'buah' },
      { objectId: 'buku', bucketId: 'alat_tulis' },
    ],
  },
  {
    level: 2,
    instruction: 'Pilah BUAH dan SAYUR ke wadah yang tepat!',
    buckets: [
      { id: 'buah', label: 'Buah', emoji: '🍊', colorClass: 'bg-amber-50 border-amber-300 text-amber-800' },
      { id: 'sayur', label: 'Sayur', emoji: '🥦', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-800' },
    ],
    items: [
      { objectId: 'apel', bucketId: 'buah' },
      { objectId: 'wortel', bucketId: 'sayur' },
      { objectId: 'jeruk', bucketId: 'buah' },
      { objectId: 'brokoli', bucketId: 'sayur' },
      { objectId: 'pisang', bucketId: 'buah' },
    ],
  },
  {
    level: 3,
    instruction: 'Pilah Sampah ORGANIK dan ANORGANIK!',
    buckets: [
      { id: 'organik', label: 'Sampah Organik (Alami)', emoji: '🍂', colorClass: 'bg-lime-50 border-lime-400 text-lime-800' },
      { id: 'anorganik', label: 'Sampah Anorganik (Plastik/Kaleng)', emoji: '♻️', colorClass: 'bg-cyan-50 border-cyan-400 text-cyan-800' },
    ],
    items: [
      { objectId: 'daun', bucketId: 'organik' },
      { objectId: 'botol_plastik', bucketId: 'anorganik' },
      { objectId: 'kulit_pisang', bucketId: 'organik' },
      { objectId: 'kaleng', bucketId: 'anorganik' },
      { objectId: 'sisa_apel', bucketId: 'organik' },
      { objectId: 'kantong_plastik', bucketId: 'anorganik' },
    ],
  },
];

export interface GroupBucket {
  id: string;
  label: string;
  emoji: string;
  colorClass: string;
}

export interface GroupLevel {
  level: number;
  instruction: string;
  groups: GroupBucket[];
  items: { objectId: string; groupId: string }[];
}

export const GROUP_LEVELS: GroupLevel[] = [
  {
    level: 1,
    instruction: 'Kelompokkan bentuk berdasarkan WARNANYA!',
    groups: [
      { id: 'merah', label: 'Warna Merah', emoji: '🔴', colorClass: 'bg-rose-50 border-rose-300 text-rose-800' },
      { id: 'biru', label: 'Warna Biru', emoji: '🔵', colorClass: 'bg-sky-50 border-sky-300 text-sky-800' },
      { id: 'kuning', label: 'Warna Kuning', emoji: '🟡', colorClass: 'bg-amber-50 border-amber-300 text-amber-800' },
    ],
    items: [
      { objectId: 'lingkaran_merah', groupId: 'merah' },
      { objectId: 'persegi_biru', groupId: 'biru' },
      { objectId: 'segitiga_kuning', groupId: 'kuning' },
      { objectId: 'persegi_merah', groupId: 'merah' },
      { objectId: 'segitiga_biru', groupId: 'biru' },
    ],
  },
  {
    level: 2,
    instruction: 'Kelompokkan benda berdasarkan BENTUKNYA!',
    groups: [
      { id: 'bulat', label: 'Bentuk Bulat', emoji: '⚪', colorClass: 'bg-violet-50 border-violet-300 text-violet-800' },
      { id: 'kotak', label: 'Bentuk Kotak', emoji: '🟦', colorClass: 'bg-sky-50 border-sky-300 text-sky-800' },
      { id: 'segitiga', label: 'Bentuk Segitiga', emoji: '🔺', colorClass: 'bg-amber-50 border-amber-300 text-amber-800' },
    ],
    items: [
      { objectId: 'bola', groupId: 'bulat' },
      { objectId: 'buku', groupId: 'kotak' },
      { objectId: 'segitiga_kuning', groupId: 'segitiga' },
      { objectId: 'jam', groupId: 'bulat' },
      { objectId: 'persegi_merah', groupId: 'kotak' },
      { objectId: 'segitiga_biru', groupId: 'segitiga' },
    ],
  },
  {
    level: 3,
    instruction: 'Kelompokkan benda ke KELOMPOK ASALNYA!',
    groups: [
      { id: 'buah', label: 'Kelompok Buah', emoji: '🍓', colorClass: 'bg-rose-50 border-rose-300 text-rose-800' },
      { id: 'alat_tulis', label: 'Kelompok Sekolah', emoji: '📚', colorClass: 'bg-sky-50 border-sky-300 text-sky-800' },
      { id: 'mainan', label: 'Kelompok Mainan', emoji: '🧸', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-800' },
    ],
    items: [
      { objectId: 'apel', groupId: 'buah' },
      { objectId: 'pensil', groupId: 'alat_tulis' },
      { objectId: 'robot', groupId: 'mainan' },
      { objectId: 'jeruk', groupId: 'buah' },
      { objectId: 'penghapus', groupId: 'alat_tulis' },
      { objectId: 'mobil', groupId: 'mainan' },
    ],
  },
];

export interface SequenceLevel {
  level: number;
  mode: 'size' | 'daily' | 'pattern';
  instruction: string;
  slots: {
    index: number;
    label: string;
    expectedObjectId: string;
    scale?: number;
    prefilled?: boolean;
  }[];
  pool: {
    uid: string;
    objectId: string;
    scale?: number;
    label?: string;
  }[];
}

export const SEQUENCE_LEVELS: SequenceLevel[] = [
  {
    level: 1,
    mode: 'size',
    instruction: 'Urutkan bola dari yang PALING KECIL ke PALING BESAR!',
    slots: [
      { index: 0, label: '1. Kecil', expectedObjectId: 'bola', scale: 0.6 },
      { index: 1, label: '2. Sedang', expectedObjectId: 'bola', scale: 0.9 },
      { index: 2, label: '3. Besar', expectedObjectId: 'bola', scale: 1.25 },
    ],
    pool: [
      { uid: 'bola-besar', objectId: 'bola', scale: 1.25, label: 'Bola Besar' },
      { uid: 'bola-kecil', objectId: 'bola', scale: 0.6, label: 'Bola Kecil' },
      { uid: 'bola-sedang', objectId: 'bola', scale: 0.9, label: 'Bola Sedang' },
    ],
  },
  {
    level: 2,
    mode: 'daily',
    instruction: 'Urutkan KEGIATAN PAGI sebelum berangkat sekolah!',
    slots: [
      { index: 0, label: 'Urutan 1', expectedObjectId: 'bangun_tidur' },
      { index: 1, label: 'Urutan 2', expectedObjectId: 'mandi_pagi' },
      { index: 2, label: 'Urutan 3', expectedObjectId: 'sarapan' },
      { index: 3, label: 'Urutan 4', expectedObjectId: 'berangkat_sekolah' },
    ],
    pool: [
      { uid: 'seq-sarapan', objectId: 'sarapan' },
      { uid: 'seq-bangun', objectId: 'bangun_tidur' },
      { uid: 'seq-sekolah', objectId: 'berangkat_sekolah' },
      { uid: 'seq-mandi', objectId: 'mandi_pagi' },
    ],
  },
  {
    level: 3,
    mode: 'pattern',
    instruction: 'Lanjutkan POLA BENTUK berikut ini dengan tepat!',
    slots: [
      { index: 0, label: '1', expectedObjectId: 'lingkaran_merah', prefilled: true },
      { index: 1, label: '2', expectedObjectId: 'persegi_biru', prefilled: true },
      { index: 2, label: '3', expectedObjectId: 'segitiga_kuning', prefilled: true },
      { index: 3, label: '4 (?)', expectedObjectId: 'lingkaran_merah' },
      { index: 4, label: '5 (?)', expectedObjectId: 'persegi_biru' },
      { index: 5, label: '6 (?)', expectedObjectId: 'segitiga_kuning' },
    ],
    pool: [
      { uid: 'pat-segitiga', objectId: 'segitiga_kuning' },
      { uid: 'pat-lingkaran', objectId: 'lingkaran_merah' },
      { uid: 'pat-persegi', objectId: 'persegi_biru' },
    ],
  },
];
