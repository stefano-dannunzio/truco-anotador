import React, { useState, useEffect } from 'react';
import HomeScreen from './components/HomeScreen.jsx';
import ScorerScreen from './components/ScorerScreen.jsx';
import InstallPWA from './components/InstallPWA.jsx';

const STORAGE_KEY_CONFIG = 'truco_config_v1';
const STORAGE_KEY_GAME = 'truco_game_v1';

const defaultConfig = {
  maxPoints: 30,
  withFlor: true,
  team1Name: 'Nosotros',
  team2Name: 'Ellos'
};

const defaultGame = {
  team1Score: 0,
  team2Score: 0,
  history: []
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home'); // 'home' | 'scorer'
  
  // Load config from localStorage
  const [config, setConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CONFIG);
      return saved ? { ...defaultConfig, ...JSON.parse(saved) } : defaultConfig;
    } catch (e) {
      return defaultConfig;
    }
  });

  // Load active game from localStorage
  const [gameState, setGameState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_GAME);
      return saved ? JSON.parse(saved) : defaultGame;
    } catch (e) {
      return defaultGame;
    }
  });

  // Save config changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(config));
    } catch (e) {}
  }, [config]);

  // Save game state changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_GAME, JSON.stringify(gameState));
    } catch (e) {}
  }, [gameState]);

  const updateConfig = (partial) => {
    setConfig((prev) => ({ ...prev, ...partial }));
  };

  const handleStartGame = () => {
    const newGame = {
      team1Score: 0,
      team2Score: 0,
      history: []
    };
    setGameState(newGame);
    setCurrentScreen('scorer');
  };

  const handleResumeGame = () => {
    setCurrentScreen('scorer');
  };

  const handleGoHome = () => {
    setCurrentScreen('home');
  };

  const pushHistory = (t1, t2) => {
    setGameState((prev) => ({
      ...prev,
      team1Score: t1,
      team2Score: t2,
      history: [
        ...prev.history,
        { team1Score: prev.team1Score, team2Score: prev.team2Score }
      ]
    }));
  };

  const handleAddPoint = (team) => {
    if (team === 1) {
      const nextScore = Math.min(config.maxPoints, gameState.team1Score + 1);
      if (nextScore !== gameState.team1Score) {
        pushHistory(nextScore, gameState.team2Score);
      }
    } else {
      const nextScore = Math.min(config.maxPoints, gameState.team2Score + 1);
      if (nextScore !== gameState.team2Score) {
        pushHistory(gameState.team1Score, nextScore);
      }
    }
  };

  const handleSubPoint = (team) => {
    if (team === 1) {
      const nextScore = Math.max(0, gameState.team1Score - 1);
      if (nextScore !== gameState.team1Score) {
        pushHistory(nextScore, gameState.team2Score);
      }
    } else {
      const nextScore = Math.max(0, gameState.team2Score - 1);
      if (nextScore !== gameState.team2Score) {
        pushHistory(gameState.team1Score, nextScore);
      }
    }
  };

  const handleAddCustomPoints = (team, points) => {
    if (team === 1) {
      const nextScore = Math.min(config.maxPoints, gameState.team1Score + points);
      if (nextScore !== gameState.team1Score) {
        pushHistory(nextScore, gameState.team2Score);
      }
    } else {
      const nextScore = Math.min(config.maxPoints, gameState.team2Score + points);
      if (nextScore !== gameState.team2Score) {
        pushHistory(gameState.team1Score, nextScore);
      }
    }
  };

  const handleUndo = () => {
    if (gameState.history.length === 0) return;
    const lastState = gameState.history[gameState.history.length - 1];
    const newHistory = gameState.history.slice(0, -1);
    setGameState({
      team1Score: lastState.team1Score,
      team2Score: lastState.team2Score,
      history: newHistory
    });
  };

  const handleResetMatch = () => {
    setGameState({
      team1Score: 0,
      team2Score: 0,
      history: []
    });
  };

  const hasActiveGame = gameState.team1Score > 0 || gameState.team2Score > 0;

  return (
    <div className="min-h-dvh flex flex-col bg-slate-950 text-slate-100 font-sans">
      {currentScreen === 'home' ? (
        <HomeScreen
          config={config}
          onUpdateConfig={updateConfig}
          onStartGame={handleStartGame}
          hasActiveGame={hasActiveGame}
          onResumeGame={handleResumeGame}
        />
      ) : (
        <ScorerScreen
          config={config}
          gameState={gameState}
          onAddPoint={handleAddPoint}
          onSubPoint={handleSubPoint}
          onAddCustomPoints={handleAddCustomPoints}
          onUndo={handleUndo}
          onResetMatch={handleResetMatch}
          onGoHome={handleGoHome}
          canUndo={gameState.history.length > 0}
        />
      )}

      {/* Floating PWA Install Prompt Banner */}
      <InstallPWA />
    </div>
  );
}
