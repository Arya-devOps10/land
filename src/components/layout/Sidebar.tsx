import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusCircle, 
  ArrowRightLeft, 
  ShieldCheck, 
  History, 
  LogOut,
  ChevronRight,
  Shield
} from 'lucide-react';

interface SidebarProps {
  closeSidebar?: () => void;
}

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Register Property', path: '/register', icon: PlusCircle },
  { name: 'Transfer Ownership', path: '/transfer', icon: ArrowRightLeft },
  { name: 'Verify Property', path: '/verify', icon: ShieldCheck },
  { name: 'History', path: '/history', icon: History },
];

export default function Sidebar({ closeSidebar }: SidebarProps) {
  return (
    <div className="flex flex-col h-full text-slate-300">
      
      {/* Brand Logo Area */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="bg-blue-600 p-1.5 rounded-lg group-hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20">
            <Shield className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">GeoLedger</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <p className="px-2 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">
          Main Menu
        </p>
        
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={closeSidebar}
            className={({ isActive }) => `
              flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 group
              ${isActive 
                ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20' 
                : 'hover:bg-slate-800 hover:text-white border border-transparent'}
            `}
          >
            <div className="flex items-center gap-3">
              <item.icon size={20} className="shrink-0" />
              <span className="text-sm font-semibold">{item.name}</span>
            </div>
            <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </NavLink>
        ))}
      </nav>

      {/* Footer Section: Network Status & Logout */}
      <div className="p-4 border-t border-slate-800 space-y-4">
        {/* Network Status Pill */}
        <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mainnet Connected</span>
          </div>
          <p className="text-[10px] font-mono text-slate-500 truncate">
            0x71C2...976F
          </p>
        </div>

        <button 
          className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-semibold text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
          onClick={() => console.log('Disconnecting...')}
        >
          <LogOut size={20} />
          Disconnect Wallet
        </button>
      </div>
    </div>
  );
}