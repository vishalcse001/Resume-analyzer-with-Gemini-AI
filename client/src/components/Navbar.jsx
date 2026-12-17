import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, History as HistoryIcon, LogOut, Menu, X, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

/**
 * Sticky, responsive top navigation bar shared across authenticated pages.
 */
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { pathname } = useLocation();

  const navLinkClass = (path) =>
    `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
      pathname === path
        ? 'bg-white/10 text-white border border-white/15 shadow-sm'
        : 'text-slate-300 hover:text-white hover:bg-white/5'
    }`;

  const initial = user?.name?.trim()?.[0]?.toUpperCase() || 'U';

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl bg-slate-950/75 shadow-lg shadow-black/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <Link to="/dashboard" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-500/30 group-hover:scale-105 transition">
            <Sparkles size={18} className="text-white" />
          </div>
          <span className="text-base sm:text-lg font-bold tracking-tight bg-linear-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Resume Analyzer
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden sm:flex items-center gap-2 md:gap-4">
          <Link to="/dashboard" className={navLinkClass('/dashboard')}>
            <LayoutDashboard size={15} />
            Analyze
          </Link>
          <Link to="/history" className={navLinkClass('/history')}>
            <HistoryIcon size={15} />
            History
          </Link>

          <div className="h-5 w-px bg-white/10 mx-1" />

          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
            <span className="w-6 h-6 rounded-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
              {initial}
            </span>
            <span className="hidden md:inline text-sm text-slate-200 font-medium max-w-36 truncate">
              {user?.name}
            </span>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-300 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
          >
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="sm:hidden p-2 rounded-xl border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 transition"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div className="sm:hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-xl px-4 py-4 space-y-2">
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/5 border border-white/10 mb-3">
            <span className="w-7 h-7 rounded-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
              {initial}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">{user?.name}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>

          <Link
            to="/dashboard"
            onClick={() => setMenuOpen(false)}
            className={navLinkClass('/dashboard')}
          >
            <LayoutDashboard size={16} />
            Analyze Resume
          </Link>
          <Link
            to="/history"
            onClick={() => setMenuOpen(false)}
            className={navLinkClass('/history')}
          >
            <HistoryIcon size={16} />
            History
          </Link>

          <button
            onClick={() => {
              setMenuOpen(false);
              logout();
            }}
            className="w-full flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
