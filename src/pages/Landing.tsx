import { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Globe, 
  Zap, 
  ArrowRight, 
  CheckCircle,
  Loader2 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// --- Components ---

const Navbar = ({ onConnect, isConnecting }: { onConnect: () => void, isConnecting: boolean }) => (
  <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
    <div className="flex items-center gap-2">
      <div className="bg-blue-600 p-1.5 rounded-lg">
        <ShieldCheck className="text-white" size={24} />
      </div>
      <span className="text-xl font-bold text-slate-900 tracking-tight">GeoLedger</span>
    </div>
    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
      <a href="#features" className="hover:text-blue-600 transition-colors">Technology</a>
      <a href="/verify" className="hover:text-blue-600 transition-colors">Public Ledger</a>
    </div>
    <button 
      onClick={onConnect}
      disabled={isConnecting}
      className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all shadow-md active:scale-95 disabled:opacity-70 flex items-center gap-2"
    >
      {isConnecting && <Loader2 size={16} className="animate-spin" />}
      {isConnecting ? "Connecting..." : "Connect Wallet"}
    </button>
  </nav>
);

const FeatureCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="p-8 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
      <Icon size={24} />
    </div>
    <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

// --- Main Page ---

export default function Landing() {
  const [isConnecting, setIsConnecting] = useState(false);
  const navigate = useNavigate();

  const handleConnect = () => {
    setIsConnecting(true);
    
    // Simulate Blockchain Handshake
    setTimeout(() => {
      setIsConnecting(false);
      // TARGET: Move to the new Auth/Login route we just created
      navigate('/auth/login');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100">
      <Navbar onConnect={handleConnect} isConnecting={isConnecting} />

      {/* Hero Section */}
      <header className="relative pt-16 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              Mainnet Live
            </div>
            
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-[1.1]">
              The Sovereign <br />
              <span className="text-blue-600">Land Registry</span>
            </h1>
            
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              A decentralized, immutable record for property ownership. 
              Eliminate fraud through cryptographic verification and transparent chain-of-custody.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleConnect}
                disabled={isConnecting}
                className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-80"
              >
                {isConnecting ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    Enter Secure Portal
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
              <button 
                onClick={() => navigate('/verify')}
                className="flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all"
              >
                Public Ledger
              </button>
            </div>

            <div className="flex items-center gap-6 pt-4 text-sm text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-emerald-500" /> Government Grade
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-emerald-500" /> ERC-721 Secured
              </div>
            </div>
          </div>

          {/* Visual Element / Mockup */}
          <div className="relative">
            <div className="absolute -inset-4 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div className="relative bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden animate-in slide-in-from-right duration-700">
              <div className="bg-slate-900 p-4 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                  <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                </div>
                <div className="text-[10px] text-slate-500 font-mono italic tracking-tighter uppercase">Authorized Node Access</div>
              </div>
              <div className="p-6 space-y-4">
                <div className="h-4 w-1/2 bg-slate-100 rounded animate-pulse"></div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-16 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center">
                    <div className="w-8 h-2 bg-slate-200 rounded"></div>
                  </div>
                  <div className="h-16 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center">
                     <div className="w-8 h-2 bg-slate-200 rounded"></div>
                  </div>
                  <div className="h-16 bg-blue-50/50 rounded-xl border border-blue-100 flex items-center justify-center">
                     <div className="w-8 h-2 bg-blue-200 rounded"></div>
                  </div>
                </div>
                <div className="space-y-2 pt-2">
                  <div className="h-8 bg-blue-600/5 rounded-lg border border-blue-600/10"></div>
                  <div className="h-8 bg-slate-50 rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Grid */}
      <section id="features" className="max-w-7xl mx-auto px-8 py-24 border-t border-slate-100">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Enterprise Infrastructure</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            A specialized blockchain architecture designed for national property registries.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Lock} 
            title="Immutable Records" 
            desc="Property data is anchored to the ledger, making it mathematically impossible to alter ownership history." 
          />
          <FeatureCard 
            icon={Globe} 
            title="Sovereign Control" 
            desc="Maintain national jurisdiction over data while leveraging the transparency of decentralized protocols." 
          />
          <FeatureCard 
            icon={Zap} 
            title="Instant Settlement" 
            desc="Reduce transfer times from months to seconds with automated smart contract compliance." 
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12 bg-white/50">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-400 text-sm font-medium">
            © 2026 GeoLedger Protocol. Official Registry Interface.
          </div>
          <div className="flex gap-8 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            <a href="#" className="hover:text-blue-600 transition-colors">Documentation</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Governance</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Explorer</a>
          </div>
        </div>
      </footer>
    </div>
  );
}