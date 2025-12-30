
import React, { useState } from 'react';
import { CompMapping } from '../types';
import { 
  Search, 
  ExternalLink, 
  Edit3, 
  Trash2, 
  Plus, 
  AlertTriangle, 
  CheckCircle2,
  RefreshCw,
  Link as LinkIcon,
  Home
} from 'lucide-react';
import { geminiService } from '../services/gemini';

interface CompManagerProps {
  compLibrary: CompMapping[];
  onUpdateLibrary: (updated: CompMapping[]) => void;
}

const CompManager: React.FC<CompManagerProps> = ({ compLibrary, onUpdateLibrary }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [verifyingId, setVerifyingId] = useState<string | null>(null);
  const [staleLinks, setStaleLinks] = useState<Record<string, boolean>>({});

  const filtered = compLibrary.filter(item => 
    item.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.bucket.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleUpdateItem = (propertyId: string, updates: Partial<CompMapping>) => {
    const updated = compLibrary.map(item => 
      item.property === propertyId ? { ...item, ...updates } : item
    );
    onUpdateLibrary(updated);
  };

  const handleUpdateComp = (propertyId: string, compIndex: number, newValue: string) => {
    const updated = compLibrary.map(item => {
      if (item.property === propertyId) {
        const newComps = [...item.comps];
        newComps[compIndex] = newValue;
        return { ...item, comps: newComps };
      }
      return item;
    });
    onUpdateLibrary(updated);
  };

  const handleVerifyStatus = async (item: CompMapping) => {
    setVerifyingId(item.property);
    try {
      const statusResults = await geminiService.checkCompStatus(item);
      const isStale = statusResults.some(res => res.status === 'dead' || res.status === 'moved');
      setStaleLinks(prev => ({ ...prev, [item.property]: isStale }));
      
      if (isStale) {
        alert(`Warning for ${item.property}: Some competitor links appear to be inactive or moved to other managers.`);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setVerifyingId(null);
    }
  };

  const handleAddComp = (propertyId: string) => {
    const updated = compLibrary.map(item => {
      if (item.property === propertyId) {
        return { ...item, comps: [...item.comps, 'New Competitor URL/Name'] };
      }
      return item;
    });
    onUpdateLibrary(updated);
  };

  const handleRemoveComp = (propertyId: string, compIndex: number) => {
    const updated = compLibrary.map(item => {
      if (item.property === propertyId) {
        const newComps = [...item.comps];
        newComps.splice(compIndex, 1);
        return { ...item, comps: newComps };
      }
      return item;
    });
    onUpdateLibrary(updated);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Comp Inventory</h2>
          <p className="text-sm text-gray-500 font-medium text-nowrap">Edit property IDs, buckets, and competitor links directly.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search properties..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filtered.map((item) => (
          <div key={item.property} className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden flex flex-col group hover:border-indigo-300 transition-all">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-400 border border-indigo-100">
                  <Home size={24} />
                </div>
                <div className="flex flex-col">
                  <input 
                    value={item.property}
                    onChange={(e) => handleUpdateItem(item.property, { property: e.target.value })}
                    className="text-lg font-black text-gray-900 bg-transparent border-none outline-none focus:ring-1 focus:ring-indigo-500 rounded px-1 -ml-1"
                  />
                  <input 
                    value={item.bucket}
                    onChange={(e) => handleUpdateItem(item.property, { bucket: e.target.value })}
                    className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-transparent border-none outline-none focus:ring-1 focus:ring-indigo-500 rounded px-1 -ml-1"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleVerifyStatus(item)}
                  disabled={verifyingId === item.property}
                  className={`p-2 rounded-xl transition-all ${staleLinks[item.property] ? 'bg-red-50 text-red-600' : 'bg-gray-50 text-gray-400 hover:text-indigo-600'}`}
                  title="Verify Listing Status"
                >
                  {verifyingId === item.property ? (
                    <RefreshCw className="animate-spin" size={18} />
                  ) : staleLinks[item.property] ? (
                    <AlertTriangle size={18} />
                  ) : (
                    <CheckCircle2 size={18} />
                  )}
                </button>
              </div>
            </div>

            <div className="p-6 flex-1 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Competitors ({item.comps.length})</span>
                <button 
                  onClick={() => handleAddComp(item.property)}
                  className="text-indigo-600 hover:text-indigo-700 font-bold text-xs flex items-center gap-1"
                >
                  <Plus size={14} /> Add Comp
                </button>
              </div>

              <div className="space-y-2">
                {item.comps.map((comp, idx) => {
                  const isUrl = comp.startsWith('http');
                  return (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100 group/row gap-3">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        {isUrl ? <LinkIcon className="text-indigo-400 flex-shrink-0" size={14} /> : <Home className="text-gray-300 flex-shrink-0" size={14} />}
                        <input 
                          value={comp}
                          onChange={(e) => handleUpdateComp(item.property, idx, e.target.value)}
                          className="text-xs font-bold text-gray-700 bg-transparent border-none outline-none focus:ring-1 focus:ring-indigo-500 rounded px-1 w-full"
                        />
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover/row:opacity-100 transition-all">
                        {isUrl && (
                          <a href={comp} target="_blank" rel="noreferrer" className="p-1.5 text-indigo-400 hover:text-indigo-600">
                            <ExternalLink size={14} />
                          </a>
                        )}
                        <button 
                          onClick={() => handleRemoveComp(item.property, idx)}
                          className="p-1.5 text-gray-300 hover:text-red-500"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
                {item.comps.length === 0 && (
                  <div className="p-8 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    <p className="text-xs text-gray-400 font-medium italic">No competitors assigned yet.</p>
                  </div>
                )}
              </div>
            </div>

            {staleLinks[item.property] && (
              <div className="px-6 py-3 bg-red-50 border-t border-red-100 flex items-center gap-2 text-red-600">
                <AlertTriangle size={14} />
                <span className="text-[10px] font-black uppercase tracking-tight">Status Alert: Comp links may be dead or manager changed</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompManager;
