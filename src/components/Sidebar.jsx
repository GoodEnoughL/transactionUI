import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  Box, 
  Settings, 
  Layers, 
  Bookmark, 
  BookOpen, 
  Activity, 
  Book,
  Twitter,
  Linkedin,
  Youtube,
  Disc
} from 'lucide-react'

const Sidebar = () => {
  const navItems = [
    { icon: Layers, label: 'DashBoard', path: '/dashboard', fontWeight: 'font-medium' },
    { icon: Bookmark, label: 'Watchlist', path: '/watchlist', fontWeight: 'font-light' },
    { icon: BookOpen, label: 'Journal', path: '/journal', fontWeight: 'font-light' },
    { icon: Activity, label: 'Trades', path: '/trades', fontWeight: 'font-light' },
    { icon: Book, label: 'Plan', path: '/plan', fontWeight: 'font-light' },
    { icon: Layers, label: 'Accounts', path: '/accounts', fontWeight: 'font-light' }
  ]

  const moreLinks = [
    'Data Disclaimer',
    'API',
    'Terms & Conditions',
    'Help Center'
  ]

  const socialIcons = [
    { icon: Twitter, color: 'hover:text-blue-400' },
    { icon: Linkedin, color: 'hover:text-blue-400' },
    { icon: Youtube, color: 'hover:text-red-500' },
    { icon: Disc, color: 'hover:text-indigo-400' }
  ]

  return (
    <aside className="w-72 border-r border-white/5 flex-col hidden lg:flex bg-[#03060D]">
      {/* Logo */}
      <div className="flex pt-6 pr-6 pb-6 pl-6 gap-x-3 gap-y-3 items-center">
        <div className="flex bg-gradient-to-br from-[#305fab] to-cyan-400 w-8 h-8 rounded-lg relative shadow-[0_0_15px_rgba(59,130,246,0.5)] items-center justify-center">
          <Box className="text-white w-5 h-5" strokeWidth="1.5" />
        </div>
        <h1 className="text-lg font-medium text-white tracking-tight">TraderReview</h1>
      </div>

      {/* User Profile Card */}
      <div className="mx-4 mt-2 mb-6 p-4 rounded-xl bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-white/5 relative overflow-hidden group cursor-pointer hover:border-white/10 transition-all">
        <div className="absolute top-0 right-0 p-2 opacity-50">
          <Settings className="w-4 h-4" />
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-inner flex items-center justify-center text-white font-medium text-sm">
            Ox
          </div>
          <div>
            <div className="text-white text-sm font-medium">0x0d49...40fd</div>
            <div className="text-slate-500 text-xs mt-0.5 flex items-center gap-1">
              Ethereum <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto no-scrollbar pr-4 pl-4 space-y-1">
        <p className="px-2 text-xs font-medium text-slate-600 mb-2 uppercase tracking-wider">User Panel</p>
        
        {navItems.map((item, index) => (
          <NavLink 
            key={index}
            to={item.path}
            className={({ isActive }) => `flex items-center gap-3 transition-colors group rounded-lg pt-2.5 pr-3 pb-2.5 pl-3 ${
              isActive 
                ? 'text-blue-400 bg-blue-600/10 border-blue-500/20 border' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {({ isActive }) => (
              <>
                <item.icon 
                  className={`w-4 h-4 transition-colors ${isActive ? '' : 'group-hover:text-blue-400'}`} 
                  strokeWidth="1.5" 
                />
                <span className={`text-sm ${item.fontWeight}`}>{item.label}</span>
                {isActive && (
                  <div className="bg-blue-500 w-1 h-4 rounded-full ml-auto shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
                )}
              </>
            )}
          </NavLink>
        ))}

        <div className="pt-6 pb-2">
          <p className="px-2 text-xs font-medium text-slate-600 mb-2 uppercase tracking-wider">More</p>
          <div className="space-y-1">
            {moreLinks.map((link, index) => (
              <a 
                key={index}
                href="#" 
                className="block px-3 py-1.5 text-xs text-slate-500 hover:text-slate-300"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Sidebar Footer */}
      <div className="border-white/5 border-t pt-4 pr-4 pb-4 pl-4">
        <div className="flex items-center justify-between mb-4 px-2">
          <span className="text-xs text-slate-500">Dark Theme</span>
          <div className="cursor-pointer bg-blue-600 w-8 h-4 rounded-full relative">
            <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow-sm"></div>
          </div>
        </div>
        <div className="flex gap-4 px-2 mb-4 text-slate-500">
          {socialIcons.map((social, index) => (
            <social.icon 
              key={index}
              className={`w-4 h-4 cursor-pointer ${social.color}`} 
              strokeWidth="1.5" 
            />
          ))}
        </div>
        <button className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg text-white text-xs font-medium shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 transition-shadow">
          Contact Us
        </button>
        <p className="text-[10px] leading-relaxed text-slate-600 text-center mt-4">
          Copyright © 2026 Brando All Rights Reserved.
        </p>
      </div>
    </aside>
  )
}

export default Sidebar
