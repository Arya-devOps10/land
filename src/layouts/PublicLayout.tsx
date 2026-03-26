import { Outlet } from 'react-router-dom';
import PublicNavbar from '../components/layout/PublicNavbar';
import { Shield, Mail } from 'lucide-react';

export default function PublicLayout() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="relative flex min-h-screen flex-col bg-white">
      {/* 1. Subtle Background Decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-blue-50/50 blur-[120px]" />
        <div className="absolute top-[20%] -left-[5%] w-[30%] h-[30%] rounded-full bg-indigo-50/40 blur-[100px]" />
      </div>

      {/* 2. Public Navigation */}
      <PublicNavbar />

      {/* 3. Main Content Area */}
      {/* flex-1 ensures the footer is pushed to the bottom on short pages */}
      <main className="relative z-10 flex-1">
        <Outlet />
      </main>

      {/* 4. Public Footer */}
      <footer className="relative z-10 border-t border-slate-100 bg-slate-50/50 pt-16 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            
            {/* Brand Section */}
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-blue-600 p-1 rounded-lg">
                  <Shield className="text-white" size={18} />
                </div>
                <span className="text-lg font-bold text-slate-900 tracking-tight">GeoLedger</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                The next-generation decentralized land registry. Secure, transparent, and immutable property management for everyone.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Registry</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="/ledger" className="hover:text-blue-600 transition-colors">Public Ledger</a></li>
                <li><a href="/verify" className="hover:text-blue-600 transition-colors">Verify Property</a></li>
                <li><a href="/stats" className="hover:text-blue-600 transition-colors">System Statistics</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            {/* Social / Contact */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-blue-600 hover:border-blue-200 transition-all">
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-400 font-medium">
              © {currentYear} GeoLedger Registry System. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nodes Operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}