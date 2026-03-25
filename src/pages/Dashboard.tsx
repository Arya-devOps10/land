import { 
  Building2, 
  ArrowRightLeft, 
  AlertCircle, 
  Clock, 
  CheckCircle2, 
  ChevronRight 
} from 'lucide-react';

// --- Temporary Types (Move to src/types later) ---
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

// --- Mock Data (Move to src/data later) ---
const MOCK_STATS = {
  totalProperties: 12458,
  pendingTransfers: 34,
  flaggedIssues: 2,
};

const RECENT_PROPERTIES: Property[] = [
  { id: 'PROP-8472', address: 'Block C, Plot 42, Tech Park', ownerWallet: '0x71C...976F', status: 'Verified', dateAdded: '2026-03-24' },
  { id: 'PROP-8473', address: '124 Heritage Avenue, District 9', ownerWallet: '0x33A...11B2', status: 'Pending', dateAdded: '2026-03-24' },
  { id: 'PROP-8474', address: 'Survey No. 45/2, Industrial Estate', ownerWallet: '0x99F...44E1', status: 'Flagged', dateAdded: '2026-03-23' },
];

const RECENT_ACTIVITY: ActivityLog[] = [
  { id: 'ACT-1', action: 'Ownership Transferred', propertyId: 'PROP-8102', timestamp: '2 hours ago' },
  { id: 'ACT-2', action: 'New Registration Pending', propertyId: 'PROP-8473', timestamp: '5 hours ago' },
  { id: 'ACT-3', action: 'Property Verified', propertyId: 'PROP-8472', timestamp: '1 day ago' },
];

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

// --- Main Page Component ---
export default function Dashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-sm text-slate-500 mt-1">Registry statistics and recent system activity.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2 w-fit">
          <Building2 size={16} />
          Register New Property
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <Building2 size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Registered</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{MOCK_STATS.totalProperties.toLocaleString()}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <ArrowRightLeft size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Pending Transfers</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{MOCK_STATS.pendingTransfers}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-rose-50 text-rose-600 rounded-lg">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Flagged Properties</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{MOCK_STATS.flaggedIssues}</h3>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Recent Properties (Takes up 2/3 width on large screens) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Recent Registrations</h2>
            <button className="text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center">
              View All <ChevronRight size={16} className="ml-1" />
            </button>
          </div>
          
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
              {RECENT_PROPERTIES.map((property) => (
                <div key={property.id} className="p-5 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                      <Building2 size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-slate-900">{property.address}</h4>
                      <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                        <span>ID: {property.id}</span>
                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                        <span>Owner: <span className="font-mono text-slate-700">{property.ownerWallet}</span></span>
                      </div>
                    </div>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end gap-2 sm:gap-1">
                    <StatusBadge status={property.status} />
                    <span className="text-xs text-slate-400">{property.dateAdded}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Activity Feed */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">System Activity</h2>
          
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5">
            <div className="space-y-6">
              {RECENT_ACTIVITY.map((activity, index) => (
                <div key={activity.id} className="flex gap-4 relative">
                  {/* Timeline connector line */}
                  {index !== RECENT_ACTIVITY.length - 1 && (
                    <div className="absolute top-8 left-4 w-px h-full -ml-px bg-slate-100"></div>
                  )}
                  
                  <div className="relative z-10 w-8 h-8 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 shrink-0">
                    {activity.action.includes('Verified') ? <CheckCircle2 size={14} className="text-emerald-500" /> : 
                     activity.action.includes('Transferred') ? <ArrowRightLeft size={14} className="text-blue-500" /> :
                     <Clock size={14} className="text-amber-500" />}
                  </div>
                  
                  <div className="pt-1.5">
                    <p className="text-sm font-medium text-slate-900">{activity.action}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Property <span className="font-medium text-slate-700">{activity.propertyId}</span>
                    </p>
                    <p className="text-xs text-slate-400 mt-1">{activity.timestamp}</p>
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