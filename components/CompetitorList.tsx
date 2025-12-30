
import React from 'react';
import { ExternalLink, ChevronRight, MapPin, Calendar } from 'lucide-react';
import { Competitor } from '../types';

interface CompetitorListProps {
  competitors: Competitor[];
  onSelect: (id: string) => void;
}

const CompetitorList: React.FC<CompetitorListProps> = ({ competitors, onSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {competitors.map((c) => (
        <div 
          key={c.id}
          onClick={() => onSelect(c.id)}
          className="group bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-xl hover:border-indigo-300 transition-all cursor-pointer relative"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100 overflow-hidden">
              <img src={c.logo} alt={c.name} className="w-full h-full object-cover" />
            </div>
            <a 
              href={c.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={18} />
            </a>
          </div>

          <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{c.name}</h3>
          <p className="text-sm text-gray-500 mb-6 line-clamp-2 h-10">{c.tagline}</p>

          <div className="space-y-3 pt-4 border-t border-gray-50">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <MapPin size={14} className="text-gray-400" />
              <span>{c.headquarters}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Calendar size={14} className="text-gray-400" />
              <span>Founded {c.foundingYear}</span>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase">
              {c.revenueEstimate}
            </span>
            <div className="flex items-center gap-1 text-indigo-600 font-semibold text-sm">
              Details <ChevronRight size={16} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CompetitorList;
