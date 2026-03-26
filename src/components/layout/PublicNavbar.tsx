import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { 
  Shield, 
  Search, 
  Activity, 
  BarChart3, 
  Menu, 
  X, 
  ArrowRight 
} from 'lucide-react';

export default function PublicNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth(); // We check if they are already logged in

  const navLinks = [
    { name: 'Explorer', path: '/ledger', icon: Activity },
    { name: 'Verify', path: '/verify', icon: Search },
    { name: 'Statistics', path: '/stats', icon: BarChart3 },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* 1. Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="bg-blue-600 p-1.5 rounded-lg group-hover:bg-blue-700 transition-colors shadow-sm">
              <Shield className="text-white" size={22} />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              Geo<span className="text-blue-600">Ledger</span>
            </span>
          </Link>

          {/* 2. Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => `
                  flex items-center gap-2 text-sm font-semibold transition-colors
                  ${isActive ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'}
                `}
              >
                <link.icon size={16} />
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* 3. CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <Link 
                to="/dashboard" 
                className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-slate-800 transition-all shadow-md shadow-slate-200"
              >
                Go to Dashboard
                <ArrowRight size={16} />
              </Link>
            ) : (
              <Link 
                to="/auth/login" 
                className="bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-100"
              >
                Connect Wallet
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* 4. Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white p-4 space-y-2 shadow-xl">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3 text-base font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-all"
            >
              <link.icon size={20} />
              {link.name}
            </NavLink>
          ))}
          <div className="pt-4 border-t border-slate-100">
            <Link
              to={user ? "/dashboard" : "/auth/login"}
              onClick={() => setIsOpen(false)}
              className="flex w-full justify-center items-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-xl font-bold"
            >
              {user ? "Go to Dashboard" : "Connect Wallet"}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}