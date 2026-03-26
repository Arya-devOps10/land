import { useState } from 'react';
import { 
  Database, 
  Search, 
  Filter, 
  ExternalLink, 
  ArrowUpRight, 
  Clock,
  CheckCircle2
} from 'lucide-react';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

// Mock data for the ledger - in a real app, this comes from useMockData or a Service
const MOCK_TRANSACTIONS = [
  { id: 'TX-90210', property: 'Sunset Heights #4', type: 'Registration', owner: '0x71C2...976F', date: '2026-03-24', status: 'verified' },
  { id: 'TX-88231', property: 'Green Valley Plot 12', type: 'Transfer', owner: '0x33A1...442B', date: '2026-03-23', status: 'pending' },
  { id: 'TX-77102', property: 'Industrial Zone B', type: 'Verification', owner: '0x11B4...882E', date: '2026-03-22', status: 'verified' },
  { id: 'TX-66541', property: 'Oak Ridge Estate', type: 'Registration', owner: '0x99C2...110A', date: '2026-03-21', status: 'verified' },
];

export default function PublicLedger() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* 1. Page Header & Stats Overview */}
      <div className="mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
              <Database className="text-blue-600" size={32} />
              Global Registry Ledger
            </h1>
            <p className="text-slate-500 mt-2">
              Real-time immutable record of all property movements on the GeoLedger network.
            </p>
          </div>
          <div className="flex gap-2">
             <Button variant="outline" className="gap-2">
               <Filter size={18} /> Filters
             </Button>
             <Button className="gap-2">
               Export CSV
             </Button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Total Registrations', value: '12,482', icon: CheckCircle2, color: 'text-emerald-600' },
            { label: 'Network Transactions', value: '45.2k', icon: ArrowUpRight, color: 'text-blue-600' },
            { label: 'Avg. Verification Time', value: '1.2s', icon: Clock, color: 'text-amber-600' },
          ].map((stat, i) => (
            <Card key={i} className="p-6 border-none shadow-sm bg-white hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-slate-50 ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* 2. Search & Table Section */}
      <Card className="overflow-hidden border-slate-200">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input 
              placeholder="Search by Transaction ID or Property Name..." 
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Tx ID</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Property</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Type</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Current Owner</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_TRANSACTIONS.map((tx) => (
                <tr key={tx.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                      {tx.id}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-700">{tx.property}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{tx.type}</td>
                  <td className="px-6 py-4 font-mono text-xs text-slate-500">{tx.owner}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{tx.date}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-white shadow-sm">
                      <ExternalLink size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Placeholder */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-500 italic">Showing the last 50 global records</p>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" disabled>Previous</Button>
            <Button size="sm" variant="outline">Next Page</Button>
          </div>
        </div>
      </Card>

      {/* 3. Bottom CTA */}
      <div className="mt-12 bg-slate-900 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Ready to secure your own assets?</h2>
        <p className="text-slate-400 mb-8 max-w-xl mx-auto">
          Join thousands of property owners who have digitized their land titles on the GeoLedger network.
        </p>
        <Button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-6 h-auto text-lg rounded-2xl shadow-xl shadow-blue-900/20">
          Get Started Now
          <ArrowUpRight className="ml-2" size={20} />
        </Button>
      </div>
    </div>
  );
}