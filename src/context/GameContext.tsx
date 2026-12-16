import React, { createContext, useContext, useEffect, useState } from 'react';
import { AudioSettings, GroupTeam, LevelProgress, ModuleId } from '../types/game';
import { audioEngine } from '../utils/audio';

const DEFAULT_TEAMS: GroupTeam[] = [
  {
    id: 'singa',
    name: 'Kelompok Singa',
    emoji: '🦁',
    colorClass: 'text-amber-700',
    bgClass: 'bg-amber-100',
    borderClass: 'border-amber-400',
    stars: 0,
  },
  {
    id: 'panda',
    name: 'Kelompok Panda',
    emoji: '🐼',
    colorClass: 'text-emerald-700',
    bgClass: 'bg-emerald-100',
    borderClass: 'border-emerald-400',
    stars: 0,
  },
  {
    id: 'kelinci',
    name: 'Kelompok Kelinci',
    emoji: '🐰',
    colorClass: 'text-rose-700',
    bgClass: 'bg-rose-100',
    borderClass: 'border-rose-400',
    stars: 0,
  },
  {
    id: 'gajah',
    name: 'Kelompok Gajah',
    emoji: '🐘',
    colorClass: 'text-sky-700',
    bgClass: 'bg-sky-100',
    borderClass: 'border-sky-400',
    stars: 0,
  },
];

const DEFAULT_PROGRESS: LevelProgress = {
  identify: [],
  compare: [],
  choose: [],
  sort: [],
  group: [],
  sequence: [],
};

const STORAGE_KEY = 'virtuallab_ifp_sd1_state_v1';

interface StoredState {
  groupCount: number;
  teams: GroupTeam[];
  activeTeamId: string;
  progress: LevelProgress;
  audio: AudioSettings;
}

interface GameContextValue {
  groupCount: number;
  setGroupCount: (count: number) => void;
  teams: GroupTeam[];
  activeTeams: GroupTeam[];
  activeTeamId: string;
  setActiveTeamId: (id: string) => void;
  activeTeam: GroupTeam;
  addStarToActiveTeam: (amount?: number) => void;
  adjustTeamStar: (teamId: string, delta: number) => void;
  resetGroupStars: () => void;
  progress: LevelProgress;
  markLevelComplete: (moduleId: ModuleId, level: number) => void;
  resetAllProgress: () => void;
  audio: AudioSettings;
  toggleBgmMute: () => void;
  toggleSfxMute: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

function loadInitialState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredState>;
      return {
        groupCount: parsed.groupCount ?? 2,
        teams: parsed.teams && parsed.teams.length === 4 ? parsed.teams : DEFAULT_TEAMS,
        activeTeamId: parsed.activeTeamId ?? 'singa',
        progress: { ...DEFAULT_PROGRESS, ...(parsed.progress ?? {}) },
        audio: parsed.audio ?? { bgmMuted: false, sfxMuted: false },
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    groupCount: 2,
    teams: DEFAULT_TEAMS,
    activeTeamId: 'singa',
    progress: DEFAULT_PROGRESS,
    audio: { bgmMuted: false, sfxMuted: false },
  };
}

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StoredState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  useEffect(() => {
    audioEngine.setMuted(state.audio.bgmMuted, state.audio.sfxMuted);
  }, [state.audio.bgmMuted, state.audio.sfxMuted]);

  const activeTeams = state.teams.slice(0, state.groupCount);
  const activeTeam =
    activeTeams.find((t) => t.id === state.activeTeamId) ?? activeTeams[0];

  const setGroupCount = (count: number) => {
    const clamped = Math.max(2, Math.min(4, count));
    setState((prev) => {
      const nextActive = prev.teams.slice(0, clamped).some((t) => t.id === prev.activeTeamId)
        ? prev.activeTeamId
        : prev.teams[0].id;
      return { ...prev, groupCount: clamped, activeTeamId: nextActive };
    });
  };

  const setActiveTeamId = (id: string) => {
    setState((prev) => ({ ...prev, activeTeamId: id }));
  };

  const addStarToActiveTeam = (amount = 1) => {
    setState((prev) => ({
      ...prev,
      teams: prev.teams.map((t) =>
        t.id === activeTeam.id ? { ...t, stars: t.stars + amount } : t
      ),
    }));
  };

  const adjustTeamStar = (teamId: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      teams: prev.teams.map((t) =>
        t.id === teamId ? { ...t, stars: Math.max(0, t.stars + delta) } : t
      ),
    }));
  };

  const resetGroupStars = () => {
    setState((prev) => ({
      ...prev,
      teams: prev.teams.map((t) => ({ ...t, stars: 0 })),
    }));
  };

  const markLevelComplete = (moduleId: ModuleId, level: number) => {
    setState((prev) => {
      const current = prev.progress[moduleId] ?? [];
      if (current.includes(level)) return prev;
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [moduleId]: [...current, level].sort((a, b) => a - b),
        },
      };
    });
  };

  const resetAllProgress = () => {
    setState((prev) => ({
      ...prev,
      progress: DEFAULT_PROGRESS,
      teams: prev.teams.map((t) => ({ ...t, stars: 0 })),
    }));
  };

  const toggleBgmMute = () => {
    setState((prev) => {
      const nextMuted = !prev.audio.bgmMuted;
      audioEngine.setMuted(nextMuted, prev.audio.sfxMuted);
      if (!nextMuted) {
        audioEngine.startBgmIfAllowed();
      }
      return { ...prev, audio: { ...prev.audio, bgmMuted: nextMuted } };
    });
  };

  const toggleSfxMute = () => {
    setState((prev) => ({
      ...prev,
      audio: { ...prev.audio, sfxMuted: !prev.audio.sfxMuted },
    }));
  };

  return (
    <GameContext.Provider
      value={{
        groupCount: state.groupCount,
        setGroupCount,
        teams: state.teams,
        activeTeams,
        activeTeamId: activeTeam.id,
        setActiveTeamId,
        activeTeam,
        addStarToActiveTeam,
        adjustTeamStar,
        resetGroupStars,
        progress: state.progress,
        markLevelComplete,
        resetAllProgress,
        audio: state.audio,
        toggleBgmMute,
        toggleSfxMute,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
