import React, { useState } from 'react';
import { 
  Search, 
  QrCode, 
  ShieldCheck, 
  ShieldAlert, 
  History, 
  FileText, 
  ExternalLink,
  GraduationCap,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Award
} from 'lucide-react';

// --- Types ---
interface VerificationResult {
  id: string;
  status: 'Verified' | 'Flagged' | 'Not Found';
  studentName: string;
  studentWallet: string;
  issueDate: string;
  ipfsHash: string;
  degree: string;
  issuer: string;
  history: { date: string; event: string; txHash: string }[];
}

// --- Mock Result (Updated for Academic Context) ---
const MOCK_RESULT: VerificationResult = {
  id: 'CERT-2026-CS-8472',
  status: 'Verified',
  studentName: 'Tanishk Kaushik',
  studentWallet: '0x71C2...976F',
  issueDate: 'April 05, 2026',
  ipfsHash: 'QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco',
  degree: 'B.Tech in Cyber Security',
  issuer: 'Gautam Buddha University',
  history: [
    { date: '2026-04-05', event: 'Certificate Claimed by Student', txHash: '0x8f2a...3b9e' },
    { date: '2026-04-05', event: 'Credential Minted on Polygon Amoy', txHash: '0x4c1d...77a2' },
    { date: '2026-04-04', event: 'Data Pinned to IPFS (Pinata)', txHash: 'System Action' },
  ]
};

export default function GlobalVerify() {
  const [query, setQuery] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    
    setIsVerifying(true);
    setResult(null);

    // Simulate On-Chain Lookup
    setTimeout(() => {
      setResult(MOCK_RESULT);
      setIsVerifying(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-[#EDEDEF] py-12 px-6 font-sans selection:bg-[#5E6AD2]/30 relative">
      
      {/* Background Glow Elements */}
      <div className="fixed top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#5E6AD2]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-[#5E6AD2]/5 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-500 relative z-10">
        
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] mb-2">
            <ShieldCheck className="text-[#5E6AD2]" size={24} />
          </div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70">
            Public Verification Portal
          </h1>
          <p className="text-[#8A8F98] max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Instantly verify the authenticity of academic credentials and track their immutable issuance history on the blockchain.
          </p>
        </div>

        {/* Search & QR Scanner Toggle */}
        <div className="max-w-2xl mx-auto bg-white/[0.02] p-2 rounded-2xl border border-white/10 shadow-[0_8px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl flex flex-col md:flex-row gap-2 transition-all duration-300 hover:border-white/[0.15]">
          <form onSubmit={handleVerify} className="flex-1 relative">
            <Search className="absolute left-4 top-3.5 text-white/30" size={20} />
            <input 
              type="text"
              placeholder="Enter Certificate CID or Wallet Address..."
              className="w-full pl-12 pr-4 py-3.5 bg-transparent outline-none text-sm font-medium text-[#EDEDEF] placeholder:text-white/30 transition-all focus:bg-white/[0.02] rounded-xl"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
          <div className="flex gap-2 p-1 md:p-0">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white/[0.05] hover:bg-white/[0.08] text-[#EDEDEF] rounded-xl text-sm font-medium border border-white/5 transition-all">
              <QrCode size={18} className="text-[#8A8F98]" />
              Scan QR
            </button>
            <button 
              onClick={handleVerify}
              disabled={isVerifying}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-3 bg-[#5E6AD2] hover:bg-[#6872D9] text-white rounded-xl text-sm font-medium shadow-[0_0_0_1px_rgba(94,106,210,0.5),0_4px_12px_rgba(94,106,210,0.3),inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-all disabled:opacity-70 disabled:hover:translate-y-0 hover:-translate-y-[1px]"
            >
              {isVerifying ? <Loader2 size={18} className="animate-spin" /> : "Verify Asset"}
            </button>
          </div>
        </div>

        {/* Results Panel */}
        {result && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in slide-in-from-bottom-6 duration-700">
            
            {/* Status and Primary Details */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Status Banner */}
              <div className={`p-8 rounded-2xl border flex flex-col md:flex-row items-center gap-6 backdrop-blur-md ${
                result.status === 'Verified' 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
              }`}>
                <div className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 border shadow-lg ${
                  result.status === 'Verified' ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' : 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                }`}>
                  {result.status === 'Verified' ? <ShieldCheck size={32} /> : <ShieldAlert size={32} />}
                </div>
                <div className="text-center md:text-left space-y-1.5">
                  <h2 className="text-2xl font-semibold tracking-tight text-[#EDEDEF]">Credential Authenticated</h2>
                  <p className="text-sm opacity-90 font-light text-[#8A8F98]">
                    This certificate is a legitimate digital credential anchored to the Polygon Amoy blockchain.
                  </p>
                </div>
              </div>

              {/* Information Grid */}
              <div className="bg-[#0a0a0c] border border-white/10 rounded-2xl overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.3)]">
                <div className="px-6 py-4 border-b border-white/[0.06] bg-white/[0.02]">
                  <h3 className="text-sm font-medium text-[#EDEDEF] flex items-center gap-2">
                    <Award size={16} className="text-[#5E6AD2]" />
                    Official Asset Data
                  </h3>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-mono text-[#8A8F98] uppercase tracking-widest">Student Name</p>
                    <p className="font-medium text-[#EDEDEF] text-lg">{result.studentName}</p>
                    <code className="text-[11px] text-[#5E6AD2] bg-[#5E6AD2]/10 border border-[#5E6AD2]/20 px-2 py-0.5 rounded inline-block font-mono mt-1">
                      {result.studentWallet}
                    </code>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-mono text-[#8A8F98] uppercase tracking-widest">Program / Degree</p>
                    <div className="flex items-center gap-2 font-medium text-[#EDEDEF]">
                      <GraduationCap size={16} className="text-[#5E6AD2]" />
                      {result.degree}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-mono text-[#8A8F98] uppercase tracking-widest">On-Chain Identifier</p>
                    <p className="font-mono text-sm text-[#EDEDEF] bg-white/[0.03] px-2 py-1 rounded inline-block border border-white/5">{result.id}</p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-mono text-[#8A8F98] uppercase tracking-widest">Issue Date</p>
                    <div className="flex items-center gap-2 font-medium text-[#EDEDEF]">
                      <Clock size={16} className="text-[#5E6AD2]" />
                      {result.issueDate}
                    </div>
                  </div>
                </div>
              </div>

              {/* Document Preview */}
              <div className="bg-[radial-gradient(ellipse_at_top,rgba(94,106,210,0.1)_0%,transparent_100%)] bg-[#050506] border border-white/10 rounded-2xl p-6 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_8px_40px_rgba(0,0,0,0.4)]">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/[0.05] border border-white/10 rounded-xl flex items-center justify-center text-[#5E6AD2] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#EDEDEF]">Encrypted Certificate JSON</h4>
                    <p className="text-xs text-[#8A8F98] font-mono mt-1 flex items-center gap-1">
                      CID: {result.ipfsHash.slice(0, 16)}...{result.ipfsHash.slice(-8)}
                    </p>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 rounded-lg text-sm font-medium transition-all shrink-0 text-[#EDEDEF]">
                  View on IPFS <ExternalLink size={14} className="text-[#8A8F98]" />
                </button>
              </div>
            </div>

            {/* Verification Timeline */}
            <div className="space-y-6">
              <div className="bg-[#0a0a0c] border border-white/10 rounded-2xl p-6 shadow-[0_8px_40px_rgba(0,0,0,0.3)]">
                <div className="flex items-center gap-2 mb-8 border-b border-white/[0.06] pb-4">
                  <History size={18} className="text-[#5E6AD2]" />
                  <h3 className="text-sm font-medium text-[#EDEDEF]">Blockchain Audit Trail</h3>
                </div>
                
                <div className="space-y-8 relative before:absolute before:inset-0 before:left-[11px] before:w-[1px] before:bg-white/10">
                  {result.history.map((item, idx) => (
                    <div key={idx} className="relative pl-8 group">
                      <div className="absolute left-0 top-1 w-6 h-6 rounded-full border-[3px] border-[#0a0a0c] shadow-sm flex items-center justify-center z-10 bg-[#5E6AD2] transition-transform group-hover:scale-110">
                        <CheckCircle2 size={12} className="text-white" />
                      </div>
                      <div className="space-y-1.5 pt-0.5">
                        <p className="text-[10px] font-mono text-[#8A8F98] uppercase tracking-widest">{item.date}</p>
                        <p className="text-sm font-medium text-[#EDEDEF] leading-tight">{item.event}</p>
                        <div className="flex items-center gap-1 text-[11px] text-[#5E6AD2] font-mono hover:text-[#6872D9] cursor-pointer transition-colors bg-[#5E6AD2]/10 w-fit px-2 py-0.5 rounded border border-[#5E6AD2]/20">
                          Tx: {item.txHash}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/[0.06] flex items-start gap-3 bg-[#5E6AD2]/5 p-4 rounded-xl">
                  <AlertTriangle size={16} className="text-[#5E6AD2] shrink-0 mt-0.5" />
                  <p className="text-[11px] text-[#8A8F98] leading-relaxed">
                    This timeline is fetched directly from the immutable ledger. For discrepancies, please contact <span className="text-[#EDEDEF]">{result.issuer}</span> administration.
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Empty State */}
        {!result && !isVerifying && (
          <div className="py-24 text-center space-y-5">
            <div className="w-16 h-16 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center justify-center mx-auto text-white/20 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
              <ShieldCheck size={32} />
            </div>
            <p className="text-[#8A8F98] text-sm font-medium">System ready. Enter credentials to verify integrity.</p>
          </div>
        )}

      </div>
    </div>
  );
}