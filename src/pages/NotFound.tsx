import { useNavigate } from 'react-router-dom';
import { 
  FileQuestion, 
  ArrowLeft, 
  Home, 
  Search 
} from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="max-w-md w-full text-center space-y-8">
        
        {/* Visual Cue */}
        <div className="relative">
          <div className="absolute inset-0 bg-blue-100/50 blur-3xl rounded-full scale-150"></div>
          <div className="relative w-24 h-24 bg-white border border-slate-200 rounded-3xl shadow-xl flex items-center justify-center mx-auto">
            <FileQuestion size={48} className="text-slate-400" />
            <div className="absolute -bottom-2 -right-2 bg-rose-500 text-white p-1.5 rounded-lg shadow-lg">
              <span className="text-[10px] font-bold px-1 uppercase tracking-tighter">Err: 404</span>
            </div>
          </div>
        </div>

        {/* Messaging */}
        <div className="space-y-3">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Record Not Found</h1>
          <p className="text-slate-500 text-sm leading-relaxed">
            The ledger entry or page you are looking for does not exist or has been moved. 
            Please verify the URL or search the registry.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button 
            onClick={() => navigate(-1)}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all shadow-sm"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
          >
            <Home size={18} />
            Dashboard
          </button>
        </div>

        {/* Secondary Help */}
        <div className="pt-12 border-t border-slate-100">
          <p className="text-xs text-slate-400 font-medium uppercase mb-4 tracking-widest">Quick Search</p>
          <div className="relative group">
            <Search size={16} className="absolute left-4 top-3 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search Property ID..." 
              className="w-full pl-12 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-500/10 outline-none transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  );
}