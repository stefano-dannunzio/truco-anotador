import React from 'react';
import MatchstickBox from './MatchstickBox.jsx';
import { Plus, Minus } from 'lucide-react';
import { playPointAdd, playPointSub } from '../utils/audio.js';

export default function ScoreBoard({
  teamName,
  score,
  maxPoints,
  onAddPoint,
  onSubPoint,
  onAddCustomPoints,
  isWinner
}) {
  const is30Points = maxPoints === 30;

  // Calculate box values for 15 or 30 points
  const malasScore = is30Points ? Math.min(score, 15) : score;
  const buenasScore = is30Points ? Math.max(0, score - 15) : 0;

  // Number of boxes needed per stage (15 points = 3 boxes of 5)
  const numBoxes = Math.ceil(maxPoints > 15 ? 15 / 5 : maxPoints / 5);

  const renderBoxes = (currentStageScore) => {
    const boxes = [];
    for (let i = 0; i < numBoxes; i++) {
      const boxScore = Math.max(0, Math.min(5, currentStageScore - i * 5));
      boxes.push(
        <MatchstickBox key={i} count={boxScore} isCompact={is30Points} />
      );
    }
    return boxes;
  };

  const handleAdd = () => {
    if (score < maxPoints) {
      playPointAdd();
      onAddPoint();
    }
  };

  const handleSub = () => {
    if (score > 0) {
      playPointSub();
      onSubPoint();
    }
  };

  const handleCustom = (pts) => {
    if (score + pts <= maxPoints && pts > 0) {
      playPointAdd();
      onAddCustomPoints(pts);
    }
  };

  const isInBuenas = is30Points && score >= 15;

  return (
    <div className={`flex flex-col h-full justify-between p-3 sm:p-5 relative transition-colors duration-300 ${
      isWinner ? 'bg-amber-500/10' : ''
    }`}>
      {/* Header Info */}
      <div className="flex flex-col items-center text-center space-y-1">
        <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide text-slate-100 truncate max-w-full px-2">
          {teamName}
        </h2>
        
        {/* Main Numerical Counter Badge */}
        <div className="flex items-baseline justify-center space-x-1">
          <span className="text-4xl sm:text-5xl font-black font-mono tracking-tight text-amber-400 drop-shadow-md">
            {score}
          </span>
          <span className="text-xs sm:text-sm font-semibold text-slate-500">
            /{maxPoints}
          </span>
        </div>

        {/* Stage Status Tag (Malas/Buenas) */}
        {is30Points && (
          <span className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full transition-colors ${
            isInBuenas
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              : 'bg-slate-800 text-slate-400 border border-slate-700/50'
          }`}>
            {isInBuenas ? '★ Buenas ★' : 'Malas'}
          </span>
        )}
      </div>

      {/* Matchstick Grid Display */}
      <div className="flex-1 flex flex-col justify-center items-center my-3 sm:my-6 space-y-3 sm:space-y-4">
        {is30Points ? (
          <>
            {/* MALAS SECTION */}
            <div className="w-full max-w-[240px] flex flex-col items-center">
              <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1.5 flex items-center gap-1">
                <span className="w-2 h-0.5 bg-slate-600 rounded-full"></span>
                Malas
                <span className="w-2 h-0.5 bg-slate-600 rounded-full"></span>
              </span>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {renderBoxes(malasScore)}
              </div>
            </div>

            {/* BUENAS SECTION */}
            <div className="w-full max-w-[240px] flex flex-col items-center pt-2 border-t border-slate-800/80">
              <span className={`text-[10px] font-bold tracking-widest uppercase mb-1.5 flex items-center gap-1 ${
                isInBuenas ? 'text-emerald-400' : 'text-slate-400 opacity-60'
              }`}>
                <span className="w-2 h-0.5 bg-emerald-500/40 rounded-full"></span>
                Buenas
                <span className="w-2 h-0.5 bg-emerald-500/40 rounded-full"></span>
              </span>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {renderBoxes(buenasScore)}
              </div>
            </div>
          </>
        ) : (
          /* SINGLE 15-POINT SECTION */
          <div className="w-full max-w-[240px] flex flex-col items-center">
            <span className="text-[10px] font-bold tracking-widest text-amber-400/80 uppercase mb-2">
              Puntos
            </span>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
              {renderBoxes(score)}
            </div>
          </div>
        )}
      </div>

      {/* Quick Add Buttons Row (+1, +2, +3) */}
      <div className="flex justify-center space-x-1.5 mb-2">
        <button
          onClick={() => handleCustom(1)}
          disabled={score >= maxPoints}
          className="active-press px-2.5 py-1 text-xs font-bold rounded-lg bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/50 disabled:opacity-30 disabled:pointer-events-none"
        >
          +1
        </button>
        <button
          onClick={() => handleCustom(2)}
          disabled={score + 2 > maxPoints}
          className="active-press px-2.5 py-1 text-xs font-bold rounded-lg bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/50 disabled:opacity-30 disabled:pointer-events-none"
        >
          +2
        </button>
        <button
          onClick={() => handleCustom(3)}
          disabled={score + 3 > maxPoints}
          className="active-press px-2.5 py-1 text-xs font-bold rounded-lg bg-emerald-950/40 text-emerald-400 hover:bg-emerald-900/40 border border-emerald-700/40 disabled:opacity-30 disabled:pointer-events-none"
        >
          +3
        </button>
      </div>

      {/* Bottom Main Action Controls: - and + */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {/* RESTAR (-1) */}
        <button
          onClick={handleSub}
          disabled={score <= 0}
          aria-label={`Restar punto a ${teamName}`}
          className="active-press flex items-center justify-center py-3 sm:py-4 rounded-2xl bg-rose-950/40 hover:bg-rose-900/50 text-rose-400 border border-rose-800/40 shadow-lg shadow-rose-950/20 disabled:opacity-25 disabled:pointer-events-none"
        >
          <Minus className="w-6 h-6 sm:w-8 sm:h-8 stroke-[3]" />
        </button>

        {/* SUMAR (+1) */}
        <button
          onClick={handleAdd}
          disabled={score >= maxPoints}
          aria-label={`Sumar punto a ${teamName}`}
          className="active-press flex items-center justify-center py-3 sm:py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold border border-emerald-400/30 shadow-lg shadow-emerald-600/30 disabled:opacity-25 disabled:pointer-events-none"
        >
          <Plus className="w-6 h-6 sm:w-8 sm:h-8 stroke-[3]" />
        </button>
      </div>
    </div>
  );
}
