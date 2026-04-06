import React, { useState } from 'react';
import { 
  Share2, 
  Mail, 
 
  Clock, 
  CheckCircle2, 
  Globe,
  Info
} from 'lucide-react';

const ShareRequestForm = () => {
  const [isSuccess, setIsSuccess] = useState(false);

  const handleShare = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <div className="max-w-xl mx-auto bg-slate-900/40 border border-slate-800 rounded-3xl p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl"></div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <Share2 className="w-6 h-6 text-blue-400" />
          </div>
          Share Credential Access
        </h2>
        <p className="text-slate-400 text-sm mt-2">
          Grant temporary or permanent viewing access to third-party verifiers.
        </p>
      </div>

      <form onSubmit={handleShare} className="space-y-6">
        
        {/* Recipient Email */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <Mail className="w-3 h-3" /> Verifier Email Address
          </label>
          <input 
            type="email" 
            placeholder="e.g. hr@company.com"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            required
          />
        </div>

        {/* Access Duration */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <Clock className="w-3 h-3" /> Access Duration
          </label>
          <div className="grid grid-cols-3 gap-3">
            {['24 Hours', '7 Days', 'Permanent'].map((period) => (
              <label key={period} className="cursor-pointer">
                <input type="radio" name="duration" className="peer hidden" defaultChecked={period === '7 Days'} />
                <div className="text-center py-2 px-3 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-400 peer-checked:border-blue-500 peer-checked:text-blue-400 peer-checked:bg-blue-500/5 transition-all">
                  {period}
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Security Level */}
        <div className="space-y-2">

          <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-300">Enable Watermark</span>
              <input type="checkbox" className="accent-blue-500 w-4 h-4" defaultChecked />
            </div>
            <div className="flex items-center justify-between border-t border-slate-800 pt-4">
              <span className="text-sm text-slate-300">One-time View Only</span>
              <input type="checkbox" className="accent-blue-500 w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Info Note */}
        <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 flex gap-3">
          <Info className="w-5 h-5 text-amber-400 shrink-0" />
          <p className="text-[11px] text-amber-300/80 leading-relaxed">
            Sharing access creates a secure link. The verifier will need to log in with this email to view the original blockchain record.
          </p>
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 transition-all flex items-center justify-center gap-2 group overflow-hidden relative"
        >
          {isSuccess ? (
            <div className="flex items-center gap-2 animate-bounce">
              <CheckCircle2 className="w-5 h-5" />
              Access Shared Successfully!
            </div>
          ) : (
            <>
              <Globe className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              Generate Secure Sharing Link
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ShareRequestForm;