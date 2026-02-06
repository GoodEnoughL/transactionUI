import React from 'react'
import { Search, Bell } from 'lucide-react'

const Header = () => {
  return (
    <header className="flex z-20 bg-[#020408]/80 border-white/5 border-b pt-5 pr-8 pb-5 pl-8 backdrop-blur-md items-center justify-between">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-medium tracking-tight text-white">Aleno Search Engine</h2>
      </div>

      <div className="flex-1 max-w-2xl mx-12 relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-blue-400 transition-colors" strokeWidth="1.5" />
        <input 
          type="text" 
          placeholder="Search address, pair by symbol, name, contract or token" 
          className="w-full bg-white/5 border border-white/5 rounded-full py-2.5 pl-11 pr-4 text-sm text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 focus:bg-blue-900/5 transition-all"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded border border-white/10 text-[10px] text-slate-500">
          ⌘K
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors border border-white/5 text-slate-400 relative">
          <div className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-[#020408]"></div>
          <Bell className="w-4 h-4" strokeWidth="1.5" />
        </button>
      </div>
    </header>
  )
}

export default Header