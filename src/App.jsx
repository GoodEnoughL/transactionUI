import React from 'react'
import Dashboard from './components/Dashboard'

function App() {
  return (
    <div className="bg-[#020408] text-slate-300 antialiased selection:bg-blue-500/30 selection:text-blue-200 overflow-hidden h-screen flex">
      <Dashboard />
    </div>
  )
}

export default App