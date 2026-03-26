import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import UserNavbar from '../components/layout/UserNavbar'; // Updated import
import { useAuth } from '../hooks/useAuth';
import { Menu, X } from 'lucide-react';

export default function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user } = useAuth();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const formatAddress = (addr: string) =>
    addr ? `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}` : "Not Connected";

  return (
    /**
     * SCREEN LOCK: h-screen + overflow-hidden prevents the entire browser from scrolling.
     * This keeps the Sidebar and Header pinned.
     */
    <div className="flex h-screen w-full bg-slate-50 text-slate-900 font-sans overflow-hidden">
      
      {/* 1. Sidebar - Fixed height 100vh */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:inset-0 h-screen shrink-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <Sidebar closeSidebar={() => setIsSidebarOpen(false)} />
      </aside>

      {/* 2. Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* 3. Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        {/* Header / Top Bar */}
        <header className="flex h-16 w-full shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-6 shadow-sm z-30">
          <div className="flex items-center gap-2 flex-1">
            {/* Mobile Toggle */}
            <button 
              onClick={toggleSidebar}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg lg:hidden transition-colors"
            >
              {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            
            {/* NEW: Specialized User Navbar (Breadcrumbs & Search) */}
            <UserNavbar />
          </div>

          {/* User Profile Section */}
          <div className="flex items-center gap-4 border-l border-slate-100 ml-4 pl-4">
            <div className="hidden sm:flex flex-col items-end">
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Live Session</span>
              </div>
              <span className="text-xs font-mono font-bold text-slate-600">
                {formatAddress(user?.address || "")}
              </span>
            </div>

            {/* Avatar */}
            <div className="relative group cursor-pointer">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-slate-800 to-slate-950 flex items-center justify-center text-white border-2 border-white shadow-md group-hover:shadow-blue-200 transition-all">
                <span className="text-[10px] font-bold">GL</span>
              </div>
              <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-blue-600 border-2 border-white rounded-full" />
            </div>
          </div>
        </header>

        {/** * 4. SCROLLABLE MAIN CONTENT
         * flex-1 takes up all remaining space. overflow-y-auto makes only THIS scroll.
         */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden bg-[#F8FAFC] custom-scrollbar">
          {/* Inner container for padding and max-width */}
          <div className="p-4 md:p-8 max-w-7xl mx-auto min-h-full">
            <Outlet />
          </div>
        </main>

      </div>
    </div>
  );
}