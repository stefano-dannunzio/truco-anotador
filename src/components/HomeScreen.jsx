import React, { useState } from 'react';
import { Play, RotateCcw, Volume2, VolumeX, Flame, Trophy, Sparkles } from 'lucide-react';
import { playClick, toggleMute, getIsMuted } from '../utils/audio.js';

export default function HomeScreen({
  config,
  onUpdateConfig,
  onStartGame,
  hasActiveGame,
  onResumeGame
}) {
  const [muted, setMuted] = useState(getIsMuted());

  const handleMuteToggle = () => {
    const nextMuteState = toggleMute();
    setMuted(nextMuteState);
  };

  const handleStart = () => {
    playClick();
    onStartGame();
  };

  const handleResume = () => {
    playClick();
    onResumeGame();
  };

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden bg-slate-950">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md flex flex-col space-y-6 relative z-10">

        {/* Header / Logo */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-slate-900/90 border border-amber-500/30 flex items-center justify-center shadow-xl shadow-amber-500/10 relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-emerald-500/20 rounded-3xl blur-sm group-hover:blur-md transition-all" />
            <svg viewBox="0 0 100 100" className="w-14 h-14 relative z-10 drop-shadow-md">
              <line x1="20" y1="20" x2="20" y2="80" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
              <circle cx="20" cy="20" r="7" fill="#ef4444" />
              <line x1="20" y1="20" x2="80" y2="20" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
              <circle cx="80" cy="20" r="7" fill="#ef4444" />
              <line x1="80" y1="20" x2="80" y2="80" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
              <circle cx="80" cy="80" r="7" fill="#ef4444" />
              <line x1="80" y1="80" x2="20" y2="80" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
              <circle cx="20" cy="80" r="7" fill="#ef4444" />
              <line x1="20" y1="20" x2="80" y2="80" stroke="#fbbf24" strokeWidth="10" strokeLinecap="round" />
              <circle cx="80" cy="80" r="8" fill="#dc2626" />
            </svg>
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center justify-center gap-2">
              Anotador de Truco
              <Sparkles className="w-5 h-5 text-amber-400" />
            </h1>
          </div>
        </div>

        {/* Configuration Card */}
        <div className="glass-panel p-5 sm:p-6 rounded-3xl space-y-5 border border-slate-800/80 shadow-2xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-base font-bold text-slate-200 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              Configuración de Partida
            </h2>

            {/* Audio Mute Toggle */}
            <button
              onClick={handleMuteToggle}
              title={muted ? "Activar Sonido" : "Silenciar Sonido"}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-400 hover:text-white transition-colors"
            >
              {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>
          </div>

          {/* Points Limit Selector (15 vs 30) */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Límite de Puntos
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  onUpdateConfig({ maxPoints: 15 });
                }}
                className={`active-press py-3 rounded-2xl font-bold text-sm border transition-all ${config.maxPoints === 15
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md shadow-amber-500/10'
                    : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
              >
                A 15 Puntos
                <span className="block text-[10px] font-normal text-slate-400">Partida corta</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playClick();
                  onUpdateConfig({ maxPoints: 30 });
                }}
                className={`active-press py-3 rounded-2xl font-bold text-sm border transition-all ${config.maxPoints === 30
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md shadow-amber-500/10'
                    : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
              >
                A 30 Puntos
                <span className="block text-[10px] font-normal text-slate-400">Malas y Buenas</span>
              </button>
            </div>
          </div>

          {/* Flor Option (Con Flor / Sin Flor) */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Regla de Flor
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  onUpdateConfig({ withFlor: true });
                }}
                className={`active-press py-3 rounded-2xl font-bold text-sm border transition-all flex items-center justify-center gap-1.5 ${config.withFlor
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-md shadow-emerald-500/10'
                    : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
              >
                <Flame className="w-4 h-4 text-emerald-400" />
                Con Flor
              </button>

              <button
                type="button"
                onClick={() => {
                  playClick();
                  onUpdateConfig({ withFlor: false });
                }}
                className={`active-press py-3 rounded-2xl font-bold text-sm border transition-all ${!config.withFlor
                    ? 'bg-slate-800 text-slate-200 border-slate-700'
                    : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
              >
                Sin Flor
              </button>
            </div>
          </div>

          {/* Editable Team Names */}
          <div className="space-y-3 pt-1">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Nombres de Equipos
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-[11px] text-slate-500 block mb-1 font-medium">Equipo 1</span>
                <input
                  type="text"
                  maxLength={16}
                  value={config.team1Name}
                  onChange={(e) => onUpdateConfig({ team1Name: e.target.value })}
                  placeholder="Nosotros"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm font-semibold text-slate-100 focus:outline-none focus:border-amber-500/60 transition-colors"
                />
              </div>
              <div>
                <span className="text-[11px] text-slate-500 block mb-1 font-medium">Equipo 2</span>
                <input
                  type="text"
                  maxLength={16}
                  value={config.team2Name}
                  onChange={(e) => onUpdateConfig({ team2Name: e.target.value })}
                  placeholder="Ellos"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm font-semibold text-slate-100 focus:outline-none focus:border-amber-500/60 transition-colors"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-2">
          {/* Start New Match */}
          <button
            onClick={handleStart}
            className="active-press w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-base tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
          >
            <Play className="w-5 h-5 fill-slate-950" />
            INICIAR PARTIDA
          </button>

          {/* Resume active game if exists */}
          {hasActiveGame && (
            <button
              onClick={handleResume}
              className="active-press w-full py-3.5 rounded-2xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 font-bold text-sm flex items-center justify-center gap-2 border border-slate-700/60"
            >
              <RotateCcw className="w-4 h-4 text-emerald-400" />
              Reanudar Partida Actual
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
