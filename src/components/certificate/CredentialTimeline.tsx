import React from 'react';
import { 
  PlusCircle, 
  ShieldCheck, 
  Share2, 
  FileSearch, 
  CheckCircle2,
  Database
} from 'lucide-react';

const CredentialTimeline = () => {
  const steps = [
    {
      title: "Credential Generated",
      desc: "University initiated the digital degree for B.Tech Cyber Security.",
      date: "02 Apr 2026, 10:30 AM",
      icon: <PlusCircle className="w-5 h-5" />,
      status: "completed",
      hash: "0x742a...e7c"
    },
    {
      title: "IPFS Storage Locked",
      desc: "Document encrypted and stored on decentralized storage.",
      date: "02 Apr 2026, 10:32 AM",
      icon: <Database className="w-5 h-5" />,
      status: "completed",
      hash: "QmXoy...uco"
    },
    {
      title: "Blockchain Verification",
      desc: "Smart contract validated the institutional signature.",
      date: "02 Apr 2026, 11:05 AM",
      icon: <ShieldCheck className="w-5 h-5" />,
      status: "completed",
      hash: "0x891b...f2a"
    },
    {
      title: "Public Ledger Sync",
      desc: "Credential is now live and verifiable by third parties.",
      date: "02 Apr 2026, 11:10 AM",
      icon: <CheckCircle2 className="w-5 h-5" />,
      status: "current",
      hash: "Synced"
    }
  ];

  return (
    <div className="bg-slate-900/30 border border-slate-800/50 rounded-3xl p-8 backdrop-blur-sm">
      <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
        <FileSearch className="w-6 h-6 text-blue-500" />
        Verification Journey
      </h3>

      <div className="relative space-y-8">
        {/* The Vertical Line */}
        <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-500 via-blue-500/50 to-slate-800"></div>

        {steps.map((step, index) => (
          <div key={index} className="relative pl-12 group">
            {/* Timeline Dot/Icon */}
            <div className={`absolute left-0 p-2 rounded-full border-2 transition-all duration-300 ${
              step.status === 'completed' 
                ? 'bg-blue-600 border-blue-400 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]' 
                : 'bg-slate-900 border-slate-700 text-slate-500'
            }`}>
              {step.icon}
            </div>

            {/* Content Card */}
            <div className="bg-slate-950/50 border border-slate-800/50 p-5 rounded-2xl group-hover:border-blue-500/30 transition-all">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                <h4 className={`font-bold ${step.status === 'completed' ? 'text-blue-400' : 'text-slate-500'}`}>
                  {step.title}
                </h4>
                <span className="text-[10px] font-mono text-slate-600 bg-slate-900 px-2 py-1 rounded">
                  {step.date}
                </span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                {step.desc}
              </p>
              
              {step.hash && (
                <div className="mt-3 pt-3 border-t border-slate-800/50 flex items-center gap-2">
                  <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">Hash:</span>
                  <span className="text-[10px] font-mono text-blue-500/70 truncate">{step.hash}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CredentialTimeline;