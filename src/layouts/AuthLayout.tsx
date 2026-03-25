import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { ShieldCheck, Lock, Globe, Shield } from 'lucide-react';

/**
 * AuthLayout: The specialized shell for Authentication & Verification.
 * -----------------------------------------------------------------
 * Provides a focused, high-security environment for the Login/Identity
 * challenge without the distraction of the full Dashboard sidebar.
 */
export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-blue-100 overflow-x-hidden">
      
      {/* 1. High-Security Branding Bar */}
      <header className="w-full p-6 flex justify-between items-center max-w-7xl mx-auto relative z-20">
        <Link to="/" className="flex items-center gap-2.5 group transition-transform active:scale-95">
          <div className="bg-slate-900 p-2 rounded-xl group-hover:bg-blue-600 shadow-lg shadow-slate-200 transition-all duration-300">
            <ShieldCheck className="text-white" size={24} />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-slate-900 tracking-tight leading-none">GeoLedger</span>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-0.5">Registry</span>
          </div>
        </Link>
        
        <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-white border border-slate-200 rounded-full shadow-sm animate-in fade-in slide-in-from-top-4">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <Lock size={12} className="text-slate-400" />
            Secure Gateway V3.0.4
          </div>
        </div>
      </header>

      {/* 2. Focused Auth Workspace */}
      <main className="flex-1 flex items-center justify-center p-6 relative">
        {/* Dynamic Background Elements (Blobs) */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-100/40 blur-[100px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-indigo-100/30 blur-[100px] rounded-full delay-700" />
        
        {/* Sub-page Render Point (Login.tsx) */}
        <div className="w-full max-w-md relative z-10">
          <Outlet />
        </div>
      </main>

      {/* 3. Global Compliance & Network Status Footer */}
      <footer className="w-full p-8 border-t border-slate-200 bg-white/80 backdrop-blur-md relative z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="flex flex-wrap justify-center items-center gap-6">
            <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <Globe size={14} className="text-blue-500" />
              <span>International Registry Standard</span>
            </div>
            
            <div className="hidden md:block h-4 w-px bg-slate-200" />
            
            <div className="flex items-center gap-2 text-[11px] font-mono">
              <span className="text-slate-400 uppercase font-bold tracking-tighter">Node:</span>
              <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 uppercase tracking-tighter">
                Mainnet-Secure
              </span>
            </div>
          </div>

          <nav className="flex items-center gap-8 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            <a href="#" className="hover:text-blue-600 hover:underline underline-offset-4 transition-all">Privacy</a>
            <a href="#" className="hover:text-blue-600 hover:underline underline-offset-4 transition-all">Audit</a>
            <a href="#" className="hover:text-blue-600 hover:underline underline-offset-4 transition-all">API</a>
            <div className="flex items-center gap-1.5 text-slate-300">
               <Shield size={12} />
               Support
            </div>
          </nav>
        </div>
      </footer>
    </div>
  );
}