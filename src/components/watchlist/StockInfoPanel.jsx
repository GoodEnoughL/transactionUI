import React from 'react'
import { Eye, Copy, Settings, BarChart3, ChevronRight } from 'lucide-react'

const stockData = {
  SPX: {
    name: 'S&P 500 Index',
    exchange: 'SP',
    type: 'Index \u00B7 Cfd',
    price: '5,670.98',
    change: '+17.89',
    changePct: '0.32%',
    positive: true,
    lastUpdate: 'Last update Apr 2 at 03:41 PM, UTC -5',
    news: "S&P 500 Wipes Out $2 Trillion as Trump Says Tariff Response Is 'Going Very Well'",
    newsTime: '15m ago',
    iconColor: 'bg-red-500/20 border-red-500/30',
    iconTextColor: 'text-red-400',
  },
  AAPL: {
    name: 'Apple Inc.',
    exchange: 'NASDAQ',
    type: 'Stock \u00B7 USD',
    price: '223.89',
    change: '+0.70',
    changePct: '0.31%',
    positive: true,
    lastUpdate: 'Last update Apr 2 at 04:00 PM, UTC -5',
    news: 'Apple announces new AI features for iPhone 17 lineup',
    newsTime: '32m ago',
    iconColor: 'bg-slate-500/20 border-slate-500/30',
    iconTextColor: 'text-slate-300',
  },
  MSFT: {
    name: 'Microsoft Corporation',
    exchange: 'NASDAQ',
    type: 'Stock \u00B7 USD',
    price: '382.14',
    change: '-0.01',
    changePct: '-0.05%',
    positive: false,
    lastUpdate: 'Last update Apr 2 at 04:00 PM, UTC -5',
    news: 'Microsoft Cloud revenue surpasses expectations in Q1',
    newsTime: '1h ago',
    iconColor: 'bg-blue-500/20 border-blue-500/30',
    iconTextColor: 'text-blue-400',
  },
  NVDA: {
    name: 'NVIDIA Corporation',
    exchange: 'NASDAQ',
    type: 'Stock \u00B7 USD',
    price: '110.42',
    change: '+0.27',
    changePct: '0.25%',
    positive: true,
    lastUpdate: 'Last update Apr 2 at 04:00 PM, UTC -5',
    news: 'NVIDIA Blackwell GPUs see record demand from hyperscalers',
    newsTime: '45m ago',
    iconColor: 'bg-emerald-500/20 border-emerald-500/30',
    iconTextColor: 'text-emerald-400',
  },
  AMZN: {
    name: 'Amazon.com, Inc.',
    exchange: 'NASDAQ',
    type: 'Stock \u00B7 USD',
    price: '196.01',
    change: '+3.84',
    changePct: '2.00%',
    positive: true,
    lastUpdate: 'Last update Apr 2 at 04:00 PM, UTC -5',
    news: 'Amazon expands same-day delivery to 50 new cities',
    newsTime: '2h ago',
    iconColor: 'bg-orange-500/20 border-orange-500/30',
    iconTextColor: 'text-orange-400',
  },
  GOOG: {
    name: 'Alphabet Inc.',
    exchange: 'NASDAQ',
    type: 'Stock \u00B7 USD',
    price: '158.86',
    change: '-0.02',
    changePct: '-0.01%',
    positive: false,
    lastUpdate: 'Last update Apr 2 at 04:00 PM, UTC -5',
    news: 'Google DeepMind launches Gemini 2.5 Pro with reasoning capabilities',
    newsTime: '20m ago',
    iconColor: 'bg-blue-500/20 border-blue-500/30',
    iconTextColor: 'text-blue-400',
  },
}

const StockInfoPanel = ({ selectedStock = 'SPX', showFinancials = false, onToggleFinancials }) => {
  const data = stockData[selectedStock] || stockData.SPX

  return (
    <div className="p-5 border-b border-white/5">
      {/* Symbol Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-full ${data.iconColor} border flex items-center justify-center`}>
            <span className={`text-[9px] font-bold ${data.iconTextColor}`}>{selectedStock.slice(0, 3)}</span>
          </div>
          <span className="text-lg font-medium text-white">{selectedStock}</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="text-slate-500 hover:text-white transition-colors">
            <Eye className="w-4 h-4" strokeWidth={1.5} />
          </button>
          <button className="text-slate-500 hover:text-white transition-colors">
            <Copy className="w-4 h-4" strokeWidth={1.5} />
          </button>
          <button className="text-slate-500 hover:text-white transition-colors">
            <Settings className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Description */}
      <div className="mb-1">
        <span className="text-xs text-slate-400">{data.name}</span>
        <span className="text-[10px] text-slate-600 mx-1.5">*</span>
        <span className="text-xs text-slate-500">{data.exchange}</span>
      </div>
      <div className="text-[10px] text-slate-600 mb-4">{data.type}</div>

      {/* Price */}
      <div className="mb-1">
        <span className="text-3xl font-semibold text-white tracking-tight">{data.price}</span>
        <span className="text-xs text-slate-500 ml-2">USD</span>
      </div>
      <div className={`text-sm mb-1 ${data.positive ? 'text-emerald-400' : 'text-red-400'}`}>
        {data.change} ({data.changePct})
      </div>
      <div className="text-[10px] text-slate-600 mb-5">{data.lastUpdate}</div>

      {/* News Ticker */}
      <div className="bg-white/[0.03] border border-white/5 rounded-lg px-3 py-2.5 flex items-center gap-2.5 mb-3">
        <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
          <span className="text-[8px] text-blue-400 font-bold">N</span>
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-[10px] text-slate-500 mr-1.5">{data.newsTime}</span>
          <span className="text-[10px] text-slate-300 mr-1">{'\u00B7'}</span>
          <span className="text-[10px] text-slate-300 leading-relaxed">{data.news}</span>
        </div>
        <div className="text-slate-500 flex-shrink-0">
          <ChevronRight className="w-3.5 h-3.5" strokeWidth={2} />
        </div>
      </div>

      {/* Financials Toggle Button */}
      {selectedStock !== 'SPX' && (
        <button
          onClick={onToggleFinancials}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg border transition-all text-xs font-medium ${
            showFinancials
              ? 'bg-blue-600/10 border-blue-500/20 text-blue-400'
              : 'bg-white/[0.03] border-white/5 text-slate-400 hover:text-white hover:border-white/10'
          }`}
        >
          <div className="flex items-center gap-2">
            <BarChart3 className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Financials</span>
          </div>
          <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showFinancials ? 'rotate-90' : ''}`} strokeWidth={2} />
        </button>
      )}
    </div>
  )
}

export default StockInfoPanel
