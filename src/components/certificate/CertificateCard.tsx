import React from 'react';
import { Award, ShieldCheck, User, Calendar, GraduationCap, ArrowUpRight } from 'lucide-react';

interface CertificateProps {
  studentName: string;
  courseName: string;
  issueDate: string;
  credentialId: string;
  institutionName: string;
  status: 'Verified' | 'Pending';
}

const CertificateCard: React.FC<CertificateProps> = ({
  studentName,
  courseName,
  issueDate,
  credentialId,
  institutionName,
  status
}) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-900/40 p-6 backdrop-blur-xl transition-all hover:border-blue-500/50 hover:shadow-[0_0_40px_-15px_rgba(59,130,246,0.4)]">
      
      {/* Background Decorative Glow */}
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-blue-500/10 blur-3xl transition-all group-hover:bg-blue-500/20"></div>

      {/* Header: Icon & Status */}
      <div className="mb-6 flex items-start justify-between">
        <div className="rounded-xl bg-blue-500/10 p-3 ring-1 ring-blue-500/20">
          <GraduationCap className="h-8 w-8 text-blue-400" />
        </div>
        <div className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold tracking-widest uppercase border ${
          status === 'Verified' 
            ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' 
            : 'border-amber-500/20 bg-amber-500/10 text-amber-400'
        }`}>
          <ShieldCheck className="h-3 w-3" />
          {status}
        </div>
      </div>

      {/* Main Info */}
      <div className="space-y-4">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Degree / Certification</h3>
          <p className="mt-1 text-lg font-bold text-white group-hover:text-blue-400 transition-colors leading-snug">
            {courseName}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="space-y-1">
            <span className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
              <User className="h-3 w-3" /> STUDENT
            </span>
            <p className="text-sm font-semibold text-slate-200">{studentName}</p>
          </div>
          <div className="space-y-1">
            <span className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
              <Calendar className="h-3 w-3" /> DATE
            </span>
            <p className="text-sm font-semibold text-slate-200">{issueDate}</p>
          </div>
        </div>

        {/* Footer: ID & Action */}
        <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4">
          <div className="flex flex-col">
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-600">Blockchain Hash</span>
            <span className="font-mono text-[10px] text-blue-400/70">{credentialId.substring(0, 20)}...</span>
          </div>
          <button className="rounded-full bg-slate-800 p-2 text-slate-400 transition-all hover:bg-blue-600 hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CertificateCard;