import { useState } from 'react';
import { ArrowRight, ShieldCheck, FileJson, Link, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button'; 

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
    // Base layout: Deep background, custom selection color
    <div className="min-h-screen bg-[#050506] text-[#EDEDEF] selection:bg-[#5E6AD2]/30 relative overflow-hidden font-sans">
      
      {/* --- AMBIENT BACKGROUND LAYERS --- */}
      <div className="absolute top-0 inset-x-0 h-screen bg-[radial-gradient(ellipse_at_top,#0a0a0f_0%,#050506_50%,#050506_100%)] pointer-events-none" />
      {/* Primary animated blob */}
      <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#5E6AD2]/15 blur-[120px] rounded-full pointer-events-none animate-pulse duration-[8000ms]" />
      {/* Subtle grid overlay (optional) */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCI+PHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTAgNjRMMjY0IDY0IiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wMikiIHN0cm9rZS13aWR0aD0iMSIvPjxwYXRoIGQ9Ik02NCAwTDY0IDI2NCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDIpIiBzdHJva2Utd2lkdGg9IjEiLz48L3N2Zz4=')] opacity-50 pointer-events-none" />

      {/* 1. Hero Section */}
      <header className="relative pt-24 pb-20 md:pt-32 md:pb-32 z-10">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Typography & CTAs */}
          <div className="space-y-8">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[#8A8F98] text-xs font-mono uppercase tracking-widest backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5E6AD2] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5E6AD2]"></span>
              </span>
              Polygon Amoy Testnet
            </div>
            
            {/* Cinematic Gradient Headline */}
            <h1 className="text-5xl md:text-7xl font-semibold leading-[1.05] tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white/90 to-white/60">
                Immutable Proof for
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6872D9] via-[#5E6AD2] to-indigo-400">
                Digital Credentials
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-[#8A8F98] max-w-lg leading-relaxed font-light">
              BhoomiNet prevents academic fraud through cryptographic verification. Issue, store, and verify certificates seamlessly on the blockchain.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button 
                size="lg"
                onClick={handleConnect}
                isLoading={isConnecting}
                rightIcon={<ArrowRight size={18} />}
                className="rounded-lg bg-[#5E6AD2] hover:bg-[#6872D9] text-white font-medium border-0 shadow-[0_0_0_1px_rgba(94,106,210,0.5),0_4px_12px_rgba(94,106,210,0.3),inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-all duration-300 hover:-translate-y-[1px]"
              >
                Issue Certificate
              </Button>
              
              <Button 
                size="lg" 
                onClick={() => navigate('/ledger')}
                className="rounded-lg bg-white/[0.03] hover:bg-white/[0.06] text-[#EDEDEF] border border-white/10 font-medium transition-all duration-300 hover:-translate-y-[1px]"
              >
                Verify Now
              </Button>
            </div>

            {/* Trust Markers */}
            <div className="flex items-center gap-6 pt-6 text-sm text-[#8A8F98] font-mono tracking-wide">
              <div className="flex items-center gap-2">
                <CheckCircle size={14} className="text-[#5E6AD2]" /> ERC-721 Standard
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={14} className="text-[#5E6AD2]" /> IPFS Backed
              </div>
            </div>
          </div>

          {/* Right: Glassmorphic Browser Mockup */}
          <div className="relative hidden lg:block">
            {/* Mockup Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#5E6AD2]/30 to-purple-500/30 rounded-2xl blur-2xl opacity-50"></div>
            
            {/* The Window */}
            <div className="relative bg-[#0a0a0c] border border-white/10 rounded-2xl shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_8px_40px_rgba(0,0,0,0.5),0_0_80px_rgba(94,106,210,0.1)] overflow-hidden backdrop-blur-xl">
              
              {/* Browser Header */}
              <div className="bg-white/[0.02] border-b border-white/10 p-4 flex items-center justify-between">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-white/10 border border-white/10"></div>
                  <div className="w-3 h-3 rounded-full bg-white/10 border border-white/10"></div>
                  <div className="w-3 h-3 rounded-full bg-[#5E6AD2]/50 border border-[#5E6AD2]"></div>
                </div>
                <div className="text-[10px] text-[#8A8F98] font-mono uppercase tracking-widest bg-white/[0.03] px-3 py-1 rounded-full border border-white/5">
                  Institution Portal
                </div>
              </div>
              
              {/* Browser Content */}
              <div className="p-8 space-y-6 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02)_0%,transparent_100%)]">
                <div className="h-4 w-1/3 bg-white/10 rounded border border-white/5"></div>
                
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className={`h-24 rounded-xl border flex items-center justify-center transition-colors duration-300 ${i === 3 ? 'bg-[#5E6AD2]/10 border-[#5E6AD2]/30 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]' : 'bg-white/[0.02] border-white/10'}`}>
                      <div className={`w-10 h-1.5 rounded-full ${i === 3 ? 'bg-[#5E6AD2]/80' : 'bg-white/10'}`}></div>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-3 pt-4">
                  <div className="h-12 bg-white/[0.02] rounded-lg border border-white/10 flex items-center px-4">
                    <div className="w-4 h-4 rounded-full bg-emerald-500/20 border border-emerald-500/50 mr-3"></div>
                    <div className="h-2 w-1/4 bg-white/20 rounded"></div>
                  </div>
                  <div className="h-12 bg-white/[0.02] rounded-lg border border-white/10 flex items-center px-4">
                     <div className="w-4 h-4 rounded-full bg-white/10 border border-white/20 mr-3"></div>
                     <div className="h-2 w-1/3 bg-white/10 rounded"></div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </header>

      {/* 2. The Protocol / How It Works */}
      <section className="py-24 md:py-32 relative z-10 border-t border-white/[0.04] bg-[#020203]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-[#5E6AD2] font-mono text-xs uppercase tracking-widest font-bold">The Protocol</h2>
            <h3 className="text-3xl md:text-4xl font-semibold text-[#EDEDEF] tracking-tight">
              From Physical Paper to Digital Truth.
            </h3>
            <p className="text-[#8A8F98] max-w-2xl mx-auto text-base leading-relaxed">
              BhoomiNet secures academic credentials through a precise, four-phase cryptographic lifecycle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                icon: <FileJson size={20} />,
                title: "Data Ingestion",
                desc: "University inputs student data. Metadata is encrypted and standardized.",
              },
              {
                step: "02",
                icon: <Link size={20} />,
                title: "IPFS Pinning",
                desc: "Data is pinned to decentralized storage, returning a unique CID hash.",
              },
              {
                step: "03",
                icon: <ShieldCheck size={20} />,
                title: "Blockchain Mint",
                desc: "A smart contract mints an immutable token linking the wallet to the CID.",
              },
              {
                step: "04",
                icon: <CheckCircle size={20} />,
                title: "Instant Verify",
                desc: "Employers query the contract via hash for instant, trustless verification.",
              }
            ].map((item, idx) => (
              <div key={idx} className="group relative flex flex-col p-6 rounded-2xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.08]">
                
                {/* Minimalist Icon / Step Indicator */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#EDEDEF] group-hover:text-[#5E6AD2] group-hover:border-[#5E6AD2]/30 transition-colors shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]">
                    {item.icon}
                  </div>
                  <span className="text-xs font-mono text-white/20 group-hover:text-[#5E6AD2]/50 transition-colors">{item.step}</span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-lg font-medium text-[#EDEDEF]">
                    {item.title}
                  </h4>
                  <p className="text-[#8A8F98] text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}