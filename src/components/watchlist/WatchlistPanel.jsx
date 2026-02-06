import React from 'react'
import { Plus, RefreshCw, Settings } from 'lucide-react'

const WatchlistPanel = ({ onSelectStock }) => {
  const categories = [
    {
      label: 'INDICES',
      items: [
        { symbol: 'SPX', color: 'bg-red-500', price: '5,670.98', change: '37.32', changePct: '0.67%', positive: true },
        { symbol: 'NDQ', color: 'bg-emerald-500', price: '19,581.78', change: '145.35', changePct: '0.75%', positive: true },
        { symbol: 'DJI', color: 'bg-blue-500', price: '42,225.32', change: '235.36', changePct: '0.56%', positive: true },
        { symbol: 'VIX', color: 'bg-emerald-400', price: '21.51', change: '-0.26', changePct: '-1.19%', positive: false },
      ]
    },
    {
      label: 'STOCKS',
      items: [
        { symbol: 'AAPL', color: 'bg-slate-400', price: '223.89', change: '0.70', changePct: '0.31%', positive: true },
        { symbol: 'NFLX', color: 'bg-red-500', price: '282.76', change: '14.30', changePct: '5.33%', positive: true },
        { symbol: 'TSLA', color: 'bg-red-600', price: '395.52', change: '7.14', changePct: '0.77%', positive: true },
      ]
    },
    {
      label: 'FUTURES',
      items: [
        { symbol: 'USOIL', color: 'bg-slate-500', price: '69.88', change: '-0.78', changePct: '-1.10%', positive: false },
        { symbol: 'GOLD', color: 'bg-yellow-500', price: '3,129.455', change: '-8.783', changePct: '-0.28%', positive: false },
        { symbol: 'SILVER', color: 'bg-slate-300', price: '33.226', change: '-0.6650', changePct: '-1.96%', positive: false },
      ]
    }
  ]

  return (
    <div className="p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-medium text-white">Watchlist</h4>
        <div className="flex items-center gap-1.5">
          <button className="w-6 h-6 rounded flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-colors">
            <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
          <button className="w-6 h-6 rounded flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-colors">
            <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
          <button className="w-6 h-6 rounded flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-colors">
            <Settings className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-col gap-4">
        {categories.map((category, ci) => (
          <div key={ci}>
            <div className="text-[9px] uppercase tracking-widest text-slate-600 font-medium mb-2">
              {category.label}
            </div>
            <div className="flex flex-col gap-0.5">
              {category.items.map((item, ii) => (
                <div
                  key={ii}
                  onClick={() => onSelectStock && onSelectStock(item.symbol)}
                  className="flex items-center gap-2.5 py-1.5 px-1.5 rounded-md hover:bg-white/[0.03] transition-colors cursor-pointer group"
                >
                  {/* Color dot */}
                  <div className={`w-4 h-4 rounded-full ${item.color} flex-shrink-0`} />

                  {/* Symbol */}
                  <span className="text-xs font-medium text-white w-10 flex-shrink-0 group-hover:text-blue-400 transition-colors">
                    {item.symbol}
                  </span>

                  {/* Price + Change: right-aligned */}
                  <div className="flex-1 flex items-center justify-end gap-3 text-right">
                    <span className="text-xs text-slate-300 font-mono tabular-nums">
                      {item.price}
                    </span>
                    <span className={`text-[11px] font-mono tabular-nums w-14 text-right ${
                      item.positive ? 'text-emerald-400' : 'text-red-400'
                    }`}>
                      {item.change}
                    </span>
                    <span className={`text-[11px] font-mono tabular-nums w-12 text-right ${
                      item.positive ? 'text-emerald-400' : 'text-red-400'
                    }`}>
                      {item.changePct}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WatchlistPanel
