import { 
  ArrowLeft, 
  MapPin, 
  User, 
  FileText, 
  History, 
  ShieldCheck, 
  ExternalLink,
  Download,
  Share2
} from 'lucide-react';

// --- Types ---
interface PropertyTimelineEvent {
  date: string;
  event: string;
  actor: string;
  hash: string;
}

interface PropertyData {
  id: string;
  titleDeed: string;
  address: string;
  coordinates: string;
  area: string;
  ownerName: string;
  ownerWallet: string;
  status: 'Verified' | 'Pending' | 'Flagged';
  ipfsHash: string;
  history: PropertyTimelineEvent[];
}

// --- Mock Data ---
const MOCK_PROPERTY: PropertyData = {
  id: 'PROP-8472',
  titleDeed: 'TD-992834-X',
  address: 'Block C, Plot 42, Tech Park, Sector 5, Digital City',
  coordinates: '28.6139° N, 77.2090° E',
  area: '1,250 Sq. Ft.',
  ownerName: 'Alexander Wright',
  ownerWallet: '0x71C21BF1d05b0A1EE084E976F02384a0c6976F',
  status: 'Verified',
  ipfsHash: 'QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco',
  history: [
    { date: 'Mar 24, 2026', event: 'Property Verified by Land Dept', actor: '0xAdmin...9901', hash: '0x8f2a...3b9e' },
    { date: 'Feb 12, 2026', event: 'Ownership Transferred', actor: '0xPrev...4412', hash: '0x4c1d...77a2' },
    { date: 'Jan 05, 2026', event: 'Initial Registration', actor: '0xPrev...4412', hash: '0x9a8b...11c4' },
  ]
};

export default function PropertyDetails() {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      
      {/* Navigation & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <button className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-colors font-medium text-sm group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to Inventory
        </button>
        <div className="flex items-center gap-3">
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200">
            <Share2 size={18} />
          </button>
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-sm">
            <Download size={18} />
            Download Title Deed
          </button>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all">
            Transfer Ownership
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Essential Info */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Property Header Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6">
              <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                MOCK_PROPERTY.status === 'Verified' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-rose-50 text-rose-700 border-rose-100'
              }`}>
                <ShieldCheck size={14} />
                {MOCK_PROPERTY.status}
              </span>
            </div>
            
            <div className="space-y-1">
              <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Asset ID: {MOCK_PROPERTY.id}</p>
              <h1 className="text-2xl font-bold text-slate-900 leading-tight">{MOCK_PROPERTY.address}</h1>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-10 pt-8 border-t border-slate-100">
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase mb-1">Title Deed No.</p>
                <p className="text-sm font-semibold text-slate-900">{MOCK_PROPERTY.titleDeed}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase mb-1">Land Area</p>
                <p className="text-sm font-semibold text-slate-900">{MOCK_PROPERTY.area}</p>
              </div>
              <div className="col-span-2 md:col-span-1">
                <p className="text-xs text-slate-400 font-medium uppercase mb-1">Geo-Coordinates</p>
                <div className="flex items-center gap-1 text-sm font-semibold text-slate-900">
                  <MapPin size={14} className="text-blue-500" />
                  {MOCK_PROPERTY.coordinates}
                </div>
              </div>
            </div>
          </div>

          {/* Ownership Details */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <User size={16} className="text-slate-400" />
                Current Legal Owner
              </h3>
            </div>
            <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-lg font-bold text-slate-900">{MOCK_PROPERTY.ownerName}</p>
                <div className="flex items-center gap-2 mt-1">
                  <code className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-600 font-mono">
                    {MOCK_PROPERTY.ownerWallet}
                  </code>
                </div>
              </div>
              <div className="text-xs text-slate-400 font-medium">
                Verified via Smart Contract <br />
                <span className="text-emerald-600">ECDSA Signature Match</span>
              </div>
            </div>
          </div>

          {/* Document IPFS Proof */}
          <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl shadow-slate-200">
            <div className="flex items-start justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-blue-400">
                  <FileText size={20} />
                  <h3 className="font-bold tracking-tight">On-Chain Document Hash</h3>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed max-w-md">
                  The original legal deeds are encrypted and stored on IPFS. The hash below is permanently anchored to the property NFT.
                </p>
                <div className="flex items-center gap-3 bg-slate-800 p-3 rounded-xl border border-slate-700">
                  <code className="text-xs font-mono text-blue-200 truncate w-64 md:w-auto">
                    {MOCK_PROPERTY.ipfsHash}
                  </code>
                  <button className="text-slate-400 hover:text-white transition-colors">
                    <ExternalLink size={16} />
                  </button>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="w-24 h-24 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 italic text-[10px] text-slate-500">
                  QR Proof
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Timeline */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-6 flex items-center gap-2">
              <History size={16} className="text-slate-400" />
              Ownership Chain
            </h3>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:left-[11px] before:w-0.5 before:bg-slate-100">
              {MOCK_PROPERTY.history.map((item, idx) => (
                <div key={idx} className="relative pl-8">
                  <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center z-10 ${
                    idx === 0 ? 'bg-blue-600' : 'bg-slate-200'
                  }`} />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{item.date}</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">{item.event}</p>
                    <p className="text-xs text-slate-500 mt-1">By: <span className="font-mono">{item.actor}</span></p>
                    <div className="mt-2 flex items-center gap-1 text-[10px] text-blue-600 font-mono hover:underline cursor-pointer">
                      <ExternalLink size={10} />
                      {item.hash}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}