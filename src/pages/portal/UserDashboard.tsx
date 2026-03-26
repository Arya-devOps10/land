import { useState } from 'react';
import { 
  Building2, 
  ArrowRightLeft, 
  AlertCircle, 
  Clock, 
  CheckCircle2, 
  ChevronRight,
  Plus,
  FileSearch,
  ShieldCheck,
  LayoutDashboard,
  Wallet
} from 'lucide-react';
import Button from '../../components/ui/Button';

// --- Types ---
type PropertyStatus = 'Verified' | 'Pending' | 'Flagged';

interface Property {
  id: string;
  address: string;
  ownerWallet: string;
  status: PropertyStatus;
  dateAdded: string;
}

interface ActivityLog {
  id: string;
  action: string;
  propertyId: string;
  timestamp: string;
}

// --- Helper Components ---
const StatusBadge = ({ status }: { status: PropertyStatus }) => {
  const styles = {
    Verified: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Pending: 'bg-amber-50 text-amber-700 border-amber-200',
    Flagged: 'bg-rose-50 text-rose-700 border-rose-200',
  };

  return (
    <span className={`px-2.5 py-1 text-xs font-medium border rounded-full ${styles[status]}`}>
      {status}
    </span>
  );
};

export default function Dashboard() {
  // Simulate user data - Change to [] to see the "First Time User" UI
  const [properties] = useState<Property[]>([
    { id: 'PROP-8472', address: 'Block C, Plot 42, Tech Park', ownerWallet: '0x71C...976F', status: 'Verified', dateAdded: '2026-03-24' },
    { id: 'PROP-8473', address: '124 Heritage Avenue, District 9', ownerWallet: '0x71C...976F', status: 'Pending', dateAdded: '2026-03-24' },
  ]);

  const recentActivity: ActivityLog[] = [
    { id: 'ACT-1', action: 'Ownership Transferred', propertyId: 'PROP-8102', timestamp: '2 hours ago' },
    { id: 'ACT-3', action: 'Property Verified', propertyId: 'PROP-8472', timestamp: '1 day ago' },
  ];

  const hasProperties = properties.length > 0;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-700">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-blue-600 mb-2">
            <LayoutDashboard size={18} />
            <span className="text-xs font-bold uppercase tracking-widest">Sovereign Portal</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">My Portfolio</h1>
          <p className="text-slate-500 mt-1">Manage and monitor your blockchain-anchored assets.</p>
        </div>
        
        <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-lg border border-slate-200">
                <Wallet size={14} className="text-slate-500" />
                <span className="text-xs font-mono text-slate-600">0x71C...976F</span>
            </div>
            <Button leftIcon={<Plus size={18} />} className="rounded-xl shadow-lg shadow-blue-200">
                Register New Property
            </Button>
        </div>
      </div>

      {hasProperties ? (
        <>
          {/* Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                  <Building2 size={24} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Your Assets</p>
                  <h3 className="text-2xl font-bold text-slate-900">{properties.length}</h3>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Verified</p>
                  <h3 className="text-2xl font-bold text-slate-900">
                    {properties.filter(p => p.status === 'Verified').length}
                  </h3>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Pending</p>
                  <h3 className="text-2xl font-bold text-slate-900">
                    {properties.filter(p => p.status === 'Pending').length}
                  </h3>
                </div>
              </div>
            </div>
          </div>

          {/* Table & Activity Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Owned Properties</h2>
              <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                <div className="divide-y divide-slate-100">
                  {properties.map((property) => (
                    <div key={property.id} className="p-5 hover:bg-slate-50/50 transition-colors flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-white group-hover:text-blue-600 transition-all">
                          <Building2 size={20} />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">{property.address}</h4>
                          <p className="text-xs font-mono text-slate-400 mt-0.5">{property.id}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <StatusBadge status={property.status} />
                        <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                          <ChevronRight size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Recent Activity</h2>
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-6">
                {recentActivity.map((activity, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="mt-1">
                       {activity.action.includes('Verified') ? <CheckCircle2 size={16} className="text-emerald-500" /> : <ArrowRightLeft size={16} className="text-blue-500" />}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800 leading-tight">{activity.action}</p>
                      <p className="text-xs text-slate-500 mt-1">{activity.propertyId} • {activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Empty State: First-Time User Onboarding */
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center space-y-8">
          <div className="max-w-md mx-auto space-y-4">
            <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto animate-bounce">
                <Plus size={40} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">No properties registered yet</h2>
            <p className="text-slate-500">
                Welcome to GeoLedger. Your identity is verified. To get started, you'll need to link your first physical property to this wallet.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-left max-w-4xl mx-auto">
            <div className="p-6 bg-slate-50 rounded-2xl space-y-3">
                <FileSearch className="text-blue-600" size={24} />
                <h4 className="font-bold text-slate-900">1. Prepare Data</h4>
                <p className="text-xs text-slate-500">Gather your GPS coordinates, land survey documents, and physical deed scans.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl space-y-3">
                <Plus className="text-indigo-600" size={24} />
                <h4 className="font-bold text-slate-900">2. Submit Request</h4>
                <p className="text-xs text-slate-500">Fill out the encrypted registration form. This will notify a government node for review.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl space-y-3">
                <CheckCircle2 className="text-emerald-600" size={24} />
                <h4 className="font-bold text-slate-900">3. Mint NFT Deed</h4>
                <p className="text-xs text-slate-500">Once verified, your property is minted as a permanent ERC-721 token on the ledger.</p>
            </div>
          </div>

          <Button size="lg" className="px-10 rounded-2xl">
            Register My First Property
          </Button>
        </div>
      )}
    </div>
  );
}