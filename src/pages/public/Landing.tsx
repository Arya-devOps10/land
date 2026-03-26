import { useState } from 'react';
import { 
  ArrowRight, 
  CheckCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button'; // Use your new UI components!

// --- Local Sub-Component ---
// ...existing code...

export default function Landing() {
  const [isConnecting, setIsConnecting] = useState(false);
  const navigate = useNavigate();

  const handleConnect = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      navigate('/auth/login');
    }, 1200);
  };

  return (
    <div className="selection:bg-blue-100">
      {/* 1. Hero Section */}
      <header className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-8 relative z-10">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              Mainnet Live
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.05] tracking-tight">
              The Sovereign <br />
              <span className="text-blue-600">Land Registry</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 max-w-lg leading-relaxed">
              A decentralized, immutable record for property ownership. 
              Eliminate fraud through cryptographic verification.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                onClick={handleConnect}
                isLoading={isConnecting}
                rightIcon={<ArrowRight size={20} />}
                className="rounded-2xl px-10"
              >
                Enter Secure Portal
              </Button>
              
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => navigate('/ledger')}
                className="rounded-2xl bg-white"
              >
                Public Ledger
              </Button>
            </div>

            {/* Trust Markers */}
            <div className="flex items-center gap-6 pt-4 text-sm text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-emerald-500" /> Government Grade
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-emerald-500" /> ERC-721 Secured
              </div>
            </div>
          </div>

          {/* 2. Visual Browser Mockup */}
          <div className="relative lg:block">
            <div className="absolute -inset-10 bg-blue-500/10 rounded-full blur-[100px] animate-pulse"></div>
            <div className="relative bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden shadow-blue-900/10">
              <div className="bg-slate-900 p-4 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                </div>
                <div className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-widest">Authorized Node Access</div>
              </div>
              <div className="p-8 space-y-6">
                <div className="h-4 w-1/3 bg-slate-100 rounded-full"></div>
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className={`h-20 rounded-2xl border flex items-center justify-center ${i === 3 ? 'bg-blue-50 border-blue-100' : 'bg-slate-50 border-slate-100'}`}>
                      <div className={`w-10 h-2 rounded-full ${i === 3 ? 'bg-blue-200' : 'bg-slate-200'}`}></div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3 pt-2">
                  <div className="h-10 bg-blue-600/5 rounded-xl border border-blue-600/10"></div>
                  <div className="h-10 bg-slate-50 rounded-xl border border-slate-100"></div>
                  <div className="h-10 bg-slate-50 rounded-xl border border-slate-100"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
{/* 4. How It Works Section */}
      <section id="how-it-works" className="py-24 md:py-32 bg-white relative">
        {/* Subtle Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-slate-200 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-blue-600 font-bold text-sm uppercase tracking-widest">The Protocol</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              From Physical Deed to Digital Truth.
            </h3>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
              GeoLedger bridges the gap between physical land and cryptographic proof through our proprietary four-phase verification cycle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Animated Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-18 left-[10%] right-[10%] h-0.5 bg-slate-100">
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-blue-400 to-transparent w-1/3 animate-[flow_3s_linear_infinite]" />
            </div>

            {[
              {
                step: "01",
                title: "Digital Capture",
                desc: "Survey data and legal deeds are encrypted and hashed using SHA-256.",
                color: "bg-blue-600"
              },
              {
                step: "02",
                title: "Node Validation",
                desc: "Authorized government nodes verify the entry against existing GIS records.",
                color: "bg-indigo-600"
              },
              {
                step: "03",
                title: "On-Chain Mint",
                desc: "The property is minted as a unique ERC-721 token on the GeoLedger subnet.",
                color: "bg-purple-600"
              },
              {
                step: "04",
                title: "Immutable Custody",
                desc: "Ownership is now verifiable globally, settlement occurs in a single block.",
                color: "bg-emerald-600"
              }
            ].map((item, idx) => (
              <div key={idx} className="group relative flex flex-col items-center text-center">
                {/* Step Circle */}
                <div className={`
                  w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg mb-8
                  transition-all duration-500 relative z-10 shadow-xl shadow-slate-200
                  ${item.color} group-hover:scale-110 group-hover:rotate-6
                `}>
                  {item.step}
                </div>

                <div className="space-y-3">
                  <h4 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed px-2">
                    {item.desc}
                  </p>
                </div>

                {/* Hover Visual Effect (Card) */}
                <div className="absolute -inset-4 bg-slate-50/50 rounded-3xl z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes flow {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(300%); }
          }
        `}</style>
      </section>
    </div>
  );
}