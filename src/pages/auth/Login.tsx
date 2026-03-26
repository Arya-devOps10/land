import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { 
  Fingerprint, 
  ShieldCheck, 
  ArrowRight, 
  Loader2, 
  AlertCircle 
} from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Mock address - in a real app, this comes from the connected wallet state
  const mockAddress = "0x71C21a812023434791C2...976F";

  const handleVerify = async () => {
    setIsVerifying(true);
    setError(null);

    try {
      // 1. Simulate the "Sign Message" request delay
      await login(mockAddress);
      
      // 2. Success! Redirect to the main app
      navigate('/dashboard');
    } catch (err) {
      setError("Failed to verify identity. Please try again.");
      setIsVerifying(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 w-full max-w-md animate-in fade-in zoom-in-95 duration-500">
      {/* Header Context */}
      <div className="text-center space-y-3 mb-8">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
          {isVerifying ? (
            <Loader2 size={32} className="animate-spin" />
          ) : (
            <Fingerprint size={32} />
          )}
        </div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Identity Challenge</h2>
        <p className="text-sm text-slate-500 leading-relaxed">
          To access the Sovereign Land Registry, please sign the secure access request in your wallet.
        </p>
      </div>

      {/* Wallet Info Card */}
      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 mb-6 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Connected Identity</span>
          <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 uppercase">
            <ShieldCheck size={12} />
            Verified
          </div>
        </div>
        <div className="font-mono text-xs text-slate-600 truncate bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
          {mockAddress}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-3 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-2 text-rose-600 text-xs font-medium">
          <AlertCircle size={14} />
          {error}
        </div>
      )}

      {/* Action Button */}
      <button 
        onClick={handleVerify}
        disabled={isVerifying}
        className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed group shadow-lg shadow-slate-200"
      >
        {isVerifying ? "Verifying Signature..." : "Sign & Access Portal"}
        {!isVerifying && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
      </button>

      {/* Compliance Footer */}
      <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col items-center gap-2">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
          End-to-End Encrypted Session
        </div>
        <p className="text-[9px] text-slate-300 text-center uppercase tracking-widest font-medium">
          Secure Node Access • Protocol V3.0.4
        </p>
      </div>
    </div>
  );
}