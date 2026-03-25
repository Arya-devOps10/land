import { useState } from 'react';
import { 
  ArrowRightLeft, 
  UserPlus, 
  ShieldAlert, 
  ArrowRight,
  CheckCircle2,
  Loader2,
  Building2
} from 'lucide-react';

// --- Mock Data for Selection ---
const MY_PROPERTIES = [
  { id: 'PROP-8472', address: 'Block C, Plot 42, Tech Park', status: 'Verified' },
  { id: 'PROP-1029', address: '777 Skyline Boulevard', status: 'Verified' },
];

export default function TransferOwnership() {
  const [step, setStep] = useState(1);
  const [selectedProperty, setSelectedProperty] = useState('');
  const [recipientWallet, setRecipientWallet] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleTransfer = () => {
    setIsProcessing(true);
    // Simulate Blockchain Transaction
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3);
    }, 3000);
  };

  return (
    <div className="p-8 max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* Page Header */}
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <ArrowRightLeft size={32} />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Transfer Ownership</h1>
        <p className="text-sm text-slate-500 max-w-xs mx-auto">
          Securely move property titles between digital wallets on the GeoLedger network.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-4 py-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${
              step === i ? 'bg-blue-600 border-blue-600 text-white' : 
              step > i ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-slate-200 text-slate-400'
            }`}>
              {step > i ? <CheckCircle2 size={16} /> : i}
            </div>
            {i < 3 && <div className={`w-12 h-0.5 ${step > i ? 'bg-emerald-500' : 'bg-slate-200'}`} />}
          </div>
        ))}
      </div>

      {/* Step 1: Select Property */}
      {step === 1 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Select Asset to Transfer</label>
            <div className="relative">
              <select 
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl appearance-none focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm font-medium"
                value={selectedProperty}
                onChange={(e) => setSelectedProperty(e.target.value)}
              >
                <option value="">Choose a property...</option>
                {MY_PROPERTIES.map(p => (
                  <option key={p.id} value={p.id}>{p.id} — {p.address}</option>
                ))}
              </select>
              <Building2 size={18} className="absolute left-3.5 top-3.5 text-slate-400" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Buyer Wallet Address</label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="0x..."
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl font-mono text-xs focus:ring-2 focus:ring-blue-500 outline-none"
                value={recipientWallet}
                onChange={(e) => setRecipientWallet(e.target.value)}
              />
              <UserPlus size={18} className="absolute left-3.5 top-3.5 text-slate-400" />
            </div>
          </div>

          <button 
            disabled={!selectedProperty || !recipientWallet}
            onClick={() => setStep(2)}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all disabled:opacity-50"
          >
            Review Transaction <ArrowRight size={18} />
          </button>
        </div>
      )}

      {/* Step 2: Confirmation Summary */}
      {step === 2 && (
        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Review Transfer</h3>
              <button onClick={() => setStep(1)} className="text-xs text-blue-600 font-bold hover:underline">Edit Details</button>
            </div>
            
            <div className="p-8 flex flex-col items-center gap-6">
              <div className="flex items-center gap-8 w-full justify-center">
                <div className="text-center space-y-2 flex-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Current Owner</p>
                  <div className="p-3 bg-slate-50 rounded-lg font-mono text-xs text-slate-600 truncate border border-slate-100">
                    0x71C...976F
                  </div>
                </div>
                <div className="bg-blue-600 p-2 rounded-full text-white shadow-lg shadow-blue-100">
                  <ArrowRight size={20} />
                </div>
                <div className="text-center space-y-2 flex-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">New Recipient</p>
                  <div className="p-3 bg-blue-50 rounded-lg font-mono text-xs text-blue-700 truncate border border-blue-100 font-bold">
                    {recipientWallet}
                  </div>
                </div>
              </div>

              <div className="w-full pt-6 border-t border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-3 text-center">Transferring Asset</p>
                <div className="flex items-center gap-4 bg-slate-900 text-white p-4 rounded-xl">
                  <Building2 size={24} className="text-blue-400" />
                  <div>
                    <p className="text-sm font-bold">{selectedProperty}</p>
                    <p className="text-xs text-slate-400">Mainnet ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex items-start gap-3">
            <ShieldAlert className="text-rose-500 shrink-0" size={20} />
            <p className="text-xs text-rose-700 leading-relaxed font-medium">
              Warning: This is an irreversible blockchain transaction. Once confirmed, ownership will be instantly moved to the recipient wallet. Ensure the address is correct.
            </p>
          </div>

          <button 
            disabled={isProcessing}
            onClick={handleTransfer}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 disabled:opacity-70"
          >
            {isProcessing ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Processing on Ledger...
              </>
            ) : (
              "Confirm & Sign Transaction"
            )}
          </button>
        </div>
      )}

      {/* Step 3: Success Screen */}
      {step === 3 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-6 shadow-xl animate-in zoom-in-95 duration-500">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-50/50">
            <CheckCircle2 size={40} />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">Transfer Successful</h2>
            <p className="text-sm text-slate-500 max-w-xs mx-auto">
              Ownership has been legally updated on the sovereign registry ledger.
            </p>
          </div>
          <div className="pt-6">
            <button 
              onClick={() => setStep(1)}
              className="px-8 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-all text-sm"
            >
              Back to Dashboard
            </button>
          </div>
          <div className="text-[10px] font-mono text-slate-400 pt-4">
            TXID: 0x4c1d77a2...77a284
          </div>
        </div>
      )}

    </div>
  );
}