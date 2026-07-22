import React from 'react';

/**
 * MatchstickBox renders a classic Truco 5-point matchstick square.
 * @param {number} count Number of sticks in this box (0 to 5)
 * @param {boolean} isCompact Whether to render compact size for smaller displays
 */
export default function MatchstickBox({ count = 0, isCompact = false }) {
  const size = isCompact ? 56 : 76;
  const strokeW = isCompact ? 5 : 6.5;
  const headRadius = isCompact ? 4.5 : 5.5;

  // Box boundaries inside SVG viewBox 0 0 100 100
  const margin = 16;
  const minPos = margin;
  const maxPos = 100 - margin;

  return (
    <div 
      className={`relative flex items-center justify-center p-1 rounded-xl bg-slate-900/60 border stroke-slate-800 transition-all duration-300 ${
        count === 5 ? 'border-amber-500/40 shadow-sm shadow-amber-500/10' : 'border-slate-800/80'
      }`}
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-md overflow-visible"
      >
        <defs>
          {/* Matchstick Wood Body Gradient */}
          <linearGradient id="matchBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>

          {/* Matchstick Red Head Gradient */}
          <radialGradient id="matchHeadGrad" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#f87171" />
            <stop offset="50%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#991b1b" />
          </radialGradient>

          {/* Shadow Filter */}
          <filter id="stickShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.7" />
          </filter>
        </defs>

        {/* Empty box guide outline (very subtle dot grid or square) */}
        <rect
          x={minPos}
          y={minPos}
          width={maxPos - minPos}
          height={maxPos - minPos}
          rx="4"
          fill="none"
          stroke="#1e293b"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />

        {/* 1st Stick: Left Vertical */}
        {count >= 1 && (
          <g className="animate-stick-pop" filter="url(#stickShadow)">
            <line
              x1={minPos}
              y1={minPos}
              x2={minPos}
              y2={maxPos}
              stroke="url(#matchBodyGrad)"
              strokeWidth={strokeW}
              strokeLinecap="round"
            />
            {/* Head at top */}
            <circle cx={minPos} cy={minPos} r={headRadius} fill="url(#matchHeadGrad)" />
          </g>
        )}

        {/* 2nd Stick: Top Horizontal */}
        {count >= 2 && (
          <g className="animate-stick-pop" filter="url(#stickShadow)">
            <line
              x1={minPos}
              y1={minPos}
              x2={maxPos}
              y2={minPos}
              stroke="url(#matchBodyGrad)"
              strokeWidth={strokeW}
              strokeLinecap="round"
            />
            {/* Head at right */}
            <circle cx={maxPos} cy={minPos} r={headRadius} fill="url(#matchHeadGrad)" />
          </g>
        )}

        {/* 3rd Stick: Right Vertical */}
        {count >= 3 && (
          <g className="animate-stick-pop" filter="url(#stickShadow)">
            <line
              x1={maxPos}
              y1={minPos}
              x2={maxPos}
              y2={maxPos}
              stroke="url(#matchBodyGrad)"
              strokeWidth={strokeW}
              strokeLinecap="round"
            />
            {/* Head at bottom */}
            <circle cx={maxPos} cy={maxPos} r={headRadius} fill="url(#matchHeadGrad)" />
          </g>
        )}

        {/* 4th Stick: Bottom Horizontal */}
        {count >= 4 && (
          <g className="animate-stick-pop" filter="url(#stickShadow)">
            <line
              x1={maxPos}
              y1={maxPos}
              x2={minPos}
              y2={maxPos}
              stroke="url(#matchBodyGrad)"
              strokeWidth={strokeW}
              strokeLinecap="round"
            />
            {/* Head at left */}
            <circle cx={minPos} cy={maxPos} r={headRadius} fill="url(#matchHeadGrad)" />
          </g>
        )}

        {/* 5th Stick: Diagonal Cross (Top-Left to Bottom-Right) */}
        {count >= 5 && (
          <g className="animate-stick-pop" filter="url(#stickShadow)">
            <line
              x1={minPos}
              y1={minPos}
              x2={maxPos}
              y2={maxPos}
              stroke="#fbbf24"
              strokeWidth={strokeW + 1}
              strokeLinecap="round"
            />
            {/* Head at bottom-right */}
            <circle cx={maxPos} cy={maxPos} r={headRadius + 0.5} fill="#dc2626" />
          </g>
        )}
      </svg>
    </div>
  );
}
