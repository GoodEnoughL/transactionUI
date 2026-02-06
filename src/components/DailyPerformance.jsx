import React, { useEffect, useRef, useState } from 'react'
import { MoreHorizontal, TrendingUp } from 'lucide-react'

const DailyPerformance = () => {
  const [score, setScore] = useState(0)
  const needleRef = useRef(null)
  const scoreDisplayRef = useRef(null)

  const metrics = [
    { 
      label: 'Net Profit', 
      value: '+$1,240.50', 
      change: '12.4%', 
      positive: true,
      icon: TrendingUp 
    },
    { 
      label: 'Win Rate', 
      value: '66.7%', 
      subValue: '8W / 4L', 
      positive: null 
    },
    { 
      label: 'Trades Executed', 
      value: '12', 
      subValue: 'Vol $13.2k', 
      positive: null 
    },
    { 
      label: 'Plan Compliance', 
      value: '83%', 
      subValue: '10/12 Trades', 
      positive: null 
    }
  ]

  useEffect(() => {
    const animateGauge = () => {
      const needle = needleRef.current
      const scoreDisplay = scoreDisplayRef.current
      const targetScore = 85
      
      if (needle) {
        const degrees = -90 + (targetScore / 100 * 180)
        needle.style.transform = `rotate(${degrees}deg)`
      }
      
      if (scoreDisplay) {
        let startTimestamp = null
        const duration = 2000
        
        const step = (timestamp) => {
          if (!startTimestamp) startTimestamp = timestamp
          const progress = Math.min((timestamp - startTimestamp) / duration, 1)
          const ease = 1 - Math.pow(1 - progress, 3)
          
          const currentScore = Math.floor(ease * targetScore)
          setScore(currentScore)
          
          if (progress < 1) {
            window.requestAnimationFrame(step)
          }
        }
        window.requestAnimationFrame(step)
      }
    }

    const timer = setTimeout(animateGauge, 150)
    return () => clearTimeout(timer)
  }, [])

  const getRatingLabel = (score) => {
    if (score >= 80) return 'Excellent'
    if (score >= 60) return 'Good'
    if (score >= 40) return 'Average'
    return 'Poor'
  }

  const getRatingColor = (score) => {
    if (score >= 80) return 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5'
    if (score >= 60) return 'text-blue-400 border-blue-500/20 bg-blue-500/5'
    if (score >= 40) return 'text-yellow-400 border-yellow-500/20 bg-yellow-500/5'
    return 'text-red-400 border-red-500/20 bg-red-500/5'
  }

  return (
    <div className="lg:w-5/12 flex flex-col h-full pt-6 pr-6 pb-6 pl-6 relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider">Daily Performance</h3>
        <button className="text-slate-500 hover:text-white transition-colors">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Minimalist Data Grid */}
      <div className="grid grid-cols-2 gap-x-12 gap-y-10 px-2">
        {metrics.map((metric, index) => (
          <div key={index} className="flex flex-col gap-1.5 group cursor-default">
            <span className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors">
              {metric.label}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-medium text-white tracking-tight">
                {metric.value}
              </span>
            </div>
            {metric.change ? (
              <span className={`text-xs flex items-center gap-1 ${metric.positive ? 'text-emerald-400' : 'text-slate-500'}`}>
                {metric.icon && <metric.icon className="w-3 h-3" />}
                {metric.change}
              </span>
            ) : (
              <span className="text-xs text-slate-500">{metric.subValue}</span>
            )}
          </div>
        ))}
      </div>

      {/* Speedometer Gauge */}
      <div className="flex flex-col flex-shrink-0 mb-12 relative top-10 items-center justify-center">
        <div className="w-72 h-40 relative">
          {/* Gauge SVG */}
          <svg className="overflow-visible w-[288px] h-[160px]" viewBox="0 0 300 160" strokeWidth="2" style={{ color: 'rgb(203, 213, 225)' }}>
            <defs>
              <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="20%" stopColor="#64748b" />
                <stop offset="60%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>
            </defs>
            
            {/* Ticks */}
            <g stroke="url(#gaugeGradient)" strokeLinecap="round">
              {/* Left side ticks */}
              <line x1="30" y1="135" x2="50" y2="135" strokeWidth="2.5" />
              <line x1="36" y1="114" x2="48" y2="117" strokeWidth="1.5" />
              <line x1="47" y1="94" x2="58" y2="99" strokeWidth="1.5" />
              <line x1="63" y1="77" x2="72" y2="84" strokeWidth="1.5" />
              <line x1="83" y1="62" x2="91" y2="71" strokeWidth="1.5" />
              
              {/* Center and right side ticks */}
              <line x1="150" y1="15" x2="150" y2="35" strokeWidth="2.5" />
              <line x1="106" y1="51" x2="113" y2="61" strokeWidth="1.5" />
              <line x1="194" y1="51" x2="187" y2="61" strokeWidth="1.5" />
              <line x1="217" y1="62" x2="209" y2="71" strokeWidth="1.5" />
              <line x1="237" y1="77" x2="228" y2="84" strokeWidth="1.5" />
              <line x1="253" y1="94" x2="242" y2="99" strokeWidth="1.5" />
              <line x1="264" y1="114" x2="252" y2="117" strokeWidth="1.5" />
              <line x1="270" y1="135" x2="250" y2="135" strokeWidth="2.5" />
              
              {/* Intermediary Ticks */}
              <g transform="translate(150, 135)">
                {[-80, -70, -60, -50, -40, -30, -20, -10, 10, 20, 30, 40, 50, 60, 70, 80].map((angle) => (
                  <line 
                    key={angle}
                    y1="-120" 
                    y2="-112" 
                    strokeWidth="1" 
                    transform={`rotate(${angle})`}
                  />
                ))}
              </g>
            </g>
            
            {/* Labels */}
            <text x="30" y="155" fill="#64748b" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600" textAnchor="middle">0</text>
            <text x="150" y="30" fill="#64748b" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600" textAnchor="middle">50</text>
            <text x="270" y="155" fill="#64748b" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600" textAnchor="middle">100</text>
          </svg>

          {/* Needle Mechanism */}
          <div className="absolute bottom-[25px] left-1/2 -translate-x-1/2 w-0 h-0 flex items-end justify-center">
            <div 
              ref={needleRef}
              className="origin-bottom w-0 h-0 absolute bottom-0 transition-transform"
              style={{
                transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                transitionDuration: '2000ms'
              }}
            >
              <svg width="16" height="110" viewBox="0 0 16 110" className="absolute bottom-[-8px] left-[-8px] drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]">
                <defs>
                  <linearGradient id="needleGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="80%" stopColor="#94a3b8" />
                    <stop offset="100%" stopColor="#475569" />
                  </linearGradient>
                </defs>
                <path d="M8 0 L14 100 L8 110 L2 100 Z" fill="url(#needleGradient)" />
              </svg>
            </div>
            <div className="w-5 h-5 bg-white rounded-full z-20 shadow-[0_2px_10px_rgba(0,0,0,0.5)] absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 border-[4px] border-[#0f172a]"></div>
          </div>
        </div>

        {/* Stats */}
        <div className="text-center mt-2 relative z-30">
          <div ref={scoreDisplayRef} className="text-6xl font-semibold text-white tracking-tighter tabular-nums">
            {score}
          </div>
          <div className={`text-[10px] font-medium uppercase tracking-widest mt-1 border px-3 py-1 rounded-full inline-block ${getRatingColor(score)}`}>
            {getRatingLabel(score)}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DailyPerformance