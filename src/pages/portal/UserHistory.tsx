import { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  ExternalLink, 
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

// --- Temporary Types (Move to src/types later) ---
type TxType = 'Registration' | 'Transfer' | 'Verification';
type TxStatus = 'Success' | 'Pending' | 'Failed';

interface TransactionLog {
  id: string; // Txn Hash
  propertyId: string;
  type: TxType;
  fromWallet: string | null;
  toWallet: string | null;
  timestamp: string;
  status: TxStatus;
}

// --- Mock Data (Move to src/data later) ---
const MOCK_TRANSACTIONS: TransactionLog[] = [
  {
    id: '0x8f2a...3b9e',
    propertyId: 'PROP-8472',
    type: 'Verification',
    fromWallet: '0xAdmin...9901',
    toWallet: null,
    timestamp: '2026-03-24 14:32',
    status: 'Success',
  },
  {
    id: '0x4c1d...77a2',
    propertyId: 'PROP-8102',
    type: 'Transfer',
    fromWallet: '0x71C...976F',
    toWallet: '0x22B...48A1',
    timestamp: '2026-03-24 10:15',
    status: 'Success',
  },
  {
    id: '0x9a8b...11c4',
    propertyId: 'PROP-8473',
    type: 'Registration',
    fromWallet: '0x33A...11B2',
    toWallet: null,
    timestamp: '2026-03-23 09:45',
    status: 'Pending',
  },
  {
    id: '0x2f5e...88d1',
    propertyId: 'PROP-7721',
    type: 'Transfer',
    fromWallet: '0x99F...44E1',
    toWallet: '0x55D...22C3',
    timestamp: '2026-03-22 16:20',
    status: 'Failed',
  },
  {
    id: '0x7d3c...55f9',
    propertyId: 'PROP-8474',
    type: 'Registration',
    fromWallet: '0x99F...44E1',
    toWallet: null,
    timestamp: '2026-03-21 11:10',
    status: 'Success',
  },
];

// --- Helper Components ---
const StatusBadge = ({ status }: { status: TxStatus }) => {
  const styles = {
    Success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Pending: 'bg-amber-50 text-amber-700 border-amber-200',
    Failed: 'bg-rose-50 text-rose-700 border-rose-200',
  };
  return (
    <span className={`px-2.5 py-1 text-xs font-medium border rounded-full ${styles[status]}`}>
      {status}
    </span>
  );
};

const TypeBadge = ({ type }: { type: TxType }) => {
  const styles = {
    Registration: 'bg-blue-50 text-blue-700',
    Transfer: 'bg-purple-50 text-purple-700',
    Verification: 'bg-slate-100 text-slate-700',
  };
  return (
    <span className={`px-2.5 py-1 text-xs font-medium rounded-md ${styles[type]}`}>
      {type}
    </span>
  );
};

// --- Main Page Component ---
export default function History() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Transaction History</h1>
          <p className="text-sm text-slate-500 mt-1">Immutable ledger of all registry events and transfers.</p>
        </div>
        <button className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2 w-fit">
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* Toolbar: Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative w-full sm:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={16} className="text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
            placeholder="Search by Txn Hash, Property ID, or Wallet..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 w-full sm:w-auto transition-colors">
          <Filter size={16} />
          Filter Events
        </button>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden text-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500">
                <th className="p-4 font-medium">Txn Hash</th>
                <th className="p-4 font-medium">Property ID</th>
                <th className="p-4 font-medium">Event Type</th>
                <th className="p-4 font-medium hidden md:table-cell">Details (From → To)</th>
                <th className="p-4 font-medium">Date & Time</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {MOCK_TRANSACTIONS.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-blue-600 font-medium">{tx.id}</span>
                      <ExternalLink size={14} className="text-slate-400 opacity-0 group-hover:opacity-100 cursor-pointer hover:text-blue-600 transition-all" />
                    </div>
                  </td>
                  <td className="p-4 font-medium text-slate-900">{tx.propertyId}</td>
                  <td className="p-4"><TypeBadge type={tx.type} /></td>
                  <td className="p-4 hidden md:table-cell">
                    {tx.type === 'Transfer' ? (
                      <div className="flex items-center gap-2 text-slate-600 font-mono text-xs">
                        <span>{tx.fromWallet}</span>
                        <ArrowRight size={14} className="text-slate-400" />
                        <span>{tx.toWallet}</span>
                      </div>
                    ) : (
                      <span className="text-slate-500 font-mono text-xs">
                        {tx.fromWallet} (System)
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-slate-500">{tx.timestamp}</td>
                  <td className="p-4"><StatusBadge status={tx.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <p className="text-xs text-slate-500">Showing <span className="font-medium text-slate-900">1</span> to <span className="font-medium text-slate-900">5</span> of <span className="font-medium text-slate-900">124</span> entries</p>
          <div className="flex items-center gap-2">
            <button className="p-1 rounded-md border border-slate-200 text-slate-500 hover:bg-white disabled:opacity-50" disabled>
              <ChevronLeft size={16} />
            </button>
            <button className="p-1 rounded-md border border-slate-200 text-slate-500 hover:bg-white bg-white">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}