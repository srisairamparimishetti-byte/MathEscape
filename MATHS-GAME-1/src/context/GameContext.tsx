import React, { createContext, useContext, useState, useEffect } from 'react';
import { GameState, GamePhase, DifficultyTier, SciFiSoundName, AppThemeMode, StatisticalPuzzle } from '../types/game';
import { SAMPLE_ROOKIE_PUZZLE } from '../data/samplePuzzles';
import { audioManager } from '../utils/audioManager';
import { generateMissionQuestions } from '../utils/linearAlgebraGenerator';

interface GameContextType {
  state: GameState;
  setPhase: (phase: GamePhase) => void;
  setPlayerName: (name: string) => void;
  setCharacterId: (characterId: string) => void;
  setSelectedDifficulty: (tier: DifficultyTier | null) => void;
  startMission: (difficulty: DifficultyTier) => void;
  startLevel: (levelNumber: number) => void;
  setCurrentPuzzleIndex: (index: number) => void;
  addCodeFragment: (puzzleId: string, fragment: string, concept: string, order: number) => void;
  clearCodeFragments: () => void;
  unlockWeapon: (levelNumber: number) => void;
  recordAnswerAttempt: (isCorrect: boolean) => void;
  getLevelQuestions: (levelNumber: number) => StatisticalPuzzle[];
  getLevelSecretCode: (levelNumber: number) => { fragment1: string | null; fragment2: string | null; combinedCode: string | null };
  hasPlayedCinematic: (eventKey: string) => boolean;
  markCinematicPlayed: (eventKey: string) => void;
  setEngineCode: (levelNumber: number, engineCode: string, questionCode?: string, decodedCode?: string) => void;
  saveFinalEngineCodes: (combinedCode: string, finalDecodedCode: string) => void;
  nextLevel: () => void;
  completeMission: () => void;
  resetMission: () => void;
  resetGameState: () => void;
  addXP: (amount: number, reason: string) => void;
  clearXPNotification: () => void;
  toggleSound: () => boolean;
  setParticleDensity: (density: 'low' | 'medium' | 'high') => void;
  setTheme: (theme: AppThemeMode) => void;
  playSound: (sound: SciFiSoundName) => void;
}

const STORAGE_SESSION_KEY = 'stat_escape_game_session';
const STORAGE_PLAYER_KEY = 'stat_escape_player_name';
const STORAGE_THEME_KEY = 'statistical_escape_theme';
const SESSION_INTRO_PLAYED_KEY = 'mathrift_intro_played';

const initialGameState: GameState = {
  phase: 'INTRO_VIDEO',
  player: {
    id: 'player-1',
    name: 'CADET RESEARCHER',
    totalXP: 0,
    currentDifficulty: null,
    completedLevelIds: [],
    completedDifficulties: [],
    badgesUnlocked: ['FACILITY_ACCESSED'],
    attemptsHistory: [],
    soundMuted: audioManager.isMuted(),
    fxVolume: 0.8,
  },
  selectedDifficulty: null,
  currentLevelIndex: 0,
  currentPuzzleIndex: 0,
  currentLockIndex: 0,
  currentPuzzle: SAMPLE_ROOKIE_PUZZLE,
  codeFragments: [],
  levelQuestions: {},
  unlockedWeapons: [],
  missionStartTime: null,
  missionAttemptId: 'initial',
  playedCinematics: {},
  correctAnswersCount: 0,
  wrongAttemptsCount: 0,
  currentLockState: {
    codeLength: 4,
    currentInput: '',
    isUnlocked: false,
    isShaking: false,
    isError: false,
    attemptsRemaining: 2,
    maxAttempts: 2,
    lastEnteredCode: null,
    status: 'IDLE',
  },
  engineCodes: {},
  escapesCount: 0,
  missionStatus: 'none',
  activeModal: null,
  cinematicMessage: null,
  recentXPUpdate: null,
  particleDensity: 'medium',
  theme: 'red',
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<GameState>(() => {
    try {
      const savedPlayerName = localStorage.getItem(STORAGE_PLAYER_KEY);
      const savedSessionRaw = localStorage.getItem(STORAGE_SESSION_KEY);
      const savedTheme = (localStorage.getItem(STORAGE_THEME_KEY) as AppThemeMode) || 'red';
      const introPlayedThisSession = sessionStorage.getItem(SESSION_INTRO_PLAYED_KEY) === 'true';

      let base = { ...initialGameState, theme: savedTheme };

      if (savedPlayerName) {
        base.player.name = savedPlayerName;
      }

      if (savedSessionRaw) {
        const parsed = JSON.parse(savedSessionRaw);
        let restoredPhase: GamePhase = (parsed.phase === 'SHOWCASE' || !parsed.phase)
          ? (savedPlayerName ? 'LOBBY' : 'LANDING')
          : parsed.phase;

        if (!introPlayedThisSession && (restoredPhase === 'LANDING' || restoredPhase === 'INTRO_VIDEO')) {
          restoredPhase = 'INTRO_VIDEO';
        } else if (introPlayedThisSession && restoredPhase === 'INTRO_VIDEO') {
          restoredPhase = 'LANDING';
        }

        return {
          ...base,
          theme: parsed.theme || savedTheme,
          selectedDifficulty: parsed.selectedDifficulty || null,
          currentLevelIndex: typeof parsed.currentLevelIndex === 'number' ? parsed.currentLevelIndex : 0,
          escapesCount: typeof parsed.escapesCount === 'number' ? parsed.escapesCount : 0,
          missionStatus: parsed.missionStatus || 'none',
          phase: restoredPhase,
          player: {
            ...base.player,
            totalXP: typeof parsed.totalXP === 'number' ? parsed.totalXP : 0,
            completedDifficulties: Array.isArray(parsed.completedDifficulties) ? parsed.completedDifficulties : [],
          }
        };
      }

      return base;
    } catch {
      return initialGameState;
    }
  });

  // Sync data-theme attribute on <html> element
  useEffect(() => {
    const themeToApply = state.theme || 'red';
    document.documentElement.setAttribute('data-theme', themeToApply);
    localStorage.setItem(STORAGE_THEME_KEY, themeToApply);
  }, [state.theme]);

  // Save session state to localStorage on state changes
  useEffect(() => {
    try {
      const sessionData = {
        selectedDifficulty: state.selectedDifficulty,
        currentLevelIndex: state.currentLevelIndex,
        escapesCount: state.escapesCount,
        missionStatus: state.missionStatus,
        phase: state.phase,
        totalXP: state.player.totalXP,
        completedDifficulties: state.player.completedDifficulties || [],
        theme: state.theme,
      };
      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(sessionData));
    } catch {
      // Ignore quota errors
    }
  }, [state.selectedDifficulty, state.currentLevelIndex, state.escapesCount, state.missionStatus, state.phase, state.player.totalXP, state.player.completedDifficulties, state.theme]);

  const setPhase = (phase: GamePhase) => {
    setState((prev) => ({ ...prev, phase }));
  };

  const setPlayerName = (name: string) => {
    const trimmed = name.trim() || 'CADET RESEARCHER';
    localStorage.setItem(STORAGE_PLAYER_KEY, trimmed);
    setState((prev) => ({
      ...prev,
      player: { ...prev.player, name: trimmed },
    }));
  };

  const setCharacterId = (characterId: string) => {
    localStorage.setItem('stat_escape_character_id', characterId);
    setState((prev) => ({
      ...prev,
      player: { ...prev.player, characterId },
    }));
  };

  const setSelectedDifficulty = (tier: DifficultyTier | null) => {
    setState((prev) => ({
      ...prev,
      selectedDifficulty: tier,
      player: { ...prev.player, currentDifficulty: tier },
    }));
  };

  const startMission = (difficulty: DifficultyTier) => {
    const generated = generateMissionQuestions(difficulty);
    const attemptId = `attempt-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    setState((prev) => ({
      ...prev,
      selectedDifficulty: difficulty,
      currentLevelIndex: 1,
      currentPuzzleIndex: 0,
      currentLockIndex: 1,
      codeFragments: [],
      levelQuestions: generated,
      unlockedWeapons: [],
      missionStartTime: Date.now(),
      missionAttemptId: attemptId,
      playedCinematics: {},
      correctAnswersCount: 0,
      wrongAttemptsCount: 0,
      missionStatus: 'active',
      phase: 'MISSION_INTRO',
      player: { ...prev.player, currentDifficulty: difficulty },
    }));
  };

  const startLevel = (levelNumber: number) => {
    setState((prev) => {
      const hasQuestions = prev.levelQuestions[levelNumber] && prev.levelQuestions[levelNumber].length === 3;
      const nextQuestions = hasQuestions
        ? prev.levelQuestions
        : generateMissionQuestions(prev.selectedDifficulty || 'ROOKIE');
      return {
        ...prev,
        levelQuestions: nextQuestions,
        missionStartTime: prev.missionStartTime || Date.now(),
        currentLevelIndex: levelNumber,
        currentPuzzleIndex: 0,
        currentLockIndex: levelNumber === 4 ? 4 : levelNumber,
        phase: 'PUZZLE',
      };
    });
  };

  const unlockWeapon = (levelNumber: number) => {
    setState((prev) => {
      if (prev.unlockedWeapons.includes(levelNumber)) return prev;
      return {
        ...prev,
        unlockedWeapons: [...prev.unlockedWeapons, levelNumber],
      };
    });
  };

  const recordAnswerAttempt = (isCorrect: boolean) => {
    setState((prev) => ({
      ...prev,
      correctAnswersCount: isCorrect ? prev.correctAnswersCount + 1 : prev.correctAnswersCount,
      wrongAttemptsCount: !isCorrect ? prev.wrongAttemptsCount + 1 : prev.wrongAttemptsCount,
    }));
  };

  const getLevelQuestions = (levelNumber: number): StatisticalPuzzle[] => {
    if (state.levelQuestions[levelNumber] && state.levelQuestions[levelNumber].length > 0) {
      return state.levelQuestions[levelNumber];
    }
    return [];
  };

  const hasPlayedCinematic = (eventKey: string): boolean => {
    const fullKey = `${state.missionAttemptId}:${eventKey}`;
    return Boolean(state.playedCinematics[fullKey]);
  };

  const markCinematicPlayed = (eventKey: string) => {
    setState((prev) => {
      const fullKey = `${prev.missionAttemptId}:${eventKey}`;
      if (prev.playedCinematics[fullKey]) return prev;
      return {
        ...prev,
        playedCinematics: {
          ...prev.playedCinematics,
          [fullKey]: true,
        },
      };
    });
  };

  const getLevelSecretCode = (levelNumber: number) => {
    const levelQs = state.levelQuestions[levelNumber] || [];
    const p1Id = levelQs[0]?.id;
    const p2Id = levelQs[1]?.id;

    const f1 = state.codeFragments.find((cf) => (p1Id && cf.puzzleId === p1Id) || cf.puzzleId.startsWith(`la-l${levelNumber}-p1`))?.fragment || null;
    const f2 = state.codeFragments.find((cf) => (p2Id && cf.puzzleId === p2Id) || cf.puzzleId.startsWith(`la-l${levelNumber}-p2`))?.fragment || null;

    return {
      fragment1: f1,
      fragment2: f2,
      combinedCode: f1 && f2 ? `${f1}${f2}` : null,
    };
  };

  const setCurrentPuzzleIndex = (index: number) => {
    setState((prev) => ({
      ...prev,
      currentPuzzleIndex: index,
    }));
  };

  const addCodeFragment = (puzzleId: string, fragment: string, concept: string, order: number) => {
    setState((prev) => {
      const exists = prev.codeFragments.some((cf) => cf.puzzleId === puzzleId);
      if (exists) return prev;
      return {
        ...prev,
        codeFragments: [...prev.codeFragments, { puzzleId, fragment, concept, order }],
      };
    });
  };

  const clearCodeFragments = () => {
    setState((prev) => ({ ...prev, codeFragments: [] }));
  };

  const setEngineCode = (levelNumber: number, engineCode: string, questionCode?: string, decodedCode?: string) => {
    setState((prev) => {
      const updated = { ...prev.engineCodes };
      if (levelNumber === 1) {
        updated.level1EngineCode = engineCode;
        if (questionCode) updated.level1QuestionCode = questionCode;
        if (decodedCode) updated.level1DecodedCode = decodedCode;
      } else if (levelNumber === 2) {
        updated.level2EngineCode = engineCode;
        if (questionCode) updated.level2QuestionCode = questionCode;
        if (decodedCode) updated.level2DecodedCode = decodedCode;
      } else if (levelNumber === 3) {
        updated.level3EngineCode = engineCode;
        if (questionCode) updated.level3QuestionCode = questionCode;
        if (decodedCode) updated.level3DecodedCode = decodedCode;
      }
      return { ...prev, engineCodes: updated };
    });
  };

  const saveFinalEngineCodes = (combinedCode: string, finalDecodedCode: string) => {
    setState((prev) => ({
      ...prev,
      engineCodes: {
        ...prev.engineCodes,
        finalCombinedCode: combinedCode,
        finalDecodedCode: finalDecodedCode,
      },
    }));
  };

  const nextLevel = () => {
    setState((prev) => {
      const nextIndex = prev.currentLevelIndex + 1;
      if (nextIndex > 4) {
        // Completed all 4 levels of mission!
        if (prev.missionStatus === 'completed') return prev;
        return {
          ...prev,
          escapesCount: prev.escapesCount + 1,
          missionStatus: 'completed',
          phase: 'MISSION_COMPLETE',
        };
      }
      return {
        ...prev,
        currentLevelIndex: nextIndex,
        phase: 'LEVEL',
      };
    });
  };

  const completeMission = () => {
    setState((prev) => {
      if (prev.missionStatus === 'completed') return prev;
      const currentTier = prev.selectedDifficulty;
      const existing = prev.player.completedDifficulties || [];
      const updatedDifficulties = currentTier && !existing.includes(currentTier)
        ? [...existing, currentTier]
        : existing;

      return {
        ...prev,
        escapesCount: prev.escapesCount + 1,
        missionStatus: 'completed',
        phase: 'MISSION_COMPLETE',
        player: {
          ...prev.player,
          completedDifficulties: updatedDifficulties,
        },
      };
    });
  };

  const resetMission = () => {
    setState((prev) => ({
      ...prev,
      currentLevelIndex: 0,
      currentPuzzleIndex: 0,
      currentLockIndex: 0,
      selectedDifficulty: null,
      missionStatus: 'none',
      phase: 'LOBBY',
      player: { ...prev.player, currentDifficulty: null },
    }));
  };

  const resetGameState = () => {
    localStorage.removeItem(STORAGE_SESSION_KEY);
    localStorage.removeItem(STORAGE_PLAYER_KEY);
    setState(initialGameState);
  };

  const addXP = (amount: number, reason: string) => {
    setState((prev) => ({
      ...prev,
      player: { ...prev.player, totalXP: prev.player.totalXP + amount },
      recentXPUpdate: { amount, reason, timestamp: Date.now() },
    }));
  };

  const clearXPNotification = () => {
    setState((prev) => ({ ...prev, recentXPUpdate: null }));
  };

  const toggleSound = () => {
    const isMuted = audioManager.toggleMute();
    setState((prev) => ({
      ...prev,
      player: { ...prev.player, soundMuted: isMuted },
    }));
    return isMuted;
  };

  const setParticleDensity = (particleDensity: 'low' | 'medium' | 'high') => {
    setState((prev) => ({ ...prev, particleDensity }));
  };

  const setTheme = (theme: AppThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  };

  const playSound = (sound: SciFiSoundName) => {
    audioManager.playSound(sound);
  };

  return (
    <GameContext.Provider
      value={{
        state,
        setPhase,
        setPlayerName,
        setCharacterId,
        setSelectedDifficulty,
        startMission,
        startLevel,
        setCurrentPuzzleIndex,
        addCodeFragment,
        clearCodeFragments,
        unlockWeapon,
        recordAnswerAttempt,
        getLevelQuestions,
        getLevelSecretCode,
        hasPlayedCinematic,
        markCinematicPlayed,
        setEngineCode,
        saveFinalEngineCodes,
        nextLevel,
        completeMission,
        resetMission,
        resetGameState,
        addXP,
        clearXPNotification,
        toggleSound,
        setParticleDensity,
        setTheme,
        playSound,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
