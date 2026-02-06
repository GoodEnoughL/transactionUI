import React from 'react'
import { Maximize2 } from 'lucide-react'

const PerformanceCard = () => {
  const performanceData = [
    { period: '1W', value: '-5.25%', negative: true },
    { period: '1M', value: '-7.15%', negative: true },
    { period: '3M', value: '-8.40%', negative: true },
    { period: '6M', value: '-5.84%', negative: true },
    { period: 'YTD', value: '-4.13%', negative: true },
    { period: '1Y', value: '3.89%', negative: false },
  ]

  return (
    <div className="p-5 border-b border-white/5">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-medium text-white">Performance</h4>
        <button className="text-slate-500 hover:text-white transition-colors">
          <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {performanceData.map((item, i) => (
          <div
            key={i}
            className={`rounded-lg px-3 py-2 text-center border ${
              item.negative
                ? 'bg-red-500/[0.06] border-red-500/10'
                : 'bg-emerald-500/[0.06] border-emerald-500/10'
            }`}
          >
            <div className={`text-xs font-medium ${item.negative ? 'text-red-400' : 'text-emerald-400'}`}>
              {item.value}
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">{item.period}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PerformanceCard
