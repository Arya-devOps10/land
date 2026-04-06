import React from 'react';
import { 
  ExternalLink, 
  MoreVertical, 
  CheckCircle2, 
  Clock, 
  FileText,
  Search,
  Download
} from 'lucide-react';

const CredentialTable = () => {
  // Demo Data - Reality mein ye backend se aayega
  const certificates = [
    {
      id: "CERT-2026-001",
      student: "Aditya Kumar",
      degree: "B.Tech Cyber Security",
      date: "02 Apr 2026",
      status: "Verified",
      txnHash: "0x742a...e7c"
    },
    {
      id: "CERT-2026-002",
      student: "Rahul Sharma",
      degree: "B.Tech Computer Science",
      date: "04 Apr 2026",
      status: "Pending",
      txnHash: "0x891b...f2a"
    },
    {
      id: "CERT-2026-003",
      student: "Sneha Singh",
      degree: "M.Tech Data Science",
      date: "05 Apr 2026",
      status: "Verified",
      txnHash: "0x125c...d3e"
    }
  ];

  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-md">
      
      {/* Table Header with Search */}
      <div className="p-5 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <FileText className="w-5 h-5 text-blue-500" />
          Recent Issuances
        </h3>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search student or ID..." 
            className="bg-slate-950 border border-slate-800 text-sm text-slate-300 pl-10 pr-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-full md:w-64"
          />
        </div>
      </div>

      {/* Actual Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-950/50">
              <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Student</th>
              <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Degree</th>
              <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Issue Date</th>
              <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Status</th>
              <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {certificates.map((cert) => (
              <tr key={cert.id} className="hover:bg-blue-500/5 transition-colors group">
                <td className="p-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-200">{cert.student}</span>
                    <span className="text-[10px] font-mono text-slate-500">{cert.id}</span>
                  </div>
                </td>
                <td className="p-4 text-sm text-slate-400 font-medium">{cert.degree}</td>
                <td className="p-4 text-sm text-slate-400">{cert.date}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border ${
                    cert.status === 'Verified' 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                      : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                  }`}>
                    {cert.status === 'Verified' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                    {cert.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-blue-400 transition-all title='View Details'">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-white transition-all">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer / Pagination Placeholder */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/30 text-center">
        <button className="text-xs font-bold text-blue-500 hover:text-blue-400 transition-colors uppercase tracking-widest">
          View All Transactions
        </button>
      </div>
    </div>
  );
};

export default CredentialTable;