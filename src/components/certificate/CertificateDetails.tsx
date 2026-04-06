import React from 'react';
import { 
  ArrowLeft, 
  ShieldCheck, 
  ExternalLink, 
  Copy, 
  Clock, 
  Building2, 
  UserCircle2,
  FileBadge2,
  Hash
} from 'lucide-react';

const CredentialDetails = () => {
  // Demo Data - Baad mein ye API/Contract se aayega
  const data = {
    id: "BC-99283-X2026",
    studentName: "Aditya Kumar",
    institution: "Gautam Buddha University",
    degree: "B.Tech in Cyber Security",
    issuedOn: "April 05, 2026",
    txnHash: "0x742d86430d3a525a7c67221f9d44e69d72929e7c",
    status: "Verified",
    ipfsCid: "QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco"
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-slate-200">
      {/* Back Button */}
      <button className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </button>

      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Certificate Identity */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 backdrop-blur-sm">
            <div className="flex justify-between items-start mb-8">
              <div>
                <span className="text-blue-500 font-bold tracking-widest text-xs uppercase">Official Credential</span>
                <h1 className="text-3xl font-extrabold text-white mt-2">{data.degree}</h1>
              </div>
              <div className="bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-full border border-emerald-500/20 flex items-center gap-2 font-bold text-xs">
                <ShieldCheck className="w-4 h-4" />
                SECURED BY BLOCKCHAIN
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-1">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                  <UserCircle2 className="w-3 h-3" /> Student Name
                </p>
                <p className="text-lg font-semibold text-slate-100">{data.studentName}</p>
              </div>
              <div className="space-y-1">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                  <Building2 className="w-3 h-3" /> Issuing Institution
                </p>
                <p className="text-lg font-semibold text-slate-100">{data.institution}</p>
              </div>
              <div className="space-y-1">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                  <Clock className="w-3 h-3" /> Issuance Date
                </p>
                <p className="text-lg font-semibold text-slate-100">{data.issuedOn}</p>
              </div>
              <div className="space-y-1">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                  <FileBadge2 className="w-3 h-3" /> Credential ID
                </p>
                <p className="text-lg font-mono font-semibold text-blue-400">{data.id}</p>
              </div>
            </div>
          </div>

          {/* Blockchain Audit Trail */}
          <div className="bg-slate-900/30 border border-slate-800/50 rounded-3xl p-8">
            <h3 className="text-white font-bold mb-6 flex items-center gap-2">
              <Hash className="w-5 h-5 text-blue-500" /> Blockchain Audit Trail
            </h3>
            
            <div className="space-y-4">
              <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800 flex justify-between items-center">
                <div>
                  <p className="text-slate-500 text-[10px] font-bold uppercase">Transaction Hash</p>
                  <p className="text-xs font-mono text-slate-300 break-all">{data.txnHash}</p>
                </div>
                <button onClick={() => copyToClipboard(data.txnHash)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-white transition-all">
                  <Copy className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800 flex justify-between items-center">
                <div>
                  <p className="text-slate-500 text-[10px] font-bold uppercase">IPFS Storage CID</p>
                  <p className="text-xs font-mono text-slate-300 break-all">{data.ipfsCid}</p>
                </div>
                <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-white transition-all">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Status & Verification QR */}
        <div className="space-y-6">
          <div className="bg-blue-600 rounded-3xl p-8 text-white shadow-lg shadow-blue-900/20">
            <h4 className="font-bold text-xl mb-2 text-center">Verified Status</h4>
            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center">
              <div className="w-32 h-32 bg-white rounded-xl p-2 mb-4">
                {/* QR Placeholder */}
                <div className="w-full h-full bg-slate-100 border-2 border-dashed border-slate-300 rounded flex items-center justify-center text-slate-400 text-[10px] text-center px-2 font-bold uppercase">
                  Verify QR Code
                </div>
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-80 mb-4 text-center">
                Scan to verify on public ledger
              </p>
              <button className="w-full py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
                Download PDF <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CredentialDetails;