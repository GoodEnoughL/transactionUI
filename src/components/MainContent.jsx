import React from 'react'
import Header from './Header'
import DailyPerformance from './DailyPerformance'
import TradeReasoningAnalysis from './TradeReasoningAnalysis'
import TransactionHistory from './TransactionHistory'

const MainContent = () => {
  return (
    <main className="flex-1 flex flex-col h-full relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-[#020408] to-[#020408]">
      <Header />
      
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar pt-8 pr-8 pb-8 pl-8">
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
    </main>
  )
}

export default MainContent