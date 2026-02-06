import React from 'react'
import { CheckCircle, XCircle } from 'lucide-react'

const TradeReasoningAnalysis = () => {
  const validReasons = [
    {
      id: 1,
      text: "Perfect retest of 4H support level on $AAPL with volume confirmation.",
      tradeId: "#Trade-01",
      time: "10:32 AM"
    },
    {
      id: 2,
      text: "Trend following entry on $GOOGL after consolidation breakout.",
      tradeId: "#Trade-04",
      time: "11:15 AM"
    },
    {
      id: 3,
      text: "Scaled out at target 2.0R as planned based on fib extension.",
      tradeId: "#Trade-08",
      time: "02:45 PM"
    },
    {
      id: 4,
      text: "Supply zone rejection play with tight stop loss.",
      tradeId: "#Trade-11",
      time: "03:30 PM",
      opacity: true
    }
  ]

  const deviations = [
    {
      id: 1,
      text: "FOMO entry on green candle without pullback. Violated entry rule #3.",
      tradeId: "#Trade-03",
      time: "10:55 AM"
    },
    {
      id: 2,
      text: "Moved stop loss further down hoping for reversal. Emotional decision.",
      tradeId: "#Trade-07",
      time: "01:20 PM"
    }
  ]

  return (
    <div className="p-6 lg:w-7/12 bg-white/[0.01]">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-base font-medium text-white">Trade Reasoning Analysis</h3>
        <div className="flex gap-2">
          <span className="px-2 py-1 rounded text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/10">
            In Plan: 10
          </span>
          <span className="px-2 py-1 rounded text-[10px] font-medium bg-rose-500/10 text-rose-400 border border-rose-500/10">
            Out of Plan: 2
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 h-[calc(100%-3rem)] gap-x-6 gap-y-6">
        {/* Green Part: Satisfied Plan */}
        <div className="flex flex-col gap-3">
          <div className="text-xs font-medium text-emerald-500 uppercase tracking-wider flex items-center gap-2 mb-1">
            <CheckCircle className="w-3.5 h-3.5" />
            Valid Reasons
          </div>
          
          {validReasons.map((reason) => (
            <div 
              key={reason.id}
              className={`p-3 rounded-lg bg-emerald-500/[0.03] border border-emerald-500/10 hover:bg-emerald-500/[0.06] transition-colors cursor-default group ${
                reason.opacity ? 'opacity-60' : ''
              }`}
            >
              <p className="text-xs text-emerald-100 leading-relaxed">{reason.text}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[9px] text-emerald-500/60 font-mono">{reason.tradeId}</span>
                <span className="text-[9px] text-slate-500">{reason.time}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Red Part: Out of Plan */}
        <div className="flex flex-col gap-3">
          <div className="text-xs font-medium text-rose-500 uppercase tracking-wider flex items-center gap-2 mb-1">
            <XCircle className="w-3.5 h-3.5" />
            Deviations
          </div>

          {deviations.map((deviation) => (
            <div 
              key={deviation.id}
              className="p-3 rounded-lg bg-rose-500/[0.03] border border-rose-500/10 hover:bg-rose-500/[0.06] transition-colors cursor-default group"
            >
              <p className="text-xs text-rose-100 leading-relaxed">{deviation.text}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[9px] text-rose-500/60 font-mono">{deviation.tradeId}</span>
                <span className="text-[9px] text-slate-500">{deviation.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TradeReasoningAnalysis