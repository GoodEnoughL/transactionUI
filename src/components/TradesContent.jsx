import React from 'react'
import DailyPerformance from './DailyPerformance'
import TradeReasoningAnalysis from './TradeReasoningAnalysis'
import TransactionHistory from './TransactionHistory'

const TradesContent = () => {
  return (
    <div className="pt-8 pr-8 pb-8 pl-8">
      {/* Strategy Selector */}
      <div className="mb-8">
        {/* Strategy selector content will go here */}
      </div>

      {/* Advanced Filter Section */}
      <div className="bg-[#050A14] border-white/5 border rounded-2xl mb-8 relative overflow-hidden flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-white/5">
        <DailyPerformance />
        <TradeReasoningAnalysis />
      </div>

      {/* Transaction History Section */}
      <TransactionHistory />
    </div>
  )
}

export default TradesContent
