import React from 'react'
import { Maximize2 } from 'lucide-react'

const TechnicalsCard = () => {
  // Gauge segments and their positions
  const segments = [
    { label: 'STRONG\nSELL', angle: -90, x: 25, y: 85 },
    { label: 'SELL', angle: -45, x: 35, y: 45 },
    { label: 'NEUTRAL', angle: 0, x: 80, y: 25 },
    { label: 'BUY', angle: 45, x: 125, y: 45 },
    { label: 'STRONG\nBUY', angle: 90, x: 135, y: 85 },
  ]

  // Needle angle: Strong Sell is around -75 degrees
  const needleAngle = -65

  return (
    <div className="p-5 border-b border-white/5">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-medium text-white">Technicals</h4>
        <button className="text-slate-500 hover:text-white transition-colors">
          <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex items-center justify-center">
        <div className="relative w-full max-w-[260px]">
          <svg viewBox="0 0 160 110" className="w-full">
            {/* Gauge arc segments */}
            <defs>
              <linearGradient id="techGaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="25%" stopColor="#f97316" />
                <stop offset="50%" stopColor="#94a3b8" />
                <stop offset="75%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#16a34a" />
              </linearGradient>
            </defs>

            {/* Gauge background arc */}
            <path
              d="M 20 90 A 60 60 0 0 1 140 90"
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* Strong Sell segment (red) */}
            <path
              d="M 20 90 A 60 60 0 0 1 37 50"
              fill="none"
              stroke="#ef4444"
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* Sell segment (orange) */}
            <path
              d="M 37 50 A 60 60 0 0 1 62 32"
              fill="none"
              stroke="#f97316"
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* Neutral segment (gray) */}
            <path
              d="M 62 32 A 60 60 0 0 1 98 32"
              fill="none"
              stroke="#64748b"
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* Buy segment (light green) */}
            <path
              d="M 98 32 A 60 60 0 0 1 123 50"
              fill="none"
              stroke="#22c55e"
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* Strong Buy segment (dark green) */}
            <path
              d="M 123 50 A 60 60 0 0 1 140 90"
              fill="none"
              stroke="#16a34a"
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* Needle */}
            <g transform={`rotate(${needleAngle}, 80, 90)`}>
              <line x1="80" y1="90" x2="80" y2="42" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Center dot */}
            <circle cx="80" cy="90" r="4" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />

            {/* Labels */}
            <text x="10" y="100" fill="#64748b" fontSize="5" fontFamily="Inter, sans-serif" textAnchor="start">
              <tspan x="5" dy="0">STRONG</tspan>
              <tspan x="8" dy="6">SELL</tspan>
            </text>
            <text x="32" y="43" fill="#64748b" fontSize="5" fontFamily="Inter, sans-serif" textAnchor="middle">SELL</text>
            <text x="80" y="22" fill="#64748b" fontSize="5" fontFamily="Inter, sans-serif" textAnchor="middle">NEUTRAL</text>
            <text x="128" y="43" fill="#64748b" fontSize="5" fontFamily="Inter, sans-serif" textAnchor="middle">BUY</text>
            <text x="150" y="100" fill="#64748b" fontSize="5" fontFamily="Inter, sans-serif" textAnchor="end">
              <tspan x="155" dy="0">STRONG</tspan>
              <tspan x="152" dy="6">BUY</tspan>
            </text>
          </svg>

          {/* Rating badge */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-full bg-red-500/15 border border-red-500/20 text-red-400 text-xs font-medium">
              Strong Sell
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TechnicalsCard
