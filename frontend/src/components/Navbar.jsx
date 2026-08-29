import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Train, Users, ShieldCheck, Zap, History, Bot, Menu, X, Sparkles, Sun, Moon } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

export default function Navbar({ onOpenChat, comfortMode, onToggleComfort }) {
  const location = useLocation();
  const { readinessData } = useBooking();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const scoreColor = readinessData.score >= 90 ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' :
                     readinessData.score >= 70 ? 'bg-amber-500/20 text-amber-400 border-amber-500/40' :
                     'bg-rose-500/20 text-rose-400 border-rose-500/40';

  return (
    <header className="sticky top-0 z-40 glass-panel border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Branding */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:scale-105 transition-transform">
              <Train className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-heading font-extrabold text-xl text-white tracking-tight">RailSathi</span>
                <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">AI</span>
              </div>
              <p className="text-[10px] text-slate-400 -mt-1 font-medium">Smart Tatkal Companion</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <Link
              to="/"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/') 
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-sm' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Search
            </Link>

            <Link
              to="/trains"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/trains') 
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Trains
            </Link>

            <Link
              to="/passengers"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/passengers') 
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <span className="flex items-center space-x-1.5">
                <Users className="w-4 h-4" />
                <span>Passengers</span>
              </span>
            </Link>

            <Link
              to="/readiness"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/readiness') 
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <span className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Readiness</span>
              </span>
            </Link>

            <Link
              to="/tatkal-dashboard"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/tatkal-dashboard') 
                  ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 border border-amber-500/40' 
                  : 'text-amber-400/90 hover:text-amber-300 hover:bg-amber-500/10'
              }`}
            >
              <span className="flex items-center space-x-1.5">
                <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
                <span className="font-semibold">Tatkal Rush Mode</span>
              </span>
            </Link>

            <Link
              to="/history"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/history') 
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <span className="flex items-center space-x-1.5">
                <History className="w-4 h-4" />
                <span>My Bookings</span>
              </span>
            </Link>
          </nav>

          {/* Right Action Bar */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={onToggleComfort}
              title="Toggle high-contrast comfort mode"
              className="p-2 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              {comfortMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
            </button>
            {/* Readiness score quick pill */}
            <Link 
              to="/readiness"
              title="Click to inspect Tatkal Readiness Score"
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border ${scoreColor} text-xs font-bold transition-all hover:scale-105`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Score: {readinessData.score}/100</span>
            </Link>

            {/* AI Assistant Button */}
            <button
              onClick={onOpenChat}
              className="flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-medium text-xs shadow-md shadow-indigo-500/25 hover:from-indigo-500 hover:to-blue-500 transition-all hover:scale-105"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Ask AI</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center space-x-2">
            <button onClick={onToggleComfort} aria-label="Toggle comfort mode" className="p-2 rounded-lg text-amber-300 bg-slate-800 border border-slate-700">
              {comfortMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={onOpenChat}
              className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30"
            >
              <Bot className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-b border-slate-800 px-4 pt-2 pb-6 space-y-2">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-800"
          >
            Search Trains
          </Link>
          <Link
            to="/trains"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-800"
          >
            Train Recommendations
          </Link>
          <Link
            to="/passengers"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-800"
          >
            Passenger Profiles
          </Link>
          <Link
            to="/readiness"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-800"
          >
            Tatkal Readiness Score ({readinessData.score}/100)
          </Link>
          <Link
            to="/tatkal-dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20"
          >
            Tatkal Rush Mode (Countdown)
          </Link>
          <Link
            to="/history"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 hover:bg-slate-800"
          >
            My Bookings
          </Link>
        </div>
      )}
    </header>
  );
}
