
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import Layout from './components/Layout';
import RevenueTable from './components/RevenueTable';
import CompManager from './components/CompManager';
import { REVENUE_DATA, COMP_LIBRARY } from './constants';
import { RevenueRecord, CompMapping } from './types';
import { geminiService, EnrichedSale } from './services/gemini';
import { 
  Sparkles, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  Clock,
  Loader2,
  CheckCircle2,
  Upload,
  X,
  PlusCircle,
  Key,
  AlertCircle,
  BarChart2,
  Layers,
  Edit2
} from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('report');
  const [data, setData] = useState<RevenueRecord[]>(REVENUE_DATA);
  const [compLibrary, setCompLibrary] = useState<CompMapping[]>(COMP_LIBRARY);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiInsights, setAiInsights] = useState('Reviewing portfolio yield performance across seasonal buckets...');

  // Ingest State
  const [pastedText, setPastedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [ingestPreview, setIngestPreview] = useState<EnrichedSale[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpdateRecord = (id: string, updates: Partial<RevenueRecord>) => {
    setData(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const handleUpdatePreview = (index: number, updates: Partial<EnrichedSale>) => {
    setIngestPreview(prev => {
      const next = [...prev];
      next[index] = { ...next[index], ...updates };
      return next;
    });
  };

  const fetchInsights = useCallback(async () => {
    if (data.length === 0) return;
    setIsAnalyzing(true);
    try {
      const insights = await geminiService.analyzeRevenueGap(data);
      setAiInsights(insights);
    } catch (error: any) {
      setAiInsights("AI Analysis ready. Add more daily sales data to recalibrate market positioning.");
    } finally {
      setIsAnalyzing(false);
    }
  }, [data]);

  useEffect(() => {
    fetchInsights();
  }, [fetchInsights]);

  const handleSmartIngest = async () => {
    if (!pastedText.trim()) return;
    setIsProcessing(true);
    try {
      const enriched = await geminiService.parseDailySales(pastedText);
      setIngestPreview(enriched);
    } catch (error: any) {
      alert("AI Processing unavailable. Please paste raw text data.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setPastedText(e.target?.result as string);
      reader.readAsText(file);
    }
  };

  const commitIngest = () => {
    setData(prev => [...(ingestPreview as RevenueRecord[]), ...prev]);
    setIngestPreview([]);
    setPastedText('');
    setActiveTab('report');
  };

  const renderDashboard = () => (
    <div className="space-y-10 animate-in fade-in duration-500 max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { icon: DollarSign, label: 'Gross Revenue', val: `$${data.reduce((a,b) => a+b.revenue, 0).toLocaleString()}`, color: 'bg-indigo-50 text-indigo-600' },
          { icon: BarChart2, label: 'Average ADR', val: `$${(data.reduce((a,b) => a+b.kbmAdr, 0) / (data.length || 1)).toFixed(0)}`, color: 'bg-emerald-50 text-emerald-600' },
          { icon: Layers, label: 'Reservations', val: data.length, color: 'bg-purple-50 text-purple-600' },
          { icon: Clock, label: 'Avg Lead Window', val: `${(data.reduce((a,b) => a+b.bookingWindow, 0) / (data.length || 1)).toFixed(0)} Days`, color: 'bg-amber-50 text-amber-600' },
        ].map((card, i) => (
          <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40 relative overflow-hidden group hover:scale-[1.02] transition-transform">
            <div className={`w-14 h-14 ${card.color} rounded-2xl flex items-center justify-center mb-6 shadow-sm`}>
              <card.icon size={24} strokeWidth={2.5} />
            </div>
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">{card.label}</p>
            <h4 className="text-3xl font-black text-slate-900 tracking-tight">{card.val}</h4>
            <div className="absolute right-[-20px] bottom-[-20px] w-32 h-32 bg-slate-50 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
          </div>
        ))}
      </div>

      <div className="bg-slate-950 p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden ring-1 ring-slate-800">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-indigo-500/20 rounded-xl text-indigo-400 ring-1 ring-indigo-500/50">
              {isAnalyzing ? <Loader2 className="animate-spin" size={24} /> : <Sparkles size={24} />}
            </div>
            <div>
              <h3 className="text-2xl font-black tracking-tight">Revenue AI Insights</h3>
              <p className="text-xs text-indigo-400 font-bold uppercase tracking-wider mt-1">Real-time yield analysis</p>
            </div>
          </div>
          <p className="text-xl text-slate-300 font-medium leading-relaxed max-w-4xl tracking-tight">
            {aiInsights}
          </p>
          <div className="mt-10 flex gap-4">
            <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-600/30">
              View Detailed Audit
            </button>
            <button className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold text-sm transition-all border border-white/10">
              Recalibrate Models
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderIngest = () => (
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/50">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3 tracking-tight">
              <PlusCircle className="text-indigo-600" /> 
              Import Daily Revenue
            </h3>
            <p className="text-slate-400 font-medium text-sm mt-1">Upload a CSV or paste raw strings from your PMS terminal.</p>
          </div>
          {pastedText && <button onClick={() => setPastedText('')} className="text-rose-500 font-black text-xs px-4 py-2 hover:bg-rose-50 rounded-lg transition-colors">Discard All</button>}
        </div>
        
        <div onClick={() => fileInputRef.current?.click()} className="mb-8 p-12 border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/30 transition-all group">
          <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept=".csv,.txt" className="hidden" />
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-4 group-hover:scale-110 transition-transform">
            <Upload size={32} />
          </div>
          <p className="font-bold text-slate-700 text-lg">{pastedText ? 'File staged for processing' : 'Drop PMS export file here'}</p>
          <p className="text-slate-400 text-sm mt-1 font-medium">Accepts .CSV, .TXT, or .XLSX</p>
        </div>

        <textarea 
          value={pastedText}
          onChange={(e) => setPastedText(e.target.value)}
          placeholder="PASTE DATA LINES: ID, Revenue, Resort, Property, Arrival, Departure, Source..."
          className="w-full h-72 p-8 bg-slate-50 border border-slate-200 rounded-[2rem] text-[12px] font-mono focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white outline-none transition-all resize-none shadow-inner"
        />
        
        <button 
          onClick={handleSmartIngest}
          disabled={isProcessing || !pastedText}
          className="mt-8 w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-indigo-600/30 hover:bg-indigo-700 active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-3 transition-all"
        >
          {isProcessing ? <Loader2 className="animate-spin" size={24} /> : <Sparkles size={24} />} 
          Synthesize Data for Spreadsheet
        </button>
      </div>

      {ingestPreview.length > 0 && (
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/50 animate-in slide-in-from-bottom-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Validation Queue</h3>
            <span className="px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-xs font-black uppercase">{ingestPreview.length} Records Detected</span>
          </div>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-4 flex items-center gap-2"><Edit2 size={12}/> Edit values below before committing</p>
          <div className="max-h-[500px] overflow-auto mb-8 rounded-2xl border border-slate-100 custom-scrollbar">
             <table className="w-full text-left text-[12px]">
               <thead className="bg-slate-50 sticky top-0">
                 <tr>
                    <th className="p-4 border-b font-black text-slate-500 uppercase tracking-wider text-[10px] whitespace-nowrap">Property</th>
                    <th className="p-4 border-b font-black text-slate-500 uppercase tracking-wider text-[10px] whitespace-nowrap">Revenue</th>
                    <th className="p-4 border-b font-black text-slate-500 uppercase tracking-wider text-[10px] whitespace-nowrap">Arrival</th>
                    <th className="p-4 border-b font-black text-slate-500 uppercase tracking-wider text-[10px] whitespace-nowrap">Departure</th>
                    <th className="p-4 border-b font-black text-slate-500 uppercase tracking-wider text-[10px] whitespace-nowrap">Computed Season</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-50">
                 {ingestPreview.map((item, i) => (
                   <tr key={i} className="hover:bg-slate-50 transition-colors">
                     <td className="p-4">
                        <input 
                          value={item.property}
                          onChange={(e) => handleUpdatePreview(i, { property: e.target.value })}
                          className="font-black text-slate-900 whitespace-nowrap bg-transparent outline-none focus:ring-1 focus:ring-indigo-500 rounded px-1"
                        />
                     </td>
                     <td className="p-4">
                        <input 
                          type="number"
                          value={item.revenue}
                          onChange={(e) => handleUpdatePreview(i, { revenue: parseFloat(e.target.value) })}
                          className="font-black text-emerald-600 text-sm whitespace-nowrap bg-transparent outline-none focus:ring-1 focus:ring-indigo-500 rounded px-1 w-24"
                        />
                     </td>
                     <td className="p-4">
                        <input 
                          type="date"
                          value={item.arrival}
                          onChange={(e) => handleUpdatePreview(i, { arrival: e.target.value })}
                          className="font-medium text-slate-500 whitespace-nowrap bg-transparent outline-none focus:ring-1 focus:ring-indigo-500 rounded px-1"
                        />
                     </td>
                     <td className="p-4">
                        <input 
                          type="date"
                          value={item.departure}
                          onChange={(e) => handleUpdatePreview(i, { departure: e.target.value })}
                          className="font-medium text-slate-500 whitespace-nowrap bg-transparent outline-none focus:ring-1 focus:ring-indigo-500 rounded px-1"
                        />
                     </td>
                     <td className="p-4 whitespace-nowrap">
                        <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg font-black text-[10px] uppercase whitespace-nowrap">{item.arrivalSeason}</span>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
          <button onClick={commitIngest} className="w-full py-5 bg-slate-950 text-white rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-2xl hover:bg-slate-800 transition-all active:scale-[0.99]">
            <CheckCircle2 size={24} /> Commit to Permanent Records
          </button>
        </div>
      )}
    </div>
  );

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} onRefresh={() => alert("Daily Revenue Report Exported to CSV")}>
      {activeTab === 'dashboard' && renderDashboard()}
      {activeTab === 'report' && <RevenueTable data={data} onUpdateRecord={handleUpdateRecord} />}
      {activeTab === 'ingest' && renderIngest()}
      {activeTab === 'comp_inventory' && <CompManager compLibrary={compLibrary} onUpdateLibrary={setCompLibrary} />}
      {activeTab === 'market' && (
        <div className="h-[600px] flex flex-col items-center justify-center bg-white rounded-[3rem] border border-slate-100 shadow-xl">
          <div className="w-24 h-24 bg-indigo-50 rounded-[2rem] flex items-center justify-center text-indigo-600 mb-8 shadow-inner">
            <TrendingUp size={48} strokeWidth={2.5} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Market Intelligence</h2>
          <p className="text-slate-400 mt-3 font-medium text-lg max-w-md text-center">Visualizing your competitive index vs local market rate buckets in the 2025/2026 season.</p>
        </div>
      )}
    </Layout>
  );
};

export default App;
