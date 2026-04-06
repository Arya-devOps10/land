import React, { useState } from 'react';
import { 
  Send, 
  User, 
  GraduationCap, 
  Calendar, 
  FileUp, 
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

const IssuanceForm = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Blockchain logic yahan aayega
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto bg-slate-900/40 border border-slate-800 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <GraduationCap className="w-6 h-6 text-blue-400" />
          </div>
          Issue New Credential
        </h2>
        <p className="text-slate-400 text-sm mt-2">
          Enter student details to generate a blockchain-verified academic record.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Student Name */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <User className="w-3 h-3" /> Student Full Name
          </label>
          <input 
            type="text" 
            placeholder="e.g. Aditya Kumar"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            required
          />
        </div>

        {/* Degree & Course */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Course / Degree</label>
            <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50">
              <option>B.Tech Cyber Security</option>
              <option>B.Tech Computer Science</option>
              <option>M.Tech Data Science</option>
              <option>B.CA</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Calendar className="w-3 h-3" /> Graduation Year
            </label>
            <input 
              type="month" 
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              required
            />
          </div>
        </div>

        {/* File Upload Area */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <FileUp className="w-3 h-3" /> Upload Certificate Scan (PDF/JPG)
          </label>
          <div className="border-2 border-dashed border-slate-800 rounded-2xl p-8 text-center hover:border-blue-500/50 hover:bg-blue-500/5 transition-all cursor-pointer group">
            <input type="file" className="hidden" id="fileInput" />
            <label htmlFor="fileInput" className="cursor-pointer">
              <FileUp className="w-10 h-10 text-slate-600 mx-auto mb-3 group-hover:text-blue-400 transition-colors" />
              <p className="text-sm text-slate-400">Drag and drop or <span className="text-blue-500 font-bold">Browse</span></p>
              <p className="text-[10px] text-slate-600 mt-1 uppercase tracking-tighter">Max file size: 5MB</p>
            </label>
          </div>
        </div>

        {/* Information Box */}
        <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4 flex gap-3">
          <AlertCircle className="w-5 h-5 text-blue-400 shrink-0" />
          <p className="text-[11px] text-blue-300/80 leading-relaxed">
            Once issued, this record will be permanent on the blockchain. Ensure all details are verified against university records before proceeding.
          </p>
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 transition-all flex items-center justify-center gap-2 group"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <>
              <ShieldCheck className="w-5 h-5" />
              Sign & Issue to Blockchain
              <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default IssuanceForm;