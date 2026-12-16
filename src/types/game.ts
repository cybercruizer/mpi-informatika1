export type ModuleId =
  | 'identify'
  | 'compare'
  | 'choose'
  | 'sort'
  | 'group'
  | 'sequence';

export interface ModuleMeta {
  id: ModuleId;
  number: number;
  title: string;
  subtitle: string;
  cpSkill: string;
  color: string;
  bgLight: string;
  borderColor: string;
  emoji: string;
}

export interface GroupTeam {
  id: string;
  name: string;
  emoji: string;
  colorClass: string;
  bgClass: string;
  borderClass: string;
  stars: number;
}

export interface GameObject {
  id: string;
  name: string;
  category: string;
  color: string;
  shape: 'bulat' | 'kotak' | 'segitiga' | 'panjang' | 'lainnya';
  size?: 'kecil' | 'sedang' | 'besar';
  svg: string;
}

export type LevelProgress = Record<ModuleId, number[]>; // array of completed level numbers (1, 2, 3)

export interface AudioSettings {
  bgmMuted: boolean;
  sfxMuted: boolean;
}
