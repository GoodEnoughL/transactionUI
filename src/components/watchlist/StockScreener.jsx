import React from 'react'
import { ChevronDown, Maximize2, Settings } from 'lucide-react'

const StockScreener = ({ onSelectStock }) => {
  const stocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', icon: '', price: '223.89', currency: 'USD', chg: '0.70', chgNeg: false, chgPct: '0.31%', chgPctNeg: false, vol: '35.91 M', rating: 'Neutral', ratingArrow: false, ratingColor: 'text-slate-400' },
    { symbol: 'MSFT', name: 'Microsoft Corporation', icon: '', price: '382.14', currency: 'USD', chg: '-0.01', chgNeg: true, chgPct: '-0.05%', chgPctNeg: true, vol: '16.09 M', rating: 'Sell', ratingArrow: true, ratingColor: 'text-red-400' },
    { symbol: 'NVDA', name: 'NVIDIA Corporation', icon: '', price: '110.42', currency: 'USD', chg: '0.27', chgNeg: false, chgPct: '0.25%', chgPctNeg: false, vol: '220.6 M', rating: 'Strong Sell', ratingArrow: true, ratingColor: 'text-red-400' },
    { symbol: 'AMZN', name: 'Amazon.com, Inc.', icon: 'a', price: '196.01', currency: 'USD', chg: '3.84', chgNeg: false, chgPct: '2.00%', chgPctNeg: false, vol: '53.67 M', rating: 'Sell', ratingArrow: true, ratingColor: 'text-red-400' },
    { symbol: 'GOOG', name: 'Alphabet Inc.', icon: '', price: '158.86', currency: 'USD', chg: '-0.02', chgNeg: true, chgPct: '-0.01%', chgPctNeg: true, vol: '17.11 M', rating: 'Sell', ratingArrow: true, ratingColor: 'text-red-400' },
  ]

  return (
    <div className="border-t border-white/5 flex-shrink-0">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4">
        <h3 className="text-sm font-medium text-white">Stock screener</h3>
        <div className="flex items-center gap-2">
          <button className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-colors">
            <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
          </button>
          <button className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-colors">
            <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
          <button className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-colors">
            <Settings className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto px-2">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[10px] uppercase text-slate-500 tracking-wider">
              <th className="font-medium py-2.5 px-4">Ticket</th>
              <th className="font-medium py-2.5 px-4 text-right">Price</th>
              <th className="font-medium py-2.5 px-4 text-right">CHG</th>
              <th className="font-medium py-2.5 px-4 text-right">{'CHG %'}</th>
              <th className="font-medium py-2.5 px-4 text-right">Vol</th>
              <th className="font-medium py-2.5 px-4 text-right">Technical Rating</th>
            </tr>
          </thead>
          <tbody className="text-xs text-slate-300">
            {stocks.map((stock, i) => (
              <tr
                key={i}
                onClick={() => onSelectStock && onSelectStock(stock.symbol)}
                className="border-t border-white/5 hover:bg-white/[0.02] transition-colors cursor-pointer"
              >
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[9px] text-slate-400 font-medium">
                      {stock.icon || stock.symbol.charAt(0)}
                    </div>
                    <span className="text-blue-400 font-medium">{stock.symbol}</span>
                    <span className="text-slate-500">{stock.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-right">
                  <span className="text-white">{stock.price}</span>
                  <span className="text-slate-500 text-[10px] ml-1">{stock.currency}</span>
                </td>
                <td className={`py-3 px-4 text-right ${stock.chgNeg ? 'text-red-400' : 'text-emerald-400'}`}>
                  {stock.chg}
                  <span className="text-slate-500 text-[10px] ml-1">USD</span>
                </td>
                <td className={`py-3 px-4 text-right ${stock.chgPctNeg ? 'text-red-400' : 'text-emerald-400'}`}>
                  {stock.chgPct}
                </td>
                <td className="py-3 px-4 text-right text-slate-400">{stock.vol}</td>
                <td className={`py-3 px-4 text-right ${stock.ratingColor}`}>
                  {stock.ratingArrow && (
                    <span className="mr-1 text-[10px]">{'\u2192'}</span>
                  )}
                  {stock.rating}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default StockScreener
