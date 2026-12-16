import { GameObject } from '../types/game';

export const GAME_OBJECTS: Record<string, GameObject> = {
  // === BUAH & SAYUR ===
  apel: {
    id: 'apel',
    name: 'Apel Merah',
    category: 'buah',
    color: 'merah',
    shape: 'bulat',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 24 C50 14, 62 10, 66 16 C60 22, 54 24, 50 24Z" fill="#22c55e"/>
      <rect x="47" y="16" width="6" height="14" rx="3" fill="#78350f"/>
      <path d="M50 28 C30 24, 16 40, 20 62 C24 82, 38 90, 50 86 C62 90, 76 82, 80 62 C84 40, 70 24, 50 28Z" fill="#ef4444"/>
      <ellipse cx="35" cy="46" rx="6" ry="12" transform="rotate(-20 35 46)" fill="#fca5a5" opacity="0.65"/>
    </svg>`,
  },
  pisang: {
    id: 'pisang',
    name: 'Pisang',
    category: 'buah',
    color: 'kuning',
    shape: 'panjang',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 72 C36 86, 72 80, 82 32 C84 24, 78 18, 72 22 C68 48, 46 66, 20 64 C16 64, 18 70, 22 72Z" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
      <rect x="74" y="16" width="8" height="10" rx="3" transform="rotate(20 74 16)" fill="#78350f"/>
    </svg>`,
  },
  jeruk: {
    id: 'jeruk',
    name: 'Jeruk',
    category: 'buah',
    color: 'oranye',
    shape: 'bulat',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="54" r="32" fill="#f97316"/>
      <path d="M50 22 C54 12, 68 12, 70 20 C62 24, 54 24, 50 22Z" fill="#16a34a"/>
      <circle cx="38" cy="42" r="5" fill="#fed7aa" opacity="0.7"/>
    </svg>`,
  },
  wortel: {
    id: 'wortel',
    name: 'Wortel',
    category: 'sayur',
    color: 'oranye',
    shape: 'panjang',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M46 28 C38 14, 30 14, 34 26 M50 28 C50 10, 56 10, 54 26 M54 28 C64 14, 70 18, 62 28" stroke="#16a34a" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="M34 30 Q50 24 66 30 L53 88 Q50 93 47 88 Z" fill="#f97316"/>
      <line x1="42" y1="44" x2="54" y2="44" stroke="#c2410c" stroke-width="3" stroke-linecap="round"/>
      <line x1="44" y1="58" x2="56" y2="58" stroke="#c2410c" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  brokoli: {
    id: 'brokoli',
    name: 'Brokoli',
    category: 'sayur',
    color: 'hijau',
    shape: 'lainnya',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M42 56 L40 86 Q50 90 60 86 L58 56 Z" fill="#84cc16"/>
      <circle cx="34" cy="44" r="16" fill="#16a34a"/>
      <circle cx="50" cy="34" r="18" fill="#15803d"/>
      <circle cx="66" cy="44" r="16" fill="#16a34a"/>
      <circle cx="44" cy="48" r="14" fill="#22c55e"/>
      <circle cx="58" cy="48" r="14" fill="#22c55e"/>
    </svg>`,
  },

  // === ALAT TULIS ===
  pensil: {
    id: 'pensil',
    name: 'Pensil',
    category: 'alat_tulis',
    color: 'kuning',
    shape: 'panjang',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(-35 50 50)">
        <rect x="20" y="40" width="52" height="20" rx="2" fill="#facc15"/>
        <rect x="14" y="40" width="10" height="20" rx="3" fill="#f472b6"/>
        <polygon points="72,40 90,50 72,60" fill="#fde68a"/>
        <polygon points="83,46 90,50 83,54" fill="#1e293b"/>
      </g>
    </svg>`,
  },
  buku: {
    id: 'buku',
    name: 'Buku Tulis',
    category: 'alat_tulis',
    color: 'biru',
    shape: 'kotak',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="22" y="18" width="56" height="66" rx="6" fill="#3b82f6"/>
      <rect x="22" y="18" width="12" height="66" rx="4" fill="#1d4ed8"/>
      <rect x="42" y="30" width="28" height="14" rx="3" fill="#ffffff"/>
      <line x1="42" y1="56" x2="70" y2="56" stroke="#93c5fd" stroke-width="4" stroke-linecap="round"/>
      <line x1="42" y1="66" x2="64" y2="66" stroke="#93c5fd" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  },
  penghapus: {
    id: 'penghapus',
    name: 'Penghapus',
    category: 'alat_tulis',
    color: 'merah',
    shape: 'kotak',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(-20 50 50)">
        <rect x="20" y="34" width="38" height="32" rx="5" fill="#fb7185"/>
        <rect x="52" y="34" width="28" height="32" rx="5" fill="#60a5fa"/>
      </g>
    </svg>`,
  },
  penggaris: {
    id: 'penggaris',
    name: 'Penggaris',
    category: 'alat_tulis',
    color: 'kuning',
    shape: 'panjang',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(-25 50 50)">
        <rect x="12" y="38" width="76" height="24" rx="4" fill="#fbbf24" stroke="#d97706" stroke-width="3"/>
        <line x1="24" y1="38" x2="24" y2="48" stroke="#78350f" stroke-width="3"/>
        <line x1="36" y1="38" x2="36" y2="45" stroke="#78350f" stroke-width="3"/>
        <line x1="48" y1="38" x2="48" y2="48" stroke="#78350f" stroke-width="3"/>
        <line x1="60" y1="38" x2="60" y2="45" stroke="#78350f" stroke-width="3"/>
        <line x1="72" y1="38" x2="72" y2="48" stroke="#78350f" stroke-width="3"/>
      </g>
    </svg>`,
  },

  // === MAINAN & BENTUK ===
  bola: {
    id: 'bola',
    name: 'Bola',
    category: 'mainan',
    color: 'merah',
    shape: 'bulat',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="34" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
      <polygon points="50,34 64,44 59,60 41,60 36,44" fill="#1e293b"/>
      <line x1="50" y1="16" x2="50" y2="34" stroke="#1e293b" stroke-width="4"/>
      <line x1="64" y1="44" x2="82" y2="38" stroke="#1e293b" stroke-width="4"/>
      <line x1="36" y1="44" x2="18" y2="38" stroke="#1e293b" stroke-width="4"/>
      <line x1="41" y1="60" x2="30" y2="76" stroke="#1e293b" stroke-width="4"/>
      <line x1="59" y1="60" x2="70" y2="76" stroke="#1e293b" stroke-width="4"/>
    </svg>`,
  },
  jam: {
    id: 'jam',
    name: 'Jam Dinding',
    category: 'rumah',
    color: 'biru',
    shape: 'bulat',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="34" fill="#38bdf8"/>
      <circle cx="50" cy="50" r="26" fill="#ffffff"/>
      <line x1="50" y1="50" x2="50" y2="30" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
      <line x1="50" y1="50" x2="64" y2="54" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
      <circle cx="50" cy="50" r="4" fill="#1e293b"/>
    </svg>`,
  },
  piring: {
    id: 'piring',
    name: 'Piring',
    category: 'dapur',
    color: 'biru',
    shape: 'bulat',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="34" fill="#e0f2fe" stroke="#38bdf8" stroke-width="4"/>
      <circle cx="50" cy="50" r="22" fill="#ffffff" stroke="#bae6fd" stroke-width="3"/>
    </svg>`,
  },
  robot: {
    id: 'robot',
    name: 'Mainan Robot',
    category: 'mainan',
    color: 'biru',
    shape: 'kotak',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <line x1="50" y1="12" x2="50" y2="24" stroke="#64748b" stroke-width="4"/>
      <circle cx="50" cy="12" r="5" fill="#ef4444"/>
      <rect x="30" y="24" width="40" height="28" rx="6" fill="#60a5fa"/>
      <circle cx="42" cy="36" r="5" fill="#fef08a"/>
      <circle cx="58" cy="36" r="5" fill="#fef08a"/>
      <rect x="26" y="54" width="48" height="30" rx="6" fill="#3b82f6"/>
      <rect x="38" y="62" width="24" height="12" rx="3" fill="#93c5fd"/>
    </svg>`,
  },
  mobil: {
    id: 'mobil',
    name: 'Mobil Mainan',
    category: 'mainan',
    color: 'merah',
    shape: 'lainnya',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 52 L34 32 L66 32 L78 52 Z" fill="#ef4444"/>
      <rect x="14" y="50" width="72" height="22" rx="8" fill="#dc2626"/>
      <rect x="36" y="36" width="28" height="14" rx="3" fill="#bae6fd"/>
      <circle cx="32" cy="74" r="10" fill="#1e293b"/>
      <circle cx="32" cy="74" r="4" fill="#cbd5e1"/>
      <circle cx="68" cy="74" r="10" fill="#1e293b"/>
      <circle cx="68" cy="74" r="4" fill="#cbd5e1"/>
    </svg>`,
  },

  // === SAMPAH ORGANIK & ANORGANIK ===
  daun: {
    id: 'daun',
    name: 'Daun Kering',
    category: 'organik',
    color: 'hijau',
    shape: 'lainnya',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 76 C24 36, 56 18, 82 22 C78 56, 58 78, 24 76Z" fill="#84cc16"/>
      <line x1="20" y1="80" x2="72" y2="28" stroke="#3f6212" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  },
  kulit_pisang: {
    id: 'kulit_pisang',
    name: 'Sisa Kulit Pisang',
    category: 'organik',
    color: 'kuning',
    shape: 'lainnya',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="46" y="18" width="8" height="14" rx="3" fill="#78350f"/>
      <path d="M46 30 C30 40, 18 60, 20 76 C30 70, 40 58, 48 44" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
      <path d="M54 30 C70 40, 82 60, 80 76 C70 70, 60 58, 52 44" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
      <path d="M50 32 C44 50, 42 70, 50 82 C58 70, 56 50, 50 32" fill="#eab308" stroke="#ca8a04" stroke-width="2"/>
    </svg>`,
  },
  sisa_apel: {
    id: 'sisa_apel',
    name: 'Sisa Buah Apel',
    category: 'organik',
    color: 'merah',
    shape: 'lainnya',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="47" y="16" width="6" height="12" rx="3" fill="#78350f"/>
      <path d="M30 28 Q50 24 70 28 Q58 38 56 50 Q58 62 70 74 Q50 82 30 74 Q42 62 44 50 Q42 38 30 28Z" fill="#fef3c7" stroke="#ef4444" stroke-width="4"/>
      <ellipse cx="47" cy="48" rx="2" ry="4" fill="#451a03"/>
      <ellipse cx="53" cy="54" rx="2" ry="4" fill="#451a03"/>
    </svg>`,
  },
  botol_plastik: {
    id: 'botol_plastik',
    name: 'Botol Plastik',
    category: 'anorganik',
    color: 'biru',
    shape: 'panjang',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="42" y="12" width="16" height="10" rx="2" fill="#2563eb"/>
      <path d="M38 24 L62 24 L68 38 L68 84 Q68 88 62 88 L38 88 Q32 88 32 84 L32 38 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
      <rect x="33" y="48" width="34" height="18" fill="#38bdf8"/>
    </svg>`,
  },
  kaleng: {
    id: 'kaleng',
    name: 'Kaleng Minuman',
    category: 'anorganik',
    color: 'merah',
    shape: 'kotak',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="22" width="40" height="58" rx="6" fill="#ef4444"/>
      <ellipse cx="50" cy="22" rx="20" ry="6" fill="#cbd5e1"/>
      <rect x="30" y="38" width="40" height="16" fill="#fecaca"/>
    </svg>`,
  },
  kantong_plastik: {
    id: 'kantong_plastik',
    name: 'Kantong Plastik',
    category: 'anorganik',
    color: 'kuning',
    shape: 'lainnya',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M34 20 L34 36 L22 44 L22 82 Q22 86 28 86 L72 86 Q78 86 78 82 L78 44 L66 36 L66 20 L56 20 L56 34 L44 34 L44 20 Z" fill="#fde047" stroke="#eab308" stroke-width="3"/>
    </svg>`,
  },

  // === KEPERLUAN HARIAN (MEMILIH) ===
  payung: {
    id: 'payung',
    name: 'Payung',
    category: 'hujan',
    color: 'biru',
    shape: 'lainnya',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 50 C16 24, 84 24, 84 50 Z" fill="#3b82f6"/>
      <path d="M50 50 L50 78 C50 86, 40 86, 40 78" stroke="#78350f" stroke-width="5" fill="none" stroke-linecap="round"/>
    </svg>`,
  },
  jas_hujan: {
    id: 'jas_hujan',
    name: 'Jas Hujan',
    category: 'hujan',
    color: 'kuning',
    shape: 'lainnya',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M36 22 Q50 12 64 22 L82 44 L72 52 L66 44 L66 84 L34 84 L34 44 L28 52 L18 44 Z" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
      <line x1="50" y1="32" x2="50" y2="84" stroke="#ca8a04" stroke-width="3"/>
    </svg>`,
  },
  kacamata_hitam: {
    id: 'kacamata_hitam',
    name: 'Kacamata Hitam',
    category: 'panas',
    color: 'hitam',
    shape: 'lainnya',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="38" width="30" height="22" rx="6" fill="#1e293b"/>
      <rect x="56" y="38" width="30" height="22" rx="6" fill="#1e293b"/>
      <line x1="44" y1="45" x2="56" y2="45" stroke="#1e293b" stroke-width="5"/>
    </svg>`,
  },
  tas_sekolah: {
    id: 'tas_sekolah',
    name: 'Tas Sekolah',
    category: 'sekolah',
    color: 'merah',
    shape: 'kotak',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M38 24 C38 14, 62 14, 62 24" stroke="#b91c1c" stroke-width="6" fill="none"/>
      <rect x="24" y="24" width="52" height="60" rx="14" fill="#ef4444"/>
      <rect x="32" y="52" width="36" height="24" rx="6" fill="#fca5a5"/>
      <line x1="24" y1="42" x2="76" y2="42" stroke="#b91c1c" stroke-width="4"/>
    </svg>`,
  },
  sabun: {
    id: 'sabun',
    name: 'Sabun Cuci Tangan',
    category: 'kebersihan',
    color: 'hijau',
    shape: 'kotak',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 18 L58 18 L58 28 L48 28 Z" fill="#64748b"/>
      <rect x="32" y="28" width="36" height="56" rx="10" fill="#2dd4bf"/>
      <circle cx="50" cy="54" r="10" fill="#ffffff" opacity="0.8"/>
    </svg>`,
  },
  sikat_gigi: {
    id: 'sikat_gigi',
    name: 'Sikat Gigi',
    category: 'kebersihan',
    color: 'biru',
    shape: 'panjang',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(-35 50 50)">
        <rect x="14" y="46" width="72" height="10" rx="5" fill="#38bdf8"/>
        <rect x="64" y="34" width="20" height="12" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      </g>
    </svg>`,
  },

  // === BENTUK GEOMETRI (UNTUK MENGELOMPOKKAN & POLA) ===
  lingkaran_merah: {
    id: 'lingkaran_merah',
    name: 'Lingkaran Merah',
    category: 'geometri',
    color: 'merah',
    shape: 'bulat',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="34" fill="#ef4444"/></svg>`,
  },
  persegi_biru: {
    id: 'persegi_biru',
    name: 'Persegi Biru',
    category: 'geometri',
    color: 'biru',
    shape: 'kotak',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="18" width="64" height="64" rx="8" fill="#3b82f6"/></svg>`,
  },
  segitiga_kuning: {
    id: 'segitiga_kuning',
    name: 'Segitiga Kuning',
    category: 'geometri',
    color: 'kuning',
    shape: 'segitiga',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,16 86,82 14,82" fill="#facc15" stroke="#eab308" stroke-width="4" stroke-linejoin="round"/></svg>`,
  },
  lingkaran_hijau: {
    id: 'lingkaran_hijau',
    name: 'Lingkaran Hijau',
    category: 'geometri',
    color: 'hijau',
    shape: 'bulat',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="34" fill="#22c55e"/></svg>`,
  },
  persegi_merah: {
    id: 'persegi_merah',
    name: 'Persegi Merah',
    category: 'geometri',
    color: 'merah',
    shape: 'kotak',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="18" width="64" height="64" rx="8" fill="#ef4444"/></svg>`,
  },
  segitiga_biru: {
    id: 'segitiga_biru',
    name: 'Segitiga Biru',
    category: 'geometri',
    color: 'biru',
    shape: 'segitiga',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,16 86,82 14,82" fill="#3b82f6" stroke="#2563eb" stroke-width="4" stroke-linejoin="round"/></svg>`,
  },

  // === KEGIATAN PAGI (MENGURUTKAN) ===
  bangun_tidur: {
    id: 'bangun_tidur',
    name: '1. Bangun Tidur',
    category: 'kegiatan',
    color: 'biru',
    shape: 'lainnya',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="54" width="72" height="22" rx="6" fill="#60a5fa"/>
      <rect x="14" y="40" width="10" height="44" rx="4" fill="#78350f"/>
      <rect x="76" y="48" width="10" height="36" rx="4" fill="#78350f"/>
      <circle cx="34" cy="44" r="10" fill="#fde68a"/>
      <circle cx="76" cy="24" r="10" fill="#facc15"/>
    </svg>`,
  },
  mandi_pagi: {
    id: 'mandi_pagi',
    name: '2. Mandi Pagi',
    category: 'kegiatan',
    color: 'biru',
    shape: 'lainnya',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 22 L50 22 L50 32" stroke="#64748b" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M40 32 L60 32 L55 40 L45 40 Z" fill="#94a3b8"/>
      <circle cx="42" cy="52" r="4" fill="#38bdf8"/>
      <circle cx="50" cy="58" r="4" fill="#38bdf8"/>
      <circle cx="58" cy="52" r="4" fill="#38bdf8"/>
      <circle cx="46" cy="70" r="4" fill="#38bdf8"/>
      <circle cx="54" cy="72" r="4" fill="#38bdf8"/>
    </svg>`,
  },
  sarapan: {
    id: 'sarapan',
    name: '3. Sarapan',
    category: 'kegiatan',
    color: 'kuning',
    shape: 'lainnya',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="54" r="30" fill="#f1f5f9" stroke="#94a3b8" stroke-width="4"/>
      <circle cx="46" cy="54" r="16" fill="#ffffff"/>
      <circle cx="46" cy="54" r="8" fill="#facc15"/>
      <rect x="66" y="34" width="6" height="36" rx="3" fill="#64748b"/>
    </svg>`,
  },
  berangkat_sekolah: {
    id: 'berangkat_sekolah',
    name: '4. Ke Sekolah',
    category: 'kegiatan',
    color: 'merah',
    shape: 'lainnya',
    svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,16 84,42 16,42" fill="#ef4444"/>
      <rect x="22" y="42" width="56" height="40" fill="#fef3c7" stroke="#f59e0b" stroke-width="3"/>
      <rect x="42" y="56" width="16" height="26" rx="2" fill="#78350f"/>
      <circle cx="50" cy="30" r="5" fill="#ffffff"/>
    </svg>`,
  },
};
