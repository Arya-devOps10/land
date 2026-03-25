import { useLocation } from 'react-router-dom';
import { Search, Bell, HelpCircle } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  // Map route paths to readable titles for the breadcrumb
  const getPageTitle = (path: string) => {
    const routeMap: { [key: string]: string } = {
      '/dashboard': 'System Overview',
      '/register': 'Property Registration',
      '/transfer': 'Transfer Asset',
      '/verify': 'Public Verification',
      '/history': 'Audit Ledger',
    };
    
    // Handle dynamic routes like /property/PROP-123
    if (path.startsWith('/property/')) return 'Property Specification';
    
    return routeMap[path] || 'GeoLedger Portal';
  };

  return (
    <div className="flex-1 flex items-center justify-between">
      
      {/* Breadcrumb / Page Title */}
      <div className="hidden md:block">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <span>Main Registry</span>
          <span className="text-slate-200">/</span>
          <span className="text-blue-600">{getPageTitle(location.pathname)}</span>
        </div>
      </div>

      {/* Center Search Bar */}
      <div className="flex-1 max-w-md mx-8 hidden lg:block">
        <div className="relative group">
          <Search 
            size={18} 
            className="absolute left-3 top-2.5 text-slate-400 group-focus-within:text-blue-600 transition-colors" 
          />
          <input 
            type="text" 
            placeholder="Search Ledger (Tx Hash, Plot ID...)" 
            className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2 pl-10 pr-4 text-sm focus:bg-white focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400"
          />
          <div className="absolute right-3 top-2 px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[10px] font-bold text-slate-400 shadow-sm">
            ⌘ K
          </div>
        </div>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-2 md:gap-4 ml-auto">
        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all relative">
          <Bell size={20} />
          {/* Notification Dot */}
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 border-2 border-white rounded-full"></span>
        </button>
        
        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all">
          <HelpCircle size={20} />
        </button>

        {/* Vertical Divider */}
        <div className="h-6 w-px bg-slate-200 mx-2 hidden sm:block"></div>
      </div>
    </div>
  );
}