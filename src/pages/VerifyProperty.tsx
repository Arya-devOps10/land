import React, { useState } from 'react';
import { 
  Search, 
  QrCode, 
  ShieldCheck, 
  ShieldAlert, 
  History, 
  FileText, 
  ExternalLink,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Loader2
} from 'lucide-react';

// --- Types ---
interface VerificationResult {
  id: string;
  status: 'Verified' | 'Flagged' | 'Not Found';
  owner: string;
  ownerWallet: string;
  lastTransfer: string;
  ipfsHash: string;
  coordinates: string;
  history: { date: string; event: string; txHash: string }[];
}

// --- Mock Result ---
const MOCK_RESULT: VerificationResult = {
  id: 'PROP-8472',
  status: 'Verified',
  owner: 'Alexander Wright',
  ownerWallet: '0x71C2...976F',
  lastTransfer: 'March 12, 2026',
  ipfsHash: 'QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco',
  coordinates: '28.6139° N, 77.2090° E',
  history: [
    { date: '2026-03-12', event: 'Ownership Transferred to Alexander Wright', txHash: '0x8f2a...3b9e' },
    { date: '2025-11-05', event: 'Property Registered by Land Dept', txHash: '0x4c1d...77a2' },
  ]
};

export default function VerifyProperty() {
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
    <div className="p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <div className="text-center space-y-3">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Public Verification Portal</h1>
        <p className="text-slate-500 max-w-xl mx-auto">
          Instantly verify property authenticity and ownership history using the 
          decentralized registry ledger.
        </p>
      </div>

      {/* Search & QR Scanner Toggle */}
      <div className="max-w-2xl mx-auto bg-white p-2 rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col md:flex-row gap-2">
        <form onSubmit={handleVerify} className="flex-1 relative">
          <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
          <input 
            type="text"
            placeholder="Enter Property ID or Wallet Address..."
            className="w-full pl-12 pr-4 py-3.5 bg-transparent outline-none text-sm font-medium"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>
        <div className="flex gap-2 p-1 md:p-0">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-bold transition-all">
            <QrCode size={18} />
            Scan QR
          </button>
          <button 
            onClick={handleVerify}
            disabled={isVerifying}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-200 transition-all disabled:opacity-70"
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
            <div className={`p-8 rounded-2xl border-2 flex flex-col md:flex-row items-center gap-6 ${
              result.status === 'Verified' 
                ? 'bg-emerald-50 border-emerald-100 text-emerald-900' 
                : 'bg-rose-50 border-rose-100 text-rose-900'
            }`}>
              <div className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 ${
                result.status === 'Verified' ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
              }`}>
                {result.status === 'Verified' ? <ShieldCheck size={32} /> : <ShieldAlert size={32} />}
              </div>
              <div className="text-center md:text-left space-y-1">
                <h2 className="text-2xl font-bold">Registry Authenticated</h2>
                <p className="text-sm opacity-80 font-medium">
                  This property is a legitimate digital asset anchored to the GeoLedger Mainnet.
                </p>
              </div>
            </div>

            {/* Information Grid */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                <h3 className="text-sm font-bold text-slate-900">Official Asset Data</h3>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Current Legal Owner</p>
                  <p className="font-bold text-slate-900">{result.owner}</p>
                  <code className="text-[11px] text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded font-mono">
                    {result.ownerWallet}
                  </code>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">GPS Location</p>
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <MapPin size={14} className="text-slate-400" />
                    {result.coordinates}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">On-Chain Asset ID</p>
                  <p className="font-mono text-xs font-bold text-slate-700">{result.id}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Last Registry Event</p>
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <Clock size={14} className="text-slate-400" />
                    {result.lastTransfer}
                  </div>
                </div>
              </div>
            </div>

            {/* Document Preview Placeholder */}
            <div className="bg-slate-900 rounded-2xl p-6 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-slate-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-blue-400">
                  <FileText size={24} />
                </div>
                <div>
                  <h4 className="font-bold">Encrypted Deed Preview</h4>
                  <p className="text-xs text-slate-400 font-mono mt-1">{result.ipfsHash.slice(0, 20)}...</p>
                </div>
              </div>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-bold transition-all shrink-0">
                View on IPFS <ExternalLink size={14} />
              </button>
            </div>
          </div>

          {/* Verification Timeline */}
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-8">
                <History size={18} className="text-slate-400" />
                <h3 className="text-sm font-bold text-slate-900">Audit Trail</h3>
              </div>
              
              <div className="space-y-10 relative before:absolute before:inset-0 before:left-[11px] before:w-0.5 before:bg-slate-100">
                {result.history.map((item, idx) => (
                  <div key={idx} className="relative pl-8">
                    <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center z-10 bg-emerald-500">
                      <CheckCircle2 size={12} className="text-white" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{item.date}</p>
                      <p className="text-sm font-bold text-slate-900 leading-tight">{item.event}</p>
                      <div className="flex items-center gap-1 text-[10px] text-blue-600 font-mono hover:underline cursor-pointer">
                        {item.txHash}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-start gap-3">
                <AlertTriangle size={16} className="text-amber-500 shrink-0" />
                <p className="text-[10px] text-slate-500 leading-relaxed italic">
                  This timeline is fetched directly from the blockchain state. Any discrepancies should be reported to the local land authority.
                </p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Empty State */}
      {!result && !isVerifying && (
        <div className="py-20 text-center space-y-4">
          <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center mx-auto text-slate-300">
            <ShieldCheck size={32} />
          </div>
          <p className="text-slate-400 text-sm font-medium">Ready to verify property credentials.</p>
        </div>
      )}

    </div>
  );
}