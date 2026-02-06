import React, { useState } from 'react'
import WatchlistChart from './watchlist/WatchlistChart'
import StockScreener from './watchlist/StockScreener'
import StockInfoPanel from './watchlist/StockInfoPanel'
import PerformanceCard from './watchlist/PerformanceCard'
import TechnicalsCard from './watchlist/TechnicalsCard'
import WatchlistPanel from './watchlist/WatchlistPanel'
import StockFinancials from './watchlist/StockFinancials'

const WatchlistContent = () => {
  const [selectedStock, setSelectedStock] = useState('SPX')
  const [showFinancials, setShowFinancials] = useState(false)

  return (
    <div className="flex h-full">
      {/* Left: Chart + Stock Screener */}
      <div className="flex-1 flex flex-col min-w-0">
        <WatchlistChart selectedStock={selectedStock} />
        <StockScreener onSelectStock={(symbol) => { setSelectedStock(symbol); setShowFinancials(false) }} />
      </div>

      {/* Right Sidebar Panel */}
      <div className="w-[320px] border-l border-white/5 overflow-y-auto no-scrollbar flex-shrink-0 bg-[#030810]">
        <StockInfoPanel
          selectedStock={selectedStock}
          showFinancials={showFinancials}
          onToggleFinancials={() => setShowFinancials(!showFinancials)}
        />
        {showFinancials ? (
          <StockFinancials selectedStock={selectedStock} />
        ) : (
          <>
            <PerformanceCard />
            <TechnicalsCard />
            <WatchlistPanel onSelectStock={(symbol) => { setSelectedStock(symbol); setShowFinancials(false) }} />
          </>
        )}
      </div>
    </div>
  )
}

export default WatchlistContent
