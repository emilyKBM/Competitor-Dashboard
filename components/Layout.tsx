
import React from 'react';
import { 
  TrendingUp, 
  Table, 
  BarChart3, 
  Settings, 
  Search, 
  Bell,
  HelpCircle,
  FileText,
  PlusCircle,
  Database,
  ChevronRight
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onRefresh: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, onRefresh }) => {
  const navItems = [
    { id: 'dashboard', icon: TrendingUp, label: 'Performance' },
    { id: 'report', icon: Table, label: 'Revenue Report' },
    { id: 'ingest', icon: PlusCircle, label: 'Add Daily Sales' },
    { id: 'comp_inventory', icon: Database, label: 'Comp Inventory' },
    { id: 'market', icon: BarChart3, label: 'Market Mix' },
  ];

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden text-slate-900">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-950 border-r border-slate-800 hidden md:flex flex-col shadow-2xl">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
              <TrendingUp size={22} strokeWidth={2.5} />
            </div>
            <div>
              <span className="text-xl font-extrabold text-white tracking-tight block leading-none">KBM Resorts</span>
              <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-[0.2em] mt-1.5 block">Revenue Intelligence</span>
            </div>
          </div>
          
          <nav className="space-y-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between group px-4 py-3.5 rounded-xl transition-all duration-200 ${
                  activeTab === item.id 
                    ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={18} strokeWidth={activeTab === item.id ? 2.5 : 2} />
                  <span className="font-semibold text-sm tracking-tight">{item.label}</span>
                </div>
                {activeTab === item.id && <ChevronRight size={14} className="text-indigo-200" />}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-slate-900 rounded-xl transition-all group">
            <Settings size={18} className="group-hover:rotate-45 transition-transform" />
            <span className="text-sm font-semibold tracking-tight">System Settings</span>
          </button>
          <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800 mt-4">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-bold text-slate-300">Market Sync Active</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-auto">
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-10 sticky top-0 z-50">
          <div className="flex-1 max-w-xl">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Find properties, owners, or rates..." 
                className="w-full pl-12 pr-4 py-2.5 bg-slate-100/50 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all outline-none"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={onRefresh}
              className="flex items-center gap-2 px-6 py-2.5 bg-slate-950 text-white rounded-2xl hover:bg-slate-800 transition-all text-sm font-bold shadow-lg shadow-slate-200"
            >
              <FileText size={16} />
              Export .CSV
            </button>
            <div className="h-6 w-[1px] bg-slate-200"></div>
            <button className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3.5 pl-4 border-l border-slate-100">
              <div className="text-right hidden sm:block">
                <p className="text-[13px] font-bold text-slate-900 leading-none">Comp Manager</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Park City Hub</p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-xl shadow-indigo-100">
                CM
              </div>
            </div>
          </div>
        </header>

        <div className="p-10 pb-20">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
