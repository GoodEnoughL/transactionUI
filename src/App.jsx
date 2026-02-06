import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import TradesContent from './components/TradesContent'
import WatchlistContent from './components/WatchlistContent'
import EmptyPlaceholder from './components/EmptyPlaceholder'

function App() {
  return (
    <div className="bg-[#020408] text-slate-300 antialiased selection:bg-blue-500/30 selection:text-blue-200 overflow-hidden h-screen flex">
      <Sidebar />
      <main className="flex-1 flex flex-col h-full relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-[#020408] to-[#020408]">
        <Header />
        <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar">
          <Routes>
            <Route path="/" element={<Navigate to="/trades" replace />} />
            <Route path="/trades" element={<TradesContent />} />
            <Route path="/watchlist" element={<WatchlistContent />} />
            <Route path="/dashboard" element={<EmptyPlaceholder label="DashBoard" />} />
            <Route path="/journal" element={<EmptyPlaceholder label="Journal" />} />
            <Route path="/plan" element={<EmptyPlaceholder label="Plan" />} />
            <Route path="/accounts" element={<EmptyPlaceholder label="Accounts" />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

export default App
