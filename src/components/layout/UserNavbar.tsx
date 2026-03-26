import { useLocation } from 'react-router-dom';
import { 
  Search, 
  Bell, 
  HelpCircle, 
  ChevronRight, 
  Settings,
  Command
} from 'lucide-react';

export default function UserNavbar() {
  const location = useLocation();
  
  // Logic to generate breadcrumbs based on the URL path
  const pathnames = location.pathname.split('/').filter((x) => x);
  
  return (
    <div className="flex flex-1 items-center justify-between px-4">
      
      {/* 1. Breadcrumbs / Context Title */}
      <nav className="hidden lg:flex items-center gap-2 text-sm font-medium">
        <span className="text-slate-400">Main Registry</span>
        {pathnames.map((name, index) => {
          const isLast = index === pathnames.length - 1;
          return (
            <div key={name} className="flex items-center gap-2">
              <ChevronRight size={14} className="text-slate-300" />
              <span className={`capitalize ${isLast ? 'text-blue-600 font-bold' : 'text-slate-500'}`}>
                {name.replace('-', ' ')}
              </span>
            </div>
          );
        })}
      </nav>

      {/* 2. Global Portal Search (Search by Property ID or Owner) */}
      <div className="flex-1 max-w-md px-8 hidden md:block">
        <div className="relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
            <Search size={18} />
          </div>
          <input 
            type="text" 
            placeholder="Search Ledger (Tx Hash, ID...)" 
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-10 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
          <div className="absolute inset-y-0 right-3 flex items-center">
            <kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 font-sans text-[10px] font-bold text-slate-400 bg-white border border-slate-200 rounded shadow-sm">
              <Command size={10} /> K
            </kbd>
          </div>
        </div>
      </div>

      {/* 3. Action Icons */}
      <div className="flex items-center gap-1 md:gap-3">
        {/* Help Icon */}
        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
          <HelpCircle size={20} />
        </button>

        {/* Notifications */}
        <div className="relative">
          <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <Bell size={20} />
          </button>
          {/* Notification Dot */}
          <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-rose-500 border-2 border-white" />
        </div>

        {/* Settings - Desktop Only */}
        <button className="hidden sm:flex p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
          <Settings size={20} />
        </button>
      </div>

    </div>
  );
}