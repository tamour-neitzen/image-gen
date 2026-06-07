import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="w-full flex items-center justify-between px-6 sm:px-10 py-4 border-b border-slate-100 bg-[#f8fafc]">
      {/* Brand */}
      <Link to="/" className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-md bg-blue-600 flex items-center justify-center shadow-sm">
          <span className="text-white font-bold text-base leading-none">i</span>
        </div>
        <span className="text-[#0f172a] font-bold text-lg tracking-tight">imagify</span>
      </Link>

      {/* Right cluster */}
      <div className="flex items-center gap-6">
        <Link
          to="/buy"
          className="text-slate-500 hover:text-slate-800 text-sm font-medium transition-colors"
        >
          Pricing
        </Link>
        <Link
          to="/login"
          className="bg-zinc-900 hover:bg-zinc-700 text-white text-sm font-medium px-7 py-2 rounded-full transition-colors"
        >
          Login
        </Link>
      </div>
    </nav>
  )
}

export default Navbar