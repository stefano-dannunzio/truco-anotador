import React, { useState, useEffect } from 'react';
import ScoreBoard from './ScoreBoard.jsx';
import { Home, RotateCcw, Undo2, Volume2, VolumeX, Trophy, Sparkles, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playClick, playReset, playWin, toggleMute, getIsMuted } from '../utils/audio.js';

export default function ScorerScreen({
  config,
  gameState,
  onAddPoint,
  onSubPoint,
  onAddCustomPoints,
  onUndo,
  onResetMatch,
  onGoHome,
  canUndo
}) {
  const [muted, setMuted] = useState(getIsMuted());
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const { team1Score, team2Score } = gameState;
  const maxPoints = config.maxPoints;

  const isTeam1Winner = team1Score >= maxPoints;
  const isTeam2Winner = team2Score >= maxPoints;
  const hasWinner = isTeam1Winner || isTeam2Winner;
  const winnerName = isTeam1Winner ? config.team1Name : config.team2Name;

  // Trigger confetti and victory audio when a team wins
  useEffect(() => {
    if (hasWinner) {
      playWin();
      
      const duration = 2.5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
          return clearInterval(interval);
        }
        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: 0.3, y: 0.5 } });
        confetti({ ...defaults, particleCount, origin: { x: 0.7, y: 0.5 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [hasWinner]);

  const handleMuteToggle = () => {
    const nextMuteState = toggleMute();
    setMuted(nextMuteState);
  };

  const handleConfirmReset = () => {
    playReset();
    setShowResetConfirm(false);
    onResetMatch();
  };

  return (
    <div className="h-dvh max-h-dvh flex flex-col bg-slate-950 text-slate-100 overflow-hidden select-none">
      
      {/* Top Navbar */}
      <header className="px-3 sm:px-6 py-2.5 sm:py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between z-20 shadow-md">
        {/* Back / Home */}
        <button
          onClick={() => {
            playClick();
            onGoHome();
          }}
          className="active-press p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 flex items-center gap-1.5 text-xs font-semibold"
          title="Menú Principal / Configurar"
        >
          <Home className="w-4 h-4 text-amber-400" />
          <span className="hidden sm:inline">Inicio</span>
        </button>

        {/* Match Info Badge */}
        <div className="flex items-center space-x-2 bg-slate-950/80 px-3 py-1 rounded-full border border-slate-800">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-extrabold text-slate-300">
            A {config.maxPoints} {config.withFlor ? '• Con Flor' : '• Sin Flor'}
          </span>
        </div>

        {/* Right Top Action Controls */}
        <div className="flex items-center space-x-1.5 sm:space-x-2">
          {/* Audio Mute Toggle */}
          <button
            onClick={handleMuteToggle}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-400 hover:text-white"
            title={muted ? "Activar Sonido" : "Silenciar Sonido"}
          >
            {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>

          {/* Undo Action */}
          <button
            onClick={() => {
              if (canUndo) {
                playClick();
                onUndo();
              }
            }}
            disabled={!canUndo}
            className="active-press p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1"
            title="Deshacer último punto"
          >
            <Undo2 className="w-4 h-4 text-amber-400" />
            <span className="hidden md:inline text-xs font-semibold">Deshacer</span>
          </button>

          {/* Reset Action */}
          <button
            onClick={() => {
              playClick();
              setShowResetConfirm(true);
            }}
            className="active-press p-2 rounded-xl bg-rose-950/40 hover:bg-rose-900/50 text-rose-300 border border-rose-800/40 flex items-center gap-1"
            title="Reiniciar Partida"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden md:inline text-xs font-semibold">Reiniciar</span>
          </button>
        </div>
      </header>

      {/* Main Split Anotador View */}
      <main className="flex-1 grid grid-cols-2 relative divide-x divide-slate-800/90 overflow-hidden">
        
        {/* Central Vertical Dividing Line Marker Glow */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-amber-500/20 via-slate-700 to-emerald-500/20 pointer-events-none z-10" />

        {/* LEFT COLUMN: NOSOTROS (Team 1) */}
        <ScoreBoard
          teamName={config.team1Name || 'Nosotros'}
          score={team1Score}
          maxPoints={maxPoints}
          onAddPoint={() => onAddPoint(1)}
          onSubPoint={() => onSubPoint(1)}
          onAddCustomPoints={(pts) => onAddCustomPoints(1, pts)}
          isWinner={isTeam1Winner}
        />

        {/* RIGHT COLUMN: ELLOS (Team 2) */}
        <ScoreBoard
          teamName={config.team2Name || 'Ellos'}
          score={team2Score}
          maxPoints={maxPoints}
          onAddPoint={() => onAddPoint(2)}
          onSubPoint={() => onSubPoint(2)}
          onAddCustomPoints={(pts) => onAddCustomPoints(2, pts)}
          isWinner={isTeam2Winner}
        />
      </main>

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel p-6 rounded-3xl max-w-sm w-full space-y-4 text-center border border-slate-700/80 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
              <AlertCircle className="w-6 h-6" />
            </div>
            
            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-white">¿Reiniciar Partida?</h3>
              <p className="text-xs text-slate-400">
                Los puntajes actuales volverán a cero. Esta acción no se puede deshacer.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => {
                  playClick();
                  setShowResetConfirm(false);
                }}
                className="active-press py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-sm"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmReset}
                className="active-press py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-sm shadow-lg shadow-rose-600/30"
              >
                Sí, Reiniciar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Victory Banner Modal */}
      {hasWinner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="glass-panel-glow p-6 sm:p-8 rounded-3xl max-w-md w-full text-center space-y-6 relative overflow-hidden border border-amber-500/40 shadow-2xl">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/20 rounded-full blur-2xl pointer-events-none" />
            
            {/* Trophy Icon */}
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-amber-500 to-yellow-400 text-slate-950 flex items-center justify-center mx-auto shadow-xl shadow-amber-500/30 animate-bounce">
              <Trophy className="w-10 h-10 fill-slate-950" />
            </div>

            {/* Victory Message */}
            <div className="space-y-2">
              <span className="text-xs font-extrabold tracking-widest text-amber-400 uppercase flex items-center justify-center gap-1">
                <Sparkles className="w-4 h-4" />
                ¡PARTIDA FINALIZADA!
                <Sparkles className="w-4 h-4" />
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                ¡GANARON {winnerName.toUpperCase()}!
              </h2>
              <p className="text-sm font-semibold text-slate-400">
                Resultado final: {team1Score} - {team2Score}
              </p>
            </div>

            {/* Action buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => {
                  playReset();
                  onResetMatch();
                }}
                className="active-press w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-base tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
              >
                <RotateCcw className="w-5 h-5" />
                NUEVA PARTIDA
              </button>

              <button
                onClick={() => {
                  playClick();
                  onGoHome();
                }}
                className="active-press w-full py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-sm flex items-center justify-center gap-2"
              >
                <Home className="w-4 h-4 text-amber-400" />
                Volver al Menú Principal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
