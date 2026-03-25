import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  FileUp, 
  User, 
  Info, 
  CheckCircle2, 
  X,
  Loader2
} from 'lucide-react';

export default function RegisterProperty() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate Blockchain Transaction + IPFS Upload
    setTimeout(() => setIsSubmitting(false), 3000);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Register New Asset</h1>
        <p className="text-sm text-slate-500 mt-1">
          Enter official property details to mint a unique digital title deed on the registry.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Section 1: Ownership Details */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <User size={18} className="text-blue-600" />
            <h2>Ownership Information</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Full Legal Name</label>
              <input 
                type="text" 
                placeholder="e.g. John Doe"
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Owner Wallet Address</label>
              <input 
                type="text" 
                placeholder="0x..."
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg font-mono text-xs focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          </div>
        </section>

        {/* Section 2: Property Metadata */}
        <section className="space-y-4 pt-6 border-t border-slate-100">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <Building2 size={18} className="text-blue-600" />
            <h2>Property Details</h2>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Physical Address</label>
              <textarea 
                rows={2}
                placeholder="Enter the full legal address as per title deed..."
                className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm resize-none"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Property Type</label>
                <select className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm appearance-none">
                  <option>Residential</option>
                  <option>Commercial</option>
                  <option>Industrial</option>
                  <option>Agricultural</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Total Area (Sqft)</label>
                <input type="number" placeholder="1200" className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Coordinates</label>
                <div className="relative">
                  <input type="text" placeholder="Lat, Long" className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm outline-none" />
                  <MapPin size={16} className="absolute left-3 top-3 text-slate-400" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Document Upload (IPFS) */}
        <section className="space-y-4 pt-6 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-900 font-semibold">
              <FileUp size={18} className="text-blue-600" />
              <h2>Legal Documentation</h2>
            </div>
            <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase">
              <Info size={12} /> IPFS Encrypted
            </div>
          </div>

          {!file ? (
            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center hover:bg-slate-50 transition-colors cursor-pointer group">
              <input 
                type="file" 
                className="hidden" 
                id="file-upload" 
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <FileUp size={24} />
                </div>
                <p className="text-sm font-semibold text-slate-900">Click to upload Title Deed</p>
                <p className="text-xs text-slate-400 mt-1">PDF, PNG, or JPG (Max 10MB)</p>
              </label>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <FileUp size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{file.name}</p>
                  <p className="text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
              <button 
                onClick={() => setFile(null)}
                className="p-1.5 hover:bg-rose-50 hover:text-rose-600 text-slate-400 rounded-md transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          )}
        </section>

        {/* Action Button */}
        <div className="pt-8">
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Minting Digital Title Deed...
              </>
            ) : (
              <>
                <CheckCircle2 size={20} />
                Confirm & Register Property
              </>
            )}
          </button>
          <p className="text-center text-[11px] text-slate-400 mt-4 flex items-center justify-center gap-1">
            <Info size={12} /> By submitting, you are anchoring this data permanently to the blockchain ledger.
          </p>
        </div>

      </form>
    </div>
  );
}